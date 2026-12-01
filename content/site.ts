/**
 * ALL BUSINESS TEXT LIVES HERE.
 * Change words, phone numbers, hours or the brand colour in this one file
 * and the whole website updates. Nothing here was made up: it comes from
 * the current cartshop.co.za website. Anything still missing is marked TODO.
 */

export const site = {
  name: "The Cartridge Shop",
  shortName: "Cartridge Shop",
  tagline: "Printing | Stationery | Cartridges.",
  description:
    "Printing, cartridges and stationery in Krugersdorp. Copies from A4 to A0 posters, binding, laminating and design, plus original and generic ink and laser cartridges for home, office and school.",
  url: "https://www.cartshop.co.za",

  /** Brand colours. "accent" is the printer's yellow used on buttons. */
  colours: {
    paper: "#f7f7f5",
    surface: "#ecebe6",
    ink: "#141414",
    muted: "#55554f",
    accent: "#f6e016",
    line: "#d9d8d2",
  },

  contact: {
    phoneDisplay: "011 954 0637",
    phoneHref: "tel:+27119540637",
    faxDisplay: "011 954 3802",
    whatsappDisplay: "083 425 9307",
    // International format, no leading 0, no plus sign.
    whatsappNumber: "27834259307",
    emails: {
      printing: "printing@cartshop.co.za",
      orders: "orders@cartshop.co.za",
    },
    address: {
      line1: "Shop 14, Anthos Centre",
      centre: "Anthos Centre",
      line2: "244 Voortrekker Road",
      suburb: "Monument",
      town: "Krugersdorp",
      postcode: "1739",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Anthos+Centre+244+Voortrekker+Road+Monument+Krugersdorp",
    facebook: "https://www.facebook.com/thecartridgeshopkrugersdorp/",
  },

  hours: [
    { days: "Monday to Friday", time: "08:00 – 18:00" },
    { days: "Saturday", time: "08:00 – 13:00" },
    { days: "Sunday", time: "Closed" },
    { days: "Public holidays", time: "09:00 – 13:00" },
  ],

  whatsappMessage: "Hi The Cartridge Shop, I'd like a quote for a print job:",

  home: {
    eyebrow: "Monument, Krugersdorp",
    title: "Printing, cartridges and stationery in Krugersdorp.",
    lead: "From a quick black-and-white A4 copy to an A0 poster, plus binding and laminating. Original and budget cartridges on the shelf, and stationery for school and the office.",
    visitTitle: "Come in to the shop",
    visitLead:
      "Bring your file on a flash drive, your old cartridge or your school list. We'll help you find what you need.",
    offerTitle: "Three things, all under one roof",
    printingTitle: "Printing for home, school and the office",
    printingLead:
      "Send your file by email or WhatsApp, or bring it in. Ask for a quote first and we'll tell you the price before we print.",
    cartridgeTitle: "The right cartridge for your printer",
    cartridgeLead:
      "Not sure which one fits? Bring your old cartridge in, or WhatsApp us your printer's model number, and we'll match it.",
    closeTitle: "Send us your print job",
    closeLead: "Email your file and tell us the size, paper and number of copies.",
  },

  services: {
    printing: {
      slug: "printing",
      name: "Printing",
      title: "Printing, copying, binding and laminating",
      summary:
        "A wide range of printing for home and office: from quick A4 copies to A0 posters.",
      intro:
        "We offer a wide range of printing options for all your home and office needs, from quick black-and-white A4 copies to A0 posters. We also help with printing projects from the first corporate identity design to the finished product.",
      email: "printing",
      photo: "/photos/large-format-print.jpg",
      photoAlt: "Large black numbers printed on a metal sign",
      items: [
        { name: "Printing", text: "Black-and-white and colour prints for home, school and the office." },
        { name: "Copying", text: "From a single A4 page to large batches." },
        { name: "Posters up to A0", text: "Big prints for posters, notices and displays." },
        { name: "Binding", text: "Turn loose pages into a neat bound document." },
        { name: "Laminating", text: "Protect certificates, signs and school work." },
        { name: "Design", text: "From your corporate identity to the finished printed product." },
        { name: "Emailing", text: "We can email your documents for you." },
      ],
      // TODO: add the 2026 price list (currently only an image on the old site: "Pricelist 2026 A4").
      priceListNote: "Ask us for our current price list, or email for a quote.",
    },
    cartridges: {
      slug: "cartridges",
      name: "Cartridges",
      title: "Ink and laser cartridges: original and budget",
      summary:
        "Original brands and lower-cost generic or remanufactured cartridges for ink and laser printers.",
      intro:
        "We offer a wide range of cartridges to best suit your needs and your budget, from original brands to more affordable options. We also give advice on cartridges and printers.",
      email: "orders",
      photo: "/photos/toner-cyan.jpg",
      photoAlt: "A cyan laser toner cartridge",
      items: [
        { name: "Original", text: "Cartridges made by your printer's own brand." },
        { name: "Remanufactured", text: "Used cartridges, cleaned and refilled: a lower-cost option." },
        { name: "Generic", text: "Compatible cartridges that cost less than the originals." },
        { name: "Refills", text: "Ask us about refilling your cartridge." },
      ],
      // TODO: list the printer brands you stock (not shown on the old site).
      priceListNote: "Prices depend on your printer model. WhatsApp us the model number for a price.",
    },
    stationery: {
      slug: "stationery",
      name: "Stationery",
      title: "Stationery for school and the office",
      summary: "Back-to-school and back-to-work supplies, pens and everyday items.",
      intro:
        "Everything for back to school and back to work, from pens to everyday office supplies, at affordable prices.",
      email: "orders",
      photo: "/photos/colour-pencils.jpg",
      photoAlt: "Rows of coloured pencils",
      items: [
        { name: "Back to school", text: "Bring your school list and we'll help you fill it." },
        { name: "Back to work", text: "Office supplies for desks, files and meetings." },
        { name: "Pens and everyday items", text: "The small things you run out of during the week." },
      ],
      // TODO: add the stationery catalogue PDFs (the old site had "Part 1" to "Part 5").
      // TODO: the old stationery page also listed orderscs@mweb.co.za — confirm which email is current.
      priceListNote: "Ask us for our stationery catalogue, or email your list for a quote.",
    },
  },

  about: {
    title: "A Krugersdorp shop for printing, cartridges and stationery",
    paragraphs: [
      "At The Cartridge Shop, customer service comes first. Our goal is to meet all your needs in one place.",
      "We sell cartridges and stationery at affordable prices, from original brands to budget options. Our printing runs from quick black-and-white A4 copies to A0 posters, plus laminating and binding.",
      "We can help with your printing project from the first corporate identity design to the finished product, and we're happy to give advice on cartridges, printers, stationery and printing.",
    ],
    // TODO: add the year the shop opened and the owners' names, if you want them on the site.
  },

  /** Photo credits (stand-in photos until the shop's own photos are added). */
  credits: [
    { file: "large-format-printer", by: "Texas State Library and Archives Commission", licence: "CC BY 2.0" },
    { file: "large-format-print", by: "Signage.Professional", licence: "CC BY-SA 4.0" },
    { file: "binding-machine", by: "Dominique Grassigli", licence: "CC BY-SA 2.5" },
    { file: "laminating", by: "Sachinkothari123", licence: "CC BY-SA 4.0" },
    { file: "toner-cyan", by: "FairToner", licence: "CC BY-SA 4.0" },
    { file: "toner-black", by: "FairToner", licence: "CC BY-SA 4.0" },
    { file: "colour-pencils", by: "David Curran", licence: "CC BY 2.0" },
    { file: "fountain-pen", by: "Aaron Burden", licence: "CC0" },
    { file: "press-operator", by: "Aatu Dorochenko", licence: "CC BY-SA 4.0" },
  ],
} as const;

export type ServiceKey = keyof typeof site.services;

export const nav = [
  { href: "/printing", label: "Printing" },
  { href: "/cartridges", label: "Cartridges" },
  { href: "/stationery", label: "Stationery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailLink(key: keyof typeof site.contact.emails, subject?: string) {
  const email = site.contact.emails[key];
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}
