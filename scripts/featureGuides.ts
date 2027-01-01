// Each guide answers one seller task. Keep long-form content out of the homepage bundle.
export const featureGuides = [
  {
    slug: "quantity-step-ordering",
    title: "Sell in multiples with quantity steps and MOQ",
    image: "mugs",
    description:
      "Build an online store that takes orders in packs of 6, 12 or any selling increment. Set a minimum order quantity and control how many units buyers add at a time.",
    steps: [
      [
        "How do I set a step-up order quantity?",
        "Open the product, select the selling catalogue and set Qty step to the number of units in a pack. For cups packed six to a carton, enter 6. If a customer needs 18 cups, they can choose three cartons without typing a special request.",
      ],
      [
        "When should I also set a minimum?",
        "A quantity increment controls the gap between valid quantities. MOQ controls the smallest order for that item. For a two-carton minimum, use MOQ 12 and step 6. Buyers can order 12, 18 or 24 cups. An order of 13 would split a carton.",
      ],
      [
        "Check the price buyers see",
        "If each cup costs ₹50 and the price is per piece, 12 cups cost ₹600 before other charges. If you list a whole carton as one product instead, use a step of 1 carton. Test the first two quantities on your buyer link before sharing it.",
      ],
      [
        "Can different sizes have different pack rules?",
        "Yes. In variant details, choose the catalogue and adjust the combination’s step and minimum. Use slab pricing separately when larger orders also qualify for a different unit price.",
      ],
    ],
  },
  {
    slug: "industry-product-fields",
    title: "Choose product fields for your industry",
    image: "tools",
    description:
      "Build a catalogue around the questions your buyers ask. Choose an industry template or create custom labels and units.",
    steps: [
      [
        "Choose a starting template",
        "During setup, pick the closest industry. A tool shop can start with Hardware, Tools & Industrial and keep specification, material and warranty. For a mixed shop, choose Others and define only the fields your items share.",
      ],
      [
        "Make measurements comparable",
        "Open Settings and choose Product Fields. For a drill bit, label the diameter in mm and the selling unit per box. Keep the number of bits in a separate field so a buyer can distinguish pack size from dimensions.",
      ],
      [
        "Check each sharing format",
        "Keep short details on the image, then include longer specifications in the PDF, order link or store. Save and render updated cards before sending them.",
      ],
    ],
  },
  {
    slug: "currency-settings",
    title: "Set a selling currency for your catalogue",
    image: "spices",
    description:
      "Choose a default currency, add a custom symbol and check how prices appear in your CatShare store.",
    steps: [
      [
        "Start with your usual selling currency",
        "Open Settings and choose Currency. Select INR for rupee prices or another supported currency. For a custom currency, enter its code and symbol and review the preview.",
      ],
      [
        "Check existing prices",
        "Open an item with a known price and check its individual currency. Changing a symbol is not a foreign exchange calculation. Enter the amount you intend to charge in that currency.",
      ],
      [
        "Review the storefront",
        "Check Default Currency under Store Settings and compare a product card with checkout. For a ₹250 bag of spices, confirm that two bags show ₹500 before fees or discounts.",
      ],
    ],
  },
  {
    slug: "product-listings",
    title: "Create product listings from photos",
    image: "audio",
    description:
      "Turn product photos into listings with searchable names, galleries, buyer descriptions and private seller notes.",
    steps: [
      [
        "Give each model a distinct name",
        "Start with one product. A name like “A12 wireless headphones” helps you find a specific model later. Use the subtitle for a detail buyers compare, such as battery life.",
      ],
      [
        "Separate customer details from internal notes",
        "Put compatibility and box contents in the store description. Keep supplier references in Private Notes. Preview the listing to make sure customers can find the information they need.",
      ],
      [
        "Reuse a similar listing safely",
        "Duplicate a product for a different model, replace its primary image and review price, category and availability. For choices of the same model, consider a variant instead.",
      ],
    ],
  },
  {
    slug: "product-change-history",
    title: "Check the edit history of a product",
    image: "stationery",
    description:
      "Find out what changed on a specific CatShare product, including price edits, variant updates and bulk changes.",
    steps: [
      [
        "Find the product first",
        "Search Products for the model name and open its History option. If a notebook pack now shows ₹299 instead of ₹249, look for the entry recorded near the time you noticed the change.",
      ],
      [
        "Compare before and after",
        "Check the affected catalogue and whether it was a product, variant or bulk edit. Read the old and new values. To correct a price, edit the listing and save the intended amount. Deleting a history entry does not undo the edit.",
      ],
      [
        "Looking for a missing item?",
        "Search Shelf if the product was removed from sale. Restore it there. If the item is still listed but its available units changed, check Warehouse history for movements and order deductions.",
      ],
    ],
  },
  {
    slug: "multiple-product-catalogues",
    title: "Separate retail and wholesale catalogues",
    image: "earrings",
    description:
      "Use a single product in multiple catalogues with different prices, fields and stock links for each audience.",
    steps: [
      [
        "Create a list for each buyer group",
        "Open Manage Catalogues and create clearly named collections such as Retail and Dealer Packs. Add a cover and description that explain who should use each one.",
      ],
      [
        "Set the terms per catalogue",
        "Add the same earrings to both lists. Copy common details with Fill Fields. Check the dealer price, minimum and pack size before sharing. Avoid copying the retail price over a negotiated rate.",
      ],
      [
        "Decide where stock comes from",
        "Link both catalogues to one inventory if they draw from the same shelf. Use separate spaces when you reserve units for dealers. Preview both versions before sending buyer links.",
      ],
    ],
  },
  {
    slug: "product-categories",
    title: "Organise a catalogue with product categories",
    image: "beauty",
    description:
      "Make a large catalogue easier to browse with named categories, photo covers and product filters.",
    steps: [
      [
        "Use words customers recognise",
        "For a personal care shop, start with face wash, moisturiser and sunscreen. Add categories in Manage Categories or while editing a product.",
      ],
      [
        "Choose a recognisable cover",
        "Use a device photo or find a product image. Pick a close-up that remains clear in a small tile. Move seasonal categories higher by dragging them into order.",
      ],
      [
        "Test the buyer’s route",
        "Assign products, filter the catalogue by category and compare the result with your store showcase. If an item is missing, check its category, catalogue membership and stock filter.",
      ],
    ],
  },
  {
    slug: "product-variants",
    title: "Sell sizes, colours and styles as product variants",
    image: "kurta",
    description:
      "Create reusable option groups and set images, prices, minimums and stock for individual combinations with CatShare Pro.",
    steps: [
      [
        "Choose a reusable group",
        "Use Manage Variants for sizes that recur across products. Add options together, or create a product-specific group for a one-off range. Remove an unavailable option from just that listing.",
      ],
      [
        "Configure each combination",
        "For a blue kurta in medium, select the catalogue and set the correct photo, price and quantity. Repeat for large if the price or available stock differs. Check any offer or quantity rule inherited from the base product.",
      ],
      [
        "Shop the listing as a buyer",
        "Switch between two options and check the image, price and stock. If shoppers usually start with a colour, use Shop by Variant in the store builder.",
      ],
    ],
  },
  {
    slug: "bulk-product-editor",
    title: "Import photos and edit products in bulk",
    image: "bag",
    description:
      "Create listings from a batch of photos and update catalogue prices, offers or stock in the Pro Bulk Editor.",
    steps: [
      [
        "Prepare the batch",
        "Name files with model codes before importing. Use Bulk add from gallery for separate products. Keep multiple views of one product in its gallery to avoid duplicate listings.",
      ],
      [
        "Review and crop",
        "Check the proposed names, crop each image and confirm the product count. For bags with tall straps, compare portrait with square framing before creating the batch.",
      ],
      [
        "Change only the fields you need",
        "Choose a catalogue, select the rows and open the columns you intend to edit. Fill from Master can replace existing values. Check a sample row before saving, then render updated share images.",
      ],
    ],
  },
  {
    slug: "warehouse-inventory-management",
    title: "Track warehouse stock across catalogues",
    image: "tools",
    description:
      "Manage available quantities by inventory space and variant, follow order deductions and identify stock outside active catalogues.",
    steps: [
      [
        "Map inventory spaces to physical stock",
        "Create a space for each stock pool. If a shop counter and online store both use the same 40 spanners, link their catalogues to one space to avoid counting those units twice.",
      ],
      [
        "Record a stock change",
        "Search inside the space and select the product or variant. Compare the current quantity with the total after adjustment. Check that the right catalogue draws from this space.",
      ],
      [
        "Reconcile missing units",
        "Review stock history for order deductions and adjustments. If stock exists but cannot be sold, check for an unlinked inventory under Dead stock. Confirm the link before entering any extra units.",
      ],
    ],
  },
  {
    slug: "product-image-watermark",
    title: "Brand product images for WhatsApp",
    image: "mugs",
    description:
      "Crop photos, choose a product card theme and position a custom watermark before you share.",
    steps: [
      [
        "Frame the product",
        "Choose a square or portrait crop and keep the complete set visible. For printed mugs, leave enough space around the handles and avoid hiding the design behind a label.",
      ],
      [
        "Preview your branding",
        "Select Classic or the Pro Glass theme. In Watermark settings on Pro, enter your shop name and compare positions against both light and dark photos.",
      ],
      [
        "Refresh saved cards",
        "Render images after changes to fields, themes or watermarks. Share one updated image to check that the name and price remain readable on a phone.",
      ],
    ],
  },
  {
    slug: "store-domain-seo",
    title: "Connect a custom domain and set up store SEO",
    image: "shop",
    description:
      "Give customers a recognisable shop address and control the title, description and preview image for your online store.",
    steps: [
      [
        "Check your store address",
        "Open the default CatShare link first. In Custom Domain on Pro, enter your own domain and follow the DNS records shown for that store. Review verification and SSL status before sharing the new address.",
      ],
      [
        "Describe what the store sells",
        "In Marketing, write a clear title and a short description. “Hand-painted mugs and kitchen jars from Jaipur” tells a shopper more than a generic welcome message. Choose a relevant Open Graph image for shared links.",
      ],
      [
        "Check discovery and promotions",
        "Add the Search Console verification token if you use it. Keep temporary delivery offers in the announcement bar and link to the appropriate collection. Check the destination and remove expired offers.",
      ],
    ],
  },
  {
    slug: "store-theme-builder",
    title: "Design an online store without coding",
    image: "beauty",
    description:
      "Build a branded CatShare Pro homepage using themes, photos, banners, menus and editable sections.",
    steps: [
      [
        "Start with a theme or a blank page",
        "Choose a starting layout in Theme Hub. Set your logo, brand colours and type, then check that product names remain readable against the background.",
      ],
      [
        "Give shoppers a clear first action",
        "Add a banner that links to one collection. For a beauty shop, link the summer banner to sun care. Keep category navigation visible and reuse photos from the builder media library.",
      ],
      [
        "Preview before publishing",
        "Save a draft. Preview on mobile, tablet and desktop, then check menu links and the cart. Review carousel timing and text contrast before publishing the store.",
      ],
    ],
  },
  {
    slug: "online-store-pages",
    title: "Build collection, product and support pages",
    image: "stationery",
    description:
      "Connect category tiles, product collections and essential store pages so customers can find products and answers.",
    steps: [
      [
        "Plan the route to a product",
        "Start with a category such as School Supplies. Add a homepage tile, choose products and check the collection sort order. Place everyday items near the top.",
      ],
      [
        "Make products easy to compare",
        "Set mobile columns, photo shape, availability and price visibility. Open a notebook listing and check the details and related products on a narrow screen.",
      ],
      [
        "Connect information pages",
        "Create or duplicate a page, give it a clear address and add it to the header or footer. Review and personalise delivery, returns and contact templates before customers see them.",
      ],
    ],
  },
  {
    slug: "checkout-settings",
    title: "Set minimum order value and checkout charges",
    image: "spices",
    description:
      "Configure delivery fees, free shipping thresholds, tax rules, COD charges and the details buyers provide at checkout.",
    steps: [
      [
        "Set a basket minimum",
        "Use minimum order value for the whole cart. For a ₹500 minimum, a ₹450 basket needs another ₹50 in goods. Use a product MOQ when you need a minimum number of units of one item.",
      ],
      [
        "Check the breakdown",
        "Set delivery, packing and COD rules. Compare prepaid and COD totals below and above the free shipping threshold. Review the calculation base for each tax or discount rule.",
      ],
      [
        "Review the confirmation",
        "Check address validation, notes, gift messages and policy links. Place a sample order and compare its summary with the confirmation message.",
      ],
    ],
  },
  {
    slug: "coupons-and-discounts",
    title: "Create coupon codes and automatic discounts",
    image: "bag",
    description:
      "Run a promotion for a whole cart, a category or selected products. Set minimum spend, expiry and usage limits.",
    steps: [
      [
        "Pick the right type of offer",
        "Use an automatic discount when every qualifying buyer should receive the offer. Enable coupon entry for a code shared with a selected group.",
      ],
      [
        "Set the scope and cap",
        "For 10% off bags up to ₹150, choose the category, percentage and maximum discount. A qualifying ₹2,000 bag receives ₹150 off. Check that unrelated accessories stay at their usual price.",
      ],
      [
        "Test the boundaries",
        "Set expiry and any total or once-per-customer limit. Check a qualifying cart and one below the minimum. Review expired codes in checkout settings.",
      ],
    ],
  },
  {
    slug: "order-management",
    title: "Manage manual, store and order-link sales",
    image: "audio",
    description:
      "Record phone orders, update customer details and review sales from multiple channels in CatShare Orders.",
    steps: [
      [
        "Record a direct order",
        "For a phone sale, start a manual order. Search by category or product, choose the quantity and enter the buyer’s name and WhatsApp number. Check whether a matching order already exists.",
      ],
      [
        "Confirm changes with the buyer",
        "Review items, prices and delivery address. Add charges or discounts and check rounding. Send the revised total before preparing the parcel.",
      ],
      [
        "Follow the order through dispatch",
        "Filter by catalogue, source or status. Update the order as it moves through processing, shipping and completion. Share the tracking link and send the invoice from the order.",
      ],
    ],
  },
  {
    slug: "sales-analytics",
    title: "Track sales, repeat customers and top products",
    image: "shop",
    description:
      "Read CatShare dashboards to compare revenue, order sources, items sold and customer activity across time periods.",
    steps: [
      [
        "Start with orders that need attention",
        "Check today’s orders and pending fulfilment in the store dashboard. Filter the order list by source to separate manual orders from store and link sales.",
      ],
      [
        "Compare like periods",
        "Choose a week, month or year. Compare completed revenue with average order value. Ten completed orders worth ₹8,000 give an average of ₹800. Check cancellations before interpreting a change.",
      ],
      [
        "Plan the next restock",
        "Compare top products by units sold and revenue. A high-volume accessory and a higher-priced device may lead different lists. Check returning customers and warehouse quantities before reordering.",
      ],
    ],
  },
  {
    slug: "seller-account",
    title: "Set up a CatShare seller account",
    image: "seller",
    description:
      "Try a sample business, add your shop details, choose account preferences and compare Free and Pro access.",
    steps: [
      [
        "Explore the live demo",
        "Try the browser demo without installing the app or creating an account. Use the sample catalogue to explore a product and an order before setting up your own business.",
      ],
      [
        "Add your business identity",
        "Sign in with Google or email. In Account, add a logo, name and contact details. Check the country code on the WhatsApp number and preview a PDF to verify what customers see.",
      ],
      [
        "Choose the access you need",
        "Compare the free catalogue and daily sharing limits with your usual workload. Review membership, trial and billing details in your account before choosing a plan.",
      ],
    ],
  },
  {
    slug: "sync-and-recovery",
    title: "Check catalogue sync and recover device copies",
    image: "stationery",
    description:
      "Understand pending updates, unconfirmed changes and the difference between clearing cached images and removing recovery copies.",
    steps: [
      [
        "Check connection status",
        "If a change appears on one device only, check connectivity and pending sync activity before repeating the edit. Reopen the product’s History after reconnecting to compare saved values.",
      ],
      [
        "Preserve unconfirmed work",
        "When a recovery notice appears, download the device copies and compare them with the cloud version. Unconfirmed copies are not resent automatically. Keep them until you have verified the correct values.",
      ],
      [
        "Clear only what you intend",
        "Clear Cache removes cached rendered images. Clearing recovery copies is a separate action. If a discrepancy remains, contact support with the product name and time of the change.",
      ],
    ],
  },
];
