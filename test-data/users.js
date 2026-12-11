/**
 * ============================================================
 *  Test data: the pretend USER and their DELIVERY address
 * ============================================================
 *  Tests type these values into the app.
 *  Want to try a different name or country? Change it here.
 */
module.exports = {
  // Used on the Home screen form
  validUser: {
    name: 'Rafiul',
    email: 'rafiul@test.com',
    phone: '01700000000',
    country: 'India',                   // must match a country in the app's dropdown
    gender: 'Male',                     // 'Male' or 'Female'
    interests: ['Electronics', 'Books'], // any of: Electronics, Fashion, Books, Sports
  },

  // Used on the Checkout screen
  delivery: {
    address: 'House 12, Road 5, Gulshan',
    city: 'Dhaka',
  },
};
