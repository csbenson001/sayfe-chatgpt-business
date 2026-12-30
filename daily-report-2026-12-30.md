# Daily Growth Report — 2026-12-30 (Wednesday, Accounting rotation)

## Index health baseline
- `public/blog/index.html` before edits: 207,797 bytes, 112 `blog-card` articles (112 posts + index). Healthy.

## Top 3 blog ideas
1. **Healthcare (Fri, Jan 1):** "ChatGPT's dot meeting notes on Mac: what a dental or medical office should record, and what it shouldn't." OpenAI's Dec 22 release (Releasebot mirror of OpenAI release notes) rolls dot meeting transcription out to eligible ChatGPT Business and Enterprise users on the macOS app. Note: the 12-26 post already covers dot meeting notes and HIPAA, so pick a different angle, such as "chatgpt for chiropractic office front desk".
2. **News (Thu, Dec 31):** "Copilot Business's $18 promo ends tomorrow." Already covered 12-28, so instead write "Codex Cloud iPhone app previews: can a small business build its own app on ChatGPT Business?" (Arrow AI, Dec 28, citing OpenAI help; verify on help.openai.com).
3. **Accounting (next Wed, Jan 6):** "Xero, BILL or NetSuite plugin in ChatGPT for a bookkeeping firm." OpenAI's accounting page lists them next to QuickBooks. Pairs with today's post.

## Competitive threats
- **Intuit's QuickBooks connector in Claude** has the same invoicing, payroll and lending features as the ChatGPT plugin (Intuit, Jul 28, 2026). For accounting firms that makes Claude a like-for-like alternative on the QuickBooks workflow. Our edge is price (the partner promotion) and setup help.
- **OpenAI "ChatGPT for Financial Services" (Dec 22, per Arrow AI summary, not verified):** adds GPT-6.3 Astra, a financial search index, and LSEG/Grata data. It targets institutions, not SMBs, but it could pull "chatgpt for finance" search results toward OpenAI's own pages.
- **Third-party QBO plugins** (e.g. "QBO Connector by Meridian" listed on openai.com) compete for the "chatgpt quickbooks" query.

## Market intelligence (past 7 days)
- **No ChatGPT Business price or plan change found** Dec 20–30. Sources: [Releasebot OpenAI ChatGPT mirror](https://releasebot.io/updates/openai/chatgpt) and [Arrow AI December 2026](https://arrow-ai.us/blog/ai-news-december-2026/).
- **Dec 22:** dot meeting transcription is rolling out to eligible Business/Enterprise users on macOS; Enterprise admins must enable it (Releasebot).
- **Dec 23:** sound generation is rolling out to all paid ChatGPT plans on web and desktop; not in the API (Releasebot).
- **Dec 28:** Codex Cloud iPhone/iPad app previews for Plus, Pro and Business (Arrow AI, citing OpenAI help).
- **Upcoming:** Read Aloud legacy model retired Jan 5, 2027; Intel Mac support ends Jan 15, 2027 (Releasebot, items dated Dec 15/18).
- **QuickBooks plugin:** the [Intuit help article](https://quickbooks.intuit.com/learn-support/en-us/help-article/mobile-and-apps/connect-quickbooks-online-chatgpt/L0RDe9RPd_US_en_US) was updated Dec 18, 2026. It is US-only and uses an "Allow once" approval before changes. The [OpenAI QuickBooks partner page](https://openai.com/business/partners/quickbooks/) advertises $50 workspace credits (two per workspace).
- **Pricing verification:** neither chatgpt.com/pricing nor help.openai.com could be fetched this run (blocked / client error). No list price was stated as verified. Today's post uses OpenAI's own promo example and percentages.

## Stale posts still needing updates
1. `ai-financial-advisors-compliance` — flagged 12-29 for the banned-phrase scan; review.
2. `is-chatgpt-confidential-for-lawyers-chatgpt-business-2026` and `chatgpt-for-law-firms` — partner wording "OpenAI SMB Channel Partner" (should be Authorized OpenAI Service Partner).
3. `chatgpt-business-20-percent-off-partner-promotion-2026` — "workspaces start at two seats" is still unconfirmed against a live checkout. **Chris to confirm.**
4. Site-wide: many June 2026 posts state "$25/user/month or $20 annual" as current fact. A scripted sweep that labels them as dated would beat refreshing them one a day.

## Technical SEO / AEO recommendations
- The blog index ItemList `numberOfItems` and the card counters were updated to 113 today.
- Add an "Accounting AI" hub section on /professional-services linking the 10 Accounting-category posts (Section 7216, WISP, dotmail, tax returns, bookkeepers, tax season, QuickBooks).
- OpenAI's pricing page has been unreadable for many runs. One approved fetch of openai.com/chatgpt.com, or a pasted price sheet in the repo, would let runs verify prices.

## Published post
- **Title:** The QuickBooks Plugin in ChatGPT: What a Small CPA or Bookkeeping Firm Can Safely Do With Client Books
- **Slug:** `quickbooks-chatgpt-plugin-cpa-bookkeeping-firm-client-books-2027`. About 1,950 words, with 5 content H2s plus an FAQ. Includes a task-fit table, a 2–6 seat promo table in percentages with OpenAI's example, a warning box on the client-file question, a highlight box with the headline offer, 5 FAQs with FAQPage JSON-LD, and Article and Breadcrumb JSON-LD.
- **Target query:** "quickbooks chatgpt plugin" / "chatgpt quickbooks integration" / "chatgpt for bookkeepers" / "chatgpt for accountants"
- **Why chosen:** Wednesday accounting rotation. QuickBooks is the system of record for most small-firm clients, and no existing post covers the plugin. The Intuit help article was updated Dec 18, and the January close/1099 season is next. Vendor pages (Intuit, OpenAI, eesel) own the query today, and none addresses the multi-client question firms have.
- **Live URL:** https://sayfeai.com/blog/quickbooks-chatgpt-plugin-cpa-bookkeeping-firm-client-books-2027

## Refreshed post
- **Slug:** `openai-chatgpt-codex-aws-bedrock-small-business-2026` (flagged #1 stale on 12-29)
- **Corrected:**
  - The table's "$25 monthly / $20 annual" seat price is now labelled as the June 2026 list price, and the partner promotion was added.
  - The FAQ stated the prices as current (in both HTML and JSON-LD). It now says the seat price is unchanged by Bedrock, without stating a figure.
  - Partner wording changed from "authorized OpenAI SMB Channel Partner" (3 places) to "Authorized OpenAI Service Partner."
  - Added the disclosure and an "Updated (2026-12-30)" note.
  - The CTA now carries the headline offer and links the promo post.
  - A security-team sentence using a banned partner-wording term was reworded to "approved."
- **Unchanged:** slug and datePublished. dateModified, modified_time and sitemap lastmod are now 2026-12-30.
- **Live URL:** https://sayfeai.com/blog/openai-chatgpt-codex-aws-bedrock-small-business-2026
