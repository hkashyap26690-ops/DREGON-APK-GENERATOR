const form = document.getElementById("apkForm");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const websiteUrl = document.getElementById("websiteUrl").value.trim();
    const appName = document.getElementById("appName").value.trim();
    const packageName = document.getElementById("packageName").value.trim();

    if (!websiteUrl.startsWith("https://")) {
      alert("Please enter a valid HTTPS website URL.");
      return;
    }

    if (!appName || !packageName) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Your details are ready. APK build service is not connected yet.");
  });
}
