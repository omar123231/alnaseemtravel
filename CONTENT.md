# Al Naseem website content

## Editing content
The website is intentionally data-driven without an admin dashboard or connected database. Business facts, destinations, services, FAQs and publication flags live in `src/lib/travel-content.ts`. Arabic (`ar`) and English (`en`) content must be maintained together.

- Contact links: update the verified WhatsApp, telephone or Instagram values in `contact`.
- Address, opening hours and TikTok remain null and are not displayed until confirmed. Add their presentation only after supplying verified information.
- The asymmetric atlas and tabbed journey showcase display destination inspiration, not live packages. Their enquiry buttons never imply a confirmed departure.
- `trips` is the integration contract for confirmed packages. Each record supports activation, featuring, dates, duration, departure city, hotel, airline, price, currency, itinerary, inclusions, exclusions and notes. The current public view displays destination enquiries, not package offers. Confirmed package data must be connected to its public card and detail view before publishing offers.
- `reviews` supports approved testimonials. Only `approved: true` reviews appear. The section and navigation entry are hidden when there are no approved reviews; sample reviews must never be approved.
- The Cairo opening photograph is real destination photography from Unsplash; remaining supporting destination images are editorial AI-generated illustrations. Neither is evidence of a currently available trip or accommodation. Asset pointers are stored in `src/assets/`.

## Future owner editing
When an owner editing interface is requested, connect Lovable Cloud, migrate these content records into tables with authenticated owner editing and public read access for approved/active records only. Preserve the current public page and bilingual content shape. No credentials belong in browser code. No server, database, login or dashboard is part of this initial website.

## Before publishing
Confirm every advertised departure, price, currency, hotel, airline and itinerary with the agency. Supply real customer testimonials before showing reviews, the exact office address before displaying a map, and the TikTok account before adding its link. WhatsApp enquiries go directly to +973 3871 8880; office calls use +973 1747 0003. No lead-capture form or stored submissions are used.
