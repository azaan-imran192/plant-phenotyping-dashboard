const fs = require("fs");
const path = require("path");

// Path to your raw_images folder
const baseDir = path.join(__dirname, "public", "lums_dataset", "raw_images");

let result = [];

function walk(folderPath, relativePath = "") {
  const items = fs.readdirSync(folderPath);

  for (const item of items) {
    const fullPath = path.join(folderPath, item);
    const relPath = path.join(relativePath, item);

    if (fs.lstatSync(fullPath).isDirectory()) {
      walk(fullPath, relPath);
    } else {
      // Convert to public URL
      result.push("/lums_dataset/raw_images/" + relPath.replace(/\\/g, "/"));
    }
  }
}

walk(baseDir);

// Save manifest.json next to raw_images folder
const outputPath = path.join(baseDir, "manifest.json");
fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));

console.log("Manifest created with", result.length, "images");
console.log("Saved at:", outputPath);
