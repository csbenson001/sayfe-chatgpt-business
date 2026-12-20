# Sayfe.ai Daily Growth Report — 2026-12-20 (Sunday)

Weekend rotation: the vertical with the fewest posts in the last 30 days. Count since Nov 20: law 2 (12-13, 12-15), accounting 2 (12-12, 12-19), healthcare 2 (12-11, 12-18). Three-way tie; law chosen because its most recent post is the oldest (12-15), and it completes the Dotmail set (healthcare 12-18, accounting 12-19) carried as idea #1 from 12-19.
Index baseline before editing: `public/blog/index.html` 190,792 bytes, 103 `blog-card`s, 103 posts. Healthy.

## Top 3 blog ideas
1. **News (Monday): "ChatGPT Chat and Work merged on Dec 14: what changed for ChatGPT Business teams."** Shared ChatGPT+Codex allowance is generating complaints (OpenAI community thread "December 2026 Update: Shared Usage Limits Are Undermining ChatGPT Business…"). Buyer-intent angle: Standard vs Premium and usage limits, honestly.
2. **Law (Tuesday): "ChatGPT for engagement letters with an AI-use disclosure that satisfies ABA Opinion 512."** Today's post points to it; no post covers the consent wording itself. Must cite state opinions fetched that day; no legal conclusions.
3. **Accounting (Wednesday): "ChatGPT for 1099 season: W-9 chase before February 1."** Carried from 12-19.

## Competitive threats
- **Google's Gemini agent in Workspace (Dec 9)** remains the biggest threat (carried; nothing new found this run — the competitor search returned only stale Microsoft partner-blog pages).
- **Legal vendors** (CosmoLex, Spellbook, Clio) own "is ChatGPT confidential for lawyers" content and steer readers to their own AI. None offers the partner promotion.
- Carried: Grok on by default in M365 Copilot from Jan 21, 2027; usage billing for new Copilot Business licences Jan–Mar 2027 (not re-verified today).

## Market intelligence (pricing / program)
- **Release notes Dec 10–18** (from [Releasebot's copy](https://releasebot.io/updates/openai/chatgpt); OpenAI's help-center pages failed to load): Dec 17 Apple Watch app for dots (Plus/Pro/Business, not SSO workspaces); Dec 15 dot email to Plus (preview), dots can email others on Plus/Pro/Business, Enterprise receive-only, admins enable email in Workspace settings during preview, Legacy Read Aloud retires Jan 5, 2027; Dec 14 Chat/Work merge + shared ChatGPT/Codex allowance, Skydive on Mac for Business Premium seats; Dec 11 GPT-6.3 Astra, Advanced/Standard Voice retired; Dec 10 custom gifts from ChatGPT Images (US).
- **No ChatGPT Business pricing or partner-program change found.** The GPT-5.6 Dec 23 retirement was *not* visible in the Releasebot entries read today — re-verify before any post repeats it.
- **Pricing NOT re-verified today:** openai.com/business/chatgpt-pricing blocked again (permission request unanswered, 4th run in a row); help.openai.com release notes returned client errors. Today's post states no seat price except OpenAI's own partner-promo example (4 seats at $25 list = $80). Last verified Dec 17: $25 monthly / $20 annual Standard.
- **ABA site outage:** americanbar.org returned an outage notice today; ABA Opinion 512 wording was taken from The Bar Examiner's summary (NCBE).

## Stale posts still needing updates
1. "Same OpenAI pricing" still in: `gpt-5-6-launch-what-it-means-for-business-2026`, `openai-chatgpt-main-street-small-business-2026`, `openai-daybreak-small-business-cybersecurity-2026` (also "authorized OpenAI SMB Channel Partner"). Recommend one scripted sweep in its own commit.
2. `ai-compliance-colorado-eu-small-business-2026` ("roughly the same price as the free-AI tools" — fine) and `chatgpt-business-codex-seats-cutoff-june-2026` — re-check; the Colorado post is the proven citation asset, edit carefully.
3. Partner wording "OpenAI SMB Channel Partner" (describing Sayfe.ai) still in `chatgpt-business-vs-plus`, `chatgpt-business-pricing-2026`, `is-chatgpt-confidential-for-lawyers-chatgpt-business-2026` (disclosure, About, footer). Carried.
4. `chatgpt-vs-claude-small-business-2026` (refreshed today) still links "Workspace Agents" and carries May-2026 Ramp/pricing comparisons; needs a full re-research rewrite once vendor pages are fetchable.
5. ~12 posts still mention the old $30/user price; `chatgpt-business-pricing-2026` needs Premium seats and the Dec 14 merge. Carried.

## Technical SEO / AEO recommendations
- Add the three Dotmail posts (healthcare, accounting, law) to `llms.txt` as a "ChatGPT dots / Dotmail for regulated small businesses" group, and cross-link them from each other's "related" lines.
- Link today's post from `is-chatgpt-confidential-for-lawyers-chatgpt-business-2026`, `chatgpt-for-law-firms` and `/legal`.
- Carried: mobile horizontal overflow (~435px at 390px width) in the post template; normalize index categories; approve WebFetch for openai.com/help.openai.com so pricing can be re-verified.

## Published post
- **Title:** Can a Law Firm CC a ChatGPT Dot on Client Email? Dotmail, Rule 1.6 and Privilege
- **Slug:** `chatgpt-dots-dotmail-law-firm-client-email-confidentiality-privilege-2026` (~2,380 words incl. tables/FAQ; 6 H2s + FAQ; "OK for a dot?" task table; 2–6 seat promo table in percentages; summary highlight box; warning box; 5 FAQs with FAQPage JSON-LD; Article + Breadcrumb schema)
- **Target query:** "is chatgpt confidential for lawyers" / "chatgpt for law firms" / "chatgpt dots email lawyers"
- **Why chosen:** weekend slot, three-way tie → law (oldest last post). Completes the Dotmail series; Dec 15 outbound dot email creates a fresh, specific confidentiality/privilege question no existing post covers.
- **Sources (fetched today):** Releasebot copy of OpenAI release notes; The Bar Examiner (NCBE) summary of ABA Formal Opinion 512; KJK (Oct 1, 2026) on AI access to messages and privilege; CosmoLex guide (updated Nov 19, 2026).
- **Cross-links:** Dotmail healthcare post, Dotmail CPA post, solo-attorney post, court AI-disclosure post, fake-citation post, lawyers-confidentiality post, 20%-off promo post; /legal.
- **Live URL:** https://sayfeai.com/blog/chatgpt-dots-dotmail-law-firm-client-email-confidentiality-privilege-2026

## Refreshed post
- **Slug:** `chatgpt-vs-claude-small-business-2026` (May 21; never modified). Ranks for the "ChatGPT vs Claude for business" comparison query.
- **Was wrong:** "same OpenAI pricing" (partner section and CTA) and an FAQ answer (HTML + JSON-LD) saying a partner "costs the same" — false since Nov 2; called Sayfe.ai an "authorized OpenAI SMB Channel Partner" (3 places); no FTC disclosure.
- **Corrected:** added disclosure and an "Updated (2026-12-20)" note (also flags May-2026 data as not re-checked); replaced same-price lines with OpenAI's partner promotion and the headline offer; FAQ fixed in HTML and JSON-LD; partner wording → Authorized OpenAI Service Partner. Slug and datePublished unchanged; dateModified, modified_time and sitemap lastmod 2026-12-20.
- **Live URL:** https://sayfeai.com/blog/chatgpt-vs-claude-small-business-2026
