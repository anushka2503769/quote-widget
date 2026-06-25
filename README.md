# Renaissance Aesthetic Quote Widget for Notion

A elegant, lightweight, responsive quote widget designed specifically for dark-themed, earthy Notion workspaces. This widget displays a curated selection of 50 inspirational, radical, and poetic quotes from intersectional feminist writers, left-wing revolutionaries, and queer historical icons, stylized with a classical Renaissance-inspired design.

---

## Features
* **50 Curated Quotes**: Tailored for left-wing, feminist, queer perspectives featuring icons like Sappho, Angela Davis, Audre Lorde, bell hooks, and Mary Shelley.
* **Renaissance Aesthetic**: Beautiful typography combining an ornate display font (`Cinzel`) with a timeless script-italic font (`Playfair Display`).
* **Earthy Dark Palette**: Blends warm charcoals, muted golds, and terracotta brick tones flawlessly into Notion's dark mode UI canvas.
* **Zero Fades or Blurs**: Automatically handles browser iframe rendering to block white background flickers.
* **Randomized Generation**: Loads a completely unique thought-provoking quote every single time you open or refresh your workspace page.

---

## Project Structure
Ensure your workspace directory contains these three files named exactly as shown:
```text
├── index.html   # Card structure and typography engines
├── style.css    # Colors, absolute layouts, and typography formatting
└── script.js    # 50-quote library array and anti-flicker script logic
```

---

## Step-by-Step Setup Guide

### 1. Save Your Source Files
1. Copy the code blocks for `index.html`, `style.css`, and `script.js` provided by your AI assistant into plain text files using any standard code editor (e.g., VS Code, Notepad, TextEdit).
2. Save them into a dedicated folder on your desktop.

### 2. Host the Code Online (Free via GitHub Pages)
Because Notion embeds require an active internet URL link, hosting via GitHub is the absolute easiest, free method:
1. Go to [GitHub.com](https://github.com) and sign into your account (or create a free one).
2. Click the **New** button to create a new repository. Name it something clean like `notion-quote-widget`.
3. Set the visibility status to **Public** (required for hosting pages).
4. Click **Create repository**.
5. Click **"uploading an existing file"**, then drag-and-drop your `index.html`, `style.css`, and `script.js` files into the box.
6. Scroll down and click **Commit changes**.
7. Go to **Settings** (the gear icon at the top menu bar of your repository), scroll down the sidebar menu, and click **Pages**.
8. Under **Build and deployment**, look for "Source", choose **Deploy from a branch**, set your branch selector to `main` (or `master`), and click **Save**.
9. Wait about 1-2 minutes and refresh the page. At the top of the Pages section, a live link will appear: `https://github.io`.

---

## How to Embed into Notion

1. Copy your live web link from the GitHub Pages status bar.
2. Open your target **Notion** page dashboard canvas.
3. Click into any text block line area and type `/embed`. Press `Enter`.
4. Paste your live deployment link directly into the address text field bar.
5. Click **Embed link**.
6. Use the drag anchors at the corner edges of the newly created embed element card wrapper box to adjust its layout size perfectly into your column workspace grid.

---

## Personalization Options

### Modifying the Palette
Want to adjust the background color matrix or change the accent gold to match another painting palette variation? Open `style.css` and tweak the root variables located at the absolute top of the file:
```css
:root {
  --bg-dark: #191919;       /* Notion's main canvas color background */
  --card-bg: #24221F;       /* Change this to change the inner frame background */
  --accent-gold: #D4AF37;   /* Change this to update your decorative quote corner gems */
  --earth-terracotta: #A66E53; /* Changes the color accent of author citation signatures */
  --text-parchment: #E6DFD3; /* Changes the primary quote string font color */
}
```

### Adding More Personal Quotes
Open `script.js` and scroll into the main `quotesCollection` object array list. You can add or replace text blocks simply by preserving this precise curly brace layout style:
```javascript
  { text: "Your custom inspirational quote goes right here inside these marks.", author: "Author Name" },
```
*(Make sure to always remember the comma at the end of each array block entry item line!)*

---

## ⚖️ License
Feel free to remix, adjust, and distribute this layout setup however you prefer for your personal aesthetic workspace setups!
