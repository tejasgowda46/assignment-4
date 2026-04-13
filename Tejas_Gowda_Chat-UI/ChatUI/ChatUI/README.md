# NovaMind — Chat UI

A modern, responsive AI chat interface built with HTML, CSS, JavaScript, jQuery & Bootstrap 5.

## Assignment
CampusPe | Gen AI Assignment — Chat UI Development  
Date: April 2026 | Max Marks: 110

---

## How to Run

1. Unzip the submission folder
2. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
3. No server required — pure frontend application

---

## File Structure

```
ChatUI/
├── index.html          ← Main HTML file
├── css/
│   └── style.css       ← All custom styles
├── js/
│   └── chat.js         ← All JavaScript / jQuery logic
├── screenshots/
│   ├── desktop.png
│   ├── tablet.png
│   └── mobile.png
└── README.md           ← This file
```

---

## Features Implemented

### Task 1 — HTML Structure (25 pts)
- Semantic HTML5 with `<header>`, `<main>`, `<section>`, `<aside>`
- Bootstrap 5, Font Awesome, Google Fonts integrated
- Welcome screen with 4 suggestion cards in a grid
- Input area with textarea, attach button, send button
- Typing indicator structure

### Task 2 — CSS Styling (35 pts)
- CSS custom properties for all colors, spacing, shadows, transitions
- Fully custom dark/light theme system via `data-theme`
- User bubbles: right-aligned gradient background
- AI bubbles: left-aligned, bordered
- Circular avatars with gradient backgrounds
- Smooth animations: `fadeInMsg`, `slideInUp`, `float`, `bounce`
- Typing indicator with bouncing dots keyframe animation
- Custom scrollbar styling

### Task 3 — JavaScript + jQuery (25 pts)
- `addMessage(text, sender)` — creates message HTML with timestamp
- `scrollToBottom()` — auto-scrolls on new message
- Inline markdown renderer (bold, italic, code, code blocks, lists)
- Send button enable/disable on input state
- Enter sends, Shift+Enter inserts newline
- Auto-resizing textarea
- Empty message prevention
- `sendMessage()` with 8 mock AI responses
- Typing indicator show/hide with 1–2 second simulated delay
- Welcome screen hides after first message

### Task 4 — Sidebar & Mobile (15 pts)
- Sidebar: 260px fixed width, dark background
- New Chat button at top
- Scrollable chat history with hover effects
- User profile section at footer
- Hamburger button (hidden on desktop, shown on mobile)
- Sidebar slides in from left on mobile
- Semi-transparent overlay on mobile
- Message bubble width adjusts on mobile
- Suggestion cards stack vertically on mobile
- Tested across 320px → 1920px

### Bonus Features (10 pts)
- ✅ Dark/light mode toggle with smooth CSS transition (+4 pts)
- ✅ Message formatting: `code`, **bold**, *italic*, code blocks (+3 pts)
- ✅ Export chat as `.txt` file using Blob API (+3 pts)
- ✅ Custom scrollbar styling (+2 pts)
- ✅ Sound effects for send and receive using Web Audio API (+2 pts)

**Total bonus: 14 pts (only 10 counted)**

---

## Libraries Used

| Library | Version | Purpose |
|---------|---------|---------|
| Bootstrap | 5.3.2 | Grid, utilities |
| jQuery | 3.7.1 | DOM manipulation |
| Font Awesome | 6.5.0 | Icons |
| Google Fonts | — | Syne + DM Sans |

---

## Design Decisions

- **Color scheme**: Deep dark purple-gray with violet accent (#7c6af7) — modern AI tool aesthetic
- **Typography**: Syne (display, headings) + DM Sans (body) — distinctive, not generic
- **Theme**: Minimal dark by default with clean light mode toggle
- **Animations**: Subtle, purposeful — float on logo, fade on messages, bounce on typing dots

---

## Browser Compatibility

Tested and working on:
- Chrome 120+
- Firefox 120+
- Safari 17+
- Edge 120+
