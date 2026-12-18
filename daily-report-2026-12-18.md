# Sayfe.ai Daily Growth Report — 2026-12-18 (Friday)

Friday rotation: healthcare practices.
Index baseline before editing: `public/blog/index.html` 187,020 bytes, 101 `blog-card`s, 101 posts (102 files in public/blog incl. index). Healthy.
Note: no 2026-12-16 report or commit exists (Wednesday accounting run still missing).

## Top 3 blog ideas
1. **Next accounting slot: "Can CPAs use ChatGPT dots and Dotmail on client tax questions?"** The same Dotmail change hits CPA firms in the 2027 filing season, and Section 7216 consent rules make it a sharp, high-intent angle. Accounting is still the vertical most behind (no post since 12-12).
2. **Next law slot: "Can a law firm CC a ChatGPT dot on client email?"** Privilege and confidentiality (ABA Model Rule 1.6) plus the Dec 15 outbound-email change. The healthcare post's checklist (domain rule for dotmail.com, workspace permissions) carries over directly.
3. **Next news slot: "GPT-5.6 retires Dec 23: what ChatGPT Business teams should re-test."** Short, dated, and searchable the week of the 23rd. Today's refresh covers the facts; a standalone checklist post could rank for "gpt-5.6 retirement".

## Competitive threats
- **Google Gemini agent in Workspace (Dec 9) is still the biggest threat.** Per the 12-17 report, it's included at no separate add-on cost for new self-service Business Standard and Plus customers. A practice already on Google Workspace has a "free" agent next to its email. Nothing new found Dec 16–18.
- **Microsoft:** nothing new found this run beyond the 12-17 items (Grok on by default in M365 Copilot from Jan 21, 2027; usage billing for new Copilot Business licences Jan–Mar 2027).
- **Healthcare-specific:** BAA-backed AI is the competitive gap for practices. Business can't sign one; ChatGPT for Healthcare is Enterprise-priced and sales-led. Practices that want AI on patient email will be pitched EHR-vendor AI and HIPAA messaging tools.

