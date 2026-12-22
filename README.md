# Split — bill splitter

![Split at work: changing the total, a tip preset, adding people, and each share and the rounding settling](docs/preview.gif)

A bill splitter for a table of people: enter the total and tip, add who was there, and each person's share updates live, including uneven weights and rounding.

**Live demo:** https://sabernasser-stack.github.io/split-bill/

**This is a self-built demo.** Nothing is charged or saved, and the breakdown is copied as text for a group chat.

## What it demonstrates

- Live totals with tip presets and a custom percentage.
- Add, rename and remove people, each with a weight so one person can pay double.
- Rounding option that rounds each share up and reports the difference.
- Copy-the-breakdown button produces plain text ready to paste into a group chat.
- Keyboard friendly: Enter in a name field adds the next person.

## Tech

Plain HTML, CSS and JavaScript. Google Fonts is the only external request.

## Run it

Open `index.html`, or serve the folder with `python3 -m http.server 8080`.

## Structure

```
index.html
css/styles.css
js/app.js
```

## Author

**Eng Saber** — front-end developer and UI designer.

- Mostaql: https://mostaql.com/u/sabernasser
- Fiverr: https://www.fiverr.com/saber_nasser
- Freelancer: https://www.freelancer.com/u/sabernasser
- LinkedIn: https://www.linkedin.com/in/saber-nasser-b3685740b
