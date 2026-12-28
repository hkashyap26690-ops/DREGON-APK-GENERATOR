const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("DREGON APK Generator Backend is running!");
});

app.post("/api/build", (req, res) => {
  const { websiteUrl, appName, packageName } = req.body;

  if (!websiteUrl || !appName || !packageName) {
    return res.status(400).json({
      success: false,
      message: "All fields are required."
    });
  }

  try {
    const url = new URL(websiteUrl);

    if (url.protocol !== "https:") {
      throw new Error("HTTPS required");
    }
  } catch {
    return res.status(400).json({
      success: false,
      message: "Invalid HTTPS URL."
    });
  }

  res.json({
    success: true,
    message: "Website details received successfully."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("DREGON Backend running on port " + PORT);
});