## Market intelligence (pricing / program)
- **Dotmail (Dec 8):** dots get their own addresses on Pro and Business; Enterprise in admin preview, off by default ([9to5Mac](https://9to5mac.com/2026/12/08/openai-rolls-out-dotmail-email-addresses-for-chatgpt-dots-heres-how-to-set-it-up/)). Business addresses are `handle@[workspace].dotmail.com` ([DataStudios](https://www.datastudios.org/post/chatgpt-dots-dotmail-email-addresses-pro-business-users)).
- **Dec 15: dots can email other people** and read replies; drafts by default unless you've already authorized the message and recipients; owner CC'd; AI sign-off ([Sulat](https://news.sulat.com/2026/12/17/openai-dotmail-email-others/), [Let's Data Science](https://letsdatascience.com/news/openai-lets-chatgpt-dots-email-other-people-for-users-14024a3e)). Business admin controls are reported inconsistently ([Jazz Security, Dec 9](https://jazz.security/dlp-explained/dlp-basics/is-chatgpt-dotmail-safe-for-company-email/) vs DataStudios).
- **BAA:** OpenAI's [ChatGPT for Healthcare help article](https://help.openai.com/articles/20001046) lists BAA availability and Enterprise-based pricing. No BAA for ChatGPT Business per [Keeping](https://www.keeping.com/content/is-chatgpt-hipaa-compliant/) (quoting OpenAI) and [Databasin](https://www.databasin.ai/news/hipaa-compliant-ai-baa/). OpenAI's own HIPAA-eligible-products article could not be fetched.
- **GPT-5.6 Sol/Terra retire Dec 23** (Sol in Chat; Sol and Terra in Work and Codex), now confirmed by three secondary sources quoting OpenAI's X post ([Android Headlines](https://www.androidheadlines.com/2026/11/openai-rolls-out-gpt-6-2-sol-retires-gpt-5-6.html), [Magica](https://magica.com/news/openai-gpt-5-6-sol-terra-december-deprecation), [AI Weekly](https://aiweekly.co/alerts/openai-rolls-gpt-62-sol-into-chatgpt-chat-and-sets-december-23-retirement-for)). API not mentioned.
- **Pricing not re-verified today:** openai.com/business/chatgpt-pricing was blocked (permission request unanswered) and help.openai.com articles returned client errors. Today's post states no dollar seat prices (percentages only); last verified Dec 17 at $25/$20 Standard, $125/$100 Premium.
- No partner-program changes found.

## Stale posts still needing updates
1. `chatgpt-business-pricing-2026`: Premium prices, shared-allowance note, minimum-seat line. Carried.
2. ~12 posts still mention the old $30/user price (list in the 12-14 report). One fixed today.
3. `gpt-5-6-launch-what-it-means-for-business-2026` (sibling of today's refresh): rumor-era post; add a pointer to the Dec 23 retirement.
4. Posts mentioning the separate "Work" tab (gone since Dec 14). Carried.
5. Site-wide "authorized OpenAI SMB Channel Partner" footer/About lines: recommend one scripted pass in its own commit. Carried.
6. `chatgpt-for-dental-office-medical-practice-hipaa-baa-2026`: add a link to today's Dotmail post and check its BAA list against Databasin's Nov 10 eligible-products list (Enterprise with Regulated Workspace, Clinicians).

## Technical SEO / AEO recommendations
- Add today's post to `llms.txt` / `llms-full.txt` under healthcare: "Is ChatGPT Dotmail HIPAA compliant?" has no authoritative answer yet.
- Link today's post from `/healthcare`, `/chiropractic` and the dental/BAA post so the healthcare cluster reads as one hub.
- Normalize the blog index categories: 26 cards use `News &amp; Trends` and 35 use `News & Trends` (also `AI &amp; Business`). Carried.

## Published post
- **Title:** Can a Medical or Dental Office Use ChatGPT Dotmail? Keep Patient Email Away From Your Dots
- **Slug:** `chatgpt-dotmail-medical-dental-practice-patient-email-2026` (about 2,090 words incl. tables/FAQ; 5 H2s + FAQ; "OK for a dot?" task table; 2–6 seat promo table; summary highlight box; warning box; 5 FAQs with FAQPage JSON-LD; Article + Breadcrumb schema)
- **Target query:** "is chatgpt dotmail hipaa compliant" / "chatgpt for medical practice" / "hipaa chatgpt business" / "chatgpt for dental office"
- **Why chosen:** Friday healthcare slot. Dated news (Dec 8 Dotmail, Dec 15 outbound email) creates a real risk for every small practice on Business, and no existing post covers it. It turns a compliance worry into buyer intent for a governed Business workspace set up properly. No HIPAA compliance is claimed; the post says plainly that Business has no BAA.
- **Cross-links:** dental/BAA post, AI for healthcare practices, Standard vs Premium seats, 20%-off promotion; /healthcare, /chiropractic.
- **Live URL:** https://sayfeai.com/blog/chatgpt-dotmail-medical-dental-practice-patient-email-2026

## Refreshed post
- **Slug:** `gpt-5-6-sol-terra-luna-government-restricted-business-2026` (June 28; flagged urgent in the 12-17 report because of the Dec 23 retirement)
- **Was wrong:** said GPT-5.6 was "not yet in ChatGPT" and coming "in the coming weeks"; FAQ (HTML and JSON-LD) stated ChatGPT Business at $30/$25; CTA and About said "same OpenAI pricing" and "authorized OpenAI SMB Channel Partner"; no FTC disclosure.
- **Corrected:** added the disclosure and an "Updated (2026-12-18)" box with the Dec 23 retirement and GPT-6.2 Sol rollout (sourced); rewrote the "Can my business use GPT-5.6" FAQ in HTML and JSON-LD; replaced the $30/$25 line with the partner promotion; partner wording now Authorized OpenAI Service Partner; CTA carries the headline offer and links the promo post. Left as published: the API token prices in the model table (not re-verified). Slug and datePublished unchanged; dateModified and sitemap lastmod 2026-12-18.
- **Live URL:** https://sayfeai.com/blog/gpt-5-6-sol-terra-luna-government-restricted-business-2026
