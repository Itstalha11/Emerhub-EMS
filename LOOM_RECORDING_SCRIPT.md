# Loom Recording Script — Emerhub Dashboard V1 vs V2

**Title:** Emerhub Client Portal — Dashboard V2 Improvements Walkthrough
**Estimated Duration:** 5–7 minutes
**Prerequisites:** Dev server running (`npm run dev`), browser open to `localhost:3000`

---

## INTRO (30 seconds)

> "Hi everyone. Today I'm going to walk you through the improvements we've made to the Emerhub Client Portal dashboard. We conducted a full UX/UI audit and identified 10 key areas for improvement. Based on that audit, we built a completely redesigned dashboard — Version 2 — that you can compare side-by-side with the original. Let me show you what changed and why."

---

## SHOW V1 FIRST (1 minute)

**Action:** Navigate to `localhost:3000/dashboard`. Scroll slowly through the full page.

> "Here's the current Version 1 dashboard. You'll see a standard admin-style layout: a light gray sidebar on the left with internal labels like 'Entities', 'Tasks', and 'Activities'. The main area has stat cards at the top, a priority tasks list that includes completed items, an entities grid, an activity feed, and a documents section."

**Action:** Point to the sidebar labels, then scroll through each section.

> "Everything is laid out in a single column and all sections compete equally for attention. The main issues identified in the audit were:
>
> - Navigation uses internal jargon that clients wouldn't understand
> - No clear visual hierarchy — everything looks equally important
> - No way to see service progress without clicking into individual projects
> - No urgency indicators for compliance deadlines
> - No human touchpoint — the whole interface feels like generic software"

---

## SWITCH TO V2 (30 seconds)

**Action:** Navigate to `localhost:3000/dashboard-v2`. Pause for a moment to let the full page load.

> "Now here's Version 2. Immediately you'll notice it feels like a different product. Let me walk through each improvement."

---

## TOP BAR & ACCOUNT SWITCHER (30 seconds)

**Action:** Point cursor to the top bar. Click the account switcher dropdown.

> "First, at the top we now have a sticky top bar with an account switcher front and center. Clients managing multiple companies can switch between them instantly. We also have notification, help, and documentation icons easily accessible."

**Action:** Show the dropdown with all accounts and the checkmark on the current one.

> "You can see all corporate accounts listed with the current one checked. Much more accessible than the previous approach where this was buried in the sidebar."

---

## PERSONALIZED GREETING (20 seconds)

**Action:** Point to the greeting area below the top bar.

> "Below that, we have a personalized greeting based on time of day — 'Good morning, John' or 'Good afternoon' — with a contextual subtitle: 'Here's the latest on your business services with Emerhub.' This creates a sense of personal service rather than a generic tool."

---

## QUICK LINK CARDS (30 seconds)

**Action:** Hover over each of the 4 quick link cards slowly.

> "These four quick link cards give immediate access to the most common workflows: My Companies, Action Items, Documents, and Active Services. Notice the live badges — '3 pending' on Action Items, '2 in progress' on Active Services. These give clients a pulse check without even scrolling down."

---

## ACTION REQUIRED BANNER (30 seconds)

**Action:** Point to the action required banner. Highlight the color coding and the individual task items.

> "This is one of the most impactful additions — the Action Required Banner. When there are tasks needing client attention, this appears prominently with color-coded urgency: red for overdue, amber for due soon. Each item shows the entity name and due date. It's dismissable once acknowledged, but impossible to miss. This directly addresses the compliance deadline visibility gap from the audit."

---

## SERVICE PROGRESS TRACKER (45 seconds)

**Action:** Point to the service progress tracker cards. Trace the step indicators from left to right on one of the cards.

> "This is entirely new — the Service Progress Tracker. Each active service gets a visual card showing step-by-step progress. You can see 'Business Registration' is on step 3 of 5 — 'Under Government Review'. The completed steps show checkmarks, the current step has a ring indicator, and upcoming steps are grayed out."

**Action:** Point to the metadata below the progress bar.

> "Below each tracker, there's the estimated completion time and when it was last updated. This is the number one thing clients want to know — 'Where is my application right now?' — and now they can see it at a glance without navigating anywhere."

---

## ACTION ITEMS (30 seconds)

**Action:** Point to the Action Items section. Highlight the priority dots and Review buttons.

> "The old 'Priority Tasks' has been renamed to 'Action Items' and completely cleaned up. We removed completed tasks — this is an action queue, not a history log. Each item has a priority dot, entity context, a due countdown, and a 'Review' button for immediate action. The semantic badges — 'urgent' in red, 'due soon' in amber — use our new consistent badge system."

---

## RIGHT SIDEBAR — OVERVIEW STATS (20 seconds)

**Action:** Point to the overview panel on the right side. Highlight the sub-text alerts.

> "On the right, the stats have been condensed into a compact overview panel. Each number now has actionable context: '18 Action items' is paired with '3 require your action' in red. The stats aren't just decorative anymore — they tell the client when something needs attention."

---

## EMERHUB TEAM WIDGET (30 seconds)

**Action:** Point to the team widget. Highlight the names, roles, and Message buttons.

> "This is another key addition from the audit — the 'Your Emerhub Team' widget. It shows the assigned team members with their names, roles, and a 'Message' button. There's also a general support email in the footer. This builds trust and accountability. The client knows exactly who Sarah Johnson their Account Manager is and can reach her directly."

---

## ACTIVITY FEED (20 seconds)

**Action:** Scroll down to the Recent Activity section. Point to the "Today" and "This Week" group headers.

> "The activity feed is now grouped by time period — 'Today' and 'This Week' — making it easy to catch up. Each entry shows what happened, who did it with their role title, and a semantic badge for the type of update."

---

## SIDEBAR NAVIGATION (30 seconds)

**Action:** Click on the sidebar to expand it. Point to the renamed labels and the active state styling.

> "Finally, the sidebar navigation. We renamed everything to client-friendly language: 'Entities' became 'My Companies', 'Tasks' became 'Action Items', 'Activities' became 'Active Services'. The active state is much clearer with the blue icon accent. We added a search bar with a keyboard shortcut, and a 'What's New' card in the footer so clients can see product updates."

**Action:** Collapse the sidebar to show the icon-only mode.

> "It also collapses cleanly to icon-only mode for more screen space."

---

## WRAP UP (30 seconds)

**Action:** Scroll back to the top of the V2 dashboard.

> "To summarize — V2 transforms the portal from a generic admin dashboard into a client-centric service hub. The five biggest wins are:
>
> 1. **Visual service progress tracking** — clients can see where their applications stand
> 2. **Urgency-coded action banner** — compliance deadlines are impossible to miss
> 3. **Client-friendly language throughout** — no more internal jargon
> 4. **Team visibility** — clients know who's handling their case
> 5. **Clear information hierarchy** — the most important things appear first
>
> Both versions are live right now for comparison. V1 is at `/dashboard`, V2 is at `/dashboard-v2`. We'd love your feedback on V2 before we proceed with rolling it out across the rest of the portal. Thanks for watching."

---

## RECORDING TIPS

- **Screen:** Share full browser window with sidebar visible
- **Resolution:** Record at 1920x1080 for clarity
- **Pace:** Pause 1–2 seconds on each section before speaking to let viewers absorb the UI
- **Cursor:** Use cursor movement to guide attention to the element you're describing
- **Transitions:** When switching from V1 to V2, pause briefly so the contrast is noticeable
