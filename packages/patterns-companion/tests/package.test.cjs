'use strict';
// Node-only tests. The pairing test reads the patterns beside this package: ../patterns,
// or another folder named in PUBLIC_PATTERNS_DIR.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const {build, PREFIX} = require('../scripts/build-package.cjs');
const root = path.resolve(__dirname, '..');
const publicDirectory = path.resolve(process.env.PUBLIC_PATTERNS_DIR || path.join(root, '..', 'patterns'));
const hasPublic = fs.existsSync(path.join(publicDirectory, 'manifest.json'));
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'cpi-'));
const safe = rel => typeof rel === 'string' && !path.isAbsolute(rel) && !rel.includes(':') && !rel.split('/').some(p => p === '' || p === '.' || p === '..');

test('build produces a createPackage manifest whose hashes match the payload', () => {
  const output = path.join(tmp(), 'pkg');
  const result = build({output});
  const manifest = JSON.parse(fs.readFileSync(path.join(output, 'package-manifest.json'), 'utf8'));
  const metadata = JSON.parse(fs.readFileSync(path.join(output, 'package.json'), 'utf8'));
  assert.equal(metadata.scripts, undefined);
  assert.equal(manifest.name, metadata.name);
  assert.equal(manifest.version, metadata.version);
  assert.equal(manifest.files.length, result.files);
  assert.ok(manifest.files.some(f => f.path === PREFIX + '/README.md'));
  const seen = new Set();
  for (const f of manifest.files) {
    assert.ok(safe(f.path), f.path);
    assert.ok(f.path.startsWith(PREFIX + '/'), f.path);
    assert.equal(f.owner, metadata.name);
    assert.ok(!seen.has(f.path)); seen.add(f.path);
    const bytes = fs.readFileSync(path.join(output, 'payload', ...f.path.split('/')));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), f.sha256);
  }
  const walk = (dir, prefix = '') => fs.readdirSync(dir, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name), prefix + e.name + '/') : [prefix + e.name]);
  assert.deepEqual(walk(path.join(output, 'payload')).sort(), [...seen].sort(), 'payload holds exactly the manifest files');
});

test('overlay maps every companion to its public base: patterns 01-20, concepts and templates', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(build({output: path.join(tmp(), 'pkg')}).output, 'package-manifest.json'), 'utf8'));
  const companions = manifest.files.filter(f => /^cadence-patterns-companion\/(concepts|patterns|templates)\//.test(f.path)).map(f => f.path);
  assert.deepEqual(Object.keys(manifest.patternsOverlay).sort(), companions.sort());
  const numbers = Object.values(manifest.patternsOverlay).filter(v => v.pattern).map(v => v.pattern).sort();
  assert.deepEqual(numbers, Array.from({length: 20}, (_, i) => String(i + 1).padStart(2, '0')), 'a companion for every public pattern 01-20');
  assert.deepEqual(manifest.patternsOverlay[PREFIX + '/concepts/layer.md'], {public: 'cadence-patterns/concepts/layer.md', concept: 'layer'});
  assert.deepEqual(manifest.patternsOverlay[PREFIX + '/templates/assistant.md'], {public: 'cadence-patterns/templates/assistant.md', template: 'assistant'});
  for (const n of ['11-reasonable-sufficiency', '12-conflicts-resolve-toward-the-core', '13-write-through-the-publisher', '14-two-audiences', '15-rule-provenance', '16-state-outside-the-conversation', '17-declared-authority', '18-intent-first', '19-ask-only-what-the-human-holds', '20-question-climbs-the-owner-chain']) {
    const key = `${PREFIX}/patterns/${n}.md`;
    assert.deepEqual(manifest.patternsOverlay[key], {public: `cadence-patterns/patterns/${n}.md`, pattern: n.slice(0, 2)});
  }
  assert.deepEqual(manifest.publicPackage, {name: '@cadence-garden/patterns', version: require('../package.json').dependencies['@cadence-garden/patterns'], mount: 'cadence-patterns/'});
});

