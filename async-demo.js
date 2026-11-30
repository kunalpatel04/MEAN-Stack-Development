const fs = require('node:fs/promises');
const path = require('node:path');

console.log('1. Synchronous start');

// Microtask: process.nextTick runs before Promise microtasks
process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

// Microtask: resolved Promise runs after nextTick, before next event loop phase
Promise.resolve().then(() => {
  console.log('3. Promise microtask callback');
});

// Timers phase
setTimeout(() => {
  console.log('4. setTimeout (0ms) callback');
}, 0);

// Check phase
setImmediate(() => {
  console.log('5. setImmediate callback');
});

// Asynchronous I/O using async/await
async function runAsyncFileTask() {
  const sampleFile = path.join(__dirname, 'sample-note.txt');

  try {
    await fs.writeFile(sampleFile, 'Node.js Event Loop & Async I/O\n', 'utf8');
    const content = await fs.readFile(sampleFile, 'utf8');
    console.log('6. Async file read complete:', content.trim());
  } catch (err) {
    console.error('File operation failed:', err.message);
  } finally {
    // Clean up temporary file
    await fs.unlink(sampleFile).catch(() => {});
  }
}

runAsyncFileTask();

console.log('7. Synchronous end (scheduled before async/loop callbacks finish)');