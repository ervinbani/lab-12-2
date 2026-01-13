const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/fun-fact", async (req, res) => {
  try {
    const response = await axios.get(
      "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en"
    );
    const factText = response && response.data && response.data.text;

    if (!factText) {
      return res.status(500).json({ error: "Could not fetch fun fact" });
    }

    return res.json({ fact: factText });
  } catch (error) {
    console.error(
      "Error fetching fun fact:",
      error && error.message ? error.message : error
    );
    return res.status(500).json({ error: "Could not fetch fun fact" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
