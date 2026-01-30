const express = require("express");

const app = express();
const port = 3001;

app.get("/", (req, res) => {
  res.send("Hello World from Server 2!");
});

app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(port, () => {
  console.log(`Server 2 listening on port ${port}!`);
});
