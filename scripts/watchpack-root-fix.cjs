// Next 16.4.6 passes the existing project directory as `missing` to Watchpack
// in start-server.js. On Windows, Watchpack then scans its parent (C:\).
// Keep the directory watcher and all other missing paths; only remove this
// redundant root entry from the config/deletion watcher in development.
const path = require('node:path')
const Watchpack = require('next/dist/compiled/watchpack')
const originalWatch = Watchpack.prototype.watch
const projectRoot = path.resolve(__dirname, '..')

Watchpack.prototype.watch = function (...args) {
  const options = args[0]
  if (
    options &&
    Array.isArray(options.missing) &&
    Array.isArray(options.files) &&
    options.files.some(file => path.basename(file) === 'next.config.ts')
  ) {
    args[0] = {
      ...options,
      missing: options.missing.filter(file => path.resolve(file) !== projectRoot),
    }
  }
  return originalWatch.apply(this, args)
}
