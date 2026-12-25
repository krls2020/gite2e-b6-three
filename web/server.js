import http from "node:http";
http.createServer(async (req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  try {
    const menu = await (await fetch(process.env.API_URL)).json();
    res.end(`<!doctype html><title>Bakery menu</title><h1>Bakery menu</h1>
<ul>${menu.map((m) => `<li>${m.name} ${m.price}</li>`).join("")}</ul>
<p>Ordered today: <b id="count">...</b></p><button id="order">Order</button>
<script>
const orders = ${JSON.stringify(process.env.ORDERS_URL || "")};
const show = async (method) => { document.getElementById("count").textContent = (await (await fetch(orders, { method })).json()).count; };
document.getElementById("order").onclick = () => show("POST");
show("GET").catch(() => { document.getElementById("count").textContent = "unknown"; });
</script>`);
  } catch (error) {
    res.statusCode = 502;
    res.end("<h1>The menu cannot be read</h1>");
  }
}).listen(process.env.PORT || 3000, "0.0.0.0");
