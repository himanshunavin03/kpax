const express = require("express");
const path = require("path");

const app = express();

// ✅ MUST use process.env.PORT
const PORT = process.env.PORT || 8080;

// Serve static assets
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use(express.static(__dirname));

// SPA fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
