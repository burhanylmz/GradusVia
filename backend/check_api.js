const http = require('http');

const data = JSON.stringify({});

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/admin/validation/batch-run',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

console.log("Sending POST request to http://localhost:3001/api/admin/validation/batch-run");

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('BODY:', body.substring(0, 200) + '...'); 
  });
});

req.on('error', (error) => {
  console.error('ERROR:', error);
});

req.write(data);
req.end();
