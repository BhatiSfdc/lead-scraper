/**
 * apiClient.js
 *
 * Generic JSON API client with:
 * - Axios
 * - Automatic retries
 * - Timeout support
 * - POST requests
 */

const axios = require("axios");

class ApiClient {
    constructor(options = {}) {
        this.client = axios.create({
            baseURL: options.baseURL,
            timeout: options.timeout || 30000,
            headers: options.headers || {}
        });

        this.maxRetries = options.maxRetries || 3;
        this.retryDelay = options.retryDelay || 2000;
    }

    async sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async post(url, body) {
        let lastError;

        for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
            try {
                const response = await this.client.post(url, body);

                return response.data;

            } catch (error) {
                lastError = error;

                console.log(
    `Request failed (${attempt}/${this.maxRetries}): ${error.message}`
);

                if (attempt < this.maxRetries) {
                    await this.sleep(this.retryDelay);
                }
            }
        }

        throw lastError;
    }

    async get(url, params = {}) {
        let lastError;

        for (let attempt = 1; attempt <= this.maxRetries; attempt++) {

            try {

                const response = await this.client.get(url, {
                    params
                });

                return response.data;

            } catch (error) {

                lastError = error;

                console.log(
    `Request failed (${attempt}/${this.maxRetries}): ${error.message}`
);

                if (attempt < this.maxRetries) {
                    await this.sleep(this.retryDelay);
                }
            }
        }

        throw lastError;
    }
}

module.exports = ApiClient;