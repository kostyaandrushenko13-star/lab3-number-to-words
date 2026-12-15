const http = require("http");
const fs = require("fs");
const path = require("path");
const numberToWords = require("./numberToWords");

const PORT = 3000;

const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/") {
      const file = path.join(__dirname, "../public/index.html");

      res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8"
      });

      fs.createReadStream(file).pipe(res);
      return;
    }

    if (req.method === "GET" && req.url === "/docs") {
      const file = path.join(__dirname, "../public/docs.html");

      res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8"
      });

      fs.createReadStream(file).pipe(res);
      return;
    }

    if (req.method === "GET" && req.url === "/openapi.json") {
      const file = path.join(__dirname, "../public/openapi.json");

      res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8"
      });

      fs.createReadStream(file).pipe(res);
      return;
    }

    if (req.method === "GET" && req.url === "/api/health") {
      res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8"
      });

      res.end(JSON.stringify({ status: "Сервер работает" }));
      return;
    }

    if (req.method === "POST" && req.url === "/api/number-to-words") {
      let body = "";

      req.on("data", chunk => {
          body += chunk;

          if (body.length > 10000) {
            res.writeHead(413, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Слишком большой запрос" }));
            req.destroy();
          }
      });

      req.on("end", () => {
          if (res.writableEnded) return;

          try {
            const data = JSON.parse(body);

            if (!data || typeof data.number !== "string") {
              throw new Error("Передайте число в строковом поле number");
            }

            const result = numberToWords(data.number);

            console.log(`Получено: ${data.number} -> ${result}`);

            res.writeHead(200, {
                "Content-Type": "application/json; charset=utf-8"
            });

            res.end(JSON.stringify({ result }));
          } catch (error) {
            res.writeHead(400, {
                "Content-Type": "application/json; charset=utf-8"
            });

            res.end(JSON.stringify({ error: error.message }));
          }
      });

      return;
    }

    res.writeHead(404, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify({ error: "Маршрут не найден" }));
});

server.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});