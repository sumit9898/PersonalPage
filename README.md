# Sumit Chakrabarti · Personal portfolio

**[HTML](index.html) · [CSS](style.css) · [JavaScript](site.js)**

My journey from co-founding a technology company in Kolkata to working in capital markets software in Singapore. The site also features [Sorted with Sumit](https://www.youtube.com/@sortedwithsumit), my YouTube channel about money and careers for young Indians.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/night.jpg">
  <img src="docs/day.jpg" alt="Sumit Chakrabarti’s homepage with a watercolor view of Singapore’s Marina Bay">
</picture>

[Day preview](docs/day.jpg) · [Night preview](docs/night.jpg) · [LinkedIn](https://www.linkedin.com/in/sumitchakrabartiofficial/)

## Explore the site

- Switch between daylight and a night view of Marina Bay. The browser remembers your choice.
- Open **Experience** to explore my roles and an interactive map of 11 Asia-Pacific markets. Select a market to see the local time in a city there.
- Visit **Beyond work** for my quiz and debate results, then try the three-question quiz.

## How it works

The site runs entirely in the browser. It uses native web APIs and needs no framework, package installation, build step or backend.

| Source | What it does |
| --- | --- |
| [HTML](index.html) | Defines the page content, navigation, expandable work history and dialogs. |
| [CSS](style.css) | Uses Grid, Flexbox and custom properties for responsive layouts, themes and reduced-motion support. |
| [JavaScript](site.js) | Runs the quiz, map and mobile menu. Uses `Intl.DateTimeFormat` for clocks, `localStorage` for theme preferences and the Clipboard API for email copying. |
| [Images](images/) | Contains the WebP portrait and illustrations, plus SVG artwork and the regional map. |
| [Fonts](fonts/) | Serves DM Sans and Caveat locally in WOFF2 format. |

## Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/sumit9898/PersonalPage.git
cd PersonalPage
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). Edit the source files and refresh the browser to see changes.

## Credits

The regional map uses [Natural Earth](https://www.naturalearthdata.com/) boundaries via [World Atlas](https://github.com/topojson/world-atlas). [DM Sans](fonts/dm-sans-LICENSE.txt) and [Caveat](fonts/caveat-LICENSE.txt) are distributed under the SIL Open Font License.
