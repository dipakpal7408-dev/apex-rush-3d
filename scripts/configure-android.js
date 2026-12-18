const fs = require('fs');
const path = require('path');

const manifest = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifest)) throw new Error('Android project not found; run npm run android:add first.');

const source = fs.readFileSync(manifest, 'utf8');
const activity = /<activity\b(?=[^>]*\bandroid:name=["']\.MainActivity["'])[^>]*>/s;
const match = source.match(activity);
if (!match) throw new Error('Could not find the MainActivity declaration in AndroidManifest.xml.');

const orientation = 'android:screenOrientation="sensorLandscape"';
const configured = match[0].includes('android:screenOrientation=')
  ? match[0].replace(/android:screenOrientation="[^"]*"/, orientation)
  : match[0].replace(/>$/, '\n            ' + orientation + '\n        >');

if (configured !== match[0]) {
  fs.writeFileSync(manifest, source.replace(activity, configured));
}
console.log('Android activity configured for landscape play.');
