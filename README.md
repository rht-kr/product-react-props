# TechGear — Product React Props Showcase

An interactive **React 19 + Vite** tech storefront showcasing reusable `<Product />` components driven by **array props**, live filtering, sorting, cart state, and a live **Props Inspector**.

## Live Demo

- **Live:** https://rht-kr.github.io/product-react-props/
- **Portfolio:** https://professional-portfolio-one-mauve.vercel.app

## Features

- **Array Props Architecture:** 40 curated products across **6 categories** (Mobile, Laptop, Tablet, Computer, Audio, Wearables) and **23 major brands** (Apple, Samsung, OnePlus, Google, Xiaomi, Nothing, Vivo, Oppo, Realme, Motorola, iQOO, POCO, Dell, HP, Lenovo, ASUS, Acer, Sony, Bose, JBL, Sennheiser, Garmin, Noise) rendered with semantic lists and stable React `key` props
- **Category, Brand & Search Filters + Sorting:** Filter by category with live item counts, filter by company/brand dynamically, search titles/brands/feature props, and sort by Price, Rating, or Discount
- **Interactive Cart Drawer:** Add items, update quantities with inline steppers, see live INR (`₹`) subtotal & savings, clear cart, or test demo checkout
- **Live Props Inspector:** Click **Inspect Props** on any card to view the exact JSON props object passed into `<Product {...item} />`
- **Add Custom Product Modal:** Create a new product card live with comma-separated `features` and `specs` array props
- **Responsive Glassmorphic UI:** Custom inline SVG product illustrations with zero external image dependencies

## Run Locally

```bash
npm install
npm run dev
npm run lint
npm run build
```
