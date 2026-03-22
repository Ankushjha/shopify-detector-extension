chrome.runtime.onMessage.addListener((message, sender) => {
    const tabId = sender.tab.id;

    if(message.isShopifyStore) {
        chrome.action.setIcon({
        tabId: tabId,
        path: "icons/shopify.png"
        });

        chrome.action.setTitle({
        tabId: tabId,
        title: "Built with Shopify!"
    });
    } else {
        chrome.action.setIcon({
            tabId: tabId,
            path: "icons/default.png"
        });

        chrome.action.setTitle({
            tabId: tabId,
            title: "Not built with Shopify"
        });
    }

}
);
