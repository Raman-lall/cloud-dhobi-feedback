# ☁️ Cloud Dhobi – Customer Feedback App

A fully animated, multi-page customer feedback form for **Cloud Dhobi** laundry service.
When a customer submits a rating, a **washing machine animation** plays — spinning at full speed,
opening its door, and revealing a fresh clean t-shirt — followed by a thank-you message.

---

## 📁 Project Structure

```
cloud-dhobi-feedback/
│
├── index.html              ← Main HTML (all 3 pages)
│
├── css/
│   └── style.css           ← All styles (form, machine, thank-you, animations)
│
├── js/
│   ├── bubbles.js          ← Generates floating background bubbles
│   ├── stars.js            ← Interactive 1–5 star rating logic
│   ├── animation.js        ← Full washing machine animation sequence
│   └── app.js              ← Page routing, form submit, reset logic
│
└── assets/                 ← (Reserved for future images/icons)
```

---

## 🚀 How to Run

Simply open **`index.html`** in any modern browser — no build tools, no server required.

```
Double-click index.html
```

Or use Live Server in VS Code for auto-reload during development.

---

## 🎬 Animation Sequence (Page 2)

| Time    | Phase                                      |
|---------|--------------------------------------------|
| 0s      | Drum spins slowly, water fills             |
| 1.5s    | ⚡ FULL SPEED — shake + steam puffs        |
| 2.8s    | 🌀 Maximum wash cycle                      |
| 4.5s    | ✅ Slow down, water drains                 |
| 6.0s    | Drum stops, "Opening door…"               |
| 6.4s    | 🚪 Door swings open (clip-path animation)  |
| 7.2s    | 👕 Clean t-shirt emerges                   |
| 9.0s    | → Thank You page appears                  |

---

## ⭐ Rating Messages (Page 3)

| Stars | Message                                             |
|-------|-----------------------------------------------------|
| ⭐    | Sorry about your experience. We'll fix it!          |
| ⭐⭐  | We fell short. Your feedback helps us improve!      |
| ⭐⭐⭐ | Thanks! We'll work harder next time.                |
| ⭐⭐⭐⭐ | So glad you had a great experience!                |
| ⭐⭐⭐⭐⭐ | WOW — you made our whole team's day!            |

---

## 🛠 Technologies Used

- **HTML5** — Semantic markup, 3-page SPA structure
- **CSS3** — Keyframe animations, clip-path, transitions, CSS variables
- **Vanilla JavaScript** — No frameworks, no dependencies
- Google Fonts: **Baloo 2** (display) + **Nunito** (body)

---

## ✏️ Customisation Tips

- **Brand colours** → Edit CSS variables in `:root {}` inside `css/style.css`
- **Services list** → Edit `<option>` tags in `index.html`
- **Thank-you messages** → Edit `personalMessages` object in `js/animation.js`
- **Animation timing** → Adjust `setTimeout` delays in `js/animation.js`
- **Send form data** → Add a `fetch()` POST call inside `handleSubmit()` in `js/app.js`

---

*Made with ☁️ for Cloud Dhobi*
