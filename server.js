const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

// Story array
const story = [
  "🌌 You awaken under a sky painted with stars.",
  "A mysterious path stretches ahead, illuminated by fireflies.",
  "You hear the distant roar of a waterfall and rustle of leaves.",
  "To your left, a glowing cave; to your right, a sparkling river.",
  "Your heart races as you choose: left toward the cave, or right along the river?",
  "You bravely step forward, the world alive with magic and mystery.",
  "A forest spirit appears, guiding you safely through the enchanted forest.",
  "✨ Congratulations! You completed the adventure and discovered the secrets of the night. ✨"
];

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Serve story JSON
app.get("/story", (req, res) => {
  res.json(story);
});

// Start server
app.listen(port, () => {
  console.log(`Game running at http://localhost:${port}`);
});
