Improve the existing Daily Check-in flow (all 4 screens). 
Do not change the structure, question content, or screen order.
Only apply the specific fixes listed below.
Match all styling to the home screen design language exactly.

---

GLOBAL FIXES (apply to all 4 screens)

PROGRESS BAR
- Keep position and layout exactly as-is
- Change filled segment color to match the primary pink 
  from the "Start today's check-in" button on home screen
- Unfilled segments: soft gray, 30% opacity
- Border radius on each segment: fully rounded pill shape
- Gap between segments: 4px
- Do not change segment count or size

BACK / NEXT / DONE BUTTONS
- "Next" and "Done": match the "Start today's check-in" 
  button exactly — same pink fill, same border radius (28px), 
  same height (52px), same font size and weight
- "Back": ghost style — no fill, soft gray border (1px), 
  same border radius and height as Next, 
  same font size, secondary text color
- Both buttons sit in a fixed row at the bottom of each screen
- Gap between Back and Next: 12px
- Do not change button labels

TYPOGRAPHY
- "DAILY CHECK-IN" label: keep as-is, match existing style
- Screen headings: keep all existing heading text exactly, 
  including italic formatting on Screen 1 and Screen 4
- Subtext lines: 13px, secondary text color, 
  match home screen secondary text style
- Do not change any copy

BACKGROUND
- Change all 4 screen backgrounds from white to the same 
  sage green (#e8ede0) used on the home screen
- All card containers on screens 2, 3, 4: 
  change to white/cream background to create contrast 
  against the new sage green page background
  Keep all card border radius and padding exactly as-is

---

SCREEN 1 — EMOTION WEB

EMOTION LABELS
- Increase font size from current to 13px
- Add a soft white pill background behind each label:
  padding 4px 8px, border radius 20px, 
  background white at 80% opacity
- This makes labels readable against the web graphic
- Do not move label positions

SELECTED STATE
- When an emotion node is tapped, fill that node's 
  shape with the primary pink color (not just an outline)
- Scale the selected node up by 1.15× with a 
  150ms ease-out animation
- The label pill for the selected emotion: 
  change background to primary pink, text to white
- Multiple emotions can be selected simultaneously — 
  do not limit to one

EMOTION WEB GRAPHIC
- Increase the web line opacity slightly: from current 
  to 25% opacity so it's visible but not dominant
- Do not change the web structure or node positions
- Center the web graphic with 16px margin on all sides 
  within its container area

---

SCREEN 2 — BODY MAP

BODY MAP ILLUSTRATION
- Increase the body silhouette opacity from current 
  (very pale) to 70% — it needs to be clearly visible
- Tap dot indicators: increase size from current to 
  16×16px circles
- Tap dot color: primary pink, 80% opacity
- Tap dot border: 2px white border around each dot
- Add a soft pulse animation to each placed dot: 
  scale 1.0 → 1.3 → 1.0, 1.5s loop, ease-in-out
- "Tap any area..." subtext: keep exactly as-is

CHECKBOXES — BLEEDING AND PHYSICAL CONCERNS
- Replace standard checkboxes with the app's pill/chip 
  toggle style:
  Unselected: white background, 1px soft gray border, 
    border radius 20px, padding 8px 16px, 
    13px text, secondary text color
  Selected: soft pink background (lightest pink), 
    1px pink border, primary text color, 
    same size and padding
- Remove the card container border on both sections — 
  let the chips sit directly on the sage green background
- Keep all option labels exactly as-is
- "Bleeding" and "Any physical concerns?" section labels: 
  13px, secondary text color, left-aligned, 
  keep existing position

---

SCREEN 3 — SELF CARE

WATER INTAKE DROPLETS
- Current droplets are unclear — fix selected state:
  Unselected droplet: outline only, sage green stroke, 
    no fill, 28×28px
  Selected droplet: filled with primary pink, 
    white droplet icon inside, 28×28px
- Tapping a droplet selects all droplets up to and 
  including that one (cumulative left-to-right selection)
- Add a gentle bounce animation (scale 1.0 → 1.2 → 1.0, 
  200ms) when a droplet is tapped
- Label above the droplets: "Water intake" — keep as-is
- Add a small count label below the droplets: 
  "[X] of 5 glasses" in 11px secondary text, 
  updates as droplets are tapped

RADIO BUTTONS — SLEEP, MEALS, VITAMINS
- Replace standard radio buttons with the same pill/chip 
  toggle style as Screen 2:
  Same unselected and selected states as above
- "How many hours did you sleep?", "Meals eaten", 
  "Did you take your vitamins?": keep all labels exactly
- Rephrase "Did you take your vitamins?" display only — 
  do not change the underlying data label:
  Show as: "Vitamins today?" (shorter, more conversational)
- Remove card container borders — chips sit on sage green
- Keep section label style matching Screen 2 fixes above

---

SCREEN 4 — JOURNAL / SUMMARY

TODAY'S SUMMARY TEXT AREA
- The grey placeholder box looks broken — fix it:
- Replace with a properly styled text input area:
  Background: white, border radius 16px, 
  padding 16px, min-height 120px
  Border: 1px, softest pink border color
  Placeholder text (not a label): 
    "Anything on your mind? This is just for you."
  Placeholder style: 13px, tertiary text color, italic
  Font when typing: 15px, primary text color, 
    match existing body text
- Remove the "TODAY'S SUMMARY" caps label above it — 
  the placeholder text replaces it

EMPTY STATE ABOVE BUTTONS
- The screen currently feels empty between the text area 
  and the two pink buttons
- Add a soft completion summary card between them:
  Background: white, border radius 16px, padding 16px
  Content: two lines only:
    Line 1: "Today's check-in complete" 
      13px, secondary text color, left-aligned
    Line 2: A single auto-generated summary sentence 
      using the responses from this session:
      Template: "You're feeling [top emotion], your body 
      flagged [top body area or concern], and you slept 
      [sleep range] hours."
      Fill in bracketed values from this session's inputs.
      If no data: "You showed up today. That's enough."
      15px, primary text color, left-aligned, 
      line-height 1.5, 6px below Line 1
  Gap above card: 24px
  Gap below card: 24px

COMPLETION BUTTONS
- Keep "Back to Home" and "View Insights" exactly as-is — 
  style, label, color, size, and position unchanged
- Do not add any other buttons or elements below them

---

CONSTRAINTS

- Do not change any screen outside this flow
- Do not change the nav bar (it does not appear 
  in the check-in flow — keep it hidden on all 4 screens)
- Do not change question content, labels, or copy 
  except where explicitly stated above
- Do not change the progress bar segment count or layout
- Do not change the body map illustration structure
- All new elements must align to the existing 8px grid
- All interactive elements minimum 44×44px tap target
- Safe area: 59px top, 34px bottom on all screens
- Animations must not cause frame drops — 
  if performance is affected, remove pulse and bounce 
  animations only, keep all visual style changes
- Do not add the nav bar to any check-in screen