# tidyTracker

I keep tidy Tracker short and plain so it stays useful. Nothing fancy in tidy Tracker, just work I wanted to keep around. tidy Tracker began as a weekend thing and slowly grew from there.

## Notes

- Small CommonJS utility for cleaning task names. No dependencies.
- Trims and collapses whitespace, drops blank names, and removes case-insensitive duplicates.
- Treats canonically equivalent Unicode spellings as duplicates (for example, composed and decomposed accents).
- Keeps the first spelling and original order. Leaves the input untouched.
- Requires Node.js 18 or newer.

## Run

    node index.js " Write notes " "write notes" "Review changes"

Prints a JSON array containing `Write notes` and `Review changes`. No arguments prints an empty array. Nothing is saved to disk.

## Use in code

    const { tidyTasks } = require('./index.js');
    const tasks = tidyTasks([' Fix bug ', 'fix bug']);
    // ['Fix bug']

Pass an array of strings; other input throws a `TypeError`.

## Test

    node test.js

Tests use fixed inputs and do not read or write fixture files.
