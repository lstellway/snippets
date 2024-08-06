/**
 * Claritas integration
 */
function embedPixelImage(additionalOptions) {
    // Build the URL
    var options = Object.assign({ ppt: "xxxxx" }, additionalOptions);
    var params = new URLSearchParams(options);
    var url = "https://trkn.us/pixel/conv/?" + params.toString();

    var element = document.createElement("img");
    element.setAttribute("src", url);
    element.style.display = "none";
    element.setAttribute("width", "1");
    element.setAttribute("height", "1");
    document.body.appendChild(element);
}

/**
 * Extract the titles of all applied discount codes
 * @param discountApplications DiscountApplication[]
 * @returns String
 */
function commaSeparatedDiscountTitles(discountApplications) {
    return discountApplications
        .map(function (discountApplications) {
            return discountApplications.title;
        })
        .join(",");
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
        g: "order_confirmation",
        gid: "xxxxx",
        rev: checkout.totalPrice.amount,
        // discountcode
        cv1: commaSeparatedDiscountTitles(checkout.discountApplications || []),
        // orderid
        cv2: checkout.order.id,
        // productid
        cv3: productSkus,
        // customervisit
        cv4: "",
        ord: event.id,
    });
});

// @see https://shopify.dev/docs/api/web-pixels-api/standard-events/cart_viewed
analytics.subscribe("cart_viewed", (event) => {
    embedPixelImage({
        g: "my_bag",
        gid: "xxxxx",
        ord: event.id,
    });
});

// @see https://shopify.dev/docs/api/web-pixels-api/standard-events/page_viewed
analytics.subscribe("page_viewed", (event) => {
    var location = event.context.window.location;

    // Home page
    if (location.pathname === "/") {
        embedPixelImage({
            g: "homepage_visit",
            gid: "xxxxx",
            ord: event.id,
        });
    }
});

// @see https://shopify.dev/docs/api/web-pixels-api/standard-events/collection_viewed
analytics.subscribe("collection_viewed", (event) => {
    var location = event.context.window.location;

    switch (location.pathname) {
        case "/collections/example": {
            embedPixelImage({
                g: "example_collection_page_visit",
                gid: "xxxxx",
                ord: event.id,
            });
            break;
        }
    }
});

analytics.subscribe("product_viewed", (event) => {
    var productVariant = event.data.productVariant || {};

    switch (productVariant.product.url) {
        // The Works
        case "/products/example-product": {
            embedPixelImage({
                g: "example_product_page_visit",
                gid: "xxxxxx",
                ord: event.id,
            });
            break;
        }
    }
});
