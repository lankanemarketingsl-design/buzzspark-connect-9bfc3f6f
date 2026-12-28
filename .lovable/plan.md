# SEO plan: more content and internal links, no pages removed

## Your rules for this plan

- No page is deleted, merged, redirected or moved.
- Titles and descriptions stay as they are. The one exception I suggest is the Google Ads cost guide, whose title still says 2025.
- Main pages get more content that matches their keyword, plus more internal links.

## SEO packages searches (I under-reported this)

- SEO package searches showed your site 1,097 times in three months. "seo packages sri lanka" alone was 992.
- That traffic goes to **SEO cost** (706 views, 2 clicks) and **SEO Sri Lanka** (423 views, 30 clicks, mostly one repeating UK searcher).
- The page named **SEO packages** gets none of it. Google does not know that page yet.
- "seo packages sri lanka" was around position 12 earlier in the period and is 28 in the last 28 days.

So SEO cost becomes the main page for packages and prices. It gets an "SEO Packages in Sri Lanka" section showing your already published LKR 30,000, 60,000 and 100,000 packages. The SEO packages page stays as it is.

## What else the data says

- Last 28 days: 196 clicks from 23,572 views. About 7 a day, down from about 9 earlier.
- 26 clicks are one misspelled search from the UK, probably one person or a tool.
- SEO pages compete with each other. One search often shows 3 to 7 of them.
- SEO pages slid from about position 23 (early November) to 57 (late December).
- Google ran major ranking updates on [10 to 24 November](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc) and [2 to 18 December](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X). New SEO pages were also added on 2 December. The data cannot separate these causes.

### Pages doing well

| Page | Clicks, 3 months | Position, 3 months |
|---|---|---|
| Homepage | 118 | 15 |
| Digital marketing cost | 47 | 9 |
| TikTok marketing | 38 | 6 |
| SEO Sri Lanka | 37 | 33 |
| WhatsApp marketing | 37 | 9 |
| Graphic design | 31 | 15 |
| Advertising agencies | 26 | 25 |
| Video editing | 26 | 7 |
| Social media packages | 24 | 20 |
| Photo editing | 22 | 6 |

## Step 1: One main page for each search

| Search | Main page | How the other pages help |
|---|---|---|
| SEO packages, SEO price | SEO cost | Link to it as "SEO packages and prices" |
| SEO company, SEO services | SEO Sri Lanka | The "best SEO" pages focus their text on how to choose, and link to it |
| SEO consultant, SEO specialist | Their own pages | Text about that role only |
| Social media marketing | Social media marketing | The agency page links to it |
| Social media packages | Social media packages | Campaign and cost pages link to it |
| Web design Sri Lanka | Website design | Other web pages link to it |

## Step 2: Add content to main pages

Search numbers are Semrush monthly estimates for Sri Lanka. New sections go on existing pages; headings already there stay.

| Order | Page | Why | What to add |
|---|---|---|---|
| 1 | SEO cost | 140 searches for SEO packages, low difficulty | Package comparison, what each includes, questions and answers |
| 1 | SEO Sri Lanka | 720 searches each for SEO company and SEO services | Short direct answer near the top, which service suits which business |
| 1 | Social media packages | Already 24 clicks | Plan comparison and questions buyers ask |
| 1 | Advertising agencies | 590 searches, you are 17th | Full service list and how to choose |
| 1 | Google Ads cost guide | 8th for "google ads sri lanka" | How to run ads step by step, payment and support |
| 1 | TikTok marketing | "TikTok Sri Lanka" has 590 searches | "Does TikTok pay for views" and "is it available", checked against TikTok's rules |
| 2 | Digital marketing cost | Your second best page | What affects agency fees |
| 2 | Graphic design | People search design charges | Price list from your published prices |
| 2 | Advertising in Sri Lanka | 1,300 searches, low difficulty | Chooser by budget and goal |
| 2 | Social media marketing | You are about 43rd | How a campaign runs, channel comparison |
| 2 | Meta ads, Logo design | Close for "how to run meta ads"; 590 logo searches | Step-by-step guide; process and deliverables |
| 3 | Website design | 3,600 searches, you are 70th | Deeper guide and real projects; takes months |
| 3 | Photo and video editing | Already on page one | Short questions and answers |

## Step 3: Add internal links

All are new links in the page text.

| Link to | Add from | Link wording |
|---|---|---|
| SEO cost | Homepage, Digital marketing cost, Digital marketing packages, Best SEO company, Best SEO services, How SEO works | SEO packages and prices in Sri Lanka |
| Advertising agencies | Homepage, Advertising in Sri Lanka, Digital marketing company, Best advertising company, Types of advertising | advertising agencies in Sri Lanka |
| Digital marketing cost | Homepage, Digital marketing company, Digital marketing companies, How to choose an agency, Advertising cost | digital marketing cost in Sri Lanka |
| Google Ads cost guide | Advertising cost, SEO vs paid ads, Meta ads, Media buying, Online advertising | Google Ads cost in Sri Lanka |
| Logo design | Homepage, Brochure, Business card, Company profile, Website design | logo design Sri Lanka |
| TikTok marketing | Homepage, Advertising in Sri Lanka, Types of advertising, Digital marketing cost | TikTok marketing in Sri Lanka |
| Video editing | Social content creation, TikTok, Instagram, Content marketing | video editing services |
| Photo editing | Online store websites, Social content creation, Menu card, E-flyer | photo editing services |
| Types of advertising | Advertising in Sri Lanka, Advertising cost, Online advertising | types of advertising |
| Best hotel marketing agency | Hotel marketing, Brand Blast hotels, Hotel SEO | hotel marketing agency |

On the homepage these become one small "Popular services and guides" row near the questions.

## Step 4: Let Google and AI read the pages straight away

181 of 214 pages send no links when first loaded, and photo and video editing send about 40 words. The rest appears a moment later, which many AI assistants may miss. I will include text and links from the start. Pages will look the same.

## Step 5: Check the rating

Hidden search information claims 4.9 from 150 reviews, while other pages say 320+ clients and 1,500+ businesses. Please tell me where these come from. If no real reviews support the rating, I will remove it.

## What you do

1. In Search Console, use "Request indexing" for each priority page after it is updated.
2. Send 2 or 3 real projects with permission to show them.
3. Add one relevant link from Findit.lk and StudyWay.lk to your main pages.
4. Upload new data in early February.

No new pages for now, no invented reviews or results, and no promise of first place. Google has [listed another update for January 2027](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history), so expect some movement.

## Technical details

- Content: files in `src/pages/articles/` and `src/pages/`; money pages through `moneyPageExtras.ts` and `moneyPageGuides.ts`.
- Links: one shared link map beside `seoInternalLinks.ts`, used by pages and static HTML, with a test that each link exists.
- Static HTML: the builder in `vite.config.ts` outputs page text and links inside the root element, priority pages first, one H1 each.
- `public/_redirects` has inactive redirect lines for the two "best SEO" pages. Remove them so those pages are never redirected by surprise.
- The Google Ads title is in `GoogleAdsCostGuide.tsx`; the rating is in `SEOHead.tsx` and `public/llms.txt`.
- Update sitemap dates for changed pages, then check buzzconnect.lk itself (served by Netlify).
