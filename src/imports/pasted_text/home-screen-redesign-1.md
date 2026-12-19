Redesign the Home screen content only. Keep the existing visual 
design language, colors, typography, spacing system, border radius, 
and background color (#e8ede0) exactly as they are. Only replace 
and restructure the content blocks as specified below. Do not touch 
any other screen.

---

SECTION 1: PERSONALIZED GREETING (top, below status bar)

Remove "196 WEEKS POSTPARTUM, MAYA" and the current heading.
Replace with:

- Small label above: "You're 6 weeks postpartum, Maya."
  Style: small caps or 12px uppercase, secondary text color, 
  left-aligned, 24px from left edge
  
- Heading below: "How are you healing today?"
  Style: match existing heading size and weight, left-aligned
  Keep the profile avatar in the top right corner exactly as-is

- Warm sentence below heading, based on week range:
  Weeks 1–2: "The hardest days are still ahead — you are already 
    doing it."
  Weeks 3–6: "This is one of the hardest stretches. You are not 
    alone in feeling this way."
  Weeks 7–12: "You are past the first wave. Keep going."
  Weeks 13–26: "Half a year of showing up for yourself and your 
    baby. That matters."
  Week 26+: "Every day you check in is a day you chose yourself."
  Style: 14px, secondary text color, left-aligned, 8px below 
  the heading, no bold

- Default to 6 weeks if no birth date is set in onboarding

---

SECTION 2: RECOVERY RING (centerpiece card)

Keep the existing cream/warm white card container exactly as-is 
(same border radius, padding, shadow if any, background color).

Replace the "1375 DAYS" content inside with:

- Large circular progress ring, centered left in the card
  Size: match existing ring size exactly
  Fill: animated — on screen load, the ring arc draws itself 
  slowly from 0 to the current value over 1.2 seconds 
  (ease-in-out, not a snap)
  Color: use the existing ring color from the wireframe
  
- Inside the ring, two lines of text centered:
  Line 1: wellness score as a percentage (e.g. "72%") 
    Style: large, bold, primary text color — match existing 
    number style
  Line 2: "your week" 
    Style: 11px, secondary text color, below the number
  
  If no check-in data exists: show "–" as the number and 
  "check in to start" as the label in secondary text

- Right side of the card: keep the two stat chips exactly as-is
  Fix the left chip: show number of check-ins this week (e.g. "6")
    Label: "check-ins" — keep existing green chip style
  Fix the right chip: show current mood trend word (e.g. "lifting")
    Change label from just "lifting" to "Mood: lifting"
    Keep existing pink chip style with weather emoji

- Card subheading: keep "Your recovery is in motion" exactly as-is

---

SECTION 3: DAILY NUDGE (below recovery ring card)

Remove the "I need support now" CTA from this position 
(it moves lower — see Section 5).

Add a new Daily Nudge line directly below the recovery ring card:
- Single line of warm copy, no card container — plain text only
- 16px, secondary text color, left-aligned, 24px left margin
- Rotate through these daily (use day of week to cycle):
  Monday: "You showed up yesterday. That counts."
  Tuesday: "One check-in at a time. You're doing it."
  Wednesday: "Halfway through the week. You are enough."
  Thursday: "You don't have to feel okay to keep going."
  Friday: "You made it to Friday. That's real."
  Saturday: "Rest is not giving up. Rest is part of healing."
  Sunday: "A new week starts when you're ready."
- 16px gap above and below this line

---

SECTION 4: PRIMARY CTA — DAILY CHECK-IN

One large full-width button, centered:
- Label: "Start today's check-in"
- Width: 342px
- Height: 56px
- Border radius: 14px
- Style: match existing primary button color and text style 
  from the wireframe exactly
- This is the only primary action on the screen
- 16px gap above (from Daily Nudge), 16px gap below

---

SECTION 5: QUICK ACCESS CARDS (3 cards in a row)

Three equal-width cards in a single horizontal row below the CTA:
- Each card: approximately 100px wide, auto height, 
  border radius 12px, match existing card background color
- Gap between cards: 8px
- Total row width: 342px

Card 1 — Calm Mode:
  Icon: breathing/wave icon from existing icon set, centered
  Label: "Need a moment?"
  Style: 11px, secondary text color, centered below icon
  Tap: navigates to Calm Mode screen

Card 2 — Doctor Prep:
  Icon: calendar icon from existing icon set, centered
  Label: "Next appointment"
  Style: 11px, secondary text color, centered below icon
  Tap: navigates to Doctor Prep screen

Card 3 — Support Circle:
  Show avatar of first support circle member (Abu)
  Label: "[Name] is here"
  Style: 11px, secondary text color, centered below avatar
  Tap: navigates to Support Circle screen

---

SECTION 6: KEEP EXISTING SECTIONS BELOW (unchanged)

After the Quick Access Cards, keep all existing sections in 
their current order, style, and content:
- Your circle (with the timestamp bug fix: remove duplicate 
  "2h ago" on Abu's card, show "Checked in 2h ago" once only)
- Gentle reminder / medication card (unchanged)
- What might help today (unchanged)
- Add scroll fade: 48px vertical gradient at screen bottom, 
  from transparent to #e8ede0, to indicate scrollability