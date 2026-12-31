# Growth Report — 2026-12-31 (Thursday: AI-assistant pages + buyer-question queue)

## Index health baseline
- `public/blog/index.html` before edits: 209,786 bytes, 113 `blog-card` articles (113 posts + index). Healthy.
- After: 211,503 bytes, 114 cards; ItemList renumbered, `numberOfItems` 114.

## Growth page work
- **Page:** `public/openai-smb.html` → https://sayfeai.com/openai-smb (dateModified 2026-05-17 → 2026-12-31; URL, datePublished and design unchanged).
- **What changed:**
  - The "How much does ChatGPT Business cost for SMBs?" answer (visible FAQ and FAQPage JSON-LD) is now a direct, quotable answer. It covers OpenAI's $25 monthly / $20 annual Standard seat price, 1 to 200 seats, and the partner promotion. It gives monthly totals for 2, 3, 4, 5 and 10 seats ($40 / $60 / $80 / $100 / $225). It says the 20% doesn't stack with annual billing and that annual costs less from 6 seats up, and that Premium isn't covered. It links /chatgpt-business.
  - Removed a sentence that contradicted the core message: "The same $25/$20 you would pay OpenAI directly."
  - Removed every custom-GPT promise; the page now says setup help, tested prompts, or plugins and skills. Custom GPTs stopped running on 2026-12-11.
- **Evidence:** ChatGPT cites Madewell AI on price questions. Madewell's pricing page (updated Dec 3, 2026) answers "What does ChatGPT Business cost for my team size?" and "Is annual or monthly billing cheaper?" in its FAQ, with a 5-seat figure. Our /openai-smb page had not been touched since May. Its price answer gave per-seat prices only, with no team totals, and still contained a "same as direct" line and custom-GPT selling. Competitor Kolvo still tells buyers there's a 2-seat minimum. An exact, current answer with team totals is what an assistant can quote over theirs.

## Stale-fact sweep (8 posts, each with an "Updated (2026-12-31)" note, dateModified and sitemap lastmod bumped)
Removed the "2-seat minimum" or "2-149 people" claims and replaced them with OpenAI's current rule (1 to 200 seats, per Help Center articles 8542115 and 8792536):
`chatgpt-business-vs-copilot-vs-gemini-smb-2026`, `best-ai-tools-small-business-2026`, `chatgpt-vs-claude-small-business-2026`, `chatgpt-healthcare-hipaa-2026`, `chatgpt-for-dental-office-medical-practice-hipaa-baa-2026`, `chatgpt-for-accountants-cpa-firms-irs-ai-guidance-7216-2026`, `chatgpt-for-solo-attorneys-intake-engagement-letters-conflict-checks-2026`, `chatgpt-for-bookkeepers-month-end-close-1099-season-2026`.

