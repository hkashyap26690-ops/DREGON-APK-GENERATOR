async function checkForm() {
  const url = document.getElementById("url").value.trim();
  const name = document.getElementById("appname").value.trim();
  const pkg = document.getElementById("package").value.trim();
  const icon = document.getElementById("icon").files[0];

  if (!url || !name || !pkg || !icon) {
    alert("Please fill all fields and select an icon.");
    return;
  }

  try {
    const parsed = new URL(url);

    if (parsed.protocol !== "https:") {
      throw new Error();
    }
  } catch {
    alert("Please enter a valid HTTPS website URL.");
    return;
  }

  if (!/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/.test(pkg)) {
    alert("Invalid package name. Example: com.dregon.myapp");
    return;
  }

  if (icon.type !== "image/png" || icon.size > 256 * 1024) {
    alert("Choose a PNG icon smaller than 256 KB.");
    return;
  }

  try {
    const response = await fetch(
      "https://dregon-apk-generator.onrender.com/api/build",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          websiteUrl: url,
          appName: name,
          packageName: pkg
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Request failed");
    }

    alert(result.message);
  } catch (error) {
    alert("Backend error: " + error.message);
  }
}
