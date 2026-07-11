import net from "net";

const connectionListener = (sock: net.Socket) => {
  let buffer: string = '';

  sock.on('data', (chunk) => {
    buffer += chunk.toString();

    const terminatorIndex = buffer.indexOf('\r\n');
    if (terminatorIndex === -1) {
      return;
    }

    const req = buffer.slice(0, terminatorIndex);
    const [method, url]: string[] = req.split(' ');

    if (method !== 'GET' || !url) {
      sock.write(
        '<html><body><h1>Bad Request</h1><p>Malformed request line.</p></body></html>'
      );
      
      sock.end();
      return;
    }

    sock.write(url, 'ascii');

    sock.end();
  })
};

const server = new net.Server(connectionListener);

server.listen(8080, () => {
  console.log('server bound');
});
