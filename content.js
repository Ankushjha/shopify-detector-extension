const isShopifyStore = window.Shopify !== undefined || document.cookie.includes('shopify') || document.cookie.includes("_shopify");

chrome.runtime.sendMessage({ isShopifyStore: isShopifyStore});

