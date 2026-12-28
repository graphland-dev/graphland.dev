# Writing for graphland.dev

Everything the site says lives in `src/data/content`. There is no database.

- `*.jsonc` records: `products`, `services`, `industries`, `packages`, and the single files `site`, `team`, `faqs`, `tools`.
- `*.mdx` documents with YAML frontmatter: `case-studies`, `posts`, `pages`.
- The fields of each are defined in `src/lib/content-schema.ts`. Schemas are strict: an unknown or missing field fails the build.
- `bun run content:check` validates everything, including slugs, internal links and images. Add `--words` to see word counts.
- The file name is the slug.

## Slugs in use

Use only these when one record points to another.

- **products**: storeos, banik, flame, waland, envland, naiveform
- **services**: websites, web-apps, mobile-apps, ecommerce, ui-ux-design, internal-tools, accounting-pos, backend-apis, payments-integrations, messaging-automation, ai-features, cloud-devops, support
- **industries**: hospitality, food-delivery, retail-wholesale, online-sellers, healthcare, software-startups
- **case-studies**: marco-polo-hms, storeos, dinebd, banik
- **posts**: cash-on-delivery-returns, facebook-page-to-online-store, automate-messenger-replies, whatsapp-otp-and-order-updates, double-entry-ledger-in-software, choosing-hotel-management-software, paper-khata-to-pos, multi-tenant-saas-design, mobile-app-cost-bangladesh, accept-online-payments-bangladesh
- **packages**: the file names in `packages/`
- **tools**: the slugs in `tools.jsonc`

Routes: `/work/<slug>`, `/products/<slug>`, `/services/<slug>`, `/industries/<slug>`, `/blog/<slug>`, `/pricing`, `/order?package=<slug>`, `/contact`, `/process`, `/about`, `/faq`, `/refund`.

## Voice

Plain English for a business owner in Dhaka or a technical lead abroad. Many readers have English as a second language.

- Use short, concrete sentences with real objects in them: a parcel, a room, a voucher, a shop counter.
- Start with the reader's situation. Give the answer early, then the reasons.
- Say "we" for Graphland and "you" for the reader. For a person whose pronouns are not stated, use "they".
- Use sentence case in headings. Write headings that tell the reader what the section says.
- Write taka as `BDT 2,490`.
- Avoid em dashes. Use a comma, a full stop or a colon.
- Avoid "it's not X, it's Y" contrasts, one-line punchy closers, forced groups of three, rhetorical question openers, and words such as seamless, robust, leverage, unlock, elevate, empower, cutting-edge, game-changer, landscape, delve, crucial, journey.
- Bold a key sentence now and then. Do not bold the first words of every bullet.

## Facts

- Never invent a number, quote, client reaction, date, team size or result. If a source does not say it, leave it out.
- Results are checkable facts about the system ("11 client apps on one platform"). Do not claim percentages or savings.
- Describe a design decision with the reason and the cost, including what was given up.
- Outside facts need a link to the source, preferably the primary one, that you opened and read.
- Law, tax and fees change. Say so and point to the authority.
- Do not publish the names of a client's staff, guests, suppliers or lenders, real balances, internal hostnames, credentials, security weaknesses, or exact table and function names that help an attacker.
- Say what a feature does today. Mark planned work as planned.

## Blocks available in documents

The renderer supports headings from `##`, paragraphs, bold, italics, inline code, links, lists, checklists, tables, quotes, callouts (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`), fenced code with a language, and images (an italic line right under the image is its caption). Raw HTML and JSX are shown as text.

Drawn blocks, written as fenced code:

````md
```flow
Order placed | The customer confirms a phone code
Packed | Staff print the label
Handed over | The courier takes the parcel
```
````

`flow` draws 3 to 6 steps joined by arrows. Each line is `Title | text`.

````md
```layers
Apps | Customer app, Rider app, Partner app
Services | Business, Rider, Identity
Data | MongoDB, Redis
```
````

`layers` draws a stacked architecture diagram. Each line is `Layer | item, item, item`.

````md
```compare
Paper ledger | The app
Totals added by hand each night | Totals kept as you sell
```
````

`compare` draws two columns. The first line holds the two headings, then 3 to 6 pairs.

````md
```screen
banik
A sale at the counter, with sample data
```
````

`screen` places one of the site's drawn product screens. The first line is a kind from `SCREENS` in the schema, the second is a caption. Every screen shows sample data and the caption should say so.

Use a drawn block where a picture explains better than a paragraph: three to six in a case study, two to four in a post.
