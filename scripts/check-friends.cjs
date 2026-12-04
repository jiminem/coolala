const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const output = ts.transpileModule(fs.readFileSync('src/services/friends-demo.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const context = { exports: {} };
vm.runInNewContext(output, context);
const { initialFriends, canViewFriend, canViewMe, locationAge, distanceLabel } = context.exports;
const now = 1000000;
const [aina, irfan, maya] = initialFriends(now);
assert.equal(canViewFriend(aina, false), false, 'Signed-out viewers have no map access');
assert.equal(canViewFriend(aina, true), true, 'Accepted sharing friend is viewable');
assert.equal(canViewFriend(irfan, true), false, 'Friend who does not share is hidden');
assert.equal(canViewFriend({ ...aina, status: 'pending' }, true), false, 'Pending requests cannot expose a position');
assert.equal(canViewMe(aina, true, true), false, 'Master switch does not automatically share with a friend');
assert.equal(canViewMe({ ...aina, iShareWithThem: true }, true, true), true, 'Explicitly selected friend can view Nana');
assert.equal(canViewMe({ ...aina, iShareWithThem: true }, false, true), false, 'Logout revokes access');
assert.equal(canViewMe({ ...aina, iShareWithThem: true }, true, false), false, 'Stop sharing revokes access');
assert.equal(canViewMe({ ...aina, iShareWithThem: true, status: 'pending' }, true, true), false, 'Pending requests cannot view Nana');
assert.equal(locationAge(maya.updatedAt, now), '8m ago', 'Offline position shows elapsed time');
assert.equal(locationAge(now, now), '0s ago');
assert.equal(distanceLabel(0, 0, 3, 4), '60 m (simulated)');
console.log('12 demo consent, visibility, stale-location, and distance checks passed.');
