import { retail } from "./retail";
export const guides = [
  {
    slug: "whatsapp-catalogue-maker",
    title: "How to share a product catalogue on WhatsApp",
    description:
      "Create a digital catalogue with photos and prices, then send customers a PDF or an order link on WhatsApp using CatShare.",
    image: "kurta",
    alt: "Mustard block-print kurta on a hanger",
    steps: [
      [
        "Group products by what the buyer needs",
        "For a boutique, start with a small collection such as cotton kurtas under ₹1,000. Use a clear photo for each product. Put its name, product code, price in rupees and available sizes together so a buyer can pick an item without asking for each detail.",
      ],
      [
        "Choose Images, PDF Doc, Link or Web Link",
        "Use Images to put individual products straight into a conversation. A PDF is useful for saving a price list. Link creates an order form with an expiry of 24 hours, 48 hours, 4 days or 7 days. Web Link opens up to 30 selected products on your live storefront. CatShare’s free plan includes one PDF export and one shareable order link per day.",
      ],
      [
        "Send a message with the catalogue",
        "Tell customers what has arrived and how to order. For example, “Our cotton kurtas are back in sizes S to XL. Open the collection, choose a size and send your order by Friday.” Review each order in CatShare and confirm availability before dispatch.",
      ],
    ],
  },
  {
    slug: "online-store-builder-india",
    title: "How to start an online store for your small business",
    description:
      "Learn how to start with a free catalogue and use CatShare’s affordable online store builder to take orders for your small business in India.",
    image: "shop",
    alt: "Retailer using a phone in a homeware shop",
    steps: [
      [
        "Start with a small collection",
        "Use the free plan to build your first catalogue. Choose products you can fulfil this week. A homeware seller could begin with mugs, jars and storage boxes. Photograph each item in daylight, use consistent product names and include dimensions, material and price.",
      ],
      [
        "Set up your storefront",
        "Add the collection to your CatShare online store. Check the display currency and read every listing on a phone. Explain delivery areas and charges before customers order. The Pro plan includes a homepage builder, custom domain, payment integration and shipping integration.",
      ],
      [
        "Check the customer journey",
        "Ask someone to open your store link and place a test order. Check that you can identify the product, quantity and buyer. Confirm the total, update the order status and send a PDF invoice when ready.",
      ],
    ],
  },
  {
    slug: "wholesale-catalogue",
    title: "How to make a wholesale catalogue for resellers",
    description:
      "Keep retail and wholesale catalogues separate, show quantity pricing and turn reseller orders into PDF invoices.",
    image: "earrings",
    alt: "Gold jhumka earrings on peach fabric",
    steps: [
      [
        "Give each design a clear code",
        "For a jewellery collection, use a short code for every pair of earrings. Add material and finish as custom fields. Set Qty step for pack size and MOQ for the minimum order. Ask buyers to use the code for repeat orders.",
      ],
      [
        "Separate your price lists",
        "Create a wholesale catalogue for resellers and a retail catalogue for individual shoppers. For example, show the price per pair and the minimum number of pairs needed for a wholesale rate. CatShare Pro supports slab pricing and product variants.",
      ],
      [
        "Update stock and invoice the order",
        "Use the bulk editor for changes across a collection. Before sharing a new PDF, check the date and prices. When an order arrives, confirm quantities, review the total and share the PDF invoice on WhatsApp.",
      ],
    ],
  },

  {
    slug: "upi-payments-online-store",
    title: "How to accept UPI payments in your online store",
    description:
      "Compare direct UPI, Razorpay checkout and cash on delivery in CatShare. Learn when to confirm an order payment manually.",
    image: "upi",
    alt: "CatShare payment settings showing direct UPI selected with a sample seller ID",
    steps: [
      [
        "Choose how to collect payments",
        "In your CatShare store, open Payments. Manual lets you arrange collection separately. UPI lets buyers pay your own UPI ID. Online gateway uses a connected Razorpay account. Payment and shipping integrations are Pro features.",
      ],
      [
        "Receive money at your UPI ID",
        "Choose UPI, enter your seller UPI ID and save. After placing an order the customer can scan the QR code, copy your UPI ID or open a UPI app with the amount filled in. For example, a ₹899 kurta with a ₹100 coupon and ₹50 delivery comes to ₹849.",
      ],
      [
        "Confirm direct payments in Orders",
        "CatShare cannot verify direct UPI transfers. Check the amount and reference in your own account before you mark the order paid. A customer reporting payment is separate from your confirmation.",
      ],
      [
        "Offer gateway checkout or cash on delivery",
        "Choose Online gateway and connect Razorpay to offer supported payment methods such as UPI, cards and net banking. You can also enable cash on delivery in your store settings. Check that the delivery service you use supports collection for the order.",
      ],
    ],
  },
  {
    slug: "shiprocket-delivery-tracking",
    title: "How to ship and track online orders with Shiprocket",
    description:
      "Connect Shiprocket to CatShare, create shipments, find the AWB number and follow courier updates for your online store.",
    image: "shipping",
    alt: "Example shipment timeline in CatShare showing a parcel in transit",
    steps: [
      [
        "Choose manual dispatch or Shiprocket",
        "If you deliver locally or use your own courier, choose Manual under Shipping. To manage shipments from CatShare, choose Shipping provider and connect your Shiprocket account on Pro.",
      ],
      [
        "Set delivery charges at checkout",
        "Decide whether to charge for delivery or offer free shipping above an order value. Configure your checkout rules and check the total before sharing your store. A delivery charge shown to a buyer is separate from the courier charge you pay.",
      ],
      [
        "Create a shipment for the order",
        "Review the delivery address and order details, then create the shipment in the order’s shipping section. Once assigned, the airway bill (AWB) number identifies the parcel with the courier.",
      ],
      [
        "Follow the delivery timeline",
        "Open the shipment details to see available pickup information, courier, tracking number and estimated delivery. Check the latest carrier update before telling the buyer whether a parcel is in transit, out for delivery or delivered.",
      ],
    ],
  },
  ...retail,
];
