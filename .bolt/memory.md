# Project memory

## Product intent & audience

- The Soraa — rooftop restro cafe in Nikol, Ahmedabad; full website redesign.
- Audience: prospective diners discovering the rooftop dining experience online.
- Goal: production-quality hospitality brand site that reflects the actual restaurant identity and architecture.

## Brand personality & voice

- Contemporary rooftop garden restaurant with editorial hospitality branding.
- Warm, inviting, sophisticated; not dark-luxury, not generic coffee-shop.
- Avoid illustrated/vector food graphics; rely on real photography.

## Visual design & UX direction

- Colour system: ivory `#F7F5EF`, midnight blue `#172B3A`, wood `#936747`, botanical green `#687B61`, floral magenta `#A94370`.
- Editorial serif for large headings; clean modern sans-serif for body; strong hierarchy without generic oversized headings everywhere.
- Asymmetric editorial compositions; generous whitespace; masonry/editorial grids over repetitive equal-sized cards.
- Key sections: full-width rooftop hero, story intro, rooftop experience (major visual), food showcase, filterable gallery with lightbox (prev/next), menu categories, Visit Us with Google Maps, footer with Instagram/Zomato/contact.
- Gallery categories: All Photos, Rooftop Views, Day & Night Ambience, Seating & Interiors, Food, Drinks.
- Temporary imagery sourced from live Zomato listing photo until original files are supplied.
- Mobile responsiveness essential; accessible and fast.

## Decisions, constraints & rationale

- Preserve existing React + Vite + Tailwind + lucide-react architecture; reusable components; no extra UI packages.
- Use `@/` path alias for imports.
- Do not fabricate dish names, prices, or unsupported menu claims — only use actual supplied menu info.
- Order Online links to existing Zomato listing; WhatsApp enquiry button configurable; Google Maps directions wired.
- Gallery filters and lightbox navigation implemented and working.
- Navigation (incl. mobile) implemented; live open-now status included.
- Linting, type checking, and production build pass.
- No unnecessary backend added.

## Open questions & assumptions

- Original restaurant photos not yet supplied — temporary Zomato image used as placeholder; swap when available.
- Full menu items and prices not supplied by owner — left as categories only.
- Opening hours assumed from Zomato listing; confirm if owner-provided hours differ.
- WhatsApp enquiry number configurable but actual number not confirmed.