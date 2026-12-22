const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === "/") {
    res.statusCode = 200;
    res.end("Welcome to my website");
  } else if (req.url === "/about") {
    res.statusCode = 200;
    res.end("About Us");
  } else if (req.url === "/contact") {
    res.statusCode = 200;
    res.end("Contact Us");
  } else {
    res.statusCode = 404;
    res.end("Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});