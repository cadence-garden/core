'use strict';
// Data only: no runtime dependency. A consumer composes this package with
// createPackage({directory}) using package-manifest.json and payload/.
const fs = require('node:fs');
const path = require('node:path');
const directory = __dirname;
let cached;
function manifest() {
  cached ??= JSON.parse(fs.readFileSync(path.join(directory, 'package-manifest.json'), 'utf8'));
  return structuredClone(cached);
}
function file(relative) {
  const record = manifest().files.find(f => f.path === relative);
  if (!record) throw Error('Unknown companion resource: ' + relative);
  return path.join(directory, 'payload', ...relative.split('/'));
}
const metadata = JSON.parse(fs.readFileSync(path.join(directory, 'package.json'), 'utf8'));
module.exports = Object.freeze({name: metadata.name, version: metadata.version, directory, prefix: 'cadence-patterns-companion/', manifest, file, overlay: () => manifest().patternsOverlay});
