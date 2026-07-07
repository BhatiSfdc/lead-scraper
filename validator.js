/**
 * validator.js
 *
 * Validates the application configuration before the scraper starts.
 */

const logger = require("./logger");

class Validator {

    validate(config) {

        const errors = [];

        if (!config.api.baseURL) {
            errors.push("API Base URL is missing.");
        }

        if (!config.api.endpoint) {
            errors.push("API Endpoint is missing.");
        }

        if (!config.api.method) {
            errors.push("API Method is missing.");
        }

        if (!config.paths.csvFile) {
            errors.push("CSV output path is missing.");
        }

        if (!config.paths.checkpointFile) {
            errors.push("Checkpoint file path is missing.");
        }

        if (!config.api.pageParameter) {
            errors.push("Page parameter is missing.");
        }

        if (!config.api.pageSizeParameter) {
            errors.push("Page size parameter is missing.");
        }

        if (!config.api.pageSize || config.api.pageSize <= 0) {
            errors.push("Page size must be greater than zero.");
        }

        if (errors.length > 0) {

            logger.line();
            logger.error("Configuration validation failed");
            logger.line();

            errors.forEach(error => {
                logger.error(error);
            });

            process.exit(1);

        }

        logger.success("Configuration validated");

    }

}

module.exports = new Validator();