# ⚡ E-Cell | Campus Entrepreneurship Platform

A modern, ultra-classy, interactive web application built for the **Entrepreneurship Cell (E-Cell)**. Designed with luxury obsidian glassmorphism aesthetics, fluid micro-animations, dark/light theme switching, live ticket generation, and a full-featured student startup showcase directory.

---

## ✨ Features

- 🎨 **Luxury Dark/Light Mode**: Sleek obsidian dark theme with glassmorphism cards and a responsive theme toggle button (saved in `localStorage`).
- 🎟️ **Real-Time Ticket Stub Generator (`register.html`)**: As you type your name, startup, and track into the form, your digital event ticket pass updates live on the right.
- 🎉 **Confetti & PDF Print**: Submitting registration fires celebratory canvas confetti, auto-generates a unique QR code reference (`EC26-XXXX-X`), and allows one-click pass printing/downloading.
- 🚀 **Student Startups Directory (`startups.html`)**: Interactive showcase featuring live real-time search, sector filter chips (AI/Tech, FinTech, EdTech, Climate, D2C, Hardware), animated upvote buttons, and an **"Add Startup"** modal that persists data in `localStorage`.
- ⚡ **Micro-Animations & 3D Tilt**: Scroll reveal animations (`IntersectionObserver`), mouse-tracking 3D card tilt, infinite marquee ticker, and animated number counters.
- ✉️ **Contact Form Validation**: Form validation with character countdown and toast feedback notifications.

---

## 📁 File Structure

```text
E-Cell-Platform/
├── landing.html     # Main Landing Page (Hero, Pillars, Calendar, Team, Contact)
├── register.html    # Event Registration & Live Interactive Ticket Generator
├── startups.html    # Student Startups Showcase Directory & Submission Modal
├── style.css        # Master Design System (CSS Tokens, Glassmorphism, Theme Variables)
├── app.js           # Core JS Logic (Theme Switcher, Ticket Generator, Search, Confetti)
└── README.md        # Project Documentation & Usage Guide
```

---

## 🚀 How to Run the Project

### Option 1: Direct Browser Opening (Fastest)
1. Extract the `ecell-platform.zip` file to any folder on your computer.
2. Double-click `landing.html` (or right-click -> **Open With** -> **Google Chrome / Microsoft Edge / Firefox / Safari**).
3. Navigate seamlessly between pages using the top navigation bar links:
   - **About / Events / Team** → `landing.html`
   - **Startups** → `startups.html`
   - **Register** → `register.html`

### Option 2: Using VS Code Live Server Extension
1. Open the extracted folder in **VS Code**.
2. Install the **Live Server** extension (if not already installed).
3. Right-click `landing.html` and click **"Open with Live Server"**.

### Option 3: Using Node.js / `npx serve`
1. Open terminal inside the project directory.
2. Run the following command:
   ```bash
   npx serve .
   ```
3. Open the provided localhost URL (e.g. `http://localhost:3000`) in your browser.

---

## 🛠️ Built With

- **HTML5**: Semantic document structure & accessibility standards.
- **Vanilla CSS3**: CSS custom properties (variables), Flexbox/Grid layouts, Glassmorphism backdrop-filters, custom keyframe animations.
- **Vanilla JavaScript (ES6+)**: `IntersectionObserver`, Canvas API confetti, `localStorage` state persistence, real-time input reflection.
- **Google Fonts**: `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`.

---

© 2026 E-Cell • Campus Entrepreneurship Platform
