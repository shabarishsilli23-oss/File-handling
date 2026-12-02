import fs from 'node:fs/promises';
console.log(await fs.readFile('data.txt','utf8'));
await fs.writeFile('data.txt','Hello World');
await fs.appendFile('data.txt','\nNew Line');
console.log(await fs.readFile('data.txt','utf8'));
