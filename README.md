# Beyond the Ordinary

[**Explore the live portfolio →**](https://purnendu2318.github.io/Beyond-The-Ordinary/) · [Download v5.0.0](https://github.com/purnendu2318/Beyond-The-Ordinary/releases/tag/v5.0.0)

![Six live themes in order — Obsidian, Ivory, Titanium, Blueprint, Tokyo and Aurora](docs/themes.gif)

Use the theme button in the top-right corner to switch worlds. [View a still preview](docs/social-preview.jpg).

**Purnendu Roy · V5 Legacy Edition**

Explore six visual worlds in one developer portfolio. Switch from code to basketball, open a letter to my future self, or print a copy of *The Roy Chronicle*. The whole experience runs in HTML, CSS and vanilla JavaScript with no build step.

## Try it locally

```sh
git clone https://github.com/purnendu2318/Beyond-The-Ordinary.git
cd Beyond-The-Ordinary
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). On Windows, replace `python` with `py` if needed. VS Code Live Server also works.

## Three things to try

1. Switch visual worlds and see how the same projects look in each one.
2. Open Double Exposure and switch to The Athlete to see the story behind the basketball photos.
3. Open The Roy Chronicle and choose Print to save the newspaper as a PDF. The time capsule is also available now, even though the letter is addressed to 2030.

## Featured Java projects

| [Banking Management System](https://github.com/purnendu2318/Banking-Management-System) | [MediFlow](https://github.com/purnendu2318/MediFlow-Healthcare-Management-System) |
| --- | --- |
| ![Banking application](assets/bank-main.png) | ![MediFlow dashboard](assets/med-main.png) |

## Explore the code

Start with [index.html](index.html) for the page structure. [style.css](style.css) and [app.js](app.js) define the main experience. [cut.js](cut.js) handles cinematic sequences. [legacy.js](legacy.js) and [legacy.css](legacy.css) add the letters, newspaper and closing scene.

The optional [smoke test](tests/smoke.py) uses Python Playwright and Chromium at `/usr/bin/chromium`. It checks interactions with inline source and skips asset loading.

## Feedback

Which world made you stop scrolling? [Open an issue](https://github.com/purnendu2318/Beyond-The-Ordinary/issues) with your favourite world or a problem you found. For layout bugs, include your browser and screen size.

If you want to revisit the theme switching or printable newspaper, star this repository to save it.
