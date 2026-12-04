const http = require("http");

const port = process.env.PORT || 3000;
const mensaje = process.env.MENSAJE || "Hola mundo";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(mensaje + "\n");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
