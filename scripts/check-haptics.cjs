const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const output = ts.transpileModule(fs.readFileSync('src/services/haptics.web.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
function preview(navigator) {
  const context = { exports: {} };
  if (navigator !== undefined) context.navigator = navigator;
  vm.runInNewContext(output, context);
  return context.exports.previewPhoneVibration();
}
assert.equal(preview().status, 'unsupported', 'SSR must not access browser globals');
assert.equal(preview({}).status, 'unsupported', 'Missing browser API has a fallback');
assert.equal(preview({ vibrate: () => false }).status, 'blocked');
assert.equal(preview({ vibrate: () => { throw new Error('Denied'); } }).status, 'blocked');
let pattern;
const feedback = preview({ vibrate: value => { pattern = [...value]; return true; } });
assert.deepEqual(pattern, [200, 150, 200]);
assert.equal(feedback.status, 'requested');
assert.ok(feedback.message.includes('cannot confirm physical vibration'));
console.log('7 vibration request, pattern, SSR, and unsupported-browser checks passed.');
