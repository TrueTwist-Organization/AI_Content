const fs = require('fs');
const glob = require('glob'); // wait, glob might not be installed, I'll use standard fs methods

function findTsxFiles(dir, files = []) {
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const path = dir + '/' + file;
    const stat = fs.statSync(path);
    if (stat && stat.isDirectory()) {
      findTsxFiles(path, files);
    } else {
      if (path.endsWith('.tsx')) {
        files.push(path);
      }
    }
  }
  return files;
}

const files = findTsxFiles('src/app/(dashboard)/dashboard');

const targetStr1 = 'className="bg-gray-900/80 border-b border-gray-800 px-6 py-4 flex justify-between items-center"';
const replaceStr1 = 'className="bg-gray-900/80 border-b border-gray-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0"';

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes(targetStr1)) {
    content = content.split(targetStr1).join(replaceStr1);
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated ' + file);
  }
}
