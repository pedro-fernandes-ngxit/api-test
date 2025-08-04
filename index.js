const express = require("express");
const bodyParser = require("body-parser");

const routes = require("./routes");

const app = express();

app.use(bodyParser.json());
app.use("/api/hello", routes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`HTTP server running on port ${PORT}`);
});
