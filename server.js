const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public"));

// Set SECRET as an environment variable on Render
const SECRET = process.env.SECRET || "change-this-long-random-password";
const devices = {};

app.post("/update", (req, res) => {
  if (req.headers["x-key"] !== SECRET) return res.sendStatus(403);
  const { id, lat, lng, acc } = req.body;
  if (!id || typeof lat !== "number" || typeof lng !== "number")
    return res.sendStatus(400);
  devices[id] = { lat, lng, acc, time: new Date().toISOString() };
  res.sendStatus(200);
});

app.get("/devices", (req, res) => {
  if (req.headers["x-key"] !== SECRET) return res.sendStatus(403);
  res.json(devices);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Running on port " + port));
