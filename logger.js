/**
 * logger.js
 *
 * Simple console logger.
 */

class Logger {

    line() {
        console.log("------------------------------------------------------------");
    }

    info(message) {
        console.log(`ℹ️  ${message}`);
    }

    success(message) {
        console.log(`✅ ${message}`);
    }

    warning(message) {
        console.log(`⚠️  ${message}`);
    }

    error(message) {
        console.log(`❌ ${message}`);
    }

    heading(title) {

        console.log("");
        this.line();
        console.log(title);
        this.line();

    }

    progress(current, total) {

        const percent = ((current / total) * 100).toFixed(1);

        console.log(
            `[${current}/${total}] ${percent}%`
        );

    }

}

module.exports = new Logger();