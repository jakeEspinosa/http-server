# HTTP/0.9 Node Server
Faithful to the http/0.9 spec (or [lack thereof](https://http.dev/0.9)), this server implementation is very insecure and NOT something to use in production!

## Setup
1. `npm i`

2. `npx tsc`

3. `npm run serve`

In a separate shell, run the following command:

`printf 'GET /index.html\r\n' | nc localhost 8080`
