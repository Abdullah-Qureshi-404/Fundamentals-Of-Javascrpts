const express = require("express");

const app = express();

app.use(express.json());
const filing = require("./routes/filing.js");
app.use("/api", filing);
app.get("/", (req, res) => {
  res.send("Hello World");
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server is running at http://localhost:3000");
});
