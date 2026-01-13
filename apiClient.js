const axios = require("axios");

const apiClient = axios.create({
  baseURL: "https://uselessfacts.jsph.pl/api/v2/facts",
  headers: { Accept: "application/json" },
  params: { language: "en" },
  timeout: 5000,
});

module.exports = apiClient;
