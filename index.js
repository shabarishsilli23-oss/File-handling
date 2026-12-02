import fs from 'fs';

 // Read a file
 fs.readFile('data.txt', 'utf8', (err, data) => {
   console.log(data);
 });

 // Write to a file (overwrites existing content)
 fs.writeFile('data.txt', 'Hello World', (err) => {
   console.log('File written');
 });

 // Append to a file
 fs.appendFile('data.txt', '\nNew Line', (err) => {
   console.log('Content appended');
 });
