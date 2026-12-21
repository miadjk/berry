/**
 * Café details. Anything set to `null` has not been supplied yet, and the site
 * shows a clearly labelled "to be added" state instead of a made-up value.
 */
export const site = {
  name: "Berrys & Co.",

  /** Shown on the homepage and in the footer. Keep this wording as it is. */
  disclaimer:
    "Unofficial website concept created for presentation purposes only. This is not the official website of Berrys & Co.",

  /**
   * true  = preview: sample menu items are shown and tagged "Sample".
   * false = launch: sample items, sample picks and placeholder notes are hidden.
   */
  preview: true,

  hero: {
    title: "Pull up a chair, the oven’s warm.",
    intro:
      "Berrys & Co. is a cozy stop for wood-fired pizza, Thai plates and something good to sip.",
    detail: "Come for coffee or tea, stay for a proper meal, and save a little room for halo-halo.",
  },

  about: {
    title: "A café with an oven at heart",
    // Both paragraphs describe only what the café's photos and offerings show.
    paragraphs: [
      "Wood-fired pizza, Thai plates, Filipino favorites, coffee, tea and halo-halo, all under one roof. It’s the kind of place where something warm is always on the way, and there’s no reason to hurry.",
      "Our table doesn’t stick to one kitchen. You might share Thai noodles and skewers, order lechon kawali with rice, or just sit down with an iced ube matcha. It all belongs here.",
    ],
    // Replace with the real story, e.g. "Berry opened the café in ... because ..."
    story: null as string | null,
    storyPlaceholder:
      "Who started Berrys & Co., when the doors first opened, and where the name comes from.",
    welcome: "However you like your table, you’re welcome at ours.",
  },

  visit: {
    // From the café's Facebook page, December 2026.
    address: "Purok Mauswagon, Corporacion, Lupon, Davao Oriental, Philippines 8207" as
      string | null,
    phone: "0975 123 9852" as string | null,
    /** e.g. [{ days: "Monday to Friday", hours: "9:00 AM – 9:00 PM" }] */
    hours: [] as { days: string; hours: string }[],
    /**
     * Searching for the café's name lands on its own Google Maps listing,
     * "Berrys & Co.- Lupon Davao Oriental". (The street address alone finds no pin.)
     */
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Berrys%20%26%20Co.%20Lupon%20Davao%20Oriental&z=16&output=embed" as
        string | null,
    /** Opens the same listing in Google Maps, where visitors can start directions. */
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Berrys%20%26%20Co.%20Lupon%20Davao%20Oriental" as
        string | null,
  },

  contact: {
    facebook: null as string | null,
    instagram: null as string | null,
    messenger: null as string | null,
    email: null as string | null,
  },
};
