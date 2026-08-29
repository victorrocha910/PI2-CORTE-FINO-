const expEjsLayout = require("express-ejs-layouts");
const express = require("express");
const router = require("./src/routes/router");


const server = express();

server.set("view engine", "ejs");
server.use(express.static("public"));
server.use(expEjsLayout);
server.set("layout", "index.ejs")
server.set(express.urlencoded());

server.use('/', router)

const PORT = 5000;
server.listen(PORT, () => console.log(`Servidor rodando! http://localhost:${PORT}/`));
