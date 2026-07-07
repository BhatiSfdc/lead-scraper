/**
 * config.js
 *
 * Generic configuration for the Lead Scraper Framework.
 */

require("dotenv").config();

const path = require("path");

module.exports = {

    app: {
        name: process.env.APP_NAME,
        version: process.env.APP_VERSION
    },

    api: {

        baseURL: process.env.API_BASE_URL,

        endpoint: process.env.API_ENDPOINT,

        method: process.env.API_METHOD,

        headers: {},

        pageSize: Number(process.env.PAGE_SIZE),

        pageParameter: process.env.PAGE_PARAMETER,

        pageSizeParameter: process.env.PAGE_SIZE_PARAMETER

    },

    scraper: {

        maxRetries: Number(process.env.MAX_RETRIES),

        retryDelayMs: Number(process.env.RETRY_DELAY),

        requestTimeoutMs: Number(process.env.REQUEST_TIMEOUT),

        checkpointEveryPage: true

    },

    paths: {

        outputDir: path.join(__dirname, "output"),

        csvFile: path.join(__dirname, process.env.OUTPUT_FILE),

        checkpointDir: path.join(__dirname, "checkpoints"),

        checkpointFile: path.join(__dirname, process.env.CHECKPOINT_FILE)

    },

    csvHeaders: [
        { id: "id", title: "ID" },
        { id: "name", title: "Name" },
        { id: "description", title: "Description" },
        { id: "website", title: "Website" },
        { id: "city", title: "City" },
        { id: "state", title: "State" },
        { id: "country", title: "Country" },
        { id: "createdAt", title: "Created At" },
        { id: "updatedAt", title: "Updated At" }
    ]

};