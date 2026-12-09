NEXT CAST GEAR WEBSITE

ZIP contains the site files at the root. Upload/replace these files in Netlify.
Homepage: index.html
Separate cart: checkout.html
Product detail template: product.html?item=product-id

Homepage has no cart list at the bottom. The header Go to Cart link opens checkout.html. Cart persists across pages in browser localStorage.

Add product images by replacing the "Product photo coming soon" placeholders in index.html/product.js.

Products and prices are in script.js.

PAYPAL SANDBOX:
In checkout.js, replace PASTE_YOUR_PAYPAL_SANDBOX_CLIENT_ID_HERE with your PayPal Sandbox Client ID. Do not put a PayPal Secret/private key in front-end code. This is a client-side Sandbox demo only, not secure live payment processing. A real store needs server-side order creation/capture and order verification.
