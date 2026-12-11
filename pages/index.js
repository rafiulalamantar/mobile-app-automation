/**
 * One place to import all pages from.
 * Instead of 5 separate "require" lines, other files can write:
 *   const { HomePage, CartPage } = require('../pages');
 */
const { BasePage } = require('./BasePage');
const { HomePage } = require('./HomePage');
const { ProductsPage } = require('./ProductsPage');
const { CartPage } = require('./CartPage');
const { CheckoutPage } = require('./CheckoutPage');
const { ConfirmationPage } = require('./ConfirmationPage');

module.exports = { BasePage, HomePage, ProductsPage, CartPage, CheckoutPage, ConfirmationPage };
