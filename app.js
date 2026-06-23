// Import the express module
const express = require("express");

// Initialize the express application
const app = express();

// Define the port number
const PORT = 3000;

// Middleware to parse incoming JSON payloads (optional but recommended)
app.use(express.json());

// Define a basic route for the homepage
app.get("/", (req, res) => {
  res.send("Hello, World! Your Express server is working.");
});

// Start the server and listen on the defined port
app.listen(PORT, () => {
  console.log(`Server is running smoothly on http://localhost:${PORT}`);
});
