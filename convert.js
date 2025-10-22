const fs = require('fs');
const path = require('path');
const potrace = require('potrace');

// Get all PNG files in the current directory
const pngFiles = fs.readdirSync(__dirname)
  .filter(file => file.toLowerCase().endsWith('.png'));

console.log(`Found ${pngFiles.length} PNG files to convert...`);

let completed = 0;
let failed = 0;

// Convert each PNG to SVG
pngFiles.forEach((pngFile) => {
  const inputPath = path.join(__dirname, pngFile);
  const outputPath = path.join(__dirname, pngFile.replace(/\.png$/i, '.svg'));

  potrace.trace(inputPath, (err, svg) => {
    if (err) {
      console.error(`✗ Failed to convert ${pngFile}:`, err.message);
      failed++;
    } else {
      fs.writeFileSync(outputPath, svg);
      console.log(`✓ Converted ${pngFile} → ${path.basename(outputPath)}`);
      completed++;
    }

    // Check if all files are processed
    if (completed + failed === pngFiles.length) {
      console.log(`\nConversion complete!`);
      console.log(`Successfully converted: ${completed}`);
      console.log(`Failed: ${failed}`);
    }
  });
});
