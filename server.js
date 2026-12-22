
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("."));

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    platform: "VOLTBINARY",
    mpesa: "Pending configuration"
  });
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`VOLTBINARY running on port ${PORT}`);
});
