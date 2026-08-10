const { exec } = require('child_process');

function setMockLocation(lat, lng) {
  const cmd = `adb shell am broadcast -a com.example.mockgps.SET_LOCATION --ef lat ${lat} --ef lng ${lng}`;
  exec(cmd, (err, stdout, stderr) => {
    if (err) {
      console.error('Failed to set location:', stderr);
      return;
    }
    console.log(`Mock location set to ${lat}, ${lng}`);
    console.log(stdout);
  });
}

const [, , latArg, lngArg] = process.argv;

if (!latArg || !lngArg) {
  console.error('Usage: node setLocation.js <lat> <lng>');
  process.exit(1);
}

setMockLocation(parseFloat(latArg), parseFloat(lngArg));
