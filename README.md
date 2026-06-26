# Myanmar Food Picker

A simple, beginner-friendly web app that recommends Myanmar food based on your mood. Built with plain HTML, CSS, and JavaScript — no frameworks, no backend, no database.

Designed for Myanmar students aged 12–15 who are learning web development.

## Features

- **Mood selector** — pick how you feel today (Happy, Tired, Rainy Day, Very Hungry, Want Snack)
- **3 food cards per mood** — each mood shows three Myanmar food ideas at once
- **Food details** — name, short description, and a fun message for every pick
- **Pick Again** — reset and choose a new mood
- **English & Myanmar** — toggle between languages with the `EN` / `မြန်မာ` buttons
- **Mobile-friendly UI** — colorful design with Myanmar-inspired colors (gold, lacquer red, jade green)

## How to Run

No install or build step required.

1. Download or clone this folder
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari)
3. Choose a mood, click **Recommend Food**, and enjoy your picks

**Tip:** If something looks outdated after an update, hard-refresh the page (`Ctrl + F5` on Windows).

### Optional: Local server

You can also serve the folder with any static file server, for example:

```bash
npx serve .
```

Then open the URL shown in the terminal (usually `http://localhost:3000`).

## Project Structure

```
Myanmar Food Picker/
├── index.html   # Page layout and content
├── style.css    # Colors, layout, and mobile styles
├── script.js    # Mood logic, food data, and language switching
├── BRD.md       # Project requirements (mini business doc)
└── README.md    # This file
```

## How It Works

1. User selects a mood from the dropdown
2. User clicks **Recommend Food**
3. `script.js` looks up three foods for that mood from the built-in `moodFoods` data
4. Results appear as three animated cards
5. **Pick Again** hides the results and clears the mood so you can start over

Language choice is saved in the browser (`localStorage`) so your preference is remembered next time.

## Moods & Foods

| Mood | Foods |
|------|-------|
| Happy | Mont Lone Yay Paw, Banana Fritters, Coconut Noodles |
| Tired | Mohinga, Shan Noodles, Fried Rice |
| Rainy Day | Mohinga, Shan Noodles, Tea Leaf Salad |
| Very Hungry | Fried Rice, Mohinga, Shan Noodles |
| Want Snack | Samosa, Banana Fritters, Tea Leaf Salad |

## Tech Stack

- HTML5
- CSS3 (custom properties, flexbox, mobile-first layout)
- Vanilla JavaScript (no libraries)
- Google Fonts: [Nunito](https://fonts.google.com/specimen/Nunito), [Noto Sans Myanmar](https://fonts.google.com/noto/specimen/Noto+Sans+Myanmar)

## What This App Does *Not* Do

- No login or user accounts
- No database or backend API
- No payment or food ordering
- No personal data collection

## License

This is a learning project. Use and modify freely for education.
