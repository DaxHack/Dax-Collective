// src/config/shop.js
// Single source of truth for the God's Vessel storefront wiring.
//
// SHOP_LIVE is the only switch. Leave it false until ALL of these are true:
//   1. Shopify Payments is fully set up and a real checkout can be completed.
//   2. The store password has been removed (owner approval required).
//   3. The YHWH Washed Tee is set to Active and the signed-out product-to-checkout
//      path has been verified end to end.
// While it is false the site never presents the tee as purchasable: it shows real
// photography with an honest "opening soon" call to action instead.

export const SHOP_LIVE = false;

export const SHOPIFY_STORE = 'https://e23peu-fk.myshopify.com';

// Verified 2026-12-04 against Shopify admin product 10396204859478:
// 12 variants, $42.00 S-XL / $46.00 2XL / $49.00 3XL, status draft.
export const YHWH_TEE = {
  name: 'YHWH Washed Tee',
  collection: 'Names of God',
  handle:
    'yhwh-shirt-names-of-god-tee-exodus-3-14-christian-t-shirt-faith-apparel',
  shopifyProductId: '10396204859478',
  priceFrom: 42,
  priceTo: 49,
  colors: ['Faded Cream', 'Faded Black'],
  sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
  scripture: 'Exodus 3:14',
  images: {
    backFadedCream: '/images/gods-vessel/merch/yhwh-back-faded-cream.jpg',
    backFadedBlack: '/images/gods-vessel/merch/yhwh-back-faded-black.jpg',
    frontFadedCream: '/images/gods-vessel/merch/yhwh-front-faded-cream.jpg',
    frontFadedBlack: '/images/gods-vessel/merch/yhwh-front-faded-black.jpg',
    modelFadedCream: '/images/gods-vessel/merch/yhwh-model-faded-cream.jpg',
    modelFadedBlack: '/images/gods-vessel/merch/yhwh-model-faded-black.jpg',
  },
};

export const productUrl = (handle) => `${SHOPIFY_STORE}/products/${handle}`;

// Returns the live product URL, or null while the shop is not open.
export const liveProductUrl = () => (SHOP_LIVE ? productUrl(YHWH_TEE.handle) : null);
