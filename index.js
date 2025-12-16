const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Changed to match assignment requirement
app.post("/calculate-bmi", (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
    return res.send(`
      <h1>Error: Invalid Input</h1>
      <p>Please enter positive numbers for weight and height.</p>
      <a href="/">Back to Calculator</a>
    `);
  }

  const bmi = weight / (height * height);
  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "#3498db"; // Blue
  } else if (bmi < 24.9) {
    category = "Normal Weight";
    color = "#2ecc71"; // Green
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "#f39c12"; // Yellow/Orange
  } else {
    category = "Obese";
    color = "#e74c3c"; // Red
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>BMI Result</title>
      <link rel="stylesheet" href="style.css">
    </head>
    <body>
      <div class="container">
        <h1>BMI Result</h1>
        <div class="result-box" style="border-color: ${color};">
          <h2>Your BMI: <span style="color: ${color};">${bmi.toFixed(2)}</span></h2>
          <h3>Category: <span style="color: ${color};">${category}</span></h3>
        </div>
        <a href="/" class="back-btn">Calculate Again</a>
      </div>
    </body>
    </html>
  `);
});