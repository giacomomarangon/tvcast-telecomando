// Relay telecomando TVCast: HTTP (serve la pagina del telefono) + WebSocket (inoltra
// telefono<->TVCast). ES5, pensato per il Node vecchio (~4.4) che usa TizenBrew.
// Nessun DevTools, nessun debug: solo un server su una porta della LAN.
// shortcut: niente codice di accoppiamento in questa v0.1 (LAN fidata), aggiungerlo prima di distribuire.
var http = require('http');
var crypto = require('crypto');
var fs = require('fs');
var path = require('path');

var PORT = Number(process.env.PORT) || 8766;
var GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
var PAGE = '';
try { PAGE = fs.readFileSync(path.join(__dirname, 'web', 'index.html')); } catch (e) { PAGE = new Buffer('index.html mancante'); }

var tvClient = null;   // la connessione di TVCast (una sola)
var phones = [];       // le connessioni dei telefoni

function log() { try { console.log.apply(console, arguments); } catch (e) {} }

// ---- HTTP: serve la pagina del telefono ----
var server = http.createServer(function (req, res) {
  var url = req.url.split('?')[0];
  if (url === '/' || url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(PAGE);
  } else {
    res.writeHead(404); res.end('404');
  }
});

// ---- WebSocket minimale ----
function acceptKey(key) {
  return crypto.createHash('sha1').update(key + GUID).digest('base64');
}
function sendText(sock, str) {
  var payload = new Buffer(str, 'utf8');
  var len = payload.length, header;
  if (len < 126) {
    header = new Buffer(2); header[1] = len;
  } else if (len < 65536) {
    header = new Buffer(4); header[1] = 126; header.writeUInt16BE(len, 2);
  } else {
    header = new Buffer(10); header[1] = 127;
    header.writeUInt32BE(0, 2); header.writeUInt32BE(len, 6);
  }
  header[0] = 0x81; // FIN + testo
  try { sock.write(Buffer.concat([header, payload])); } catch (e) {}
}
function sendClose(sock) { try { sock.write(new Buffer([0x88, 0x00])); } catch (e) {} }

// Estrae i frame completi dal buffer accumulato; ritorna {frames:[{op,data}], rest:Buffer}
function parseFrames(buf) {
  var frames = [], off = 0;
  while (off + 2 <= buf.length) {
    var b0 = buf[off], b1 = buf[off + 1];
    var op = b0 & 0x0f, masked = (b1 & 0x80) !== 0, len = b1 & 0x7f;
    var p = off + 2;
    if (len === 126) { if (p + 2 > buf.length) break; len = buf.readUInt16BE(p); p += 2; }
    else if (len === 127) { if (p + 8 > buf.length) break; len = buf.readUInt32BE(p + 4); p += 8; }
    var mask = null;
    if (masked) { if (p + 4 > buf.length) break; mask = buf.slice(p, p + 4); p += 4; }
    if (p + len > buf.length) break;
    var data = buf.slice(p, p + len);
    if (masked) { var out = new Buffer(len); for (var i = 0; i < len; i++) out[i] = data[i] ^ mask[i & 3]; data = out; }
    frames.push({ op: op, data: data });
    off = p + len;
  }
  return { frames: frames, rest: buf.slice(off) };
}

server.on('upgrade', function (req, socket) {
  var key = req.headers['sec-websocket-key'];
  if (!key) { socket.destroy(); return; }
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\nConnection: Upgrade\r\n' +
    'Sec-WebSocket-Accept: ' + acceptKey(key) + '\r\n\r\n'
  );
  var isTv = /[?&]role=tv(\b|&|$)/.test(req.url);
  if (isTv) { if (tvClient) sendClose(tvClient); tvClient = socket; log('TV collegata'); }
  else { phones.push(socket); log('telefono collegato (' + phones.length + ')'); }

  var acc = new Buffer(0);
  socket.on('data', function (chunk) {
    acc = Buffer.concat([acc, chunk]);
    var r = parseFrames(acc); acc = r.rest;
    for (var i = 0; i < r.frames.length; i++) {
      var f = r.frames[i];
      if (f.op === 0x8) { cleanup(); socket.end(); return; }
      if (f.op === 0x9) { try { socket.write(new Buffer([0x8a, 0x00])); } catch (e) {} continue; } // ping->pong
      if (f.op === 0x1) {
        var msg = f.data.toString('utf8');
        if (isTv) { for (var j = 0; j < phones.length; j++) sendText(phones[j], msg); }
        else if (tvClient) { sendText(tvClient, msg); }
      }
    }
  });
  function cleanup() {
    if (isTv) { if (tvClient === socket) tvClient = null; }
    else { var k = phones.indexOf(socket); if (k >= 0) phones.splice(k, 1); }
  }
  socket.on('close', cleanup);
  socket.on('error', function () { cleanup(); try { socket.destroy(); } catch (e) {} });
});

server.listen(PORT, function () { log('relay TVCast in ascolto sulla porta ' + PORT); });
