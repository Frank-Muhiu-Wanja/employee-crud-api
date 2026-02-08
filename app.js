const express = require("express");
require("dotenv").config();
const PORT = process.env.PORT || 8087;
const app = express();
const appRoutes = require("./routes");
const bodyParser = require("body-parser");

app.use(bodyParser.json());
app.use("/", appRoutes);

app.listen(PORT, () => {
  console.log("Application started...");
});
