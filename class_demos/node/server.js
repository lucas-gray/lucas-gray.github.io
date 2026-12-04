const http = require("http");

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("Hi Node!");
    res.end;
  })
  .listen(3000);
