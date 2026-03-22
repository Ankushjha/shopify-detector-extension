if (isShopifyStore) {
  const banner = document.createElement("div");
  banner.id = "shopify-detector-banner";
  banner.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background: lightgreen;
    color: #000;
    text-align: center;
    padding: 10px 0;
    font-size: 16px;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
`;

  banner.innerHTML = `
  <span>Built with Shopify! ❤️</span>
 
  <span id="closebtn" title="Close" style="
    position: absolute;
    right: 16px;
    cursor: pointer;
    font-size: 16px;
    opacity: 0.8;
  ">✕</span>
`;

  document.body.prepend(banner);

  const closeBanner = document.getElementById("closebtn");
  closeBanner.addEventListener("click", () => {
    banner.remove();
  });
}
