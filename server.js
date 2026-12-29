
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("DREGON APK GENERATOR is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("DREGON server running on port " + PORT);
});
