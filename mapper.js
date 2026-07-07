/**
 * mapper.js
 *
 * Generic record mapper.
 *
 * Converts an API record into the structure expected
 * by config.csvHeaders.
 */

class Mapper {

    map(record) {

        return {

            name: record.name ?? "",

            ein: record.ein ?? "",

            charityId: record.charityId ?? "",

            slug: record.slug ?? "",

            goFundMeUrl: record.goFundMeUrl ?? "",

            website: record.website ?? "",

            description: record.description ?? "",

            slogan: record.slogan ?? "",

            addressLine1: record.addressLine1 ?? "",

            addressLine2: record.addressLine2 ?? "",

            city: record.city ?? "",

            state: record.state ?? "",

            postalCode: record.postalCode ?? "",

            country: record.country ?? "",

            latitude: record.latitude ?? "",

            longitude: record.longitude ?? "",

            missionArea: record.missionArea ?? "",

            categories: Array.isArray(record.categories)
                ? record.categories.join(", ")
                : (record.categories ?? ""),

            subcategories: Array.isArray(record.subcategories)
                ? record.subcategories.join(", ")
                : (record.subcategories ?? ""),

            keywords: Array.isArray(record.keywords)
                ? record.keywords.join(", ")
                : (record.keywords ?? ""),

            campaignCount: record.campaignCount ?? 0,

            donationCount: record.donationCount ?? 0,

            donationValue: record.donationValue ?? 0,

            claimed: record.claimed ?? false,

            registrationDate: record.registrationDate ?? "",

            lastModified: record.lastModified ?? ""

        };

    }

    mapMany(records = []) {

        return records.map(record => this.map(record));

    }

}

module.exports = new Mapper();