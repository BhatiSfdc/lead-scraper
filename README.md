# Lead Scraper

A reusable Node.js framework for exporting data from paginated JSON APIs.

---

## Features

- Generic JSON API client
- Automatic retries
- CSV export
- Resume from checkpoints
- Progress tracking
- ETA calculation
- Modular architecture
- Easy to extend

---

## Project Structure

```text
lead-scraper/
│
├── package.json
├── config.js
├── apiClient.js
├── csvWriter.js
├── checkpoint.js
├── mapper.js
├── logger.js
├── scraper.js
│
├── output/
├── checkpoints/
└── README.md
```

---

## Installation

Install dependencies:

```bash
npm install
```

---

## Run

```bash
node scraper.js
```

or

```bash
npm start
```

---

## Output

CSV files are written to:

```text
output/
```

---

## Resume Support

If the scraper stops unexpectedly, progress is saved in:

```text
checkpoints/page.json
```

Running the scraper again resumes from the last completed page.

---

## Configuration

Update `config.js` to configure:

- API endpoint
- Authentication headers
- Page size
- Retry settings
- Output paths
- CSV columns

---

## Mapper

The mapper converts API responses into the structure expected by the CSV writer.

Modify only `mapper.js` when adapting the framework to a different API.

---

## API Client

`apiClient.js` provides:

- GET requests
- POST requests
- Retry logic
- Request timeout
- Automatic delay between retries

---

## Logger

`logger.js` provides:

- Informational messages
- Progress updates
- Success messages
- Warnings
- Errors

---

## CSV Writer

`csvWriter.js` handles:

- CSV creation
- Header writing
- Appending records

---

## Checkpoints

`checkpoint.js` stores progress so long-running jobs can continue after interruption.

---

## Extending the Framework

To support another API:

1. Update the endpoint in `config.js`
2. Modify the request in `scraper.js`
3. Update the field mapping in `mapper.js`

The remaining project structure can stay the same.