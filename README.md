<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<span id="readme-top"></span>

<!-- ! --- REPO SHIELDS --->
<!-- ! ---------------- --->

<div align="center">

[![Contributors][contributors-shield]][contributors-url] [![Forks][forks-shield]][forks-url] [![Stargazers][stars-shield]][stars-url] [![Issues][issues-shield]][issues-url] [![License][license-shield]][license-url]

![GitHub Last Commit][last-commit-shield] ![GitHub Repo Size][repo-size-shield]

[![English](https://img.shields.io/badge/English-indigo?style=for-the-badge)](README.md) [![Русский](https://img.shields.io/badge/Русский-purple?style=for-the-badge)](README.ru.md)

</div>

<!-- ! --- REPO HEADER --->
<!-- ! --------------- --->

<br />
<div align="center">
  <h1 align="center">Wishbone + Partners</h1>

  <p align="center">
    💼 Corporate landing page for an architectural bureau with a build system based on Gulp 5 and internationalization.
    <br />
    <br />
    <img src="docs/assets/00__repo_cover.png" alt="Repository Cover" width="100%" />
    <hr />
    <b><a href="https://aleethey.github.io/Wishbone-plus-Partners/">Live Demo</a></b>
    &middot;
    <b><a href="https://github.com/aLeeTheY/Wishbone-plus-Partners/issues/new?labels=bug">Report Bug</a></b>
    <hr />
  </p>
</div>

<!-- ! --- TABLE OF CONTENTS --->
<!-- ! --------------------- --->

<details>
  <summary>📦 Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">ℹ️ About the Project</a>
      <ul>
        <li><a href="#design">🎨 Design</a></li>
        <li>
          <a href="#showcase">🎬 Showcase</a>
          <ul>
            <li><a href="#website-walkthrough">🖥️📱 Website Walkthrough (Desktop + Mobile)</a></li>
            <li><a href="#fluid-design-demo">💧 Fluid Design Demo (DevTools Stretch Test)</a></li>
            <li><a href="#i18n-demo">🌍 Internationalization Demo</a></li>
          </ul>
        </li>
        <li><a href="#key-features">✨ Key Features</a></li>
        <li><a href="#built-with">🧰 Built With</a></li>
        <li><a href="#project-structure">📂 Project Structure</a></li>
        <li><a href="#supported-browsers">🌐 Supported Browsers</a></li>
      </ul>
    </li>
    <li>
      <a href="#quick-start">🚀 Quick Start</a>
      <ul>
        <li><a href="#prerequisites">📋 Prerequisites</a></li>
        <li><a href="#installation">📥 Installation</a></li>
        <li><a href="#deployment-path-config">🌐 Deployment Path Configuration (Optional)</a></li>
        <li><a href="#build-launch">⚙️ Build & Launch</a></li>
      </ul>
    </li>
    <li>
      <a href="#usage">💡 Usage</a>
      <ul>
        <li><a href="#build-pipeline">🔄 Build Pipeline</a></li>
        <li>
          <a href="#cli-options">🎛️ CLI Options</a>
          <ul>
            <li><a href="#examples">📖 Examples of Parameter Overrides via NPM Scripts</a></li>
            <li><a href="#npm-scripts">🏃 NPM Scripts</a></li>
          </ul>
        </li>
        <li><a href="#html-markers">🏷️ HTML Build Markers and Attributes</a></li>
      </ul>
    </li>
    <li><a href="#development-challenges">🧠 Development Challenges</a></li>
    <li><a href="#key-skills">📈 Key Skills</a></li>
    <li><a href="#license">📄 License</a></li>
    <li><a href="#contact">🤝 Contact</a></li>
    <li><a href="#acknowledgments">💖 Acknowledgments</a></li>
  </ol>
</details>

<!-- ! --- ABOUT THE PROJECT --->
<!-- ! --------------------- --->

## ℹ️ About the Project <span id="about-the-project"></span>

The goal of this project is to develop a corporate landing page for the Wishbone + Partners architectural bureau, focusing on mastering Gulp 5 as a build system for static websites.

> [!NOTE]
> The build system is located in this same repository. Its capabilities are detailed in the [Key Features](#key-features) section.

> [!IMPORTANT]
> This same build system (earlier versions) is used in other projects — see its practical application there:
>
> - [**PolimerBeton**](https://github.com/aLeeTheY/PolimerBeton) — Django build example: client-side 3D graphics, deployment via Docker.
> - [**MNTN-Landing-Page**](https://github.com/aLeeTheY/MNTN-Landing-Page) — static landing page example: Tailwind CSS, multi-layer parallax, scroll-driven animations.
> - [**Simple-Tailwind**](https://github.com/aLeeTheY/Simple-Tailwind) — static landing page example: Tailwind CSS, Fluid Design.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- DESIGN --->
<!-- ! ---------- --->

### 🎨 Design <a id="design"></a>

The visual part is based on the [**Wishbone**](https://verstaem.online/layouts/wishbone) layout from the [**verstaem.online**](https://verstaem.online/) platform.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- DEMO / SHOWCASE --->
<!-- ! ------------------- --->

### 🎬 Showcase <span id="showcase"></span>

A video demonstration of the project is presented below _(click any image to open the live demo)_:

<div align="center">

#### 🖥️📱 Website Walkthrough (Desktop + Mobile) <span id="website-walkthrough"></span>

[![Website Walkthrough][01-website-walkthrough]](https://aleethey.github.io/Wishbone-plus-Partners/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

#### 💧 Fluid Design Demo (DevTools Stretch Test) <span id="fluid-design-demo"></span>

[![Fluid Design Demo][02-fluid-design-demo]](https://aleethey.github.io/Wishbone-plus-Partners/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

#### 🌍 Internationalization Demo <span id="i18n-demo"></span>

[![Internationalization Demo][03-i18n-demo]](https://aleethey.github.io/Wishbone-plus-Partners/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

</div>

<!-- ! --- KEY FEATURES --->
<!-- ! ---------------- --->

### ✨ Key Features <span id="key-features"></span>

- 🧱 **Component-based HTML Assembly:** pages are composed from reusable blocks via Nunjucks — header, footer, and sections are defined once. Besides Nunjucks, the build also handles plain HTML files and Django templates — Django directives (Jinja syntax) are wrapped in <code encoded-by-transform-md="true">{% raw %}</code> so that Nunjucks does not attempt to process them.
- 🎨 **SCSS or Tailwind CSS:** the styling mode is toggled via the <code encoded-by-transform-md="true">&#8209;&#8209;css&#8209;mode</code> flag. In both cases, styles are processed through PostCSS: Autoprefixer adds vendor prefixes for older browsers, and fallbacks for modern CSS properties are injected; in <code encoded-by-transform-md="true">prod</code> and <code encoded-by-transform-md="true">staging</code> builds, <code encoded-by-transform-md="true">cssnano</code> minifies files, and in SCSS mode PurgeCSS also removes unused selectors.
- ⚡ **Critical CSS:** the Beasties library analyzes HTML and CSS at build time, extracts above-the-fold styles (target containers are marked with the <code encoded-by-transform-md="true">data&#8209;beasties&#8209;container</code> attribute), and inlines them into <code encoded-by-transform-md="true">&lt;head&gt;</code>; the remaining CSS is loaded separately. Content renders immediately without waiting for all styles to load, improving Lighthouse performance scores.
- 📜 **TypeScript or JavaScript:** the scripting language is toggled via <code encoded-by-transform-md="true">&#8209;&#8209;js&#8209;mode</code>. Modules from <code encoded-by-transform-md="true">src/ts/modules</code> (<code encoded-by-transform-md="true">src/js/modules</code>) are bundled via <code encoded-by-transform-md="true">esbuild</code> into separate bundles: <code encoded-by-transform-md="true">preload.min.js</code> (linked in <code encoded-by-transform-md="true">&lt;head&gt;</code> or right after the opening <code encoded-by-transform-md="true">&lt;body&gt;</code> tag) and <code encoded-by-transform-md="true">postload.min.js</code> (before <code encoded-by-transform-md="true">&lt;/body&gt;</code>). Code is minified and tree-shaken — resulting in compact bundles instead of numerous separate files.
- 🧩 **SVG Sprite:** SVGO cleans icons from redundant code and packs them into a single <code encoded-by-transform-md="true">sprite.svg</code> file. One cacheable file instead of a dozen requests.
- 🖼️ **Responsive Images:** a custom [posthtml-eleventy-img.js](gulp/plugins/posthtml-eleventy-img.js) plugin built on top of <code encoded-by-transform-md="true">@11ty/eleventy&#8209;img</code> (powered internally by <code encoded-by-transform-md="true">sharp</code>) converts <code encoded-by-transform-md="true">&lt;img&gt;</code> tags into <code encoded-by-transform-md="true">&lt;picture&gt;</code> + <code encoded-by-transform-md="true">&lt;source&gt;</code>. It generates an AVIF → WebP → PNG fallback chain with <code encoded-by-transform-md="true">w</code> descriptors so the browser selects the optimal size and format for the viewport width and device DPR; <code encoded-by-transform-md="true">width</code>/<code encoded-by-transform-md="true">height</code> attributes are populated automatically (or manually if needed) to prevent layout shifts on load. Custom <code encoded-by-transform-md="true">data&#8209;my&#8209;*</code> attributes are optional, and their purpose is documented in the "[HTML Build Markers and Attributes](#html-markers)" section.
- 🎞️ **Audio, Video, and Fonts:** FFmpeg transcodes video into MP4 and WebM, and audio into MP3 and WebM; both formats are generated immediately so they can be used in <code encoded-by-transform-md="true">&lt;video&gt;</code>/<code encoded-by-transform-md="true">&lt;audio&gt;</code> tags as a fallback chain similar to <code encoded-by-transform-md="true">&lt;picture&gt;</code> (only <code encoded-by-transform-md="true">&lt;source&gt;</code> tags for them are written manually in Nunjucks; automatic generation is not supported). TTF/OTF fonts are converted to WOFF and WOFF2 via FoundryTools CLI.
- 🏷️ **Filename Hashing:** in production and staging builds, CSS and JS filenames receive a hash via <code encoded-by-transform-md="true">gulp&#8209;rev</code>, and images via <code encoded-by-transform-md="true">eleventy&#8209;img</code> (10-character hash). After deployment, browsers are guaranteed to load the new file version instead of a stale cached one.
- 🌍 **Internationalization (i18n):** language settings are defined in <code encoded-by-transform-md="true">src/i18n/languages.json</code> (default language, URL prefixes, <code encoded-by-transform-md="true">hreflang</code>, <code encoded-by-transform-md="true">og:locale</code>). For each locale, a separate set of pages is generated from JSON dictionaries (<code encoded-by-transform-md="true">en_US.json</code>, <code encoded-by-transform-md="true">ru_RU.json</code>): the default language is placed at the root, while others go into subdirectories (<code encoded-by-transform-md="true">/ru/</code>, <code encoded-by-transform-md="true">/en/</code>, etc.). Translations are stored and edited in JSON files (not required if only one language is used).
- 🧪 **Manual Layout Testing:** a single command opens the site in Chromium (Chrome), Gecko (Firefox), and WebKit (Safari) engines via Playwright to visually verify the layout across three browsers without manual installation.
- 🖥️ **Build Modes and Dev Server:** <code encoded-by-transform-md="true">dev</code> and <code encoded-by-transform-md="true">prod</code> are distinct build pipelines. In <code encoded-by-transform-md="true">dev</code>, heavy optimizations are disabled, file watching and BrowserSync (auto-reload on changes) are active; in <code encoded-by-transform-md="true">prod</code>, minification, hashing, and other production optimizations are enabled.
- 🗺️ **Deployment Path Presets (<code encoded-by-transform-md="true">src/site.config.json</code>):** <code encoded-by-transform-md="true">URL</code> prefix values differ for <code encoded-by-transform-md="true">dev</code>, <code encoded-by-transform-md="true">prod</code>, and <code encoded-by-transform-md="true">gh&#8209;pages</code> builds and are injected into HTML at build time — ensuring CSS, JS, and assets resolve correctly when running on a local server, a custom domain, or a GitHub Pages subpath.
- 🎛️ **CLI Build Control (<code encoded-by-transform-md="true">yargs</code>):** build parameters and modes are configured via command-line flags; incompatible flag combinations are blocked with a console error. Basic npm commands using these flags are listed in <code encoded-by-transform-md="true">package.json</code> and the "[NPM Scripts](#npm-scripts)" section.
- 🛡️ **Code Quality Control:** ESLint (JS/TS) and Stylelint (SCSS/CSS) catch errors; Stylelint checks CSS properties against <code encoded-by-transform-md="true">.browserslistrc</code> using the <code encoded-by-transform-md="true">stylelint&#8209;no&#8209;unsupported&#8209;browser&#8209;features</code> plugin (warning the developer when an unsupported property is found); Prettier and EditorConfig maintain formatting; Husky and <code encoded-by-transform-md="true">lint&#8209;staged</code> run these linters and formatters before commits (the commit is blocked if linters report errors or warnings); Commitlint validates commit messages against Conventional Commits. This helps catch a portion of errors before production.
- 📦 **Optional Tasks:** the build system additionally provides the option to package the site into a ZIP archive (<code encoded-by-transform-md="true">gulp zip</code>) and deploy via FTP (<code encoded-by-transform-md="true">gulp ftp</code>). Both tasks are standalone and not included in the <code encoded-by-transform-md="true">dev</code> and <code encoded-by-transform-md="true">prod</code> pipelines. Both require a built <code encoded-by-transform-md="true">dist/</code> — if it is missing, the tasks will fail with an error.

#### ⚡ Google Lighthouse Benchmark <a id="google-lighthouse-benchmark"></a>

Below are the **Google Lighthouse** benchmark results for the desktop and mobile versions:

<div align="center">

|                                  🖥️ Desktop Version                                   |                                 📱 Mobile Version                                 |
| :-----------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------: |
| ![Lighthouse Desktop: 100/100/100/100](docs/assets/benchmark/lighthouse__desktop.png) | ![Lighthouse Mobile: 99/96/100/100](docs/assets/benchmark/lighthouse__mobile.png) |

</div>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- BUILT WITH --->
<!-- ! -------------- --->

### 🧰 Built With <span id="built-with"></span>

_For convenience, all information is divided into categories._

<!-- <details>
<summary>🧩 Architecture & Patterns</summary>

- [![MVVM][MVVM-logo]][MVVM-url] <sup>— architectural pattern for separating UI and logic (Model-View-ViewModel)</sup>
- [![MVVM Command Pattern][MVVMCommandPattern-logo]][MVVMCommandPattern-url] <sup>— behavioral pattern for encapsulating application actions into commands</sup>

</details> -->

<details>
<summary>🎨 Frontend</summary>

- [![Nunjucks][Nunjucks-logo]][Nunjucks-url] <sup>— component-based templating engine for modular HTML page assembly</sup>
- [![Sass][Sass-logo]][Sass-url] <sup>— CSS preprocessor for styles</sup>
- [![TypeScript][TypeScript-logo]][TypeScript-url] <sup>— strictly typed language for client-side logic development</sup>

</details>

<!-- <details>
<summary>⚙️ Backend (business logic)</summary>

- [![C#][C#-logo]][C#-url] <sup>— primary application development language</sup>
- [![.NET Framework 4.8][DNF48-logo]][DNF48-url] <sup>— application runtime platform</sup>
- [![Entity Framework][EntityFramework-logo]][EntityFramework-url] <sup>— ORM for database access via C# objects</sup>
- [![NLog][NLog-logo]][NLog-url] <sup>— logging library for application events</sup>

</details>

<details>
<summary>💾 Database</summary>

- [![SQLite][SQLite-logo]][SQLite-url] <sup>— lightweight embedded relational database</sup>

</details> -->

<details>
<summary>📦 Build</summary>

- [![Node.js][NodeJS-logo]][NodeJS-url] <sup>— runtime environment for JavaScript</sup>
  - [![npm][npm-logo]][npm-url] <sup>— JavaScript package manager and dependency management</sup>
- [![Gulp 5][Gulp-logo]][Gulp-url] <sup>— task runner and build pipeline orchestrator</sup>
  - **Packages integrated into Gulp:**
    - [![PostHTML][PostHTML-logo]][PostHTML-url] <sup>— HTML post-processing and optimization</sup>
    - [![PostCSS][PostCSS-logo]][PostCSS-url] <sup>— CSS post-processing and optimization</sup>
    - [![esbuild][esbuild-logo]][esbuild-url] <sup>— JS/TS bundling and minification</sup>
    - [![SVGO][SVGO-logo]][SVGO-url] <sup>— vector image processing and SVG sprite generation</sup>
    - [![eleventy-img][eleventy-img-logo]][eleventy-img-url] <sup>— 11ty package for generating <code encoded-by-transform-md="true">&lt;picture&gt;</code>/<code encoded-by-transform-md="true">&lt;source&gt;</code> tags with width descriptors and fallback formats (avif -> webp -> png)</sup>
    - [![Sharp][sharp-logo]][sharp-url] <sup>— raster image processing and compression, AVIF and WebP generation (works under the hood of <code encoded-by-transform-md="true">@11ty/eleventy&#8209;img</code>)</sup>
    - [![Beasties][Beasties-logo]][Beasties-url] <sup>— Critical CSS extraction and inlining</sup>
  - **External CLI tools (automatically invoked via Gulp):**
    - [![FFmpeg][ffmpeg-logo]][ffmpeg-url] <sup>— audio and video asset processing, WebM format generation during the build</sup>
    - [![Foundry Tools CLI][FoundryToolsCLI-logo]][FoundryToolsCLI-url] <sup>— conversion of source OTF/TTF fonts to WOFF and WOFF2 formats</sup>

</details>

<details>
<summary>🧪 Testing</summary>

- [![Playwright][Playwright-logo]][Playwright-url] <sup>— manual layout testing across browser engines: <code encoded-by-transform-md="true">Chromium</code> (Google Chrome), <code encoded-by-transform-md="true">Gecko</code> (Mozilla Firefox), and <code encoded-by-transform-md="true">WebKit</code> (Safari)</sup>

</details>

<details>
<summary>📝 Code Style & Formatting</summary>

- [![Husky][Husky-logo]][Husky-url] <sup>— client-side automatic Git hooks management (scripts triggered before commit)</sup>
  - [![lint-staged][LintStaged-logo]][LintStaged-url] <sup>— running linters and formatters on files before committing (<code encoded-by-transform-md="true">pre&#8209;commit</code>)</sup>
  - [![Commitlint][Commitlint-logo]][Commitlint-url] <sup>— validation of Git messages according to the Conventional Commits specification</sup>
- [![Browserslist][Browserslist-logo]][Browserslist-url] <sup>— declaring the list of target browsers and their minimum versions</sup>
- [![EditorConfig][EditorConfig-logo]][EditorConfig-url] <sup>— code style applied to the IDE by default</sup>
- [![ESLint][ESLint-logo]][ESLint-url] <sup>— linter for TypeScript and JavaScript sources</sup>
- [![Stylelint][Stylelint-logo]][Stylelint-url] <sup>— linter for CSS and SCSS sources</sup>
- [![Prettier][Prettier-logo]][Prettier-url] <sup>— automatic code formatting</sup>

</details>

<details>
<summary>🌿 Version Control & Repository Hosting</summary>

- [![Git][Git-logo]][Git-url] <sup>— distributed version control system</sup>
- [![GitHub][GitHub-logo]][GitHub-url] <sup>— platform for hosting source code and publishing releases</sup>
- [![GitHub Pages][GithubPages-logo]][GithubPages-url] <sup>— static hosting for the live demo version of the website</sup>

</details>

<details>
<summary>🖥️ Development Tools</summary>

- [![Figma][Figma-logo]][Figma-url] <sup>— UI/UX layout design tool</sup>
- [![Visual Studio Code][VSCode-logo]][VSCode-url] <sup>— code editor</sup>

</details>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- PROJECT STRUCTURE --->
<!-- ! --------------------- --->

### 📂 Project Structure <span id="project-structure"></span>

Main directories and project files:

```text
Wishbone-plus-Partners/
│
├── .husky/                                                       # Git hooks
├── .vscode/                                                      # VSCode settings
│
├── docs/                                                         # Documentation and README assets
│   ├── assets/                                                   # Repo cover, GIF demos, Lighthouse screenshots
│   │   ├── benchmark/
│   │   │   ├── lighthouse__desktop.png
│   │   │   └── lighthouse__mobile.png
│   │   │
│   │   ├── 00__repo_cover.png
│   │   ├── 01__website_walkthrough.gif
│   │   ├── 02__fluid_design_demo.gif
│   │   ├── 03__i18n_demo.gif
│   │   └── commands.txt
│   │
│   └── utils/
│       ├── transform-md.ts                                       # README preparation for publishing (encode/decode)
│       └── tsconfig.json
│
├── gulp/                                                         # Build system (Gulp 5)
│   ├── config/
│   │   ├── build.js                                              # Path switcher: dist/ (regular site) or Django project
│   │   ├── env.js                                                # Build system configuration + CLI options (yargs)
│   │   ├── ftp.js                                                # FTP configuration
│   │   └── path.js                                               # All paths definition: src, build, watch, django
│   │
│   ├── helpers/
│   │   ├── asset-exists.js                                       # Media asset freshness check (mtime + revision hashes)
│   │   ├── django-domain.js                                      # Domain injection in Django templates ({{ site_config.domain }})
│   │   ├── error-handler.js                                      # Plumber error handling and notifications
│   │   ├── inline-assets.js                                      # Inline CSS/JS/SVG sprite into HTML
│   │   └── path-resolver.js                                      # Path and alias replacement (@scss, @ts, @images, @fonts, etc. in HTML/CSS + Django {% static %})
│   │
│   ├── plugins/
│   │   └── posthtml-eleventy-img.js                              # <img> → <picture> via eleventy-img
│   │
│   └── tasks/
│       ├── assets/
│       │   ├── fonts/
│       │   │   └── fonts.js                                      # TTF/OTF → WOFF/WOFF2 (via FoundryTools CLI)
│       │   │
│       │   ├── media/
│       │   │   ├── audio.js                                      # Audio → MP3/WebM (via FFmpeg)
│       │   │   └── videos.js                                     # Video → MP4/WebM (via FFmpeg)
│       │   │
│       │   ├── pictures/
│       │   │   └── icons.js                                      # SVG → SVG sprite (via SVGO)
│       │   │
│       │   └── misc.js
│       │
│       ├── core/
│       │   ├── dev/
│       │   │   ├── server.js                                     # BrowserSync
│       │   │   └── watch.js                                      # File watching
│       │   │
│       │   ├── clean.js                                          # Clean dist/ and Django directories
│       │   └── main-tasks.js                                     # dev and prod pipelines (series/parallel)
│       │
│       ├── html/
│       │   ├── nunjucks/
│       │   │   └── clean-file-system-nunjucks-loader.js          # Nunjucks comment fixer (---> → -->)
│       │   │
│       │   ├── djangoize-html.js                                 # HTML adaptation for Django ({% load static %}, {% url %}, {% static %}, domain)
│       │   └── html.js                                           # HTML assembly: Nunjucks + PostHTML, aliases, inline, minification (per locale)
│       │
│       ├── meta/
│       │   └── meta.js                                           # favicon, robots.txt, sitemap.xml
│       │
│       ├── scripts/
│       │   ├── libs.js                                           # Copying src/libs → dist/libs
│       │   └── scripts.js                                        # esbuild: entry-point bundles (preload/postload) + chunks
│       │
│       ├── styles/
│       │   ├── critical-css.js                                   # Beasties Critical CSS
│       │   ├── obfuscate-selectors.js                            # CSS class obfuscation (--obfuscation)
│       │   └── styles.js                                         # Sass/Tailwind compilation and separate optimizeStyles pass (PostCSS)
│       │
│       └── utils/
│           ├── ftp.js                                            # FTP deployment of dist/
│           ├── revision.js                                       # gulp-rev: hashing + rev-manifest + link rewriting
│           └── zip.js                                            # ZIP archive dist/ → archive/
│
├── src/                                                          # Site source files
│   ├── assets/
│   │   ├── audio/                                                # MP3/WebM
│   │   ├── fonts/                                                # TTF/OTF/WOFF/WOFF2
│   │   ├── icons/                                                # SVG icons (SVGO → sprite.svg)
│   │   ├── images/                                               # Raster images (JPG, PNG, WEBP, AVIF, GIF)
│   │   ├── misc/                                                 # Miscellaneous files (copied as-is)
│   │   └── videos/                                               # MP4/WebM
│   │
│   ├── html/
│   │   ├── base/                                                 # Base template
│   │   ├── common/                                               # Header, footer
│   │   ├── components/                                           # Reusable components
│   │   ├── macros/                                               # Nunjucks macros (i18n, hreflang, ...)
│   │   ├── service/                                              # head, preload, postload
│   │   └── index.njk                                             # Main page content
│   │
│   ├── i18n/
│   │   ├── en_US.json                                            # English content dictionary
│   │   ├── languages.json                                        # Available locales list (and their URL prefixes)
│   │   └── ru_RU.json                                            # Russian content dictionary
│   │
│   ├── libs/                                                     # Third-party JS libraries
│   │
│   ├── meta/
│   │   ├── favicon/                                              # favicon.ico, apple-touch-icon, webmanifest
│   │   ├── humans.txt
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   │
│   ├── scss/                                                     # Styles (7-1 pattern)
│   │   ├── abstracts/                                            # Sass abstractions: variables, mixins, functions
│   │   ├── base/                                                 # Reset, typography, fonts
│   │   ├── components/                                           # Component styles
│   │   ├── layout/                                               # Header, footer, grid
│   │   ├── pages/                                                # Page styles
│   │   ├── themes/                                               # Themes
│   │   ├── utils/                                                # Utility classes
│   │   ├── vendors/                                              # Vendor styles
│   │   └── main.scss                                             # Entry point
│   │
│   ├── ts/
│   │   ├── modules/
│   │   │   ├── postload/                                         # Modules for postload bundle
│   │   │   ├── preload/                                          # Modules for preload bundle
│   │   │   └── types/                                            # Types (.d.ts)
│   │   │
│   │   ├── postload.ts                                           # Entry point (postload.ts → postload.min.js)
│   │   └── preload.ts                                            # Entry point (preload.ts → preload.min.js)
│   │
│   └── site.config.json                                          # dev/prod/gh-pages path presets
│
├── tests/
│   └── playwright/
│       ├── example.spec.ts
│       └── start_manual_website_test_in_playwright_browsers.ts   # Manual launch of Chromium/Gecko/WebKit
│
├── .browserslistrc                                               # Target browsers (Autoprefixer + stylelint-no-unsupported-browser-features)
├── .editorconfig                                                 # Consistent coding style across editors
├── .editorconfig-checker.json
├── .gitattributes
├── .gitignore
├── .lintstagedrc.yml                                             # lint-staged checks before commit
├── .npmrc
├── .prettierignore
├── .stylelintignore
├── commitlint.config.ts                                          # commitlint config (Conventional Commits)
├── eslint.config.ts                                              # ESLint config
├── gulpfile.js                                                   # Gulp entry point (dev/prod/zip/ftp)
├── LICENSE
├── package-lock.json
├── package.json                                                  # Dependencies and npm scripts
├── playwright.config.ts                                          # Playwright config
├── postcss.config.js                                             # PostCSS plugins
├── posthtml.config.js                                            # PostHTML plugins
├── prettier.config.mts                                           # Prettier config
├── README.md
├── README.ru.md
├── stylelint.config.ts                                           # Stylelint config
├── svgo.config.mjs                                               # SVGO settings
└── tsconfig.json                                                 # TypeScript settings
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- SUPPORTED BROWSERS --->
<!-- ! ---------------------- --->

### 🌐 Supported Browsers <a id="supported-browsers"></a>

The website has been tested for correct rendering in the following browsers:

- [![Google Chrome][GoogleChrome-logo]][GoogleChrome-url]
- [![Microsoft Edge][MicrosoftEdge-logo]][MicrosoftEdge-url]
- [![Yandex][Yandex-logo]][Yandex-url]
- [![Firefox][Firefox-logo]][Firefox-url]
- [![Opera][Opera-logo]][Opera-url]

> [!IMPORTANT]
> Verified in the latest stable versions of the browsers listed above at the time of release **[3.0.0](https://github.com/aLeeTheY/Wishbone-plus-Partners/releases/tag/3.0.0)**.
>
> **Last verified: December 19, 2026**

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- QUICK START --->
<!-- ! --------------- --->

## 🚀 Quick Start <span id="quick-start"></span>

_Follow the instructions below to build and run the project on a local server._

### 📋 Prerequisites <a id="prerequisites"></a>

1. Install [Node.js][NodeJS-url], [FFmpeg][FFmpeg-url], [Python][Python-url], and [FoundryTools-CLI][FoundryToolsCLI-url].

2. Download this repository as a ZIP archive or clone it using [Git][Git-url] and navigate to the project directory:

```powershell
git clone https://github.com/aLeeTheY/Wishbone-plus-Partners
cd Wishbone-plus-Partners/
```

### 📥 Installation <a id="installation"></a>

While in the project directory, install all the necessary dependencies:

```sh
npm install
```

### 🌐 Deployment Path Configuration (Optional) <a id="deployment-path-config"></a>

Before running the build, you can modify the base domains and paths for different environments in <code encoded-by-transform-md="true">src/site.config.json</code>:

```json
{
  "domain": "http://localhost:3000",
  "siteFolder": "/",
  "domainProduction": "https://your.domain.com/",
  "siteFolderProduction": "/",
  "domainGitHubPages": "https://aleethey.github.io/",
  "siteFolderGitHubPages": "/Wishbone-plus-Partners/"
}
```

Base fields (<code encoded-by-transform-md="true">domain</code> and <code encoded-by-transform-md="true">siteFolder</code>) are used for <code encoded-by-transform-md="true">dev</code>, <code encoded-by-transform-md="true">prod &#8209;&#8209;staging</code>, and <code encoded-by-transform-md="true">prod &#8209;&#8209;prod&#8209;server</code> scenarios. Fields with suffixes are used for <code encoded-by-transform-md="true">prod</code> and <code encoded-by-transform-md="true">prod &#8209;&#8209;gh&#8209;pages</code>.

> [!TIP]
> **CLI Alternative**
>
> If you need to override deployment paths without modifying <code encoded-by-transform-md="true">src/site.config.json</code>, use the following command-line flags:
>
> - <code encoded-by-transform-md="true">&#8209;&#8209;domain</code> (<code encoded-by-transform-md="true">&#8209;d</code>) — target URL
> - <code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;folder</code> (<code encoded-by-transform-md="true">&#8209;F</code>) — subdirectory path

> [!NOTE]
> **Slash Normalization**
>
> Slashes can be specified in any format: trailing, leading, or omitted entirely:
>
> - <code encoded-by-transform-md="true">https://site.com</code> or <code encoded-by-transform-md="true">https://site.com/</code>
> - <code encoded-by-transform-md="true">/www/</code> or <code encoded-by-transform-md="true">www</code>
>
> The build normalizes strings automatically to prevent broken asset paths.

> [!NOTE]
> **Django Build Path** <a id="django-build-note"></a>
>
> Is defined not in <code encoded-by-transform-md="true">site.config.json</code>, but in <code encoded-by-transform-md="true">gulp/config/path.js</code> (<code encoded-by-transform-md="true">djangoApp = '../backend/apps/MainApp'</code>). With <code encoded-by-transform-md="true">&#8209;&#8209;django&#8209;build</code>, output is placed into <code encoded-by-transform-md="true">templates/MainApp</code>, <code encoded-by-transform-md="true">templates/meta</code>, and <code encoded-by-transform-md="true">static/MainApp</code>. Cleanup works as follows:
>
> - without <code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code> — only paths from <code encoded-by-transform-md="true">path.djangoClean</code> (defined in <code encoded-by-transform-md="true">gulp/config/path.js</code>) are removed;
> - with <code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code> — full cleanup of <code encoded-by-transform-md="true">templates/MainApp</code>, <code encoded-by-transform-md="true">templates/meta</code>, and <code encoded-by-transform-md="true">static/MainApp</code> (except <code encoded-by-transform-md="true">.gitkeep</code>).

### ⚙️ Build & Launch <a id="build-launch"></a>

You can build the project by running one of the following commands:

```sh
# build in development environment with a local server launch
npm run dev

# build in production environment with a local server launch
npm run prod

# build in production environment for your domain (without a local server launch)
npm run build

# build in production environment for GitHub Pages (without a local server launch)
npm run gh-pages
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- USAGE --->
<!-- ! --------- --->

## 💡 Usage <span id="usage"></span>

After completing the "[**Quick Start**](#quick-start)" step, the website will be available at <code encoded-by-transform-md="true">http://localhost:3000/</code>, and the built files will be located in the <code encoded-by-transform-md="true">dist/</code> directory (or Django directories with <code encoded-by-transform-md="true">&#8209;&#8209;django&#8209;build</code>, see the [note](#django-build-note) in the Quick Start section).

The build is controlled via command-line arguments. A full list of options is available via:

```sh
gulp --info
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### 🔄 Build Pipeline <a id="build-pipeline"></a>

The diagrams read top-to-bottom. The <code encoded-by-transform-md="true">mainTasks</code> subgraph is a composite step: first, the <code encoded-by-transform-md="true">meta</code>, <code encoded-by-transform-md="true">styles</code>, <code encoded-by-transform-md="true">scripts</code>, <code encoded-by-transform-md="true">libs</code>, <code encoded-by-transform-md="true">misc</code>, and <code encoded-by-transform-md="true">assets</code> group runs in parallel, followed by <code encoded-by-transform-md="true">html</code>. In Gulp terms, this corresponds to <code encoded-by-transform-md="true">series</code> and <code encoded-by-transform-md="true">parallel</code>. Dashed nodes denote conditional steps.

---

**<code encoded-by-transform-md="true">dev</code> (<code encoded-by-transform-md="true">npm run dev</code>):**

```mermaid
flowchart TD
    subgraph MT["mainTasks"]
        direction TB
        subgraph PAR["parallel"]
            direction LR
            M["meta"] ~~~ S["styles"] ~~~ SC["scripts"] ~~~ L["libs"] ~~~ MI["misc"]
            subgraph AS["assets (parallel)"]
                direction LR
                A1["audio"] ~~~ A2["fonts"] ~~~ A3["icons"] ~~~ A4["videos"]
            end
            MI ~~~ AS
        end
        PAR --> H["html"]
    end

    MT --> OS["optimizeStyles"]

    subgraph WSRV["parallel"]
        direction LR
        W["watch"] ~~~ SRV["server (BrowserSync)"]
    end

    OS --> WSRV
```

> [!NOTE]
> In the <code encoded-by-transform-md="true">dev</code> pipeline, <code encoded-by-transform-md="true">dist/</code> cleanup is not performed before startup — files are written over the existing ones, so accumulated assets and <code encoded-by-transform-md="true">rev&#8209;manifest.json</code> are preserved. If a "clean" build is needed, use <code encoded-by-transform-md="true">npm run clean</code> (runs <code encoded-by-transform-md="true">gulp clean &#8209;&#8209;force&#8209;clean</code>).

---

**<code encoded-by-transform-md="true">prod</code> (<code encoded-by-transform-md="true">npm run prod</code> / <code encoded-by-transform-md="true">build</code> / <code encoded-by-transform-md="true">staging</code> / <code encoded-by-transform-md="true">gh&#8209;pages</code> / <code encoded-by-transform-md="true">django</code>):**

```mermaid
flowchart TD
    CL["clean (isForceClean = true: wipes dist/ or Django directories)"] --> MT

    subgraph MT["mainTasks"]
        direction TB
        subgraph PAR["parallel"]
            direction LR
            M["meta"] ~~~ S["styles"] ~~~ SC["scripts"] ~~~ L["libs"] ~~~ MI["misc"]
            subgraph AS["assets (parallel)"]
                direction LR
                A1["audio"] ~~~ A2["fonts"] ~~~ A3["icons"] ~~~ A4["videos"]
            end
            MI ~~~ AS
        end
        PAR --> H["html"]
    end

    MT --> OS["optimizeStyles"]
    OS --> CC["criticalCss (Beasties Critical CSS)"]
    CC --> REV["revise (gulp-rev; skipped on --django-build)"]
    REV --> OBF["obfuscateSelectors (only with --obfuscation)"]
    OBF --> DJ["djangoizeHtml (only with --django-build; paths replaced with {% static %})"]
    DJ --> SRV["server (BrowserSync; only with --staging or --prod-server)"]

    classDef optional stroke-dasharray: 5 5
    class REV,OBF,DJ,SRV optional
```

> [!NOTE]
> In the <code encoded-by-transform-md="true">prod</code> pipeline, <code encoded-by-transform-md="true">clean</code> runs with <code encoded-by-transform-md="true">isForceClean = true</code>: it completely deletes <code encoded-by-transform-md="true">dist/</code> (including <code encoded-by-transform-md="true">assets/</code>, <code encoded-by-transform-md="true">libs/</code>, <code encoded-by-transform-md="true">rev&#8209;manifest.json</code>) and the ZIP archive (if any). In a regular rebuild (without <code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code>), these files are preserved, and <code encoded-by-transform-md="true">clean</code> only removes the "other" files in <code encoded-by-transform-md="true">dist/</code> — thanks to this, media assets are not rebuilt from scratch (see <code encoded-by-transform-md="true">gulp/helpers/asset&#8209;exists.js</code>).

---

You can modify the task order and pipeline composition in <code encoded-by-transform-md="true">gulp/tasks/core/main&#8209;tasks.js</code>.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### 🎛️ CLI Options <a id="cli-options"></a>

Full list of options:

<div align="center">

|                              Option                              |   Type    |     Allowed Values     |         Default         |                                                                                                                            Description                                                                                                                             |
| :--------------------------------------------------------------: | :-------: | :--------------------: | :---------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|           <code encoded-by-transform-md="true">&#8209;W</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;workspace&#8209;version</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;wv</code>            | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                                  Display current project version                                                                                                                   |
|                        <code encoded-by-transform-md="true">&#8209;i</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;info</code>                        | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                                 Display help and available options                                                                                                                 |
|                      <code encoded-by-transform-md="true">&#8209;V</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;verbose</code>                       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                           Extended log output during certain gulp tasks                                                                                                            |
|                      <code encoded-by-transform-md="true">&#8209;s</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;staging</code>                       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                             Enable <code encoded-by-transform-md="true">staging</code> environment configuration under <code encoded-by-transform-md="true">production</code> build rules                                                                                              |
|                    <code encoded-by-transform-md="true">&#8209;c</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code>                     | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         | Full cleanup of <code encoded-by-transform-md="true">dist/</code> (or Django <code encoded-by-transform-md="true">static/</code> + <code encoded-by-transform-md="true">templates/</code>) and the ZIP archive (if any). Without this flag, <code encoded-by-transform-md="true">assets/</code>, <code encoded-by-transform-md="true">libs/</code>, and <code encoded-by-transform-md="true">rev&#8209;manifest.json</code> are preserved — this is the media cache, which speeds up rebuilds. In <code encoded-by-transform-md="true">prod</code>, the flag is always enabled |
|                       <code encoded-by-transform-md="true">&#8209;l</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;local</code>                        | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                              Build with relative paths for <code encoded-by-transform-md="true">file:///</code>                                                                                                              |
|                     <code encoded-by-transform-md="true">&#8209;cm</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;css&#8209;mode</code>                      | <code encoded-by-transform-md="true">string</code>  | <code encoded-by-transform-md="true">scss</code><br /><code encoded-by-transform-md="true">tailwind</code> |         <code encoded-by-transform-md="true">scss</code>          |                                                                                                    Style sources: <code encoded-by-transform-md="true">scss</code> (<code encoded-by-transform-md="true">src/scss</code>) or <code encoded-by-transform-md="true">tailwind</code> (<code encoded-by-transform-md="true">src/css</code>)                                                                                                    |
|                      <code encoded-by-transform-md="true">&#8209;jm</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;js&#8209;mode</code>                      | <code encoded-by-transform-md="true">string</code>  |     <code encoded-by-transform-md="true">ts</code><br /><code encoded-by-transform-md="true">js</code>     |          <code encoded-by-transform-md="true">ts</code>           |                                                                                                         Script sources: <code encoded-by-transform-md="true">ts</code> (<code encoded-by-transform-md="true">src/ts</code>) or <code encoded-by-transform-md="true">js</code> (<code encoded-by-transform-md="true">src/js</code>)                                                                                                         |
|                  <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;sprite</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;is</code>                   | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                 Inline SVG sprite into HTML (enabled automatically with <code encoded-by-transform-md="true">&#8209;&#8209;local</code>)                                                                                                 |
|                    <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;css</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;ic</code>                    | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                                    Inline CSS styles into HTML                                                                                                                     |
|                    <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;js</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;ij</code>                     | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                                    Inline JS scripts into HTML                                                                                                                     |
|              <code encoded-by-transform-md="true">&#8209;M</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;mobile&#8209;first</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;mf</code>              | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                           Sort PostCSS media queries in <code encoded-by-transform-md="true">mobile&#8209;first</code> order (<code encoded-by-transform-md="true">postcss&#8209;sort&#8209;media&#8209;queries</code> plugin; disabled in current config, see <code encoded-by-transform-md="true">postcss.config.js</code>)                                                            |
|      <code encoded-by-transform-md="true">&#8209;&#8209;django</code><br /><code encoded-by-transform-md="true">&#8209;dj</code><br /><code encoded-by-transform-md="true">&#8209;D</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;django&#8209;build</code>       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                        Django build: output is written to <code encoded-by-transform-md="true">../backend/apps/MainApp</code> (<code encoded-by-transform-md="true">templates/MainApp</code>, <code encoded-by-transform-md="true">templates/meta</code>, <code encoded-by-transform-md="true">static/MainApp</code>), <code encoded-by-transform-md="true">{% static %}</code> is injected into HTML, revisions are disabled                                        |
|       <code encoded-by-transform-md="true">&#8209;d</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;domain</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;url</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;url</code>        | <code encoded-by-transform-md="true">string</code>  |           —            | <code encoded-by-transform-md="true">http://localhost:3000</code> |                                                                                                             Base site URL, e.g. <code encoded-by-transform-md="true">https://example.com</code>                                                                                                              |
|      <code encoded-by-transform-md="true">&#8209;F</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;folder</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;folder</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;sf</code>       | <code encoded-by-transform-md="true">string</code>  |           —            |           <code encoded-by-transform-md="true">/</code>           |                                                                                            Folder name on hosting or GitHub repository name (e.g. <code encoded-by-transform-md="true">my&#8209;repo</code>, <code encoded-by-transform-md="true">www</code>, …)                                                                                             |
|      <code encoded-by-transform-md="true">&#8209;P</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;prod&#8209;server</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;server</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;ps</code>       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                              Launch local server for production build                                                                                                              |
|      <code encoded-by-transform-md="true">&#8209;H</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;secure</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;use&#8209;https</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;https</code>      | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                    Force HTTPS for generated paths and local development server                                                                                                    |
| <code encoded-by-transform-md="true">&#8209;g</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;gh&#8209;pages</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;demo</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;github</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;gh</code> | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                           Enable GitHub Pages build (uses GitHub URLs, see <code encoded-by-transform-md="true">site.config.json</code> in <code encoded-by-transform-md="true">src/</code>)                                                                                           |

</div>

Experimental options:

<div align="center">

|                 Option                 |   Type    | Allowed Values | Default |                                   Description                                    |
| :------------------------------------: | :-------: | :------------: | :-----: | :------------------------------------------------------------------------------: |
| <code encoded-by-transform-md="true">&#8209;o</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;obfuscation</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;obf</code> | <code encoded-by-transform-md="true">boolean</code> |       —        | <code encoded-by-transform-md="true">false</code> | CSS class obfuscation in HTML, CSS, and JS. Incompatible with <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;*</code> flags |

</div>

> [!IMPORTANT]
> The build aborts with an error on the following incompatible flag combinations:
>
> - <code encoded-by-transform-md="true">NODE_ENV=production</code> + <code encoded-by-transform-md="true">dev</code> task.
> - <code encoded-by-transform-md="true">NODE_ENV=development</code> + <code encoded-by-transform-md="true">prod</code> task or <code encoded-by-transform-md="true">&#8209;&#8209;staging</code> flag.
> - <code encoded-by-transform-md="true">&#8209;&#8209;staging</code> outside production.
> - <code encoded-by-transform-md="true">&#8209;&#8209;obfuscation</code> together with any <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;*</code>.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

#### 📖 Examples of Parameter Overrides via NPM Scripts <a id="examples"></a>

To pass CLI flags without invoking Gulp directly, use the <code encoded-by-transform-md="true">&#8209;&#8209;</code> separator after the npm command:

```sh
# production build with custom domain and target folder
npm run prod -- --domain https://my-custom-domain.com --site-folder /my-app/
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

#### 🏃 NPM Scripts <a id="npm-scripts"></a>

_Below is a list of npm scripts available in the project._

<div align="center">

|     NPM Script      |                                                               Command                                                                |                                 Description                                  |
| :-----------------: | :----------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------: |
|      <code encoded-by-transform-md="true">prepare</code>      |                                                               <code encoded-by-transform-md="true">husky</code>                                                                |                  Set up Husky Git hooks after <code encoded-by-transform-md="true">npm install</code>                  |
|    <code encoded-by-transform-md="true">postinstall</code>    |                                                         <code encoded-by-transform-md="true">npm run md:decode</code>                                                          |               Run <code encoded-by-transform-md="true">md:decode</code> immediately after <code encoded-by-transform-md="true">npm install</code>                |
|     <code encoded-by-transform-md="true">md:encode</code>     | <code encoded-by-transform-md="true">npx prettier &#8209;&#8209;write "**/*.md" &#8209;&#8209;no&#8209;error&#8209;on&#8209;unmatched&#8209;pattern &amp;&amp; npx tsx docs/utils/transform&#8209;md.ts encode README.md README.ru.md</code> |  Format Markdown via Prettier and encode inline code via <code encoded-by-transform-md="true">transform&#8209;md.ts</code>   |
|     <code encoded-by-transform-md="true">md:decode</code>     | <code encoded-by-transform-md="true">npx tsx docs/utils/transform&#8209;md.ts decode README.md README.ru.md &amp;&amp; npx prettier &#8209;&#8209;write "**/*.md" &#8209;&#8209;no&#8209;error&#8209;on&#8209;unmatched&#8209;pattern</code> |        Decode Markdown via <code encoded-by-transform-md="true">transform&#8209;md.ts</code> and format via Prettier         |
|       <code encoded-by-transform-md="true">clean</code>       |                                                      <code encoded-by-transform-md="true">gulp clean &#8209;&#8209;force&#8209;clean</code>                                                      | Completely wipe <code encoded-by-transform-md="true">dist/</code> (including media files) and the ZIP archive (if any) |
|        <code encoded-by-transform-md="true">dev</code>        |                                        <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=development gulp &#8209;&#8209;css&#8209;mode=scss</code>                                         |             Launch dev server with file watching and BrowserSync             |
|      <code encoded-by-transform-md="true">staging</code>      |                                 <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;staging &#8209;&#8209;css&#8209;mode=scss</code>                                  |            Build project in <code encoded-by-transform-md="true">staging</code> mode under production rules            |
|       <code encoded-by-transform-md="true">prod</code>        |                               <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;prod&#8209;server &#8209;&#8209;css&#8209;mode=scss</code>                                |           Build production version and start local preview server            |
|       <code encoded-by-transform-md="true">start</code>       |                                                            <code encoded-by-transform-md="true">npm run dev</code>                                                             |                              Run <code encoded-by-transform-md="true">npm run dev</code>                               |
|       <code encoded-by-transform-md="true">build</code>       |                               <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;force&#8209;clean</code>                                |              Execute full production build with <code encoded-by-transform-md="true">dist/</code> cleanup              |
|       <code encoded-by-transform-md="true">local</code>       |                           <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;local &#8209;&#8209;force&#8209;clean</code>                            |         Build production version with relative paths for <code encoded-by-transform-md="true">file:///</code>          |
|      <code encoded-by-transform-md="true">secure</code>       |                           <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;https &#8209;&#8209;force&#8209;clean</code>                            |                  Build production version with forced HTTPS                  |
|     <code encoded-by-transform-md="true">gh&#8209;pages</code>      |                          <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;gh&#8209;pages &#8209;&#8209;force&#8209;clean</code>                          |               Build production version with GitHub Pages paths               |
|      <code encoded-by-transform-md="true">django</code>       |                        <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;force&#8209;clean &#8209;&#8209;django&#8209;build</code>                        |           Build production version with Django template generation           |
|      <code encoded-by-transform-md="true">archive</code>      |                                                     <code encoded-by-transform-md="true">npm run build &amp;&amp; gulp zip</code>                                                      |           Build project and pack <code encoded-by-transform-md="true">dist/</code> into ZIP (in <code encoded-by-transform-md="true">archive/</code>)            |
|   <code encoded-by-transform-md="true">lint:scripts</code>    |                                                     <code encoded-by-transform-md="true">eslint . &#8209;&#8209;max&#8209;warnings=0</code>                                                      |                    Lint JavaScript/TypeScript via ESLint                     |
| <code encoded-by-transform-md="true">lint:scripts:fix</code>  |                                                  <code encoded-by-transform-md="true">eslint . &#8209;&#8209;max&#8209;warnings=0 &#8209;&#8209;fix</code>                                                   |                      Lint and auto-fix JS/TS via ESLint                      |
|    <code encoded-by-transform-md="true">lint:styles</code>    |                                     <code encoded-by-transform-md="true">stylelint "src/**/\*.scss" "src/**/*.css" &#8209;&#8209;max&#8209;warnings=0</code>                                     |                         Lint SCSS/CSS via Stylelint                          |
|  <code encoded-by-transform-md="true">lint:styles:fix</code>  |                                  <code encoded-by-transform-md="true">stylelint "src/**/\*.scss" "src/**/*.css" &#8209;&#8209;max&#8209;warnings=0 &#8209;&#8209;fix</code>                                  |                   Lint and auto-fix SCSS/CSS via Stylelint                   |
|       <code encoded-by-transform-md="true">lint</code>        |                                          <code encoded-by-transform-md="true">npm&#8209;run&#8209;all &#8209;&#8209;parallel lint:scripts lint:styles</code>                                           |                     Run ESLint and Stylelint in parallel                     |
|     <code encoded-by-transform-md="true">lint:fix</code>      |                                      <code encoded-by-transform-md="true">npm&#8209;run&#8209;all &#8209;&#8209;parallel lint:scripts:fix lint:styles:fix</code>                                       |                Run ESLint and Stylelint auto-fix in parallel                 |
|      <code encoded-by-transform-md="true">format</code>       |                                                         <code encoded-by-transform-md="true">prettier . &#8209;&#8209;write</code>                                                         |                    Format all project files via Prettier                     |
| <code encoded-by-transform-md="true">test:editorconfig</code> |                                                        <code encoded-by-transform-md="true">editorconfig&#8209;checker</code>                                                        |                 Verify compliance with <code encoded-by-transform-md="true">.editorconfig</code> rules                 |
| <code encoded-by-transform-md="true">test:pw:chromium</code>  |                        <code encoded-by-transform-md="true">tsx ./tests/playwright/start_manual_website_test_in_playwright_browsers.ts chromium</code>                         |     Open site in Chromium via Playwright for manual layout verification      |
|  <code encoded-by-transform-md="true">test:pw:firefox</code>  |                         <code encoded-by-transform-md="true">tsx ./tests/playwright/start_manual_website_test_in_playwright_browsers.ts firefox</code>                         |  Open site in Gecko (Firefox) via Playwright for manual layout verification  |
|  <code encoded-by-transform-md="true">test:pw:webkit</code>   |                         <code encoded-by-transform-md="true">tsx ./tests/playwright/start_manual_website_test_in_playwright_browsers.ts webkit</code>                          |  Open site in WebKit (Safari) via Playwright for manual layout verification  |
|    <code encoded-by-transform-md="true">test:pw:all</code>    |                            <code encoded-by-transform-md="true">npm run test:pw:chromium &amp; npm run test:pw:firefox &amp; npm run test:pw:webkit</code>                             |       Launch manual layout verification across all Playwright engines        |

</div>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### 🏷️ HTML Build Markers and Attributes <a id="html-markers"></a>

Nunjucks templates contain service HTML comment markers. Some of them are used as injection points for regex replacement, while others serve as warnings for the developer: code inside such markers must not be removed.

Example from <code encoded-by-transform-md="true">src/html/service/head.njk</code>:

```njk
<!-- ! DO NOT REMOVE | REQUIRED FOR NUNJUCKS !!! --->
{% from "macros/macro__current_page__get_full_url.njk" import current_page__get_full_url with
context %} {% from "macros/macro__hreflang_meta_tags.njk" import hreflang_meta_tags with context %}
{% from "macros/macro__inline_script.njk" import inline_script %} {% set current_page__full_url =
current_page__get_full_url(current_page__page_name) %}
<!-- ! ----------------------------------------- --->

<head>
  <meta charset="UTF-8" />
  {% if current_page__page_name in ['privacy', 'success', 'fail', '404', '500', 'updated',
  'limit_exceeded'] %}
  <meta name="robots" content="noindex, nofollow" />
  {% endif %}
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />

  <!-- ! 1. PRELOAD CRITICAL ASSETS | START --->
  <!-- ! ---------------------------------- --->

  {% if current_page__page_name in ['index', 'home'] %} ...
</head>
```

**Regex injection markers (<code encoded-by-transform-md="true">inline&#8209;assets.js</code>):**

- <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE CSS START | DISABLED BY DEFAULT &#8209;&#8209;&#8209;&gt;</code> / <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE CSS END &#8209;&#8209;&#8209;&gt;</code> — the region in <code encoded-by-transform-md="true">head.njk</code> around <code encoded-by-transform-md="true">&lt;link rel="stylesheet"&gt;</code>. When <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;css</code> is used, it is replaced with <code encoded-by-transform-md="true">&lt;style&gt;</code>.
- <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE JS START | DISABLED BY DEFAULT &#8209;&#8209;&#8209;&gt;</code> / <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE JS END &#8209;&#8209;&#8209;&gt;</code> — regions in the service script templates (<code encoded-by-transform-md="true">service/scripts__preload.njk</code>, <code encoded-by-transform-md="true">service/scripts__postload.njk</code>). When <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;js</code> is used, they are replaced with <code encoded-by-transform-md="true">&lt;script&gt;</code>.

**Protected Nunjucks code marker:**

- <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE | REQUIRED FOR NUNJUCKS !!! &#8209;&#8209;&#8209;&gt;</code> — a visual warning for the developer: inside this block there is Nunjucks code without which rendering will break. The build does not parse this comment; during minification in <code encoded-by-transform-md="true">prod</code>/<code encoded-by-transform-md="true">staging</code>, it is removed along with all other comments.

**Custom attributes relied upon by the [posthtml-eleventy-img.js](gulp/plugins/posthtml-eleventy-img.js) plugin:**

- <code encoded-by-transform-md="true">data&#8209;my&#8209;widths</code> — overrides the list of widths for slicing images (a comma-separated string, e.g. <code encoded-by-transform-md="true">84,168,252,336</code>; the value <code encoded-by-transform-md="true">auto</code> is allowed). Without the attribute, <code encoded-by-transform-md="true">defaultWidths</code> are used: <code encoded-by-transform-md="true">['auto', 375, 640, 1024, 1366, 1920, 2560]</code>.
- <code encoded-by-transform-md="true">data&#8209;my&#8209;preload="true"</code> — enables generation of <code encoded-by-transform-md="true">&lt;link rel="preload"&gt;</code> for the marked image in <code encoded-by-transform-md="true">&lt;head&gt;</code> (inserted after <code encoded-by-transform-md="true">meta viewport</code>). The value must be exactly the string <code encoded-by-transform-md="true">"true"</code>.
- <code encoded-by-transform-md="true">data&#8209;my&#8209;picture&#8209;class</code> — sets the <code encoded-by-transform-md="true">class</code> for the generated <code encoded-by-transform-md="true">&lt;picture&gt;</code> tag; the <code encoded-by-transform-md="true">class</code> attribute on the <code encoded-by-transform-md="true">&lt;img&gt;</code> itself is preserved.

All <code encoded-by-transform-md="true">data&#8209;my&#8209;*</code> attributes are service attributes: the plugin reads them and removes them from the final HTML during the build.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- DEVELOPMENT CHALLENGES --->
<!-- ! -------------------------- --->

## 🧠 Development Challenges <span id="development-challenges"></span>

- **Selecting packages for the Gulp ecosystem:** some libraries are marked as <code encoded-by-transform-md="true">deprecated</code> or contain bugs, while aggressive optimizations in certain PostCSS/PostHTML plugins broke code. Considerable time went into filtering viable solutions. No suitable plugins were found for video, audio, and fonts — external FFmpeg and FoundryTools CLI tools had to be invoked.
- **Evolving the build system for new projects:** the system was designed and refined alongside building multiple sites. When existing plugins were insufficient, functionality was implemented in-house — giving rise to i18n support, Tailwind CSS, Django builds, and a custom PostHTML plugin for processing <code encoded-by-transform-md="true">&lt;img&gt;</code> tags and associated images: conversion to <code encoded-by-transform-md="true">&lt;picture&gt;</code> tags with <code encoded-by-transform-md="true">w</code> descriptors and slicing images for them. As new sites are built, the feature set was expanding.
- **Asset paths for different build scenarios:** path prefixes differ for <code encoded-by-transform-md="true">dev</code>, <code encoded-by-transform-md="true">staging</code>, <code encoded-by-transform-md="true">prod</code>, <code encoded-by-transform-md="true">gh&#8209;pages</code>, and <code encoded-by-transform-md="true">django</code> scenarios. To avoid hardcoding them manually in templates, computation of the final URL and prefixes is moved into <code encoded-by-transform-md="true">env.js</code> (supporting <code encoded-by-transform-md="true">src/site.config.json</code>, <code encoded-by-transform-md="true">&#8209;&#8209;domain</code> / <code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;folder</code> flags, and slash normalization).
- **Dual-mode support for styles and scripts:** the build system must work equally well with Sass/SCSS and Tailwind CSS, as well as JavaScript and TypeScript. The <code encoded-by-transform-md="true">&#8209;&#8209;css&#8209;mode</code> and <code encoded-by-transform-md="true">&#8209;&#8209;js&#8209;mode</code> flags switch source paths (<code encoded-by-transform-md="true">src/scss</code> / <code encoded-by-transform-md="true">src/css</code>, <code encoded-by-transform-md="true">src/ts</code> / <code encoded-by-transform-md="true">src/js</code>), watch glob patterns, and PostCSS plugin composition within a unified pipeline.
- **Replacing Penthouse with Beasties for Critical CSS:** originally, Critical CSS was extracted via Penthouse and Puppeteer, but this approach launched a heavy headless browser on every build and failed with Tailwind CSS (<code encoded-by-transform-md="true">@layer</code>). The solution was replaced with Beasties: it runs without launching a browser, is faster, extracts styles from explicitly marked containers (<code encoded-by-transform-md="true">data&#8209;beasties&#8209;container</code>) along with their descendants' styles, and can additionally inject <code encoded-by-transform-md="true">preload</code> tags for fonts into <code encoded-by-transform-md="true">&lt;head&gt;</code>.
- **Conflict between <code encoded-by-transform-md="true">&#8209;&#8209;obfuscation</code> and <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;*</code>:** selector obfuscation runs as a separate task over final output files and does not process CSS inlined into HTML. Therefore, the flags are declared mutually exclusive, and their combination is validated via <code encoded-by-transform-md="true">yargs</code> before the build starts.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- KEY SKILLS --->
<!-- ! -------------- --->

## 📈 Key Skills <span id="key-skills"></span>

- **Gulp 5:** building sequential and parallel pipelines (<code encoded-by-transform-md="true">series</code>/<code encoded-by-transform-md="true">parallel</code>), stream processing of various file types, and developing custom PostHTML plugins.
- **Internationalization (i18n):** multilingual builds based on Nunjucks and JSON dictionaries: generating separate page versions with configured URL prefixes, <code encoded-by-transform-md="true">hreflang</code>, and <code encoded-by-transform-md="true">og:locale</code> meta tags.
- **CLI with <code encoded-by-transform-md="true">yargs</code>:** describing command-line flags and defaults, validating incompatible combinations, and error output to console.
- **Load optimization and broad browser support:** Critical CSS extraction via Beasties, responsive AVIF/WebP/PNG images with <code encoded-by-transform-md="true">w</code> descriptors, preloading of critical assets, filename hashing (<code encoded-by-transform-md="true">gulp&#8209;rev</code>), SVG sprites, minification and code cleanup (<code encoded-by-transform-md="true">html&#8209;minifier&#8209;terser</code>, <code encoded-by-transform-md="true">cssnano</code>, PurgeCSS), and various PostCSS fallbacks (including <code encoded-by-transform-md="true">.browserslistrc</code>-driven support).
- **Code quality:** configured tools include ESLint, Stylelint, Prettier, EditorConfig, Husky, <code encoded-by-transform-md="true">lint&#8209;staged</code>, and Commitlint. This set helps maintain a consistent code style and commit style across projects, and also reduces the number of potential bugs by checking code before each commit (any warning or error blocks the commit).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- LICENSE --->
<!-- ! ----------- --->

## 📄 License <span id="license"></span>

Copyright © 2025–2026 [aLeeTheY](https://github.com/aLeeTheY)

The project is distributed under the [**MIT**](https://mit-license.org/) license.<br />See the [<code encoded-by-transform-md="true">LICENSE</code>][license-url] file for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- CONTACT --->
<!-- ! ----------- --->

## 🤝 Contact <span id="contact"></span>

<!-- [![GitHub][GitHub-logo]](https://github.com/aLeeTheY)
[![Telegram][Telegram-logo]](https://t.me/aLeeTheY)
[![Gmail][Gmail-logo]](mailto:aleethey@gmail.com) -->

GitHub: [aLeeTheY](https://github.com/aLeeTheY) <br/> Telegram: [@aLeeTheY](https://t.me/aLeeTheY) <br/> Email: [aleethey@gmail.com](mailto:aleethey@gmail.com)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- ACKNOWLEDGMENTS --->
<!-- ! ------------------- --->

## 💖 Acknowledgments <span id="acknowledgments"></span>

[aLeeTheY](https://github.com/aLeeTheY) thanks the developers and communities behind the following projects:

- [verstaem.online](https://verstaem.online/) (for the **[Wishbone](https://verstaem.online/layouts/wishbone)** design layout)
- [Figma](https://www.figma.com/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Python](https://www.python.org/)
- [Chocolatey](https://chocolatey.org/)
- [Gulp](https://gulpjs.com/)
- [Browsersync](https://browsersync.io/)
- [cross-env](https://github.com/kentcdodds/cross-env)
- [yargs](https://yargs.js.org/)
- [Nunjucks](https://mozilla.github.io/nunjucks/)
- [Sass](https://sass-lang.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [esbuild](https://esbuild.github.io/)
- [PostHTML](https://github.com/posthtml/posthtml)
- [PostCSS](https://postcss.org/)
- [Sharp](https://sharp.pixelplumbing.com/)
- [eleventy-img](https://www.npmjs.com/package/@11ty/eleventy-img)
- [SVGO](https://github.com/svg/svgo)
- [Beasties](https://github.com/made-in-common/beasties)
- [FFmpeg](https://www.ffmpeg.org/)
- [FoundryTools CLI](https://github.com/ftCLI/FoundryTools-CLI)
- [AOS](https://michalsnik.github.io/aos/) (a library for scroll-triggered animations)
- [gifsicle](https://github.com/kohler/gifsicle)
- [ezgif.com](https://ezgif.com/)
- [ESLint](https://eslint.org/)
- [Stylelint](https://stylelint.io/)
- [Prettier](https://prettier.io/)
- [EditorConfig](https://editorconfig.org/)
- [Browserslist](https://github.com/browserslist/browserslist)
- [Husky](https://typicode.github.io/husky/)
- [lint-staged](https://github.com/lint-staged/lint-staged)
- [Commitlint](https://commitlint.js.org/)
- [Playwright](https://playwright.dev/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview)
- [Git](https://git-scm.com/)
- [GitHub](https://github.com/)
- [Shields.io](https://shields.io/)
- [Custom Icon Badges](https://github.com/DenverCoder1/custom-icon-badges)

Without these tools, the development of this project would have been **impossible**.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ! --- MARKDOWN LINKS --->
<!-- ! ------------------ --->

<!-- * shields --->

[contributors-shield]: https://img.shields.io/github/contributors/aLeeTheY/Wishbone-plus-Partners.svg?style=for-the-badge
[contributors-url]: https://github.com/aLeeTheY/Wishbone-plus-Partners/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/aLeeTheY/Wishbone-plus-Partners.svg?style=for-the-badge
[forks-url]: https://github.com/aLeeTheY/Wishbone-plus-Partners/network/members
[stars-shield]: https://img.shields.io/github/stars/aLeeTheY/Wishbone-plus-Partners.svg?style=for-the-badge
[stars-url]: https://github.com/aLeeTheY/Wishbone-plus-Partners/stargazers
[issues-shield]: https://img.shields.io/github/issues/aLeeTheY/Wishbone-plus-Partners.svg?style=for-the-badge
[issues-url]: https://github.com/aLeeTheY/Wishbone-plus-Partners/issues
[last-commit-shield]: https://img.shields.io/github/last-commit/aLeeTheY/Wishbone-plus-Partners?style=for-the-badge
[repo-size-shield]: https://img.shields.io/github/repo-size/aLeeTheY/Wishbone-plus-Partners?style=for-the-badge
[license-shield]: https://img.shields.io/github/license/aLeeTheY/Wishbone-plus-Partners.svg?style=for-the-badge
[license-url]: https://github.com/aLeeTheY/Wishbone-plus-Partners/blob/master/LICENSE

<!-- * technologies | main --->

[Nunjucks-logo]: https://custom-icon-badges.demolab.com/badge/Nunjucks-3d8137?logo=nunjucks&style=for-the-badge
[Nunjucks-url]: https://mozilla.github.io/nunjucks/
[Sass-logo]: https://img.shields.io/badge/Sass-C69?logo=sass&logoColor=fff&style=for-the-badge
[Sass-url]: https://sass-lang.com/

<!-- [TailwindCSS-logo]: https://img.shields.io/badge/tailwindcss-38B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white
[TailwindCSS-url]: https://tailwindcss.com/ -->

[TypeScript-logo]: https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=for-the-badge
[TypeScript-url]: https://www.typescriptlang.org/

<!-- * technologies | build --->

[NodeJS-logo]: https://img.shields.io/badge/Node.js-6DA55F?logo=node.js&logoColor=white&style=for-the-badge
[NodeJS-url]: https://nodejs.org/
[npm-logo]: https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=fff&style=for-the-badge
[npm-url]: https://www.npmjs.com/
[Gulp-logo]: https://img.shields.io/badge/GULP-%23CF4647.svg?style=for-the-badge&logo=gulp&logoColor=white
[Gulp-url]: https://gulpjs.com/
[PostCSS-logo]: https://img.shields.io/badge/PostCSS-%23DD3A0A.svg?style=for-the-badge&logo=postcss&logoColor=white
[PostCSS-url]: https://postcss.org/
[PostHTML-logo]: https://custom-icon-badges.demolab.com/badge/PostHTML-ffffff?logo=posthtml&style=for-the-badge
[PostHTML-url]: https://github.com/posthtml/posthtml
[SVGO-logo]: https://custom-icon-badges.demolab.com/badge/SVGO-12222b?logo=svgo&style=for-the-badge
[SVGO-url]: https://svgo.dev/
[Browserslist-logo]: https://custom-icon-badges.demolab.com/badge/browserslist-1d1d1d?logo=browserslist&style=for-the-badge
[Browserslist-url]: https://github.com/browserslist/browserslist
[sharp-logo]: https://custom-icon-badges.demolab.com/badge/Sharp-1f2a1c?logo=sharp&style=for-the-badge
[sharp-url]: https://sharp.pixelplumbing.com/
[eleventy-img-logo]: https://custom-icon-badges.demolab.com/badge/Eleventy%20Img-0c0c0c?logo=11ty&style=for-the-badge
[eleventy-img-url]: https://www.npmjs.com/package/@11ty/eleventy-img
[esbuild-logo]: https://img.shields.io/badge/esbuild-%23FFCF00.svg?style=for-the-badge&logo=esbuild&logoColor=black
[esbuild-url]: https://esbuild.github.io/
[Beasties-logo]: https://custom-icon-badges.demolab.com/badge/Beasties-161b23?logo=beasties__alt&style=for-the-badge
[Beasties-url]: https://github.com/made-in-common/beasties

<!-- * technologies | url only --->

[Python-url]: https://www.python.org/

<!-- * architecture & patterns --->

<!-- [MVVM-logo]: https://custom-icon-badges.demolab.com/badge/MVVM-1f1f1f?&style=for-the-badge&logoColor=white
[MVVM-url]: https://learn.microsoft.com/en-us/dotnet/architecture/maui/mvvm
[MVVMCommandPattern-logo]: https://custom-icon-badges.demolab.com/badge/MVVM%20Command%20Pattern-1f1f1f?&style=for-the-badge&logoColor=white
[MVVMCommandPattern-url]: https://learn.microsoft.com/en-us/archive/msdn-magazine/2013/may/mvvm-commands-relaycommands-and-eventtocommand -->

<!-- * linters & code format --->

[EditorConfig-logo]: https://custom-icon-badges.demolab.com/badge/EditorConfig-010101?logo=editorconfig&style=for-the-badge
[EditorConfig-url]: https://editorconfig.org/
[ESLint-logo]: https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white
[ESLint-url]: https://eslint.org/
[Stylelint-logo]: https://custom-icon-badges.demolab.com/badge/Stylelint-1b1b1d?logo=stylelint&style=for-the-badge
[Stylelint-url]: https://stylelint.io/
[Prettier-logo]: https://img.shields.io/badge/prettier-F7B93E.svg?style=for-the-badge&logo=prettier&logoColor=black
[Prettier-url]: https://prettier.io/
[Commitlint-logo]: https://custom-icon-badges.demolab.com/badge/Commitlint-1b1b1f?logo=commitlint&style=for-the-badge
[Commitlint-url]: https://commitlint.js.org/
[LintStaged-logo]: https://custom-icon-badges.demolab.com/badge/Lint--Staged-ffffff?logo=lintstaged&style=for-the-badge
[LintStaged-url]: https://github.com/lint-staged/lint-staged
[Husky-logo]: https://custom-icon-badges.demolab.com/badge/Husky-607d8b?logo=husky-vscode&style=for-the-badge
[Husky-url]: https://typicode.github.io/husky/
[Playwright-logo]: https://custom-icon-badges.demolab.com/badge/Playwright-242526?logo=playwright&style=for-the-badge
[Playwright-url]: https://playwright.dev/

<!-- * cli tools --->

[ffmpeg-logo]: https://shields.io/badge/FFmpeg-%23171717.svg?logo=ffmpeg&style=for-the-badge&labelColor=171717&logoColor=5cb85c
[ffmpeg-url]: https://ffmpeg.org/
[FoundryToolsCLI-logo]: https://custom-icon-badges.demolab.com/badge/Foundry%20Tools%20CLI-000000?logo=foundry-tools-cli&style=for-the-badge
[FoundryToolsCLI-url]: https://github.com/ftCLI/FoundryTools-CLI

<!-- * ide & workspace --->

[VSCode-logo]: https://custom-icon-badges.demolab.com/badge/Visual%20Studio%20Code-0d1014?logo=vscode&logoColor=white&style=for-the-badge
[VSCode-url]: https://code.visualstudio.com/
[Figma-logo]: https://img.shields.io/badge/figma-%23F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white
[Figma-url]: https://www.figma.com/

<!-- * version control --->

[Git-logo]: https://img.shields.io/badge/git-F05033?style=for-the-badge&logo=git&logoColor=white
[Git-url]: https://git-scm.com/
[GitHub-logo]: https://img.shields.io/badge/github-121011?style=for-the-badge&logo=github&logoColor=white
[GitHub-url]: https://github.com/
[GithubPages-logo]: https://img.shields.io/badge/github%20pages-121013?style=for-the-badge&logo=github&logoColor=white
[GithubPages-url]: https://pages.github.com/

<!-- * browsers --->

[Opera-logo]: https://img.shields.io/badge/Opera-FF1B2D?logo=Opera&logoColor=white&style=for-the-badge
[Opera-url]: https://www.opera.com/
[GoogleChrome-logo]: https://img.shields.io/badge/Google%20Chrome-4285F4?logo=GoogleChrome&logoColor=white&style=for-the-badge
[GoogleChrome-url]: https://www.google.com/chrome/
[MicrosoftEdge-logo]: https://custom-icon-badges.demolab.com/badge/Microsoft%20Edge-2771D8?logo=edge-white&logoColor=white&style=for-the-badge
[MicrosoftEdge-url]: https://www.microsoft.com/en-us/edge/
[Firefox-logo]: https://img.shields.io/badge/Firefox-FF7139?logo=firefoxbrowser&logoColor=white&style=for-the-badge
[Firefox-url]: https://www.firefox.com/
[Yandex-logo]: https://custom-icon-badges.demolab.com/badge/Yandex%20Browser-F03911?logo=yandex-browser&style=for-the-badge
[Yandex-url]: https://browser.yandex.com/

<!-- * contacts --->

<!-- [GitHub-logo]: https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white
[Telegram-logo]: https://img.shields.io/badge/Telegram-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white
[Gmail-logo]: https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white -->

<!-- ! --- MARKDOWN ASSETS --->
<!-- ! ------------------- --->

[01-website-walkthrough]: docs/assets/01__website_walkthrough.gif
[02-fluid-design-demo]: docs/assets/02__fluid_design_demo.gif
[03-i18n-demo]: docs/assets/03__i18n_demo.gif
