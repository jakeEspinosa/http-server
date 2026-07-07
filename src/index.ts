import net from "net";

const connectionListener = (c: net.Socket) => {
  console.log('client connected');

  c.write('hello\r\n');
  c.resetAndDestroy();
  console.log('client force disconnected');
};

const server = new net.Server(connectionListener);

server.listen(8080, () => {
  console.log('server bound');
});
