// Lets Node load the app's source files in unit tests.
// Vite resolves extensionless imports ('../lib/apiClient'); plain Node does
// not, so this hook retries a relative import with `.js` added.
// Used via: node --import ./tests/resolve-hooks.mjs --test
import { registerHooks } from 'node:module'

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context)
    } catch (error) {
      const isRelative = specifier.startsWith('./') || specifier.startsWith('../')
      if (error.code !== 'ERR_MODULE_NOT_FOUND' || !isRelative) throw error
      return nextResolve(`${specifier}.js`, context)
    }
  },
})
