const { exec } = require('child_process');
const fs = require('fs');

console.log('Starting build...');
exec('npm run build', { maxBuffer: 1024 * 1024 * 10 }, (error, stdout, stderr) => {
    console.log('Build finished with code:', error ? error.code : 0);
    fs.writeFileSync('full-build-log.txt', 'STDOUT:\n' + stdout + '\n\nSTDERR:\n' + stderr);
});
