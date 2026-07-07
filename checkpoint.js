/**
 * checkpoint.js
 *
 * Save and restore scraper progress.
 */

const fs = require("fs");
const path = require("path");

class Checkpoint {

    constructor(file) {
        this.file = file;

        const dir = path.dirname(file);

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }

    exists() {
        return fs.existsSync(this.file);
    }

    load() {

        if (!this.exists()) {
            return {
                page: 0
            };
        }

        return JSON.parse(
            fs.readFileSync(this.file, "utf8")
        );
    }

    save(page) {

        fs.writeFileSync(
            this.file,
            JSON.stringify(
                {
                    page,
                    updatedAt: new Date().toISOString()
                },
                null,
                2
            )
        );

    }

    clear() {

        if (this.exists()) {
            fs.unlinkSync(this.file);
        }

    }

}

module.exports = Checkpoint;