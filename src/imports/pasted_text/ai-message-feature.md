Add an AI-generated message feature to the existing Support screen 
shown in the wireframe. Do not change any existing element — 
layout, background, cards, typography, colors, spacing, and the 
bottom disclaimer text all stay exactly as-is. Only add what is 
specified below.

---

WHAT TO ADD

Insert a new section between the three existing action cards 
and the bottom disclaimer text 
("This moment has been quietly saved...").

Gap above new section: 24px
Gap below new section (above disclaimer): 24px

---

NEW SECTION: "Send a message"

Section label above the card:
- Text: "Send a message"
- Style: match the same size and weight as "Your circle" 
  label on the home screen (small, muted, left-aligned)
- Left-aligned, 24px from left edge

New card, full width (match existing card width exactly):
- Same border radius, background color, and padding as 
  the three existing action cards above
- Internal layout, top to bottom:

  ROW 1 — Header row:
  - Left: pencil/edit icon (match existing icon style, same size 
    as phone and chat icons above)
  - Center-left: 
      Title: "Write it for me"
      Style: match existing card title style exactly
      Subtitle: "We'll draft something based on how you're feeling"
      Style: match existing card subtitle style exactly 
      (muted, smaller, same as "Abu · Mom" and 
      "Usually replies in minutes")
  - Right: chevron ">" — match existing chevron exactly
  - This entire row is tappable

  On tap of this row:
  - Expand the card in place (do not open a new screen, 
    do not open a modal)
  - Animate expansion smoothly: ease-in-out, 250ms
  - Reveal the content below within the same card:

  EXPANDED STATE — content revealed below the header row:

  Divider line: 1px, match existing border color, 
  full card width, 16px below header row

  Recipient selector label:
  - Text: "Who is this for?"
  - Style: 12px, secondary text color, left-aligned
  - 16px below divider

  Recipient chips row (horizontal, scrollable if needed):
  - One chip per support circle member: "Abu" and "Mom"
  - Chip style: match existing mood/tag chip style from 
    the app (rounded pill, 12px text)
  - Unselected: match inactive chip style
  - Selected: match active/selected chip style 
    (use existing pink or green active state)
  - Only one chip selectable at a time
  - 8px gap between chips
  - 8px below the label

  Generate button:
  - Label: "Generate message"
  - Width: full card width minus existing card padding
  - Height: 44px
  - Border radius: 12px
  - Style: match existing primary button style
  - Disabled state (greyed out) until a recipient is selected
  - 16px below chips row

  On tap of "Generate message" (with recipient selected):
  - Replace the Generate button with a soft pulsing 
    3-dot loader (match app's existing loader style)
  - Make a Claude API call with the following:

    Model: claude-sonnet-4-6
    Max tokens: 1000
    
    System prompt:
    "You are a warm, compassionate assistant helping a postpartum 
    mother communicate her emotional needs to someone she trusts. 
    Write a short, honest, non-dramatic message she can send right 
    now. Use the recipient's name to open. Write in first person 
    as the mother. Do not mention diagnosis, clinical terms, or 
    the app. Keep it under 60 words. No quotation marks. 
    No subject line. Sound like a real text message, not a 
    formal letter."

    User message to pass in:
    "Write a message to [selected recipient name]. 
    The mother's name is Maya. She is [X] weeks postpartum. 
    Today her mood check-in flagged: [mood value]. 
    Her sleep was [sleep value]. Her body feeling was 
    [body value]. She opened the support screen, which means 
    she is reaching out for help."
    
    Replace bracketed values with actual check-in data 
    from the current session. If no check-in data exists 
    for this session, use: mood = "overwhelmed", 
    sleep = "low", body = "tense"

  - On API response: hide the loader, reveal the generated 
    message in an editable text area:

  Generated message text area:
  - Full card width minus card padding
  - Min height: 100px, auto-expands with content
  - Border radius: 10px
  - Border: 1px, match existing input border color
  - Background: match existing input field background
  - Font: match existing body text style
  - Editable: user can tap in and change any word
  - 16px below where the Generate button was

  Two buttons below the text area, stacked:

  Button 1 — primary:
  - Label: "Send to [recipient name]"
  - Full width, height 52px, border radius 14px
  - Match existing primary button style
  - On tap: show a confirmation state within the card
    Replace both buttons with a single centered line:
    Checkmark icon + "Sent to [name]" 
    Style: 14px, success/green color from existing palette
    After 2 seconds, collapse the card back to its 
    closed/header-only state

  Button 2 — ghost:
  - Label: "Regenerate"
  - Full width, height 44px, no background, no border
  - Text only, secondary text color, centered
  - On tap: repeat the API call and replace the text area 
    content with the new result
  - 8px gap between Button 1 and Button 2

  Error state (if API call fails):
  - Hide loader
  - Show inline error message below where loader was:
    Text: "Something went wrong. Try again."
    Style: 12px, secondary text color, centered
  - Show a "Try again" text button below it
    Style: 12px, match existing link/text button style
  - On tap of "Try again": repeat the API call

  Collapse behavior:
  - When card is expanded, tapping the header row again 
    collapses it back to the closed state
  - Collapsing clears the generated message and resets 
    the recipient selection
  - Animate collapse: ease-in-out, 250ms

---

POSITION SUMMARY (top to bottom, full screen)

← Back to options (unchanged)
"You don't have to explain everything. Just reach out." (unchanged)
Call someone in your circle card (unchanged)
Message a midwife card (unchanged)
Peer support line card (unchanged)
[24px gap]
"Send a message" section label [NEW]
Write it for me card (collapsed by default) [NEW]
[24px gap]
"This moment has been quietly saved..." disclaimer (unchanged)

---

CONSTRAINTS

- Do not move, resize, or restyle any existing element
- Do not change the background color or gradient
- Do not change the "Back to options" link style or position
- Do not open any new screen or modal for this feature — 
  everything happens within the expanding card in place
- All new elements must match existing typography scale, 
  color tokens, border radius, and spacing system exactly
- Minimum tap target 44×44px on all interactive elements
- The card must never overflow the screen width — 
  respect existing 24px horizontal margins
- API call must include error handling with the fallback 
  state described above
- Do not add any branding, logo, or watermark to any 
  generated content