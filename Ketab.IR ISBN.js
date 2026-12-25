{
	"translatorID": "1cf87a91-9e12-4cf2-9949-e13f648c42b2",
	"label": "Ketab.IR ISBN",
	"creator": "MohammadAmin HosseinZadeh Shahabi ",
	"target": "",
	"minVersion": "5.0",
	"maxVersion": "",
	"priority": 100,
	"inRepository": true,
	"translatorType": 8,
	"lastUpdated": "2026-12-25 15:59:19"
}


function normalizeISBN(value) {
    return (value || "")
        .replace(/[۰-۹]/g, function(d) {
            return "۰۱۲۳۴۵۶۷۸۹".indexOf(d);
        })
        .replace(/[٠-٩]/g, function(d) {
            return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
        })
        .replace(/[^0-9Xx]/g, "")
        .toUpperCase();
}

function detectSearch(item) {
    if (Array.isArray(item)) {
        return item.some(function(entry) {
            return !!normalizeISBN(entry.ISBN);
        });
    }

    return !!(item && normalizeISBN(item.ISBN));
}

async function doSearch(item) {
    var isbn = normalizeISBN(item.ISBN);

    if (!isbn) {
        Zotero.debug("Ketab.ir: No ISBN provided.");
        return;
    }

    var headers = {
        "Accept": "application/json, text/plain, */*",
        "Origin": "https://search.ketab.ir",
        "Referer": "https://search.ketab.ir/"
    };

    try {
        Zotero.debug("Ketab.ir: Searching ISBN " + isbn);

        var searchURL =
            "https://gateway.ketab.ir/search/api/publications/search" +
            "?Term=" + encodeURIComponent(isbn) +
            "&Sort=1&PageNumber=1&PageSize=100";

        var searchData = await requestJSON(searchURL, {
            headers: headers
        });

        var results = (
            searchData &&
            searchData.pagedPublications &&
            searchData.pagedPublications.items
        ) || [];

        Zotero.debug(
            "Ketab.ir: Search results: " + results.length
        );

        for (var i = 0; i < results.length; i++) {
            var result = results[i];

            var detailURL =
                "https://gateway.ketab.ir/search/api/publications/get-publication-detail-for-client?id=" +
                encodeURIComponent(result.id);

            var detail = await requestJSON(detailURL, {
                headers: headers
            });

            var versions = detail.printVersions || [];

            Zotero.debug(
                "Ketab.ir: Checking " + detail.title
            );

            var version = versions.find(function(v) {
                return normalizeISBN(v.isbn) === isbn;
            });

            if (!version) {
                continue;
            }

            Zotero.debug("Ketab.ir: Exact ISBN match found.");

            var newItem = new Zotero.Item("book");

            newItem.title = detail.title || result.title || "";
            newItem.publisher = detail.publisherTitle || "";
            newItem.ISBN = version.isbn || isbn;

            newItem.date = version.issueYear
                ? String(version.issueYear)
                : "";

            newItem.edition = version.printVersion
                ? String(version.printVersion)
                : "";

            newItem.numPages = version.pageCount
                ? String(version.pageCount)
                : "";

            newItem.place = detail.issuePlaceTitle || "";
            newItem.language = detail.language || "";
            newItem.libraryCatalog = "خانه کتاب و ادبیات ایران";
            newItem.url = "https://search.ketab.ir/";

            var authors = version.authors || detail.authors || [];

            for (var j = 0; j < authors.length; j++) {
                var author = authors[j];

                newItem.creators.push({
                    firstName: author.authorFirstName || "",
                    lastName: author.authorLastName || "",
                    creatorType: "author"
                });
            }

            var extra = [];

            if (version.sizeType) {
                extra.push("قطع: " + version.sizeType);
            }

            if (version.coverType) {
                extra.push("نوع جلد: " + version.coverType);
            }

            newItem.extra = extra.join("\n");

            newItem.complete();
            return;
        }

        Zotero.debug(
            "Ketab.ir: No exact ISBN match found."
        );

    } catch (error) {
        Zotero.debug("Ketab.ir ERROR: " + error);
    }
}

/** BEGIN TEST CASES **/
var testCases = [
]
/** END TEST CASES **/
