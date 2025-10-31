const express = require("express");
const cors = require("cors");
const app = express();

// Enable CORS for all routes
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files from public directory
app.use(express.static("public"));

// API endpoint for timestamp
app.get("/api/:date?", (req, res) => {
  let dateString = req.params.date;
  let date;

  // If no date provided, use current date
  if (!dateString) {
    date = new Date();
  } else {
    // Check if dateString is Unix timestamp (all numbers)
    if (/^\d+$/.test(dateString)) {
      date = new Date(parseInt(dateString));
    } else {
      date = new Date(dateString);
    }
  }

  // Check if date is valid
  if (date.toString() === "Invalid Date") {
    res.json({ error: "Invalid Date" });
    return;
  }

  // Return both unix and utc timestamps
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString(),
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
