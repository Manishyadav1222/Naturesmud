const https = require('https');

function testUrl(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { rejectUnauthorized: false }, (res) => {
      resolve({
        url,
        statusCode: res.statusCode,
        headers: {
          location: res.headers.location,
          'content-type': res.headers['content-type'],
          server: res.headers.server
        }
      });
    });
    req.on('error', (err) => resolve({ url, error: err.message }));
  });
}

async function run() {
  console.log(await testUrl('https://naturesmud.shop/'));
  console.log(await testUrl('https://www.naturesmud.shop/'));
  console.log(await testUrl('https://naturesmud.com/'));
  console.log(await testUrl('https://www.naturesmud.com/'));
}

run();
