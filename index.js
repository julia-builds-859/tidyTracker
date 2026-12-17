'use strict';

function tidyTasks(tasks) {
  if (!Array.isArray(tasks)) {
    throw new TypeError('Expected an array of task names');
  }

  const seen = new Set();
  const result = [];

  for (const task of tasks) {
    if (typeof task !== 'string') {
      throw new TypeError('Task names must be strings');
    }

    const title = task.trim().replace(/\s+/g, ' ');
    const key = title.toLowerCase().normalize('NFC');
    if (!title || seen.has(key)) continue;

    seen.add(key);
    result.push(title);
  }

  return result;
}

module.exports = { tidyTasks };

if (require.main === module) {
  console.log(JSON.stringify(tidyTasks(process.argv.slice(2)), null, 2));
}
