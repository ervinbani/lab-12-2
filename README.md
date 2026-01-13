# The Daily Grind — Fun Fact Service

Small Express service that returns a random "fun fact" by proxying the Useless Facts API.

**Files:**

- [server.js](server.js) : Express app and route `/api/fun-fact`.
- [apiClient.js](apiClient.js) : Axios client configured for the Useless Facts API.
- [package.json](package.json) : Dependencies and `start` script.

**Install**

```bash
npm install
```

**Run**

```bash
npm start
# or
node server.js
```

By default the server listens on the `PORT` environment variable or `3001`.

**Endpoint**

- GET `/api/fun-fact` — returns JSON with a single field `fact`:

```json
{ "fact": "A standard deck of cards is a calendar..." }
```

**Test**

From a UNIX-like shell:

```bash
curl http://localhost:3001/api/fun-fact
```

From PowerShell:

```powershell
Invoke-RestMethod -Uri 'http://localhost:3001/api/fun-fact' | ConvertTo-Json -Compress
```

**Notes**

- `apiClient.js` centralizes the Axios config (baseURL, Accept header, language param).
- `server.js` keeps only Express route logic and calls `apiClient.get('/random')`.
- The external API supports `?language=en` and `?language=de`.

If you'd like, I can restart the server and run the endpoint test now.

## Reflection Questions

- **Why re-format the data from the Useless Facts API before sending it to your client?**

  - Simplicity: clients receive a small, predictable payload (`{ "fact": "..." }`).
  - Decoupling: hides upstream schema changes so you can swap providers without breaking clients.
  - Security & privacy: avoids exposing unnecessary upstream metadata.
  - Bandwidth and performance: smaller responses are faster to transfer and parse.

- **Why send a generic error message instead of the raw axios error object?**

  - Security: prevents leaking implementation details, URLs, or stack traces.
  - Consistency: gives a stable error contract for clients to handle.
  - Debugging: full error details stay in server logs for developers only.

- **How to get a fact in a different language (e.g., `?language=de`)?**

  - Accept a `language` query parameter from the client and validate it (e.g., allow `en` and `de`).
  - Forward the parameter to the external API when calling `/random`, for example:

    - `const language = req.query.language || 'en';`
    - `const response = await apiClient.get('/random', { params: { language } });`

  - Return a 400 error for unsupported languages and document supported values in the README.
