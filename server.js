
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.send("DREGON APK Generator Backend is running!");
});

let lastBuild = 0;

app.post("/api/build", async (req, res) => {
  const { websiteUrl, appName, packageName } = req.body;

  if (!websiteUrl || !appName || !packageName) {
    return res.status(400).json({
      success: false,
      message: "All fields are required."
    });
  }

  if (
    typeof websiteUrl !== "string" ||
    typeof appName !== "string" ||
    typeof packageName !== "string" ||
    appName.length > 50
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid input."
    });
  }

  try {
    const url = new URL(websiteUrl);

    if (url.protocol !== "https:") {
      throw new Error();
    }
  } catch {
    return res.status(400).json({
      success: false,
      message: "Invalid HTTPS URL."
    });
  }

  if (!/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/.test(packageName)) {
    return res.status(400).json({
      success: false,
      message: "Invalid package name."
    });
  }

  if (Date.now() - lastBuild < 60000) {
    return res.status(429).json({
      success: false,
      message: "Please wait before another build."
    });
  }

  const token = process.env.GH_TOKEN;

  if (!token) {
    return res.status(500).json({
      success: false,
      message: "GitHub token is not configured."
    });
  }

  try {
    const response = await fetch(
      "https://api.github.com/repos/hkashyap26690-ops/DREGON-APK-GENERATOR/actions/workflows/build-apk.yml/dispatches",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ref: "main",
          inputs: {
            website_url: websiteUrl,
            app_name: appName,
            package_name: packageName
          }
        })
      }
    );

    if (response.status !== 204) {
      throw new Error("GitHub workflow request failed.");
    }

    lastBuild = Date.now();

    res.json({
      success: true,
      message: "APK build request started on GitHub Actions."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("DREGON Backend running on port " + PORT);
});
