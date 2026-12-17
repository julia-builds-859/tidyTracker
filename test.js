'use strict';

const assert = require('node:assert/strict');
const { tidyTasks } = require('./index.js');

const input = Object.freeze([
  '  Write\t notes ',
  'write notes',
  '',
  '   ',
  'Review\nchanges',
  'REVIEW changes'
]);
const expected = ['Write notes', 'Review changes'];

assert.deepEqual(tidyTasks(input), expected);
assert.deepEqual(tidyTasks([]), []);
assert.deepEqual(tidyTasks(expected), expected);
assert.deepEqual(tidyTasks(['A', 'B', 'a']), ['A', 'B']);
assert.throws(() => tidyTasks(null), TypeError);
assert.throws(() => tidyTasks('task'), TypeError);
assert.throws(() => tidyTasks(['task', 42]), TypeError);

// Compare canonical Unicode spellings without rewriting the first title.
const unicodeInput = Object.freeze([
  '  Cafe\u0301 notes ',
  'CAF\u00c9 notes',
  'Cafe notes',
  'Review changes'
]);
assert.deepEqual(tidyTasks(unicodeInput), [
  'Cafe\u0301 notes',
  'Cafe notes',
  'Review changes'
]);
assert.deepEqual(unicodeInput, [
  '  Cafe\u0301 notes ',
  'CAF\u00c9 notes',
  'Cafe notes',
  'Review changes'
]);
assert.deepEqual(tidyTasks(['Caf\u00e9 notes', 'CAFE\u0301 notes']), [
  'Caf\u00e9 notes'
]);

console.log('All tests passed.');
