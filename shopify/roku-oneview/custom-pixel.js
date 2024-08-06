/**
 * Roku OneView pixel integration
 */
function embedPixelImage(additionalOptions) {
    // Build the URL
    var options = Object.assign({}, additionalOptions);
    var params = new URLSearchParams(options);
    var url = "https://tags.w55c.net/rs?" + params.toString();

    var element = document.createElement("img");
    element.setAttribute("src", url);
    element.style.display = "none";
    element.setAttribute("width", "1");
    element.setAttribute("height", "1");
    document.body.appendChild(element);
}

/**
 * Subscribe to events
 */
// @see https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
analytics.subscribe("checkout_completed", (event) => {
    var checkout = event.data.checkout || {};

    const productSkus = (checkout.lineItems || [])
        .map(function (item) {
            return item.variant.sku;
        })
        .join(",");

    embedPixelImage({
        id: "xxxxxxxxxxxxxxx",
        t: "checkout",
        // Transaction ID
        tx: checkout.order.id,
        // Product SKUs
        sku: productSkus,
        price: checkout.totalPrice.amount,
        referrer_url: event.context.document.referrer,
    });
});

// @see https://shopify.dev/docs/api/web-pixels-api/standard-events/page_viewed
analytics.subscribe("page_viewed", (event) => {
    var location = event.context.window.location;

    // Home page
    if (location.pathname === "/") {
        embedPixelImage({
            id: "xxxxxxxxxxxxxxx",
            t: "homepage",
        });
    }
});
