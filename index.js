const http = require("http");
const url = require("url");

let items = [];
let idNum = 1;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  const { pathName, query } = parsedUrl;

  //CREATE
  if (req.method === "POST" && pathName === "/items") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      if (!data.name) {
        throw new Error("name is required");
      }
      const item = { id: idNum++, name: data.name };
      items.push(item);
      res.writeHead(201);
      res.end(item);
    });

    //GET
  } else if (req.method === "GET" && pathName === "/items") {
    res.writeHead(200);
    res.end(items);

    //UPDATE
  } else if (req.method === "PUT" && pathName.startsWith("/items/")) {
    const id = parseInt(pathName.split("/")[2]);
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      const item = items.find((it) => it.id === id);
      if (!item) {
        throw new Error("item not found");
      }
      item.name = data.name;
      res.writeHead(200);
      res.end(item);
    });

    //DELETE
  } else if (req.method === "DELETE" && pathName.startsWith("/items/")) {
    const id = parseInt(pathName.split("/")[2]);
    const index = items.findIndex((it) => it.id === id);
    const deleted = items.splice(index, 1)[0];
    res.writeHead(200);
    res.end(deleted);
  }
});

server.listen(3000, () => {
  console.log("server is listening on port 3000");
});