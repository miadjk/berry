# Berrys & Co. website concept

An unofficial website concept for private presentation to the café. The café has not approved or
commissioned it. The disclaimer (`site.disclaimer`) shows at the top of the page and in the footer,
the café's logo is not used anywhere, and the page asks search engines not to index it.

Next.js, Tailwind CSS, Motion (Framer Motion) and Lucide icons.

## Run it

```powershell
npm install
npm run dev
```

Open http://localhost:3000. For a production build, use `npm run build`, then `npm start`.

## Change the content

| What | File |
|---|---|
| Address, hours, phone, map, social links, hero and About text | `src/data/site.ts` |
| Menu items, prices, categories, best sellers | `src/data/menu.ts` |
| Gallery photos and filters | `src/data/gallery.ts` |
| Demo feedback | `src/data/feedback.ts` |
| Colours | top of `src/app/globals.css` |

Original photos stay untouched in `images/`. The site uses the copies and crops in
`src/assets/photos/`.

### Add a photo

1. Save it in `src/assets/photos/`.
2. Import it in `menu.ts` and set it as the product's `image` (remove `art`), or import it in
   `gallery.ts` and add an entry. Using `group: "interior"` or `"people"` makes that gallery
   filter appear.

## Before launch

1. Fill in every `null` and empty list in `src/data/site.ts`.
2. Set the `price` of each product, and confirm the names marked `source: "unnamed"`.
3. Replace products marked `source: "sample"`.
4. Confirm the best sellers, then set `bestSellersAreSamples` to `false`.
5. Empty `src/data/feedback.ts` and connect a backend, or remove the feedback section.
6. Set `preview` to `false` in `src/data/site.ts`.

## Connect feedback to a backend

The interface only talks to `FeedbackRepository` (`src/lib/feedback/types.ts`). Write a version
that calls your API and export it as `feedbackRepository` in `src/lib/feedback/repository.ts`.
Then update the "demo only" wording in `FeedbackForm.tsx` and `SatisfactionSummary.tsx`.
Validate, moderate and rate-limit submissions on the server, and avoid storing IP addresses with
comments.
