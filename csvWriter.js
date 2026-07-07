/**
 * csvWriter.js
 *
 * CSV helper using csv-writer.
 * Supports:
 * - Creating CSV
 * - Appending rows
 * - Writing headers automatically
 */

const fs = require("fs");
const path = require("path");
const { createObjectCsvWriter } = require("csv-writer");

class CsvWriter {

    constructor(filePath, headers) {

        this.filePath = filePath;
        this.headers = headers;

        const dir = path.dirname(filePath);

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        this.writer = createObjectCsvWriter({
            path: filePath,
            header: headers,
            append: false
        });

        this.headerWritten = false;
    }

    async write(records) {

        if (!Array.isArray(records)) {
            records = [records];
        }

        if (!this.headerWritten) {

            await this.writer.writeRecords(records);

            this.headerWritten = true;

            this.writer = createObjectCsvWriter({
                path: this.filePath,
                header: this.headers,
                append: true
            });

        } else {

            await this.writer.writeRecords(records);

        }

    }

}

module.exports = CsvWriter;