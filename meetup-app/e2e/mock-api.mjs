// Local mock of the Meetup auth API for manual end-to-end checks (npm run mock-api).
// NOT the real backend. Register, login, me and logout follow docs/openapi.yaml;
// verify-email, resend, PATCH /users/me, forgot-password and reset-password are
// PROVISIONAL shapes the frontend assumes until BE-AUTH-02/03/05 are confirmed.
// Test inputs and their behaviour are listed in docs/testing-authentication.md.
import http from 'node:http'

const ORIGIN = process.env.MOCK_ORIGIN ?? 'http://localhost:5173'
const PORT = Number(process.env.MOCK_PORT ?? 5000)
const users = new Map([
  ['alex@northstar.org', { id: 'u-1', email: 'alex@northstar.org', name: 'Alex Morgan', password: 'StrongPass1234', emailVerified: true, createdAt: '2026-11-30T10:00:00Z' }],
])
const sessions = new Map() // sessionId -> email
const verifyTokens = new Map([['good-token', 'alex@northstar.org']])
const resetTokens = new Map()

const publicUser = ({ password, ...rest }) => rest

function send(res, status, body, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': ORIGIN,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    ...extraHeaders,
  })
  res.end(body === undefined ? '' : JSON.stringify(body))
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = ''
    req.on('data', (c) => (raw += c))
    req.on('end', () => resolve(JSON.parse(raw || '{}')))
  })
}

function startSession(res, status, body, email) {
  const sid = Math.random().toString(36).slice(2)
  sessions.set(sid, email)
  send(res, status, body, { 'Set-Cookie': `session=${sid}; HttpOnly; Path=/; SameSite=Lax` })
}

http.createServer(async (req, res) => {
  const sid = /(?:^|;\s*)session=([^;]+)/.exec(req.headers.cookie ?? '')?.[1]
  const me = sid && users.get(sessions.get(sid))
  console.log(req.method, req.url, me ? `(as ${me.email})` : '')
  if (req.method === 'OPTIONS') return send(res, 204)

  if (req.url === '/api/v1/auth/register' && req.method === 'POST') {
    const { name, email, password } = await readBody(req)
    const errors = []
    if (!name) errors.push({ field: 'name', message: 'Name is required' })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? '')) errors.push({ field: 'email', message: 'Email must be valid' })
    if (!password || password.length < 8) errors.push({ field: 'password', message: 'Password too short' })
    if (errors.length) return send(res, 400, { message: 'validation failed', statusCode: 400, errors })
    if (users.has(email)) return send(res, 409, { message: 'Email already exists', statusCode: 409 })
    const user = { id: `u-${users.size + 1}`, email, name, password, emailVerified: false, createdAt: new Date().toISOString() }
    users.set(email, user)
    verifyTokens.set(`token-for-${email}`, email)
    return startSession(res, 201, { message: 'User registered successfully', token: 'mock-access-token', user: publicUser(user) }, email)
  }
  if (req.url === '/api/v1/auth/login' && req.method === 'POST') {
    const { email, password } = await readBody(req)
    if (!email || !password) return send(res, 400, { message: 'Email and password are required', statusCode: 400 })
    const user = users.get(email)
    if (!user || user.password !== password) return send(res, 401, { message: 'Invalid email or password', statusCode: 401 })
    return startSession(res, 200, { success: true, message: 'Login successful', token: 'mock-access-token', user: publicUser(user) }, email)
  }
  if (req.url === '/api/v1/auth/me' && req.method === 'GET') {
    return me ? send(res, 200, publicUser(me)) : send(res, 401, { message: 'Unauthorized - Token', statusCode: 401 })
  }
  if (req.url === '/api/v1/auth/logout' && req.method === 'POST') {
    if (sid) sessions.delete(sid)
    return send(res, 200, { message: 'Logout successful', statusCode: 200 }, { 'Set-Cookie': 'session=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax' })
  }
  if (req.url === '/api/v1/auth/verify-email' && req.method === 'POST') {
    const { token } = await readBody(req)
    const email = verifyTokens.get(token)
    if (!email) return send(res, 400, { message: 'This verification link is invalid or has expired.', statusCode: 400 })
    verifyTokens.delete(token)
    const user = users.get(email)
    user.emailVerified = true
    return send(res, 200, { message: 'Email verified', user: publicUser(user) })
  }
  if (req.url === '/api/v1/auth/verify-email/resend' && req.method === 'POST') {
    if (!me) return send(res, 401, { message: 'Unauthorized - Token', statusCode: 401 })
    return send(res, 200, { message: 'Verification email sent', statusCode: 200 })
  }
  if (req.url === '/api/v1/users/me' && req.method === 'PATCH') {
    if (!me) return send(res, 401, { message: 'Unauthorized - Token', statusCode: 401 })
    const { name, jobTitle, timezone } = await readBody(req)
    if (!name) return send(res, 400, { message: 'validation failed', statusCode: 400, errors: [{ field: 'name', message: 'Name is required' }] })
    Object.assign(me, { name, jobTitle, timezone })
    return send(res, 200, publicUser(me))
  }
  if (req.url === '/api/v1/auth/forgot-password' && req.method === 'POST') {
    const { email } = await readBody(req)
    if (email === 'ratelimited@northstar.org') return send(res, 429, { message: 'Too many requests. Try again in a few minutes.', statusCode: 429 })
    if (users.has(email)) resetTokens.set(`reset-for-${email}`, email)
    // Same answer whether or not the account exists.
    return send(res, 200, { message: 'If an account exists, a reset link has been sent.', statusCode: 200 })
  }
  if (req.url === '/api/v1/auth/reset-password' && req.method === 'POST') {
    const { token, password } = await readBody(req)
    if (!password || /password/i.test(password)) return send(res, 400, { message: 'validation failed', statusCode: 400, errors: [{ field: 'password', message: 'This password is too common. Choose another.' }] })
    if (token === 'server-error') return send(res, 500, { message: 'Internal server error', statusCode: 500 })
    const email = resetTokens.get(token)
    if (!email) return send(res, 400, { message: 'This reset link is invalid or has expired.', statusCode: 400 })
    resetTokens.delete(token)
    users.get(email).password = password
    for (const [s, e] of sessions) if (e === email) sessions.delete(s)
    return send(res, 200, { message: 'Password updated', statusCode: 200 })
  }
  send(res, 404, { message: 'Not found', statusCode: 404 })
}).listen(PORT, () => console.log(`Mock auth API on http://localhost:${PORT}/api/v1 (allowing ${ORIGIN})`))
