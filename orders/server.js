import http from "node:http";
let count = 0;
http.createServer((req, res) => {
  res.setHeader("access-control-allow-origin", "*");
  res.setHeader("content-type", "application/json");
  if (req.method === "POST") count += 1;
  res.end(JSON.stringify({ count }));
}).listen(process.env.PORT || 3000, "0.0.0.0");
