const fs = require("fs");

// Step 1: create welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

// Step 2: read hello.txt (make sure hello.txt exists in the same folder)
fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("Data from hello.txt:", data);
});
