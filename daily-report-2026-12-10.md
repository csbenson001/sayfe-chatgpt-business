# Sayfe.ai Daily Growth & Content Report — 2026-12-10 (Thursday, NEWS/BUYER-INTENT)

Note: no daily reports or posts exist between 2026-11-08 and today. The scheduled run was silent for about a month. Worth checking whether the schedule was paused or failing.

## Top 3 blog ideas
1. **Friday (healthcare): "Can my dental or medical office use ChatGPT dots / agents with patient email?"** Dots now connect to Google, Microsoft and iCloud email and calendars ([Tech My Money, Dec 9](https://techmymoney.com/2026/12/09/openai-dots-personal-agents-chatgpt-plus-worldwide/)). That raises a real PHI question for practices on Business (no BAA). Keep it precise and do not claim HIPAA compliance.
2. **"Copilot without Microsoft 365: is standalone Copilot Business cheaper than ChatGPT Business for a 5-person team?"** As of Dec 1, Microsoft sells Copilot without a Microsoft 365 base subscription ([Neowin](https://neowin.net/news/businesses-can-now-buy-copilot-without-a-microsoft-365-subscription), [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/expanding-the-availability-of-copilot/4578077); not fetched this run, verify price first). This is head-to-head buyer intent. Pair it with the 20% partner math.
3. **"ChatGPT Business usage limits are hitting faster in December: what changed and when Premium seats are worth $125."** OpenAI fixed a billing bug that had under-counted GPT-6.2 usage, so limits are reached about 40% faster on Astra and 25% faster on Sol ([UNILAD Tech, Dec 1](https://www.uniladtech.com/news/ai/chatgpt-change-december-2026-218249-20261201); confirm against OpenAI's own post). Refresh `chatgpt-business-shared-usage-limit-codex-december-2026` at the same time.

## Competitive threats
- **Microsoft (biggest):** from Dec 1, Microsoft 365 Copilot and Copilot Business can be bought without a Microsoft 365 base subscription, at the same price. Users still need licenses for the Office apps they use (Hello Growth and Lilach Bullock recaps; Neowin/Windows Report headlines). This removes the "you must already be a Microsoft shop" objection in head-to-head SMB deals. Usage billing for new Copilot Business licenses follows Jan to Mar 2027 (Hello Growth).
- **Google:** a "Gemini agent" is reportedly rolling out to Workspace organizations of all sizes (dev.to recap, Dec 9; unverified). Gemini 4 Live Translate is in Meet for Business Standard and Plus (Dec 2). Gemini API price doubles on Gemini 4 Carbon/Argon (Dec 1), which matters for API builders, not Workspace seat buyers.
- **Anthropic:** Claude Managed Agents are in public preview on AWS Bedrock (Dec 1). New projects turn on for Claude Team by default from Dec 9 (Hello Growth). These are enterprise and dev moves, not an SMB price threat this week.

## Market intelligence (pricing/program changes, with sources)
- **ChatGPT Business pricing, verified today** against [OpenAI's ChatGPT Business help article](https://help.openai.com/en/articles/8792828): Standard is $25/user/month billed monthly or $20/user/month billed annually. Premium is $125 monthly or $100 annually. API usage is billed separately. Workspace credits extend usage beyond included limits. (openai.com/business/chatgpt-pricing refused automated fetch.)
- **⚠️ Seat minimum discrepancy:** the help article now says "You can start a new ChatGPT Business workspace with 1 paid Standard or Premium seat." The routine prompt and site copy say workspaces start at 2 seats. **Chris to confirm.** If 1-seat workspaces are live, the promo table should add a 1-seat row ($20 instead of $25), and the "starts at 2 seats" copy on the promo post and pricing pages needs to change. Today's post avoids stating a minimum.
- **Custom GPTs retire Dec 11, 2026:** per [OpenAI's Custom GPT retirement and migration FAQ](https://help.openai.com/en/articles/20001519), "Custom GPTs stop running." Migration is to plugins. Custom actions and the selected model do not transfer. The transition "affects all ChatGPT plans" but the detailed schedule is written for Enterprise. Enterprise deferrals run into early 2027: [Campus Technology](https://campustechnology.com/articles/2026/10/05/openai-discontinuing-custom-gpts-and-moving-to-plugin-architecture.aspx) says Feb 11, 2027, and some secondary sites say Feb 28.
- **Salesforce × OpenAI "ChatGPTforce" (Dec 2):** Salesforce and Tableau plugins for ChatGPT are available now. "Plugins work natively inside OpenAI's dots, with access depending on plan and workspace." ([Salesforce](https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/))
- **Businesses in ChatGPT:** this is a business profile plus a customer-facing "Business Agent" for eligible ecommerce and online-service businesses. It launched Nov 10 and expanded outside the US Nov 19. Since Dec 7, a business can share a direct link to its agent ([OpenAI](https://openai.com/index/introducing-businesses-chatgpt/)). This is a potential new Sayfe.ai service line: helping SMBs claim and set up their Business Hub profile.
- **Dots:** expanded to Plus worldwide on Dec 2. Secondary sources conflict on Business Standard/Premium availability (Tech My Money and Hello Growth say yes; the release-notes mirror lists only Plus and Pro). Enterprise dots billing starts Jan 14, 2027. Verify on OpenAI before writing about Business.
- **Usage:** a ChatGPT and Codex shared usage pool is being applied to Plus, Pro and Business in December. A billing-bug fix means limits are reached faster, and Business got a one-off usage reset (UNILAD citing TechRadar).
- **Partner program:** no change found this week.

## Stale posts still needing updates
- `chatgpt-business-shared-usage-limit-codex-december-2026`: check against the December billing-bug fix and the reset.
- `chatgpt-business-20-percent-off-partner-promotion-2026` and pricing pages: the "starts at two seats" line conflicts with the help article's 1-seat minimum (see above). Also, the Nov-6 "Timing note" about referral links being reissued is now a month old; confirm the new link is live and remove the note.
- `chatgpt-codex-business-plugins-small-business-2026` and `chatgpt-business-setup-guide-2026`: may still describe custom GPTs as current. Add the Dec 11 retirement.
- Any post that recommends "build a custom GPT": a site-wide grep finds "custom GPT" mentions in 10+ posts (e.g. `chatgpt-business-prompts-library`, `ai-adoption-checklist-small-business`, `best-ai-tools-small-business-2026`). After Dec 11 these instructions are wrong. Batch-fix them with "build a plugin (skill)" wording.

## Technical SEO / AEO recommendations
- Add the new post to `llms.txt` / `llms-full.txt` under a "ChatGPT changes, December 2026" heading. AI answer engines are getting "what happens to my custom GPTs" questions this week.
- The template post's nav (`public/blog/chatgpt-business-20-percent-off-partner-promotion-2026.html`) differs from the CLAUDE.md canonical nav (it has no Starter Packs link and no OpenAI badge). The routine says copy the template, so new posts inherit this. Decide which nav is canonical and run one site-wide normalization.
- The sitemap `<lastmod>` for /blog was stale (2026-11-08) and is now updated. Consider generating the sitemap from git mtimes in CI so it can't drift.

## Published post
- **Title:** Custom GPTs Stop Running December 11: What ChatGPT Business Teams Should Do Today
- **Slug:** `custom-gpts-retire-december-11-chatgpt-business-plugins-2026` (about 1,990 words; 5 H2s + FAQ; transfer table; promo table for 2–6 seats; highlight box with headline offer; warning box; 5 FAQs with FAQPage JSON-LD; Article and Breadcrumb schema)
- **Target query:** "custom gpts retiring december 11" / "what happens to my custom gpts" / "migrate custom gpt to plugin", with a buyer-intent bridge to Plus → Business.
- **Why chosen:** it is a dated, hard deadline tomorrow that affects every ChatGPT customer, and no existing post covers it. Our own May post told readers the date was "TBD" and the target was Workspace Agents, both now wrong.
- **Live URL:** https://sayfeai.com/blog/custom-gpts-retire-december-11-chatgpt-business-plugins-2026

## Refreshed post
- **`openai-workspace-agents-chatgpt-business-replace-custom-gpts`** (May 19). It said the custom GPT cutoff date "has not been announced," that GPTs must migrate to Workspace Agents, and that Plus/Pro/Free "continue to have Custom GPTs." All three are now false.
- **Corrected:** the intro sentence, two comparison-table cells, the migration-plan lead paragraph, the "migration cliff" limitation, the deprecation FAQ (HTML and JSON-LD) and the Plus/Pro FAQ (HTML and JSON-LD). Also changed "authorized OpenAI SMB Channel Partner" to "Authorized OpenAI Service Partner" in 3 places, and updated the index card excerpt.
- Added an "Updated (2026-12-10)" box linking OpenAI's FAQ and the new post. Slug and datePublished are unchanged; dateModified and the sitemap lastmod are now 2026-12-10.
- **Not changed (unverified, left as published):** Workspace Agents plan availability and credit-pricing statements, and the "60+ apps" connector list.
- **Live URL:** https://sayfeai.com/blog/openai-workspace-agents-chatgpt-business-replace-custom-gpts

---

# Second run — 2026-12-10 (same day, second scheduled firing)

The routine fired a second time today; the 00:23 CST run had already published. This run shipped a different post and refresh, so nothing was duplicated. **If two runs a day is not intended, check the schedule.**

## Top 3 blog ideas (new)
1. **Friday (healthcare): "Should a medical or dental practice claim its ChatGPT Business Hub listing?"** It's free and only shows aggregate data, but Persona verification and a published profile that "OpenAI Support is unable to delete, unpublish, or hide" are worth a careful walkthrough. Don't claim HIPAA relevance unless OpenAI says so.
2. **"ChatGPT Business for 1 person: can a solo owner buy it now?"** chatgpt.com/pricing says "Each Business workspace supports 1–200 seats." That's buyer intent for solo attorneys, CPAs and consultants. Needs Chris's call on the promo math for 1 seat first.
3. **"Salesforce workflows in ChatGPT (beta, Dec 2): what a 10-person sales team can do with it."** Per aiparabellum's release-notes recap, a Salesforce admin must enable it, and ChatGPT workspace admins control which tools can change records. Verify on OpenAI's release notes (the fetch failed this run).

## Competitive threats
- No new SMB-specific Microsoft, Google or Anthropic move found for Dec 3–10 beyond what the morning run logged. Microsoft's Copilot without a Microsoft 365 base license (Dec 1) is still the biggest head-to-head threat, and the Nov 5 post already covers it.

## Market intelligence
- **⚠️ Seat range, now confirmed on OpenAI's own pricing page:** [chatgpt.com/pricing](https://chatgpt.com/pricing/) says "Each Business workspace supports 1–200 seats." Site copy still says "starts at 2 seats" (promo post, routine prompt) and "149 max" (CLAUDE.md Key Messaging, possibly other pages). **Chris to decide** the 1-seat promo math, then run a site-wide fix.
- **Expired promo:** chatgpt.com/business said "Create a new ChatGPT Business workspace by Dec 7 and get double the included usage on Standard and Premium seats through Dec 31." The window has closed; don't advertise it.
- **Business Hub ([OpenAI](https://openai.com/index/introducing-businesses-chatgpt/), [help article](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt)):** a free listing claim with Persona ID verification. Business Agents are U.S. ecommerce and online-service only per the help article, though OpenAI's announcement page says non-U.S. agents opened Nov 19. Dec 7 added a shareable agent link. **Service-line idea:** a "Claim & optimize your ChatGPT listing" offer could be a low-friction door-opener that leads into ChatGPT Business seats.
- **Pricing not re-verified this run:** help.openai.com articles 8792828 and 8792536 and openai.com/business/chatgpt-pricing all failed to fetch, and chatgpt.com/pricing didn't render Business prices. The new post states no dollar prices. The morning run verified $25 monthly / $20 annual Standard.
- **Partner program:** no change found.

## Stale posts still needing updates
- Site-wide: "149" seat-limit copy and "starts at 2 seats", pending Chris's decision.
- The custom GPT batch from the morning report is still open: `chatgpt-business-prompts-library`, `ai-adoption-checklist-small-business`, `best-ai-tools-small-business-2026`, `chatgpt-business-vs-plus`, `chatgpt-codex-business-plugins-small-business-2026` and others. After tomorrow, their custom GPT instructions are wrong.
- Many older posts still say "OpenAI SMB Channel Partner" or "authorized OpenAI SMB Channel Partner" in footers and disclosures. Normalize them to "Authorized OpenAI Service Partner".

## Technical SEO / AEO
- **Mobile overflow from the nav:** at 390px wide the template nav (`ul.nav-links` / `.nav-cta`) pushes the page to 435px, which causes horizontal scroll on phones. This affects the promo template and every post copied from it. Fix it once in a nav normalization pass; this run left the nav alone, per the routine.
- Add Business Hub vs. ChatGPT Business disambiguation to `llms.txt`. Answer engines will get "is Business Hub the same as ChatGPT Business" questions, and we now have the answer page.

## Published post
- **Title:** ChatGPT Business Hub vs. ChatGPT Business: How to Claim Your Business in ChatGPT (and Why It's Not the Same Plan)
- **Slug:** `chatgpt-business-hub-vs-chatgpt-business-claim-your-business-2026` (2,028 words; 5 content H2s plus FAQ; side-by-side table; warning box; offer highlight box; 5 FAQs with FAQPage JSON-LD; Article and Breadcrumb schema)
- **Target queries:** "claim your business in chatgpt", "chatgpt business hub", "is business hub the same as chatgpt business"
- **Why chosen:** Thursday news/buyer-intent slot. It's dated news (Dec 7 shareable agent link, Dec 8 SEJ coverage), no existing post covers it, and the name collision with "ChatGPT Business" funnels searchers straight to our product. No dollar prices are stated because pricing couldn't be re-verified this run.
- **Live URL:** https://sayfeai.com/blog/chatgpt-business-hub-vs-chatgpt-business-claim-your-business-2026

## Refreshed post
- **`chatgpt-business-setup-guide-2026`** is a high-intent setup page. Step 6 told readers to "Create a GPT", which stops running tomorrow.
- **Corrected:**
  - Step 6 now covers plugins and migration.
  - The custom GPT FAQ is corrected (HTML and JSON-LD).
  - Meta descriptions and the TOC are updated.
  - "149 team members" now reads 1–200 seats, per chatgpt.com/pricing.
  - The "Same $25/$20 price as direct ChatGPT Business signup" bullet is replaced with the 20% partner-only offer.
  - The footer now says "Authorized OpenAI Service Partner".
- Added an "Updated (2026-12-10)" note. dateModified and the sitemap lastmod are now 2026-12-10, and the index card excerpt is updated.
- **Not changed:** list prices ($25/$20), which were verified by the morning run and not re-fetched here.
- **Live URL:** https://sayfeai.com/blog/chatgpt-business-setup-guide-2026
