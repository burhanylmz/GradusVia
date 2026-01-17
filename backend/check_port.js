const net = require('net');
const client = new net.Socket();
client.setTimeout(2000); // 2 second timeout

console.log("Checking port 3001...");
client.connect(3001, '127.0.0.1', function() {
	console.log('STATUS: OPEN'); // Port is open
	client.destroy();
});

client.on('error', function(e) {
	console.log('STATUS: CLOSED (' + e.message + ')');
	client.destroy();
});

client.on('timeout', function() {
	console.log('STATUS: TIMEOUT');
	client.destroy();
});
