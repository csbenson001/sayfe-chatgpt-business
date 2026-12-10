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
