const fs = require('fs');
const path = require('path');

// Get all SVG files in the current directory
const svgFiles = fs.readdirSync(__dirname)
  .filter(file => file.toLowerCase().endsWith('.svg') && file !== file.toLowerCase());

console.log(`Found ${svgFiles.length} SVG files to rename to lowercase...\n`);

let renamed = 0;

// Rename each SVG to lowercase
svgFiles.forEach((svgFile) => {
  const oldPath = path.join(__dirname, svgFile);
  const newPath = path.join(__dirname, svgFile.toLowerCase());

  try {
    fs.renameSync(oldPath, newPath);
    console.log(`✓ Renamed: ${svgFile} → ${svgFile.toLowerCase()}`);
    renamed++;
  } catch (err) {
    console.error(`✗ Failed to rename ${svgFile}:`, err.message);
  }
});

console.log(`\n✓ Successfully renamed ${renamed} files to lowercase`);

// List of files requested in the 404 errors
const requestedFiles = [
  '4.svg', 'coai.svg', 'rvv.svg', 'pump.svg', 'river.svg', 'hemi.svg', 'evaa.svg',
  'aia.svg', '1000cheems.svg', 'pengu.svg', 'stbl.svg', 'zkc.svg', 'linea.svg',
  'neiro.svg', 'tsla.svg', 'dam.svg', 'holo.svg', 'trump.svg', '1000floki.svg',
  'kgen.svg', 'wlfi.svg', 'q.svg', 'nvda.svg', 'lyn.svg', 'sbet.svg', 'xpin.svg',
  'lab.svg', '1000pepe.svg', '0g.svg', 'zrc.svg', 'lista.svg', 'amzn.svg',
  'bless.svg', 'aio.svg', 'eden.svg', 'spk.svg', 'turtle.svg', 'prove.svg',
  'meta.svg', 'fartcoin.svg', 'b.svg', 'goog.svg', '2z.svg', 'flock.svg',
  'mito.svg', 'tree.svg', 'bas.svg', 'eul.svg', 'qqq.svg', 'mon.svg',
  'recall.svg', 'yb.svg', 'sqd.svg', 'zora.svg', 'esports.svg', 'enso.svg',
  'toshi.svg', 'tag.svg', 'sapien.svg', 'take.svg', 'port3.svg', '1000shib.svg',
  'zbt.svg', 'aria.svg', 'ub.svg', 'form.svg', 'in.svg', 'msft.svg',
  'tradoor.svg', 'c.svg', 'towns.svg', 'bank.svg', 'cudis.svg', 'aapl.svg',
  'sahara.svg', '1000bonk.svg', 'moodeng.svg', 'giggle.svg', 'ptb.svg',
  'bard.svg', 'xny.svg', 'ff.svg', 'bluai.svg'
];

// Check which files are now available and which are still missing
console.log('\n=== FILE STATUS ===');
const allFiles = fs.readdirSync(__dirname);
const missing = [];

requestedFiles.forEach(file => {
  if (!allFiles.includes(file)) {
    missing.push(file);
  }
});

if (missing.length > 0) {
  console.log(`\n⚠ Missing ${missing.length} files that your project needs:`);
  missing.forEach(file => console.log(`  - ${file}`));
  console.log('\nYou need to add PNG files for these and convert them.');
} else {
  console.log('\n✓ All requested files are now available!');
}