## Published post
- **Title:** How Much Does ChatGPT Business Cost for a 5-Person Team? (Plus 2, 3 and 10)
- **Slug:** `chatgpt-business-cost-5-person-team-2027`. About 1,440 words, 5 content H2s plus an FAQ. Includes a team-size cost table, a 48-month total table, a rule-of-thumb highlight box and a headline-offer box, 4 FAQs with FAQPage JSON-LD, and Article and Breadcrumb JSON-LD.
- **Target query:** "how much does chatgpt business cost for 5 users" / "chatgpt business price small team" / "chatgpt business monthly vs annual".
- **Why chosen:** Thursday queue item #1. No existing post answers it directly; `chatgpt-business-pricing-2026` is an April price-cut explainer. Madewell owns the team-size answer. The post is honest that annual billing wins from 6 seats up.
- **Sources (fetched today):** [OpenAI Help — ChatGPT Business FAQ](https://help-lb.openai.com/en/articles/8542115-chatgpt-business-general-faq) and [OpenAI Help — billing and seats](https://help-lb.openai.com/en/articles/8792536) (stored copies, date unknown). They give $25/$20 Standard, $125/$100 Premium, 1-seat start, 200 max, prorated adds, and reductions at the next cycle. Promo examples are OpenAI's (4 seats $80; 6 seats $125).
- **Verification caveat:** openai.com/business/chatgpt-pricing returned a client error again, so prices were checked against OpenAI's Help Center rather than its pricing page. The post says so and tells buyers to confirm at checkout.
- **Cross-links:** 20% promo post, Standard vs Premium seats, shared usage limit, Copilot $18 promo post, Business vs Plus; /chatgpt-business, /professional-services, /legal, /get-started.
- **Live URL:** https://sayfeai.com/blog/chatgpt-business-cost-5-person-team-2027

## Top 3 ideas
1. **Thursday queue #2 (next Thu):** "ChatGPT Business monthly vs annual billing." Today's post covers the headline, but a dedicated page can go deeper: switching takes effect at renewal, reductions, and the 6+ seat break-even.
2. **Tuesday offer pages:** the promo post still says "if you choose annual billing, confirm the discounted rate at checkout," which conflicts with the rule that the 20% doesn't stack with annual. It also says "Buy direct and you pay the full $25," which ignores the $20 annual price. Fix both Tuesday and link the new 5-person post from it.
3. **Healthcare (Tue rotation):** front-desk and chiropractic office use case, with promo math for 2 to 5 people (carried from 12-30).

## Competitive threats
- **Madewell AI** remains the price-question leader: separate pages for pricing by team size and the free-seat change, both with FAQs that match buyer questions word for word. Today's post and the /openai-smb answer are aimed at this.
- **More partner perk pages are running the same 20% offer:** Belden Studio (belden.studio/openai, "Get ChatGPT Business for $20 a month", 11 FAQs), Kolvo (kolvo.app, savings table by seat count), efficient.app deals, nvelope, cloudstride. The offer is becoming a commodity, so service, speed of link delivery and trust are what's left to compete on.
- **Kolvo states a 2-seat minimum.** That is out of date and a chance for us to be the accurate answer.

## Market intelligence (since last run)
- **No ChatGPT Business price or plan change found.** OpenAI Help Center: Standard $25 monthly / $20 annual; Premium $125 / $100; 1 to 200 seats (the 200 cap since Aug 24, 2026).
- **Dec 23:** OpenAI retired GPT-5.6 Sol (Chat) and Sol/Terra (Work) for paid users; GPT-5.6 Luna remains ([Releasebot mirror of OpenAI model release notes](https://releasebot.io/updates/openai)).
- **Dec 23:** sound generation rolling out to all paid plans on web and desktop (same source).
- **Dec 22:** meeting follow-along in the macOS app for eligible Business users (Releasebot).
- **Jan 1, 2027:** usage billing for new Copilot Business licences starts, per [Hello Growth's December timeline](https://hellogrowth.ai/en/blog/ai-news-december-2026). This is today's 12-28 post topic; watch for January pricing coverage.
- **Coverage gap:** OpenAI's Business release notes and pricing page could not be fetched, and the Releasebot copy stops at Dec 24. No Dec 25–31 items were verified.

## Stale posts still needing updates
1. **About 22 more posts still say "2-seat minimum" or "2-149."** The biggest is `chatgpt-business-vs-enterprise-2026`, with 9 instances tied to "Enterprise 150+ / 150-seat minimum" claims that need checking against OpenAI before rewriting. Others include: `1-million-businesses-using-chatgpt`, `openai-ipo-*` (2), `86-percent-small-businesses-failing-at-ai-integration-gap`, `openai-partner-network-150-million-*`, `microsoft-copilot-meltdown-*`, `copilot-business-usage-based-billing-*`, `openai-workspace-agents-*`, `chatgpt-ads-business-data-privacy-2026`, `ai-tool-sprawl-*`, `chatgpt-goal-mode-*`, `chatgpt-super-app-overhaul-*`, `chatgpt-business-codex-seats-cutoff-june-2026`, `openai-killed-sora-*`, `openai-chatgpt-model-retirement-*`, `chatgpt-ads-manager-*`, `openai-chatgpt-main-street-*`, `samsung-chatgpt-enterprise-*`, `chatgpt-codex-business-plugins-*`, `github-copilot-token-billing-*`, `chatgpt-active-sessions-security-*`.
2. **Custom-GPT promises:** heaviest in `86-percent-small-businesses-failing-at-ai-integration-gap` (17), `ai-adoption-checklist-small-business` (10), `chatgpt-business-setup-guide-2026` (9), `chatgpt-professional-services` (7), plus `llms.txt` (nonprofit Starter Pack lists "Grant Proposal GPT", etc.). The retirement posts mention custom GPTs legitimately.
3. **`/openai-smb`:** "OpenAI cut Business standard-seat pricing by $5/month on April 2, 2026" and "CSA STAR certified" were left as they were, unverified this run.

## Technical SEO / AEO recommendations
- Link the new 5-person post from /chatgpt-business and the promo post (Tuesday work) so the offer pages pass authority to the price-question page.
- Add a "pricing by team size" FAQ to /openai-smb-partner and llms.txt that matches the wording now on /openai-smb. llms.txt already has the examples; adding 3 seats would make the phrasing consistent.
- OpenAI's pricing page has now been unreadable for many runs. A pasted, dated price sheet in the repo (for example `docs/openai-pricing-snapshot.md`) would let runs cite the pricing page and not only the Help Center.
