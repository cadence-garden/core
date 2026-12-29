'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {check} = require('../../../scripts/licence-check.cjs');

const root = path.join(__dirname, '..');
const NOTICE = 'Example\nCopyright 2026 The Example authors\n';
const OWN = '# Example Licence\n\n' + 'You may use the software for your own work. '.repeat(40);
const SEE = 'SEE LICENSE IN LICENSE.md';
const own = {'LICENSE.md': OWN, NOTICE, 'README.md': '# Example\n\n## Licence\n\nNot open source. See [LICENSE.md](LICENSE.md).\n\n## More\n'};

function problems(license, files, {packed = Object.keys(files), built} = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'licence-'));
  try {
    for (const [f, text] of Object.entries({'package.json': JSON.stringify({name: 'example', version: '1.0.0', license}), ...files})) fs.writeFileSync(path.join(dir, f), text);
    const build = built === undefined ? dir : path.join(dir, 'build');
    if (built !== undefined) { fs.mkdirSync(build); fs.writeFileSync(path.join(build, 'package.json'), JSON.stringify({license: built})); }
    return check(dir, {packed: () => packed, build});
  } finally { fs.rmSync(dir, {recursive: true, force: true}); }
}

// CI runs the check on the built package. This test needs no build: it checks the source and the allowlist.
test('this repository passes', () => assert.deepStrictEqual(check(root, {packed: () => require(path.join(root, 'package.json')).files}), []));

test('a complete package passes, also when it is packed from a build folder', () => {
  assert.deepStrictEqual(problems(SEE, own), []);
  assert.deepStrictEqual(problems(SEE, own, {built: SEE}), []);
  assert.match(problems(SEE, own, {built: 'UNLICENSED'}).join(), /built package.json has "license" "UNLICENSED"/);
});

test('a missing or undecided licence field fails', () => {
  for (const value of [undefined, 'UNLICENSED', 'MIT', 'SEE LICENSE IN ../LICENSE']) assert.match(problems(value, own)[0], /"license" is/);
});

test('a missing or unfinished licence or NOTICE fails', () => {
  const without = name => Object.fromEntries(Object.entries(own).filter(([f]) => f !== name));
  assert.match(problems(SEE, without('LICENSE.md')).join(), /LICENSE.md is missing/);
  assert.match(problems(SEE, without('NOTICE')).join(), /NOTICE is missing/);
  assert.match(problems(SEE, {...own, NOTICE: 'Copyright [yyyy] The authors\n'}).join(), /NOTICE needs/);
  for (const open of ['[LICENSOR]', '[PLACE OF JURISDICTION]', '[DATE]', '<!-- note -->', 'TODO']) assert.match(problems(SEE, {...own, 'LICENSE.md': OWN + open}).join(), /not finished/, open);
  assert.match(problems(SEE, {...own, 'LICENSE.md': 'See the website.'}).join(), /too short/);
});

test('a second licence file, a README that disagrees and a package without the texts fail', () => {
  assert.match(problems(SEE, {...own, LICENSE: 'Another text'}).join(), /second licence file/);
  assert.match(problems(SEE, {...own, 'README.md': '## Licence\n\nApache-2.0, see LICENSE.md.\n'}).join(), /another licence/);
  assert.match(problems(SEE, {...own, 'README.md': '# Example\n'}).join(), /no Licence section/);
  assert.match(problems(SEE, own, {packed: ['LICENSE.md', 'README.md']}).join(), /does not contain NOTICE/);
});
