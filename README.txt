NEXT CAST GEAR — PRODUCT DETAILS + INVENTORY UPDATE

Files:
- index.html
- script.js
- styles.css

Install:
1. Replace the three matching files in your Netlify website project with these files.
2. Deploy the updated site to Netlify.
3. Open Admin in the footer and enter 889262.
4. Enter your current stock quantities. Stock is saved in the browser/device where you edit it.

Important:
This version is a front-end preview. Inventory is stored in that browser only (localStorage), so it does not sync between browsers/devices and it is not a secure live inventory system. The admin code is client-side and visible in the website source. Do not use this for private customer/order data. A backend is needed for shared, protected inventory and order-based stock deductions.

Product photo areas are placeholders for now. Photos can be added to the product data and detail view in a later update.

CHECKOUT PAGE UPDATE:
- checkout.html is a separate checkout page.
- Cart contents persist in this browser using localStorage.
- checkout.js displays the cart and shipping form.
- PayPal is not live yet. A secure server must create/capture PayPal orders and validate prices/stock; do not put a PayPal client secret in website JavaScript.
- A parent/guardian should manage the PayPal business account and credentials. Use PayPal sandbox first.
