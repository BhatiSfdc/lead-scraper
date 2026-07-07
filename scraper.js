/**
 * scraper.js
 *
 * Generic API Pagination Framework
 */

const config = require("./config");
const validator = require("./validator");
const ApiClient = require("./apiClient");
const CsvWriter = require("./csvWriter");
const Checkpoint = require("./checkpoint");
const Mapper = require("./mapper");
const logger = require("./logger");

const api = new ApiClient({
    baseURL: config.api.baseURL,
    timeout: config.scraper.requestTimeoutMs,
    maxRetries: config.scraper.maxRetries,
    retryDelay: config.scraper.retryDelayMs,
    headers: config.api.headers
});

const csv = new CsvWriter(
    config.paths.csvFile,
    config.csvHeaders
);

const checkpoint = new Checkpoint(
    config.paths.checkpointFile
);

function formatTime(seconds) {

    seconds = Math.max(0, Math.floor(seconds));

    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    return [
        h.toString().padStart(2, "0"),
        m.toString().padStart(2, "0"),
        s.toString().padStart(2, "0")
    ].join(":");

}

async function fetchPage(page) {

    const params = {};

    params[config.api.pageParameter] = page;
    params[config.api.pageSizeParameter] = config.api.pageSize;

    const response = await api.get(
        config.api.endpoint,
        params
    );

    return Array.isArray(response)
        ? response
        : response.results || [];

}

async function main() {

    logger.heading(
    `${config.app.name} v${config.app.version}`
);

validator.validate(config);

    let page = checkpoint.load().page || 1;

    let exported = 0;

    const started = Date.now();

    while (true) {

        logger.info(`Fetching page ${page}...`);

        const records = await fetchPage(page);

        if (!records.length) {

            logger.info("No more records.");

            break;

        }

        const mapped = Mapper.mapMany(records);

        await csv.write(mapped);

        exported += mapped.length;

        checkpoint.save(page);

        const elapsed =
            (Date.now() - started) / 1000;

        logger.info(
            `Exported: ${exported}`
        );

        logger.info(
            `Elapsed: ${formatTime(elapsed)}`
        );

        console.log("");

        page++;

    }

    checkpoint.clear();

    logger.success(
        `Finished. Total exported: ${exported}`
    );

    logger.info(
        `CSV saved to: ${config.paths.csvFile}`
    );

}

main().catch(error => {

    logger.error(error.message);

    process.exit(1);

});