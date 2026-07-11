import net from "net";
import fs from "node:fs";

const connectionListener = (sock: net.Socket) => {
  let buffer: string = "";

  sock.on("data", (chunk) => {
    buffer += chunk.toString();

    const terminatorIndex = buffer.indexOf("\r\n");
    if (terminatorIndex === -1) {
      return;
    }

    const req = buffer.slice(0, terminatorIndex);
    const [method, url]: string[] = req.split(" ");

    if (method !== "GET" || !url) {
      sock.write(
        "<html><body><h1>Bad Request</h1><p>Malformed request line.</p></body></html>",
      );

      sock.end();
      return;
    }

    if (url.includes("..")) {
      sock.write(
        "<html><body><h1>Bad Request</h1><p>No directory traversal allowed!.</p></body></html>",
      );

      sock.end();
      return;
    }

    fs.readFile(`./public/${url}`, (err, data) => {
      if (err) {
        sock.write(
          "<html><body><h1>File not found</h1><p>The requested HTML file does not exist.</p></body></html>",
        );

        sock.end();
        return;
      }

      sock.write(data, "ascii");
      sock.end();
    });
  });
};

const server = new net.Server(connectionListener);

server.listen(8080, () => {
  console.log("server bound");
});
