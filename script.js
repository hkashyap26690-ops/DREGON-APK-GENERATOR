function checkForm() {
  const url = document.getElementById("url").value.trim();
  const name = document.getElementById("appname").value.trim();
  const pkg = document.getElementById("package").value.trim();
  const icon = document.getElementById("icon").files[0];

  if (!url || !name || !pkg || !icon) {
    alert("Please fill all fields and select a PNG icon.");
    return;
  }

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") throw new Error();
  } catch {
    alert("Please enter a valid HTTPS website URL.");
    return;
  }

  if (!/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/.test(pkg)) {
    alert("Enter a valid package name, e.g. com.dregon.myapp");
    return;
  }

  if (icon.type !== "image/png" || icon.size > 256 * 1024) {
    alert("Choose a PNG icon smaller than 256 KB.");
    return;
  }

  alert("Details checked! APK build service is not connected yet.");
}
