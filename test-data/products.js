/**
 * ============================================================
 *  Test data: PRODUCTS and COUPONS
 * ============================================================
 *  This is a copy of what the app sells. Tests use it so that
 *  names and prices are written in ONE place only.
 *  If the app changes a price, update it here — every test
 *  picks up the new value automatically.
 *
 *  id    = position in the product list (1 = first product)
 *  name  = exactly as shown in the app
 *  price = in dollars
 */
module.exports = {
  HEADPHONES:    { id: 1, name: 'Wireless Headphones', price: 79.99 },
  SMART_WATCH:   { id: 2, name: 'Smart Watch',         price: 129.0 },
  RUNNING_SHOES: { id: 3, name: 'Running Shoes',       price: 59.5 },
  BACKPACK:      { id: 4, name: 'Backpack Pro',        price: 45.0 },
  SPEAKER:       { id: 5, name: 'Bluetooth Speaker',   price: 39.99 },
  SUNGLASSES:    { id: 6, name: 'Sunglasses Classic',  price: 24.99 },
  MOUSE:         { id: 7, name: 'Gaming Mouse',        price: 34.5 },
  COFFEE_MAKER:  { id: 8, name: 'Coffee Maker',        price: 89.0 },
};

// Coupon code → percent discount
module.exports.COUPONS = {
  QA20: 20,
  RAHUL10: 10,
};
