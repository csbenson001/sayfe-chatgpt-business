# Sayfe.ai Daily Growth Report — 2026-12-26 (Saturday)

Weekend rotation: the vertical with the fewest posts in the last 30 days. Healthcare had 2 (Dec 11, Dec 18), accounting 3 and law 4, so today's post is **HEALTHCARE**.
Index baseline before editing: `public/blog/index.html` 200,185 bytes, 108 `blog-card`s, 108 posts. Healthy. After: 1 card added (109). The ItemList JSON-LD said `numberOfItems: 106` while it held 108 entries. It now says 109 and matches.
There was no Dec 25 run (no report or commit for 2026-12-25).

## Top 3 blog ideas
1. **Monday news (Dec 28): "Copilot Business promo ends Dec 31: what a 2–5 person team pays in January."** Carried from 12-24. Read Microsoft's pricing page first.
2. **Tuesday law (Dec 29): "Can a law firm use ChatGPT dot meeting notes on client calls?"** Same Dec 22 feature as today's post. The angle is Rule 1.6, privilege, and the fact that the dot is invisible to the other side. All-party consent states make recording a client or opposing counsel without telling them risky. This is a strong buyer-intent query and no post covers it.
3. **Wednesday accounting (Dec 30): "ChatGPT for tax season 2027: a January checklist for a 3-person CPA firm."** The prompt says to lean into tax season from January. Tie it to the WISP and Section 7216 posts.

## Competitive threats
- **Biggest threat: Google Workspace's bundled Gemini agent** (from Dec 16; see the 12-24 report). Today's search turned up nothing new from Google.
- **Meeting-note tools in general.** OpenAI's dot notes are invisible to attendees, which separates it from Zoom/Teams/Otter-style bots and from Microsoft and Google's built-in recaps, which show a visible notice. For regulated SMBs that's a selling point for us *only* if we also sell the governance (admin settings, a consent script). That's the service angle in today's post.
- Microsoft: the standalone Copilot Business $18 promo ends Dec 31 (carried; not re-read today). Anthropic: nothing new for SMB found.

