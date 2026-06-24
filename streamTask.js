const fs = require('fs');

// Create read stream from input.txt
const readStream = fs.createReadStream('input.txt', { encoding: 'utf8' });

// Create write stream to output.txt
const writeStream = fs.createWriteStream('output.txt');

console.log('Reading file...');

// Listen to data event instead of using pipe directly
readStream.on('data', (chunk) => {
  console.log('Writing file...');
  
  // Convert chunk to uppercase
  const upperCaseChunk = chunk.toUpperCase();
  
  // Write transformed data to output.txt
  writeStream.write(upperCaseChunk);
});

// When reading is finished
readStream.on('end', () => {
  writeStream.end();
  console.log('File copied successfully!');
});

// Error handling (optional but good practice)
readStream.on('error', (err) => {
  console.error('Error reading file:', err);
});

writeStream.on('error', (err) => {
  console.error('Error writing file:', err);
});