test('build rejects a mutable link and a higher-layer name', () => {
  const src = tmp();
  for (const d of ['concepts', 'patterns', 'templates', 'scripts']) fs.cpSync(path.join(root, d), path.join(src, d), {recursive: true});
  for (const f of ['README.md', 'LICENSE', 'NOTICE', 'package.json', 'index.cjs']) fs.copyFileSync(path.join(root, f), path.join(src, f));
  const target = path.join(src, 'patterns', '04-skill-does-only-its-job.md');
  const original = fs.readFileSync(target, 'utf8');
  fs.writeFileSync(target, original + '\nSee https://github.com/cadence-garden/core/blob/main/packages/patterns/patterns/04-skill-does-only-its-job.md\n');
  assert.throws(() => build({root: src, output: path.join(tmp(), 'pkg')}), /blob\/main/);
  fs.writeFileSync(target, original + '\nThe Scrum plant selects.\n');
  assert.throws(() => build({root: src, output: path.join(tmp(), 'pkg')}), /Higher-layer reference/);
  fs.writeFileSync(target, original.replace('](../../patterns/patterns/', '](../../patterns/other/'));
  assert.throws(() => build({root: src, output: path.join(tmp(), 'pkg')}), /does not link its base/);
});

test('data-only entry reads the built manifest and requires only Node itself', () => {
  const output = build({output: path.join(tmp(), 'pkg')}).output;
  const entry = require(path.join(output, 'index.cjs'));
  assert.equal(entry.prefix, PREFIX + '/');
  assert.ok(fs.existsSync(entry.file(PREFIX + '/patterns/14-two-audiences.md')));
  assert.throws(() => entry.file('patterns/14-two-audiences.md'), /Unknown companion resource/);
  const source = fs.readFileSync(path.join(root, 'index.cjs'), 'utf8');
  assert.doesNotMatch(source, /require\((?!'node:)/);
  assert.deepEqual(Object.keys(require('../package.json').dependencies), ['@cadence-garden/patterns']);
});

test('public pairing: pinned version and every companion has a public pattern', {skip: !hasPublic && 'public checkout not found'}, () => {
  const pub = JSON.parse(fs.readFileSync(path.join(publicDirectory, 'manifest.json'), 'utf8'));
  assert.equal(pub.protocolVersion, require('../package.json').dependencies['@cadence-garden/patterns']);
  const result = build({output: path.join(tmp(), 'pkg'), publicDirectory});
  const manifest = JSON.parse(fs.readFileSync(path.join(result.output, 'package-manifest.json'), 'utf8'));
  for (const target of Object.values(manifest.patternsOverlay)) assert.ok(fs.existsSync(path.join(publicDirectory, target.public.slice('cadence-patterns/'.length))), target.public);
});

test('pairing rejects a public checkout at another version', {skip: !hasPublic && 'public checkout not found'}, () => {
  const fake = tmp();
  const pub = JSON.parse(fs.readFileSync(path.join(publicDirectory, 'manifest.json'), 'utf8'));
  fs.writeFileSync(path.join(fake, 'manifest.json'), JSON.stringify({...pub, protocolVersion: '9.9.9'}));
  assert.throws(() => build({output: path.join(tmp(), 'pkg'), publicDirectory: fake}), /dependency pins/);
});

// Companions of patterns 0.6.0: field maps and the pattern 19 -> 20 link.
const readCompanion = rel => fs.readFileSync(path.join(root, rel), 'utf8').replace(/\r\n/g, '\n');

test('Intent card and question card companions map every template field to its key in the packaged card', () => {
  const intent = readCompanion('templates/intent-card.md');
  for (const key of ['objective', 'expected_outcome', 'constraints_verbatim', 'authority_envelope', 'scope', 'non_goals', 'priority', 'feedback', 'verification_required', 'ambiguities', 'escalate_when', 'related_cards', 'next_consumer', 'original_reference', 'fidelity_report']) assert.ok(intent.includes('`' + key + '`'), key);
  const question = readCompanion('templates/question-card.md');
  for (const key of ['request_id', 'upstream_request_id', 'correlation_id', 'area', 'dedup_key', 'hop_id', 'outcome', 'forwarded-up', 'escalated-to-human', 'returned-unexecuted', 'answer_notes[]', 'linked_askers[]', 'answer_history[]', 'missing_fields']) assert.ok(question.includes('`' + key + '`'), key);
});

test('pattern 19 companion links the pattern 20 companion in one line; no pending definitions remain', () => {
  const nineteen = readCompanion('patterns/19-ask-only-what-the-human-holds.md');
  assert.equal(nineteen.split('\n').filter(l => l.includes('](20-question-climbs-the-owner-chain.md)')).length, 1);
  assert.equal(fs.existsSync(path.join(root, 'definitions')), false);
  const manifest = JSON.parse(fs.readFileSync(path.join(build({output: path.join(tmp(), 'pkg')}).output, 'package-manifest.json'), 'utf8'));
  assert.equal(manifest.pendingPublic, undefined);
});
