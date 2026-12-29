'use strict';
// Builds .tmp/npm-package: package.json (no scripts), index.cjs, payload/ and
// package-manifest.json in the createPackage schema (files: path, owner,
// sha256). Every resource lives under the cadence-patterns-companion/ prefix so it
// never collides with another owner. Explicit allowlist: README.md, docs/*.md,
// concepts/*.md, patterns/*.md, templates/*.md. Every concept, pattern and
// template companion must link its base in ../patterns and is listed in patternsOverlay;
// no source links a mutable blob/main, and companions name no layer above the implementation core.
// In the built payload the links to ../patterns lead to the mount cadence-patterns/. Usage: node scripts/build-package.cjs [--public <dir>]
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const PREFIX = 'cadence-patterns-companion';
const PUBLIC_MOUNT = 'cadence-patterns';
// Layer 1 may name only the patterns and the implementation core (layer 2), never a process, a board or an issue.
const HIGHER_LAYER = /scrum\b|\bsprint|\bproject \d+\b|\bADR \d+|\w#\d+\b/i;
function build({root = path.resolve(__dirname, '..'), output = path.join(root, '.tmp', 'npm-package'), publicDirectory} = {}) {
  const metadata = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const publicName = '@cadence-garden/patterns';
  const publicVersion = metadata.dependencies?.[publicName];
  if (!/^\d+\.\d+\.\d+$/.test(publicVersion || '')) throw Error('Pin ' + publicName + ' to an exact version');
  const sources = ['README.md', ...['docs', 'concepts', 'patterns', 'templates'].filter(dir => fs.existsSync(path.join(root, dir))).flatMap(dir => fs.readdirSync(path.join(root, dir)).filter(n => n.endsWith('.md')).sort().map(n => dir + '/' + n))];
  for (const rel of sources) if (fs.lstatSync(path.join(root, rel)).isSymbolicLink()) throw Error('Symlinked source: ' + rel);
  for (const rel of sources) if (/\/blob\/main\//.test(fs.readFileSync(path.join(root, rel), 'utf8'))) throw Error('Mutable blob/main link in ' + rel);
  let publicFiles = null;
  if (publicDirectory) {
    const pub = JSON.parse(fs.readFileSync(path.join(publicDirectory, 'manifest.json'), 'utf8'));
    if (pub.protocolVersion !== publicVersion) throw Error(`Public checkout is ${pub.protocolVersion}, dependency pins ${publicVersion}`);
    publicFiles = new Set([...pub.concepts, ...pub.patterns, ...pub.templates]);
  }
  const KIND = {concepts: 'concept', patterns: 'pattern', templates: 'template'};
  const patternsOverlay = {};
  for (const rel of sources.filter(s => KIND[s.split('/')[0]])) {
    const dir = rel.split('/')[0];
    if (publicFiles && !publicFiles.has(rel)) throw Error('Companion without public base: ' + rel);
    const body = fs.readFileSync(path.join(root, rel), 'utf8');
    const slug = path.basename(rel);
    if (!body.includes(`](../../patterns/${dir}/${slug})`) || !body.includes('`' + PUBLIC_MOUNT + '/' + rel + '`')) throw Error('Companion does not link its base: ' + rel);
    const higher = body.match(HIGHER_LAYER);
    if (higher) throw Error(`Higher-layer reference "${higher[0]}" in ${rel}`);
    patternsOverlay[PREFIX + '/' + rel] = dir === 'patterns' ? {public: PUBLIC_MOUNT + '/' + rel, pattern: slug.slice(0, 2)} : {public: PUBLIC_MOUNT + '/' + rel, [KIND[dir]]: slug.replace(/\.md$/, '')};
  }
  fs.rmSync(output, {recursive: true, force: true});
  fs.mkdirSync(path.join(output, 'payload', PREFIX), {recursive: true});
  const files = [];
  for (const rel of sources) {
    const bytes = Buffer.from(fs.readFileSync(path.join(root, rel), 'utf8').replace(/\r\n/g, '\n').replaceAll('](../../patterns/', '](../../' + PUBLIC_MOUNT + '/'));
    const identity = PREFIX + '/' + rel;
    const destination = path.join(output, 'payload', ...identity.split('/'));
    fs.mkdirSync(path.dirname(destination), {recursive: true});
    fs.writeFileSync(destination, bytes);
    files.push({path: identity, owner: metadata.name, sha256: crypto.createHash('sha256').update(bytes).digest('hex')});
  }
  const manifest = {schemaVersion: 2, name: metadata.name, version: metadata.version, entrypoints: {}, baseline: [], ordinaryContext: [], roles: [], roleExtensions: [], capabilities: [], capabilityExtensions: [], discoveryLinks: [], prefix: PREFIX + '/', publicPackage: {name: publicName, version: publicVersion, mount: PUBLIC_MOUNT + '/'}, patternsOverlay, files};
  const published = {...metadata}; delete published.scripts;
  fs.writeFileSync(path.join(output, 'package.json'), JSON.stringify(published, null, 2) + '\n');
  fs.writeFileSync(path.join(output, 'package-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  for (const file of ['index.cjs', 'LICENSE', 'NOTICE']) fs.copyFileSync(path.join(root, file), path.join(output, file));
  return {name: metadata.name, version: metadata.version, files: files.length, overlay: Object.keys(patternsOverlay).length, output};
}
module.exports = {build, PREFIX, HIGHER_LAYER};
if (require.main === module) {
  const i = process.argv.indexOf('--public');
  const publicDirectory = i > 0 ? path.resolve(process.argv[i + 1]) : (process.env.PUBLIC_PATTERNS_DIR ? path.resolve(process.env.PUBLIC_PATTERNS_DIR) : undefined);
  console.log(JSON.stringify(build({publicDirectory})));
}
