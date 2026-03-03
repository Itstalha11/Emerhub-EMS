# Emerhub Client Portal — Dashboard V1 vs V2 Improvement Report

**Prepared for:** Emerhub Stakeholders
**Date:** March 2, 2026
**Context:** Following a comprehensive UX/UI audit of the Emerhub Staff Portal, a redesigned dashboard (V2) was created at `/dashboard-v2` to address all findings. The original dashboard remains untouched at `/dashboard` for side-by-side comparison.

---

## Executive Summary

The V2 dashboard transforms the Emerhub portal from a generic admin-style interface into a **client-centric service portal**. Every change was driven by the UX/UI audit report and benchmarked against modern SaaS products (ClickUp, Maze, Remote, Airwallex). The redesign focuses on three pillars: **actionability**, **clarity**, and **trust**.

---

## 1. Navigation & Sidebar

| Aspect | V1 | V2 |
|--------|----|----|
| **Background** | Light gray (#F9FAFB) | Clean white with subtle gray-100 border |
| **Labels** | Internal jargon: "Entities", "Tasks", "Activities", "Catalog" | Client-friendly: "My Companies", "Action Items", "Active Services", "Service Catalog" |
| **Group headings** | "Menu", "Activities", "Catalog", "Corporate Accounts" | Removed "Menu" (unnecessary); grouped by domain: Overview, Services, Other |
| **Active state** | Subtle background change | Blue accent (#2D96FF) on icon + highlighted background, bold text |
| **Search** | Not present in sidebar | Command palette search bar (Cmd+K) in header |
| **Footer** | Theme toggle inline | "What's New" card with badge count + cleaner user dropdown |

**Why it matters:** Clients no longer need to decode internal terminology. Navigation speaks their language and makes the most important sections immediately findable.

---

## 2. Dashboard Landing Page — Visual Hierarchy

**V1 layout:** Vertical stack — PageHeader, 4 stat cards, priority tasks card, entities card, activity card, documents card. All sections compete equally for attention.

**V2 layout:** Intentional hierarchy with two-column responsive grid:

- **Top bar:** Account switcher dropdown + notification bell + help/docs icons
- **Greeting:** Personalized ("Good morning, John") with contextual subtitle
- **Quick links:** 4 feature cards with badges ("3 pending", "2 in progress")
- **Action banner:** Urgency-coded dismissable alert for tasks requiring attention
- **Main column (60%):** Service progress tracker, action items list, grouped activity feed
- **Side column (40%):** Overview stats, Emerhub team widget, recent documents

**Why it matters:** Information is now prioritized by what the client needs to act on first, rather than presented as an equal-weight data dump.

---

## 3. Personalized Greeting (New in V2)

V1 shows a generic "Dashboard" header with "Overview of your Emerhub staff portal activities."

V2 uses a **time-based personalized greeting**: "Good morning, John" with a subtitle: "Here's the latest on your business services with Emerhub."

**Why it matters:** Creates a sense of personal service. The client feels the portal is built for them specifically, not a generic tool.

---

## 4. Action Required Banner (New in V2)

V1 has no urgency notification system. Urgent tasks are buried in a general "Priority Tasks" card alongside completed items.

V2 introduces a **prominent, dismissable action banner** at the top of the page that:

- Color-codes by urgency (red for overdue, amber for due soon, gray for normal)
- Lists tasks with entity name and due date
- Shows a clear "View all action items" link
- Can be dismissed when acknowledged

**Why it matters:** Critical compliance deadlines are impossible to miss. The urgency-tiered system ensures clients immediately see what needs their attention.

---

## 5. Service Progress Tracker (New in V2)

V1 has no visibility into active service progress on the dashboard. Clients must navigate to individual project pages.

V2 features a **visual step-by-step progress tracker** for each active service:

- Horizontal step indicators (completed checkmark, current ring, upcoming circle)
- Connecting lines showing progress flow
- Current step label: "Step 3 of 5 — Under Government Review"
- Estimated completion time and last update timestamp

**Why it matters:** Clients can see at a glance where their services stand without drilling into individual pages. This addresses the #1 client anxiety: "What's happening with my application?"

---

## 6. Semantic Badge System

| V1 | V2 |
|----|----|
| Generic badges with default/secondary variants | Unified semantic system with 5 color tiers |
| Same blue badge for both "Active" and "Approved" | Green: Active / Approved / Completed |
| No visual urgency differentiation | Amber: Pending / Under Review / Due Soon |
| | Red: Urgent / Overdue / Alert |
| | Blue: New / Updated / Info |
| | Gray: Archived / Draft |

**Why it matters:** Users can scan any page and instantly understand status by color alone. Consistent color language reduces cognitive load across the entire portal.

---

## 7. Action Items (formerly "Priority Tasks")

| V1 | V2 |
|----|----|
| Shows completed tasks (grayed out, cluttering the list) | Only shows actionable items |
| Left-border color coding | Priority dots (red/amber/gray) + semantic badges |
| No direct CTA | "Review" button on each item |
| Generic "View all tasks" link | "Due in Xd" countdown with "View all" link |

**Why it matters:** The task list is now a clean action queue, not a historical log. Each item has a clear next step.

---

## 8. Emerhub Team Widget (New in V2)

V1 has no human presence. The dashboard is entirely data-driven.

V2 introduces a **"Your Emerhub Team" widget** in the right column showing:

- Assigned team members with avatars, names, and roles
- "Message" button per team member
- General support email in footer

**Why it matters:** Builds trust and accountability. Clients know exactly who is handling their case and how to reach them.

---

## 9. Account Switcher

V1 embeds the account switcher deep in the sidebar header as a dropdown.

V2 places the **account switcher prominently in the top bar** with:

- Company initial badge + full name
- Dropdown with all accounts + checkmark for current selection
- "Manage accounts" link

**Why it matters:** Multi-entity clients can switch context quickly without losing their place in the sidebar navigation.

---

## 10. Activity Feed

| V1 | V2 |
|----|----|
| Flat undifferentiated list | Grouped by "Today" and "This Week" |
| Generic actor names | Actor name + role (e.g., "Sarah Johnson, Account Manager") |
| Standard badges | Semantic badges (new / updated / completed / alert) |

**Why it matters:** Temporal grouping makes it easy to catch up on what happened recently without scrolling through a long undifferentiated list.

---

## 11. Stats / Overview

V1 uses 4 stat cards with colored icon backgrounds (blue, green, purple, orange) in a horizontal grid.

V2 uses a **compact overview panel** in the right column with:

- Large bold numbers (28px) with labels below
- Contextual alerts: "3 require your action" (red), "2 in progress" (amber)
- No colored icon backgrounds (cleaner, more modern)

**Why it matters:** Stats are no longer decorative. Each number has actionable context that tells the client if something needs attention.

---

## 12. Quick Link Cards (New in V2)

V1 has no quick navigation on the dashboard page.

V2 features a **4-card quick link row** with:

- Icon, title, description, and arrow
- Live badges: "3 pending", "2 in progress"
- Hover states with border and shadow

**Why it matters:** Gives clients immediate access to the four most common workflows from the dashboard without using the sidebar.

---

## Design System Improvements

| Aspect | V1 | V2 |
|--------|----|----|
| **Color palette** | Theme-variable based (purple, blue, green, orange) | Restrained: gray/white base, #2D96FF blue accent, semantic status colors |
| **Card style** | Standard cards with borders | Rounded-xl with gray-200 border, hover shadow |
| **Typography** | Default sizing | Precise sizing (11–28px), tighter heading tracking |
| **Spacing** | Uniform spacing | Intentional rhythm with varied section gaps |
| **Max width** | Full width | 1200px max centered for readability |

---

## New Components Built

| Component | Purpose |
|-----------|---------|
| `sidebar-v2.tsx` | Client-friendly navigation with blue accents |
| `semantic-badge.tsx` | 5-tier color-coded status badges |
| `action-required-banner.tsx` | Urgency-coded dismissable task alert |
| `service-progress-tracker.tsx` | Visual step-by-step service progress |
| `emerhub-team-widget.tsx` | Assigned team display with messaging |

---

## How to Compare

Both versions are live simultaneously:

- **V1 (original):** `/dashboard`
- **V2 (redesign):** `/dashboard-v2`

No existing pages, components, or styles were modified. V2 is entirely additive.