## Market intelligence (pricing / program changes, with sources)
- **ChatGPT Business pricing: NOT verified today.** openai.com/chatgpt/pricing, openai.com/business/chatgpt-pricing and help.openai.com refused WebFetch ("PROVENANCE_REQUIRED / permission request not answered"). That makes **9 straight runs** without the official pricing page. Today's post states no ChatGPT dollar prices; its promo table is in percentages. **Chris: approve WebFetch for openai.com and help.openai.com for scheduled runs.**
- **Dec 22: "Your dot can follow along in meetings."** Business and Enterprise, macOS desktop app only. The dot uses the computer's audio, doesn't join as a participant, and stores notes and action items in ChatGPT Space ([latest.md mirror of OpenAI release notes](https://latest.md/chatgpt/31573); [Slate, Dec 23](https://www.slate.co.il/en/news/2026-12-23-openai-lets-chatgpt-dots-take-meeting-notes-on-a-mac); [Digital Applied, Dec 22](https://www.digitalapplied.com/blog/chatgpt-dot-meeting-notes-plans-setup-permission); [Marius Lau, Dec 25](https://mariuslau.substack.com/p/chatgpt-can-now-take-notes-in-your)). Digital Applied says there's no extra charge, and Enterprise billing for dots starts Jan 14, 2027 (secondary, not verified).
- **HIPAA (primary source, readable today):** [OpenAI HIPAA guide, posted July 9, 2026](https://cdn.openai.com/osa/hipaa-guide.pdf): "ChatGPT Business are not Eligible Services." [OpenAI's HIPAA-eligible products article](https://help-lb.openai.com/en/articles/20001069-hipaa-eligible-products-and-functionality) lists ChatGPT for Healthcare, Enterprise with Regulated Workspace, FedRAMP, **ChatGPT for Clinicians** (new to our records), and two API configurations. This is a better citation than the third-party Keeping/Databasin quotes the 12-18 post uses. Consider swapping them in.
- **Seat-minimum conflict, still open:** Slate (Dec 23) says "A Business workspace can start with a single paid seat." The site and this prompt say 2. Unresolved until OpenAI's page can be read. **Chris: please confirm.**
- Secondary-source pricing seen (not used, not verified): Slate lists Standard $20 annual / $25 monthly and Premium $100 / $125.
- Healthcare regulation: Louisiana Act 649 (verbal disclosure before AI-transcribed recording) and Rhode Island's AI notification act ([PYMNTS, Nov 4](https://www.pymnts.com/healthcare/2026/as-ai-listens-in-on-doctor-visits-states-are-writing-the-rules/)). *Washington v. Sutter Health* ambient-AI class action, N.D. Cal., April 2026 ([Becker's](https://www.beckershospitalreview.com/strategy/ambient-ai-lawsuit-highlights-importance-of-patient-consent)).
- No partner-program change found.

## Stale posts still needing updates
1. "Same OpenAI pricing" lines are still in `gpt-5-6-launch-what-it-means-for-business-2026` (CTA + About) and `openai-daybreak-small-business-cybersecurity-2026` (CTA + About). **6th report flagging these.** A 10-minute scripted sweep would clear both. The other pattern hits (`chatgpt-business-vs-plus`, `chatgpt-business-codex-seats-cutoff-june-2026`, `ai-compliance-colorado-eu-small-business-2026`) compare Business with Plus or shadow tools, not with buying direct, so they're lower priority, but their $20/$25 figures are unverified.
2. `faq.html` was refreshed today (below). It still quotes $25/$20 list prices that couldn't be re-verified today, plus "1 million+ businesses" and a Copilot/Gemini comparison that should be re-checked.
3. `chatgpt-dotmail-medical-dental-practice-patient-email-2026`: swap the Keeping/Databasin BAA citations for OpenAI's own HIPAA guide.
4. `google-gemini-price-cut-vs-chatgpt-business-2026` probably predates the Dec 16 bundling (carried).
5. CLAUDE.md "Key Messaging" still says "same price as direct" and "149 max team seats". The prompt overrides it, but future editors read CLAUDE.md. Recommend Chris update it.

## Technical SEO / AEO recommendations
- `faq.html` has FAQPage JSON-LD that LLMs quote directly. Its "exact same pricing as buying direct", "149 seats" and "GPT-5.5/GPT-4o/DALL-E" answers were AEO liabilities and are fixed today. Consider adding a `dateModified` (WebPage schema) to faq.html so crawlers see freshness.
- Add today's post to `llms.txt` under healthcare. Link it from `chatgpt-dotmail-medical-dental-practice-patient-email-2026` and `chatgpt-for-dental-office-medical-practice-hipaa-baa-2026`.
- Normalize "News & Trends" vs "News &amp; Trends" card categories (carried).

## Published post
- **Title:** Can a Medical or Dental Office Use ChatGPT's Dot Meeting Notes? Where the HIPAA Line Is
- **Slug:** `chatgpt-dot-meeting-notes-medical-dental-practice-hipaa-2026`. About 2,400 words incl. tables and FAQ. 5 content H2s + FAQ, a meeting-by-meeting "OK for dot notes?" table, a 2–6 seat promo table in percentages, a highlight box, a warning box, a 6-step setup checklist, 5 FAQs with FAQPage JSON-LD, and Article + Breadcrumb schema.
- **Target query:** "chatgpt meeting notes hipaa" / "hipaa chatgpt business" / "chatgpt for dental office" / "chatgpt for medical practice".
- **Why chosen:** weekend slot went to healthcare (fewest posts in 30 days). It was the top healthcare idea from 12-24 and is tied to a dated development (Dec 22). No existing post covers it. The feature is invisible to attendees and hears the room, so it's a real PHI risk for practices, and we can cite OpenAI's own HIPAA guide.
- **Sources (fetched today):** latest.md, Slate, Digital Applied, Marius Lau, OpenAI HIPAA guide (cdn.openai.com), OpenAI HIPAA-eligible products article (help-lb.openai.com), PYMNTS, Becker's, Paubox.
- **Cross-links:** HIPAA/BAA practice guide, Dotmail practice post, Standard vs Premium seats, 20% promo post, ChatGPT Health/Zocdoc post; /healthcare, /chiropractic.
- **Live URL:** https://sayfeai.com/blog/chatgpt-dot-meeting-notes-medical-dental-practice-hipaa-2026

## Refreshed page
- **Page:** ChatGPT Business FAQ & Knowledge Base, `/faq` (`public/faq.html`)
- **Why chosen:** it's the site's most-quoted answer page. Its FAQPage JSON-LD feeds AI assistants directly, and its "How much does ChatGPT Business cost?" answer still said "exact same pricing as buying direct from OpenAI", which has been false since Nov 2. That's a higher traffic risk than the two flagged blog posts.
- **Corrected:**
  - Both same-price claims (JSON-LD cost answer and the visible "How do I get ChatGPT Business" answer) now describe OpenAI's partner promotion.
  - Seat range "up to 149" / "2–149" is now "2 to 200" in 5 places, and Enterprise is "sales-led" (matches the Business vs Plus post refreshed 12-23).
  - "Custom GPTs" is now "plugins" in 7 places (custom GPTs were retired Dec 11).
  - The model answer no longer lists GPT-5.5, GPT-4o or DALL-E. It says "OpenAI's current models" and links the GPT-6.3 Astra post.
  - Copilot "$30/user/month, M365-integrated" now notes standalone availability since December 2026.
  - Added a dated "Updated (2026-12-26)" note. Sitemap lastmod is 2026-12-26.
- **Live URL:** https://sayfeai.com/faq

## Publish status
- Commit `9190177` pushed to main. Verified live (all HTTP 200): the post shows its H1, /blog shows the new card, /faq shows the 2026-12-26 update note.
- IndexNow: HTTP 200 for the new post, /faq, /blog and /sitemap.xml.
