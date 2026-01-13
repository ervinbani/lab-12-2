const express = require("express");
const apiClient = require("./apiClient");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3001;

app.get("/api/fun-fact", async (req, res) => {
  try {
    const response = await apiClient.get("/random");
    return res.json({ fact: response.data.text });
  } catch (error) {
    console.error(
      "Error fetching fun fact:",
      error && error.message ? error.message : error
    );
    return res.status(500).json({ error: "Could not fetch fun fact" });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
