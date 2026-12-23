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
    💼 Корпоративный лендинг архитектурного бюро с системой сборки на базе Gulp 5 и мультиязычностью.
    <br />
    <br />
    <img src="docs/assets/00__repo_cover.png" alt="Обложка репозитория" width="100%" />
    <hr />
    <b><a href="https://aleethey.github.io/Wishbone-plus-Partners/">Демо</a></b>
    &middot;
    <b><a href="https://github.com/aLeeTheY/Wishbone-plus-Partners/issues/new?labels=bug">Сообщить об ошибке</a></b>
    <hr />
  </p>
</div>

<!-- ! --- TABLE OF CONTENTS --->
<!-- ! --------------------- --->

<details>
  <summary>📦 Содержание</summary>
  <ol>
    <li>
      <a href="#about-the-project">ℹ️ О проекте</a>
      <ul>
        <li><a href="#design">🎨 Дизайн</a></li>
        <li>
          <a href="#showcase">🎬 Демонстрация работы</a>
          <ul>
            <li><a href="#website-walkthrough">🖥️📱 Обзор лендинга (Desktop + Mobile)</a></li>
            <li><a href="#fluid-design-demo">💧 Демонстрация fluid-адаптива (DevTools Stretch Test)</a></li>
            <li><a href="#i18n-demo">🌍 Демонстрация мультиязычности</a></li>
          </ul>
        </li>
        <li><a href="#key-features">✨ Ключевые особенности</a></li>
        <li><a href="#built-with">🧰 Используемые технологии</a></li>
        <li><a href="#project-structure">📂 Структура проекта</a></li>
        <li><a href="#supported-browsers">🌐 Поддерживаемые браузеры</a></li>
      </ul>
    </li>
    <li>
      <a href="#quick-start">🚀 Начало работы</a>
      <ul>
        <li><a href="#prerequisites">📋 Предварительные требования</a></li>
        <li><a href="#installation">📥 Установка зависимостей</a></li>
        <li><a href="#deployment-path-config">🌐 Конфигурация путей развёртывания (опционально)</a></li>
        <li><a href="#build-launch">⚙️ Сборка и запуск</a></li>
      </ul>
    </li>
    <li>
      <a href="#usage">💡 Использование</a>
      <ul>
        <li><a href="#build-pipeline">🔄 Пайплайн сборки</a></li>
        <li>
          <a href="#cli-options">🎛️ Опции CLI</a>
          <ul>
            <li><a href="#examples">📖 Примеры переопределения параметров через NPM-скрипты</a></li>
            <li><a href="#npm-scripts">🏃 NPM скрипты</a></li>
          </ul>
        </li>
        <li><a href="#html-markers">🏷️ HTML-маркеры и атрибуты сборки</a></li>
      </ul>
    </li>
    <li><a href="#development-challenges">🧠 Сложности при разработке</a></li>
    <li><a href="#key-skills">📈 Полученные навыки</a></li>
    <li><a href="#license">📄 Лицензия</a></li>
    <li><a href="#contact">🤝 Контакты</a></li>
    <li><a href="#acknowledgments">💖 Благодарности</a></li>
  </ol>
</details>

<!-- ! --- ABOUT THE PROJECT --->
<!-- ! --------------------- --->

## ℹ️ О проекте <span id="about-the-project"></span>

Цель проекта — разработка корпоративного лендинга архитектурного бюро Wishbone + Partners с акцентом на освоение Gulp 5 как системы сборки для статических сайтов.

> [!NOTE]
> Система сборки находится в этом же репозитории. Её возможности — в разделе [Ключевые особенности](#key-features).

> [!IMPORTANT]
> Эта же сборка (более ранних версий) используется в других проектах — там можно посмотреть её применение на практике:
>
> - [**PolimerBeton**](https://github.com/aLeeTheY/PolimerBeton) — пример сборки под Django: 3D-графика на клиенте, деплой через Docker.
> - [**MNTN-Landing-Page**](https://github.com/aLeeTheY/MNTN-Landing-Page) — пример статического лендинга: Tailwind CSS, многослойный параллакс, scroll-driven анимации.
> - [**Simple-Tailwind**](https://github.com/aLeeTheY/Simple-Tailwind) — пример статического лендинга: Tailwind CSS, Fluid Design.

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- DESIGN --->
<!-- ! ---------- --->

### 🎨 Дизайн <a id="design"></a>

Визуальная часть базируется на макете [**Wishbone**](https://verstaem.online/layouts/wishbone) от платформы [**верстаем.онлайн**](https://verstaem.online/).

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- DEMO / SHOWCASE --->
<!-- ! ------------------- --->

### 🎬 Демонстрация работы <span id="showcase"></span>

Видеодемонстрация проекта представлена ниже _(нажмите на любое изображение для перехода к live-демо)_:

<div align="center">

#### 🖥️📱 Обзор лендинга (Desktop + Mobile) <span id="website-walkthrough"></span>

[![Обзор лендинга][01-website-walkthrough]](https://aleethey.github.io/Wishbone-plus-Partners/)

<p align="right">(<a href="#readme-top">наверх</a>)</p>

#### 💧 Демонстрация fluid-адаптива (DevTools Stretch Test) <span id="fluid-design-demo"></span>

[![Демонстрация fluid-адаптива][02-fluid-design-demo]](https://aleethey.github.io/Wishbone-plus-Partners/)

<p align="right">(<a href="#readme-top">наверх</a>)</p>

#### 🌍 Демонстрация мультиязычности <span id="i18n-demo"></span>

[![Демонстрация мультиязычности][03-i18n-demo]](https://aleethey.github.io/Wishbone-plus-Partners/)

<p align="right">(<a href="#readme-top">наверх</a>)</p>

</div>

<!-- ! --- KEY FEATURES --->
<!-- ! ---------------- --->

### ✨ Ключевые особенности <span id="key-features"></span>

- 🧱 **Сборка HTML из компонентов:** страницы собираются из переиспользуемых блоков через Nunjucks — шапка, подвал и секции описываются один раз. Помимо Nunjucks, сборка умеет работать с обычными HTML-файлами и шаблонами Django — директивы Django (синтаксис Jinja) оборачиваются в <code encoded-by-transform-md="true">{% raw %}</code>, чтобы Nunjucks не пытался их обработать.
- 🎨 **SCSS или Tailwind CSS:** режим стилей переключается флагом <code encoded-by-transform-md="true">&#8209;&#8209;css&#8209;mode</code>. В обоих случаях обработка идёт через PostCSS: Autoprefixer добавляет префиксы для старых браузеров, подставляются запасные варианты новых CSS-свойств; в <code encoded-by-transform-md="true">prod</code>- и <code encoded-by-transform-md="true">staging</code>-сборках <code encoded-by-transform-md="true">cssnano</code> сжимает файлы, а в режиме SCSS дополнительно подключается PurgeCSS для удаления неиспользуемых селекторов.
- ⚡ **Критический CSS:** библиотека Beasties анализирует HTML и CSS на этапе сборки, извлекает стили первого экрана (нужные контейнеры помечаются атрибутом <code encoded-by-transform-md="true">data&#8209;beasties&#8209;container</code>) и встраивает их в <code encoded-by-transform-md="true">&lt;head&gt;</code>; остальной CSS подключается отдельно. Контент отображается сразу, без ожидания загрузки всех стилей, — это улучшает показатели загрузки в бенчмарке Lighthouse.
- 📜 **TypeScript или JavaScript:** язык скриптов переключается через <code encoded-by-transform-md="true">&#8209;&#8209;js&#8209;mode</code>. Модули из <code encoded-by-transform-md="true">src/ts/modules</code> (<code encoded-by-transform-md="true">src/js/modules</code>) собираются через <code encoded-by-transform-md="true">esbuild</code> в отдельные бандлы: <code encoded-by-transform-md="true">preload.min.js</code> (подключается в <code encoded-by-transform-md="true">&lt;head&gt;</code> или после открывающего <code encoded-by-transform-md="true">&lt;body&gt;</code>) и <code encoded-by-transform-md="true">postload.min.js</code> (перед <code encoded-by-transform-md="true">&lt;/body&gt;</code>). Код сжимается и очищается от неиспользуемых частей (tree-shaking) — на выходе получаются компактные бандлы вместо множества отдельных файлов.
- 🧩 **SVG-спрайт:** SVGO очищает иконки от лишнего кода и собирает их в один <code encoded-by-transform-md="true">sprite.svg</code>. Вместо десятка запросов — один кэшируемый файл.
- 🖼️ **Адаптивные изображения:** собственный плагин [posthtml-eleventy-img.js](gulp/plugins/posthtml-eleventy-img.js) разработан на базе <code encoded-by-transform-md="true">@11ty/eleventy&#8209;img</code> (внутри — <code encoded-by-transform-md="true">sharp</code>) и превращает теги <code encoded-by-transform-md="true">&lt;img&gt;</code> в <code encoded-by-transform-md="true">&lt;picture&gt;</code> + <code encoded-by-transform-md="true">&lt;source&gt;</code>. Генерируется цепочка фоллбэков AVIF → WebP → PNG с <code encoded-by-transform-md="true">w</code>-дескрипторами, браузер выбирает размер и формат под конкретную ширину viewport и DPR устройства; для борьбы со сдвигами макета при загрузке атрибуты <code encoded-by-transform-md="true">width</code>/<code encoded-by-transform-md="true">height</code> прописываются автоматически (опционально — вручную). Атрибуты вида <code encoded-by-transform-md="true">data&#8209;my&#8209;*</code> опциональны, а их назначение описано в разделе "[HTML-маркеры и атрибуты сборки](#html-markers)".
- 🎞️ **Аудио, видео и шрифты:** FFmpeg пережимает видео в форматы MP4 и WebM, аудио — в MP3 и WebM; оба формата генерируются сразу, что позволяет использовать их в тегах <code encoded-by-transform-md="true">&lt;video&gt;</code>/<code encoded-by-transform-md="true">&lt;audio&gt;</code> как цепочку фоллбэков по аналогии с <code encoded-by-transform-md="true">&lt;picture&gt;</code> (теги <code encoded-by-transform-md="true">&lt;source&gt;</code> для них пишутся вручную в Nunjucks, автоматическая генерация не поддерживается). Шрифты TTF/OTF конвертируются в WOFF и WOFF2 через FoundryTools CLI.
- 🏷️ **Хеширование имён:** в production- и staging-сборках CSS и JS получают хеш через <code encoded-by-transform-md="true">gulp&#8209;rev</code>, изображения — через <code encoded-by-transform-md="true">eleventy&#8209;img</code> (10-символьный хеш). После деплоя браузер гарантированно загружает новую версию файла, а не старую из кэша.
- 🌍 **Мультиязычность (i18n):** параметры языков задаются в <code encoded-by-transform-md="true">src/i18n/languages.json</code> (основной язык, URL-префиксы, <code encoded-by-transform-md="true">hreflang</code>, <code encoded-by-transform-md="true">og:locale</code>). Для каждой локали из JSON-словаря (<code encoded-by-transform-md="true">en_US.json</code>, <code encoded-by-transform-md="true">ru_RU.json</code>) генерируется отдельная версия страниц: основной язык — в корне, остальные — в подпапках (<code encoded-by-transform-md="true">/ru/</code>, <code encoded-by-transform-md="true">/en/</code> и т.д.). Переводы хранятся и правятся в JSON-файлах (при одном языке это необязательно).
- 🧪 **Ручное тестирование вёрстки:** по команде можно открыть сайт в движках Chromium (Chrome), Gecko (Firefox) и WebKit (Safari) через Playwright и визуально проверить вёрстку сразу в трёх браузерах без ручной установки.
- 🖥️ **Режимы сборки и Dev-сервер:** <code encoded-by-transform-md="true">dev</code> и <code encoded-by-transform-md="true">prod</code> — разные пайплайны сборки. В <code encoded-by-transform-md="true">dev</code> отключены тяжёлые оптимизации, работает отслеживание изменений файлов и BrowserSync (автоперезагрузка страницы при изменениях); в <code encoded-by-transform-md="true">prod</code> включаются сжатие, хеширование и остальные production-оптимизации.
- 🗺️ **Пресеты путей развёртывания (<code encoded-by-transform-md="true">src/site.config.json</code>):** текстовые значения <code encoded-by-transform-md="true">URL</code>-префиксов отличаются для <code encoded-by-transform-md="true">dev</code>, <code encoded-by-transform-md="true">prod</code> и <code encoded-by-transform-md="true">gh&#8209;pages</code> сборок и подставляются в HTML на этапе сборки — за счёт этого CSS, JS и ассеты корректно подключаются при запуске на локальном сервере, собственном домене или в подпапке GitHub Pages.
- 🎛️ **Управление системой сборки через CLI (<code encoded-by-transform-md="true">yargs</code>):** параметры и режимы сборки задаются флагами командной строки; несовместимые комбинации флагов блокируются с выводом ошибки в консоль. Список базовых npm-команд с использованием этих флагов доступен в <code encoded-by-transform-md="true">package.json</code> и разделе "[NPM скрипты](#npm-scripts)".
- 🛡️ **Контроль качества кода:** ESLint (JS/TS) и Stylelint (SCSS/CSS) ищут ошибки и предупреждения в коде; Stylelint также сверяет CSS-свойства с <code encoded-by-transform-md="true">.browserslistrc</code> с помощью плагина <code encoded-by-transform-md="true">stylelint&#8209;no&#8209;unsupported&#8209;browser&#8209;features</code> (при обнаружении неподдерживаемого свойства разработчик получает предупреждение); Prettier и EditorConfig отвечают за форматирование кода; Husky и <code encoded-by-transform-md="true">lint&#8209;staged</code> запускают эти линтеры и форматирование перед коммитом (коммит блокируется, если линтеры найдут ошибки или предупреждения); Commitlint проверяет сообщения на соответствие стандартам Conventional Commits. Всё это позволяет ловить часть ошибок до продакшена.
- 📦 **Опциональные таски:** система сборки, дополнительно, предоставляет возможность упаковать сайт в ZIP-архив (<code encoded-by-transform-md="true">gulp zip</code>) и сделать его деплой по FTP (<code encoded-by-transform-md="true">gulp ftp</code>). Обе задачи — отдельные, не входят в пайплайны <code encoded-by-transform-md="true">dev</code> и <code encoded-by-transform-md="true">prod</code>. Обе — требуют наличия собранного <code encoded-by-transform-md="true">dist/</code> — если его нет, задачи завершатся ошибкой.

#### ⚡ Google Lighthouse Benchmark <a id="google-lighthouse-benchmark"></a>

Ниже представлены результаты тестирования в бенчмарке **Google Lighthouse** для десктопной и мобильной версий:

<div align="center">

|                                  🖥️ Desktop Version                                   |                                 📱 Mobile Version                                 |
| :-----------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------: |
| ![Lighthouse Desktop: 100/100/100/100](docs/assets/benchmark/lighthouse__desktop.png) | ![Lighthouse Mobile: 99/96/100/100](docs/assets/benchmark/lighthouse__mobile.png) |

</div>

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- BUILT WITH --->
<!-- ! -------------- --->

### 🧰 Используемые технологии <span id="built-with"></span>

_Для удобства вся информация разбита по категориям._

<!-- <details>
<summary>🧩 Архитектура и паттерны</summary>

- [![MVVM][MVVM-logo]][MVVM-url] <sup>— архитектурный шаблон для разделения интерфейса и логики (Model-View-ViewModel)</sup>
- [![MVVM Command Pattern][MVVMCommandPattern-logo]][MVVMCommandPattern-url] <sup>— поведенческий паттерн для инкапсуляции действий приложения в команды</sup>

</details> -->

<details>
<summary>🎨 Фронтенд</summary>

- [![Nunjucks][Nunjucks-logo]][Nunjucks-url] <sup>— шаблонизатор для сборки HTML-страниц из переиспользуемых компонентов</sup>
- [![Sass][Sass-logo]][Sass-url] <sup>— CSS-препроцессор для стилей</sup>
- [![TypeScript][TypeScript-logo]][TypeScript-url] <sup>— строготипизированный язык для разработки клиентской логики</sup>

</details>

<!-- <details>
<summary>⚙️ Backend (бизнес-логика)</summary>

- [![C#][C#-logo]][C#-url] <sup>— основной язык разработки приложения</sup>
- [![.NET Framework 4.8][DNF48-logo]][DNF48-url] <sup>— платформа выполнения приложения</sup>
- [![Entity Framework][EntityFramework-logo]][EntityFramework-url] <sup>— ORM для работы с базой данных через объекты C#</sup>
- [![NLog][NLog-logo]][NLog-url] <sup>— библиотека для логирования событий приложения</sup>

</details>

<details>
<summary>💾 База данных</summary>

- [![SQLite][SQLite-logo]][SQLite-url] <sup>— легковесная встраиваемая реляционная база данных</sup>

</details> -->

<details>
<summary>📦 Сборка</summary>

- [![Node.js][NodeJS-logo]][NodeJS-url] <sup>— программная среда для выполнения JavaScript-кода</sup>
  - [![npm][npm-logo]][npm-url] <sup>— менеджер пакетов и управления зависимостями</sup>
- [![Gulp 5][Gulp-logo]][Gulp-url] <sup>— инструмент для автоматизации задач сборки</sup>
  - **Пакеты, интегрированные в Gulp:**
    - [![PostHTML][PostHTML-logo]][PostHTML-url] <sup>— постобработка и оптимизация HTML-файлов</sup>
    - [![PostCSS][PostCSS-logo]][PostCSS-url] <sup>— постобработка и оптимизация CSS-стилей</sup>
    - [![esbuild][esbuild-logo]][esbuild-url] <sup>— сборка и оптимизация JS/TS-скриптов</sup>
    - [![SVGO][SVGO-logo]][SVGO-url] <sup>— обработка векторных изображений и создание SVG-спрайтов</sup>
    - [![eleventy-img][eleventy-img-logo]][eleventy-img-url] <sup>— пакет от 11ty для генерации тегов <code encoded-by-transform-md="true">&lt;picture&gt;</code>/<code encoded-by-transform-md="true">&lt;source&gt;</code> с дескрипторами ширины и резервными форматами (avif -> webp -> png)</sup>
    - [![Sharp][sharp-logo]][sharp-url] <sup>— обработка и сжатие растровых изображений, генерация форматов AVIF и WebP (работает под капотом <code encoded-by-transform-md="true">@11ty/eleventy&#8209;img</code>)</sup>
    - [![Beasties][Beasties-logo]][Beasties-url] <sup>— извлечение и встраивание критического CSS</sup>
  - **Внешние CLI-инструменты (автоматический вызов через Gulp):**
    - [![FFmpeg][ffmpeg-logo]][ffmpeg-url] <sup>— обработка аудио- и видеофайлов, генерация формата WebM в процессе сборки</sup>
    - [![Foundry Tools CLI][FoundryToolsCLI-logo]][FoundryToolsCLI-url] <sup>— конвертация исходных шрифтов OTF/TTF в форматы WOFF и WOFF2</sup>

</details>

<details>
<summary>🧪 Тестирование</summary>

- [![Playwright][Playwright-logo]][Playwright-url] <sup>— ручное тестирование вёрстки в браузерных движках: <code encoded-by-transform-md="true">Chromium</code> (Google Chrome), <code encoded-by-transform-md="true">Gecko</code> (Mozilla Firefox) и <code encoded-by-transform-md="true">WebKit</code> (Safari)</sup>

</details>

<details>
<summary>📝 Стиль кода и форматирование</summary>

- [![Husky][Husky-logo]][Husky-url] <sup>— управление автоматическими Git-хуками (скриптами, срабатывающими перед коммитом)</sup>
  - [![lint-staged][LintStaged-logo]][LintStaged-url] <sup>— запуск линтинга и форматирования файлов перед коммитом (<code encoded-by-transform-md="true">pre&#8209;commit</code>)</sup>
  - [![Commitlint][Commitlint-logo]][Commitlint-url] <sup>— проверка сообщений Git-коммитов на соответствие стандартам (Conventional Commits)</sup>
- [![Browserslist][Browserslist-logo]][Browserslist-url] <sup>— список целевых браузеров и их минимальных версий</sup>
- [![EditorConfig][EditorConfig-logo]][EditorConfig-url] <sup>— единый стиль кода для различных редакторов</sup>
- [![ESLint][ESLint-logo]][ESLint-url] <sup>— линтер для поиска ошибок в TypeScript и JavaScript коде</sup>
- [![Stylelint][Stylelint-logo]][Stylelint-url] <sup>— линтер для поиска ошибок в CSS и SCSS коде</sup>
- [![Prettier][Prettier-logo]][Prettier-url] <sup>— автоматическое форматирование кода</sup>

</details>

<details>
<summary>🌿 Контроль версий и хостинг репозитория</summary>

- [![Git][Git-logo]][Git-url] <sup>— система контроля версий</sup>
- [![GitHub][GitHub-logo]][GitHub-url] <sup>— платформа для хранения кода и публикации релизов</sup>
- [![GitHub Pages][GithubPages-logo]][GithubPages-url] <sup>— статический хостинг для демонстрационной версии сайта</sup>

</details>

<details>
<summary>🖥️ Инструменты разработки</summary>

- [![Figma][Figma-logo]][Figma-url] <sup>— инструмент для работы с дизайн-макетами</sup>
- [![Visual Studio Code][VSCode-logo]][VSCode-url] <sup>— редактор кода</sup>

</details>

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- PROJECT STRUCTURE --->
<!-- ! --------------------- --->

### 📂 Структура проекта <span id="project-structure"></span>

Основные каталоги и файлы проекта:

```text
Wishbone-plus-Partners/
│
├── .husky/                                                       # Git-хуки
├── .vscode/                                                      # Настройки VSCode
│
├── docs/                                                         # Документация и ассеты README
│   ├── assets/                                                   # Обложка репозитория, GIF-демки, скриншоты Lighthouse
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
│       ├── transform-md.ts                                       # Подготовка README к публикации (encode/decode)
│       └── tsconfig.json
│
├── gulp/                                                         # Система сборки (Gulp 5)
│   ├── config/
│   │   ├── build.js                                              # Переключатель путей: dist/ (обычный сайт) или Django-проект
│   │   ├── env.js                                                # Общая конфигурация системы сборки + опции командной строки (yargs)
│   │   ├── ftp.js                                                # Настройки FTP
│   │   └── path.js                                               # Описание всех путей: src, build, watch, django
│   │
│   ├── helpers/
│   │   ├── asset-exists.js                                       # Проверка актуальности медиа-ассетов (mtime + хеши ревизий)
│   │   ├── django-domain.js                                      # Подстановка домена в Django-шаблонах ({{ site_config.domain }})
│   │   ├── error-handler.js                                      # Обработка ошибок plumber и уведомления о них
│   │   ├── inline-assets.js                                      # Инлайн CSS/JS/SVG-спрайта в HTML
│   │   └── path-resolver.js                                      # Замена алиасов и путей (@scss, @ts, @images, @fonts и т.д. в HTML/CSS + Django {% static %})
│   │
│   ├── plugins/
│   │   └── posthtml-eleventy-img.js                              # <img> → <picture> через eleventy-img
│   │
│   └── tasks/
│       ├── assets/
│       │   ├── fonts/
│       │   │   └── fonts.js                                      # TTF/OTF → WOFF/WOFF2 (конвертация через FoundryTools CLI)
│       │   │
│       │   ├── media/
│       │   │   ├── audio.js                                      # Аудио → MP3/WebM (конвертация через FFmpeg)
│       │   │   └── videos.js                                     # Видео → MP4/WebM (конвертация через FFmpeg)
│       │   │
│       │   ├── pictures/
│       │   │   └── icons.js                                      # SVG → SVG-спрайт (через SVGO)
│       │   │
│       │   └── misc.js
│       │
│       ├── core/
│       │   ├── dev/
│       │   │   ├── server.js                                     # BrowserSync
│       │   │   └── watch.js                                      # Отслеживание изменений
│       │   │
│       │   ├── clean.js                                          # Очистка dist/ и Django-каталогов
│       │   └── main-tasks.js                                     # Пайплайны dev и prod (series/parallel)
│       │
│       ├── html/
│       │   ├── nunjucks/
│       │   │   └── clean-file-system-nunjucks-loader.js          # Фикс комментариев Nunjucks (---> → -->)
│       │   │
│       │   ├── djangoize-html.js                                 # Адаптация HTML под Django ({% load static %}, {% url %}, {% static %}, домен)
│       │   └── html.js                                           # Сборка HTML: Nunjucks + PostHTML, алиасы, инлайн, минификация (для каждой локали)
│       │
│       ├── meta/
│       │   └── meta.js                                           # favicon, robots.txt, sitemap.xml
│       │
│       ├── scripts/
│       │   ├── libs.js                                           # Копирование src/libs → dist/libs
│       │   └── scripts.js                                        # esbuild: бандлы точек входа (preload/postload) + chunks
│       │
│       ├── styles/
│       │   ├── critical-css.js                                   # Beasties Critical CSS
│       │   ├── obfuscate-selectors.js                            # Обфускация CSS-классов (--obfuscation)
│       │   └── styles.js                                         # Компиляция Sass/Tailwind и отдельный проход optimizeStyles (PostCSS)
│       │
│       └── utils/
│           ├── ftp.js                                            # FTP-деплой dist/
│           ├── revision.js                                       # gulp-rev: хеширование + rev-manifest + rewrite ссылок
│           └── zip.js                                            # ZIP-архив dist/ → archive/
│
├── src/                                                          # Исходники сайта
│   ├── assets/
│   │   ├── audio/                                                # MP3/WebM
│   │   ├── fonts/                                                # TTF/OTF/WOFF/WOFF2
│   │   ├── icons/                                                # SVG-иконки (SVGO → sprite.svg)
│   │   ├── images/                                               # Растровые изображения (JPG, PNG, WEBP, AVIF, GIF)
│   │   ├── misc/                                                 # Прочие файлы (копируются как есть)
│   │   └── videos/                                               # MP4/WebM
│   │
│   ├── html/
│   │   ├── base/                                                 # Базовый шаблон
│   │   ├── common/                                               # Шапка, подвал
│   │   ├── components/                                           # Переиспользуемые компоненты
│   │   ├── macros/                                               # Nunjucks макросы (i18n, hreflang, ...)
│   │   ├── service/                                              # head, preload, postload
│   │   └── index.njk                                             # Основной контент страницы
│   │
│   ├── i18n/
│   │   ├── en_US.json                                            # Словарь контента на английском
│   │   ├── languages.json                                        # Список доступных локалей (и их URL-префиксы)
│   │   └── ru_RU.json                                            # Словарь контента на русском
│   │
│   ├── libs/                                                     # Сторонние JS-библиотеки
│   │
│   ├── meta/
│   │   ├── favicon/                                              # favicon.ico, apple-touch-icon, webmanifest
│   │   ├── humans.txt
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   │
│   ├── scss/                                                     # Стили (7-1 pattern)
│   │   ├── abstracts/                                            # Sass-абстракции: переменные, миксины, функции
│   │   ├── base/                                                 # Reset, типографика, шрифты
│   │   ├── components/                                           # Стили компонентов
│   │   ├── layout/                                               # Шапка, подвал, сетка
│   │   ├── pages/                                                # Стили страниц
│   │   ├── themes/                                               # Темы
│   │   ├── utils/                                                # Вспомогательные классы
│   │   ├── vendors/                                              # Вендорные стили
│   │   └── main.scss                                             # Точка входа
│   │
│   ├── ts/
│   │   ├── modules/
│   │   │   ├── postload/                                         # Модули для postload-бандла
│   │   │   ├── preload/                                          # Модули для preload-бандла
│   │   │   └── types/                                            # Типы (.d.ts)
│   │   │
│   │   ├── postload.ts                                           # Точка входа (postload.ts → postload.min.js)
│   │   └── preload.ts                                            # Точка входа (preload.ts → preload.min.js)
│   │
│   └── site.config.json                                          # Пресеты путей dev/prod/gh-pages
│
├── tests/
│   └── playwright/
│       ├── example.spec.ts
│       └── start_manual_website_test_in_playwright_browsers.ts   # Ручной запуск Chromium/Gecko/WebKit
│
├── .browserslistrc                                               # Целевые браузеры (Autoprefixer + stylelint-no-unsupported-browser-features)
├── .editorconfig                                                 # Единый стиль в редакторах кода
├── .editorconfig-checker.json
├── .gitattributes
├── .gitignore
├── .lintstagedrc.yml                                             # Проверки lint-staged перед коммитом
├── .npmrc
├── .prettierignore
├── .stylelintignore
├── commitlint.config.ts                                          # Конфиг commitlint (Conventional Commits)
├── eslint.config.ts                                              # Конфиг ESLint
├── gulpfile.js                                                   # Точка входа Gulp (dev/prod/zip/ftp)
├── LICENSE
├── package-lock.json
├── package.json                                                  # Зависимости и npm-скрипты
├── playwright.config.ts                                          # Конфиг Playwright
├── postcss.config.js                                             # PostCSS-плагины
├── posthtml.config.js                                            # PostHTML-плагины
├── prettier.config.mts                                           # Конфиг Prettier
├── README.md
├── README.ru.md
├── stylelint.config.ts                                           # Конфиг Stylelint
├── svgo.config.mjs                                               # Настройки SVGO
└── tsconfig.json                                                 # Настройки TypeScript
```

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- SUPPORTED BROWSERS --->
<!-- ! ---------------------- --->

### 🌐 Поддерживаемые браузеры <a id="supported-browsers"></a>

Сайт проверен на корректность отображения в следующих браузерах:

- [![Google Chrome][GoogleChrome-logo]][GoogleChrome-url]
- [![Microsoft Edge][MicrosoftEdge-logo]][MicrosoftEdge-url]
- [![Yandex][Yandex-logo]][Yandex-url]
- [![Firefox][Firefox-logo]][Firefox-url]
- [![Opera][Opera-logo]][Opera-url]

> [!IMPORTANT]
> Информация актуальна для версии **[3.0.0](https://github.com/aLeeTheY/Wishbone-plus-Partners/releases/tag/3.0.0)**. На момент проверки проект корректно отображался в последних стабильных версиях всех [указанных браузеров](#supported-browsers).
>
> **Дата последней проверки: 19 декабря 2026**

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- QUICK START --->
<!-- ! --------------- --->

## 🚀 Начало работы <span id="quick-start"></span>

_Следуйте приведённым ниже инструкциям для сборки и запуска проекта на локальном сервере._

### 📋 Предварительные требования <a id="prerequisites"></a>

1. Установите [Node.js][NodeJS-url], [FFmpeg][FFmpeg-url], [Python][Python-url] и [FoundryTools-CLI][FoundryToolsCLI-url].

2. Скачайте данный репозиторий в виде ZIP-архива или клонируйте его с помощью [Git][Git-url] и перейдите в каталог проекта:

```powershell
git clone https://github.com/aLeeTheY/Wishbone-plus-Partners
cd Wishbone-plus-Partners/
```

### 📥 Установка зависимостей <a id="installation"></a>

Находясь в каталоге проекта, установите все необходимые зависимости:

```sh
npm install
```

### 🌐 Конфигурация путей развёртывания (опционально) <a id="deployment-path-config"></a>

Перед запуском сборки можно изменить домены и пути для разных сценариев сборки в <code encoded-by-transform-md="true">src/site.config.json</code>:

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

Обычные поля (<code encoded-by-transform-md="true">domain</code> и <code encoded-by-transform-md="true">siteFolder</code>) используются для сценариев <code encoded-by-transform-md="true">dev</code>, <code encoded-by-transform-md="true">prod &#8209;&#8209;staging</code> и <code encoded-by-transform-md="true">prod &#8209;&#8209;prod&#8209;server</code>. Поля с суффиксами — для <code encoded-by-transform-md="true">prod</code> и <code encoded-by-transform-md="true">prod &#8209;&#8209;gh&#8209;pages</code>.

> [!TIP]
> **Альтернатива через CLI**
>
> Если вам нужно переопределить пути развёртывания без изменения файла <code encoded-by-transform-md="true">src/site.config.json</code> — используйте следующие флаги командной строки:
>
> - <code encoded-by-transform-md="true">&#8209;&#8209;domain</code> (<code encoded-by-transform-md="true">&#8209;d</code>) — целевой URL
> - <code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;folder</code> (<code encoded-by-transform-md="true">&#8209;F</code>) — путь к подкаталогу

> [!NOTE]
> **Нормализация слэшей**
>
> Слэши можно указывать в любом формате: в конце, в начале или не указывать вовсе:
>
> - <code encoded-by-transform-md="true">https://site.com</code> или <code encoded-by-transform-md="true">https://site.com/</code>
> - <code encoded-by-transform-md="true">/www/</code> или <code encoded-by-transform-md="true">www</code>
>
> Сборка нормализует строки автоматически, чтобы пути к ресурсам не ломались.

> [!NOTE]
> **Путь для Django-сборки** <a id="django-build-note"></a>
>
> Задаётся не в <code encoded-by-transform-md="true">site.config.json</code>, а в <code encoded-by-transform-md="true">gulp/config/path.js</code> (<code encoded-by-transform-md="true">djangoApp = '../backend/apps/MainApp'</code>). При <code encoded-by-transform-md="true">&#8209;&#8209;django&#8209;build</code> результат кладётся в <code encoded-by-transform-md="true">templates/MainApp</code>, <code encoded-by-transform-md="true">templates/meta</code> и <code encoded-by-transform-md="true">static/MainApp</code>. Очистка работает так:
>
> - без <code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code> — удаляются только пути из <code encoded-by-transform-md="true">path.djangoClean</code> (задаются в <code encoded-by-transform-md="true">gulp/config/path.js</code>);
> - с <code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code> — полная очистка <code encoded-by-transform-md="true">templates/MainApp</code>, <code encoded-by-transform-md="true">templates/meta</code> и <code encoded-by-transform-md="true">static/MainApp</code> (кроме <code encoded-by-transform-md="true">.gitkeep</code>).

### ⚙️ Сборка и запуск <a id="build-launch"></a>

Вы можете собрать проект, выполнив одну из следующих команд:

```sh
# сборка в development окружении с запуском локального сервера
npm run dev

# сборка в production окружении с запуском локального сервера
npm run prod

# сборка в production окружении для вашего домена (без запуска локального сервера)
npm run build

# сборка в production окружении для GitHub Pages (без запуска локального сервера)
npm run gh-pages
```

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- USAGE --->
<!-- ! --------- --->

## 💡 Использование <span id="usage"></span>

После завершения этапа "[**Начало работы**](#quick-start)" сайт будет доступен по URL <code encoded-by-transform-md="true">http://localhost:3000/</code>, а готовые файлы будут располагаться в директории <code encoded-by-transform-md="true">dist/</code> (при <code encoded-by-transform-md="true">&#8209;&#8209;django&#8209;build</code> — в каталогах Django, см. [примечание](#django-build-note) в разделе "Начало работы").

Сборка управляется через аргументы командной строки. Полный список опций доступен по команде:

```sh
gulp --info
```

<p align="right">(<a href="#readme-top">наверх</a>)</p>

### 🔄 Пайплайн сборки <a id="build-pipeline"></a>

Схемы читаются сверху вниз. Рамка <code encoded-by-transform-md="true">mainTasks</code> — составной шаг: сначала параллельно выполняется группа <code encoded-by-transform-md="true">meta</code>, <code encoded-by-transform-md="true">styles</code>, <code encoded-by-transform-md="true">scripts</code>, <code encoded-by-transform-md="true">libs</code>, <code encoded-by-transform-md="true">misc</code>, <code encoded-by-transform-md="true">assets</code>, затем <code encoded-by-transform-md="true">html</code>. В Gulp это соответствует <code encoded-by-transform-md="true">series</code> и <code encoded-by-transform-md="true">parallel</code>. Пунктирные узлы — условные шаги.

---

**<code encoded-by-transform-md="true">dev</code> (<code encoded-by-transform-md="true">npm run dev</code>):**

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}}}%%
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
> В пайплайне <code encoded-by-transform-md="true">dev</code> очистка <code encoded-by-transform-md="true">dist/</code> перед запуском не выполняется — файлы дописываются поверх существующих, поэтому накопленные ассеты и <code encoded-by-transform-md="true">rev&#8209;manifest.json</code> сохраняются. Если нужна "чистая" сборка — используйте <code encoded-by-transform-md="true">npm run clean</code> (запускает <code encoded-by-transform-md="true">gulp clean &#8209;&#8209;force&#8209;clean</code>).

---

**<code encoded-by-transform-md="true">prod</code> (<code encoded-by-transform-md="true">npm run prod</code> / <code encoded-by-transform-md="true">build</code> / <code encoded-by-transform-md="true">staging</code> / <code encoded-by-transform-md="true">gh&#8209;pages</code> / <code encoded-by-transform-md="true">django</code>):**

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}}}%%
flowchart TD
    CL["clean (isForceClean = true: очистка dist/ или Django-каталогов)"] --> MT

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
    CC --> REV["revise (gulp-rev; пропускается при --django-build)"]
    REV --> OBF["obfuscateSelectors (только при --obfuscation)"]
    OBF --> DJ["djangoizeHtml (только при --django-build; пути заменяются на {% static %})"]
    DJ --> SRV["server (BrowserSync; только при --staging или --prod-server)"]

    classDef optional stroke-dasharray: 5 5
    class REV,OBF,DJ,SRV optional
```

> [!NOTE]
> В <code encoded-by-transform-md="true">prod</code>-пайплайне <code encoded-by-transform-md="true">clean</code> запускается с <code encoded-by-transform-md="true">isForceClean = true</code>: полностью удаляются <code encoded-by-transform-md="true">dist/</code> (включая <code encoded-by-transform-md="true">assets/</code>, <code encoded-by-transform-md="true">libs/</code>, <code encoded-by-transform-md="true">rev&#8209;manifest.json</code>) и ZIP-архив (если есть). В обычной пересборке (без <code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code>) эти файлы сохраняются, а <code encoded-by-transform-md="true">clean</code> удаляет только "прочие" файлы <code encoded-by-transform-md="true">dist/</code> — благодаря этому медиа-ассеты не пересобираются заново (см. <code encoded-by-transform-md="true">gulp/helpers/asset&#8209;exists.js</code>).

---

Изменить порядок задач и состав пайплайна можно в файле <code encoded-by-transform-md="true">gulp/tasks/core/main&#8209;tasks.js</code>.

<p align="right">(<a href="#readme-top">наверх</a>)</p>

### 🎛️ Опции CLI <a id="cli-options"></a>

Полный список опций:

<div align="center">

|                              Опция                               |    Тип    |  Допустимые значения   |  Значение по умолчанию  |                                                                                                            Описание                                                                                                            |
| :--------------------------------------------------------------: | :-------: | :--------------------: | :---------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|           <code encoded-by-transform-md="true">&#8209;W</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;workspace&#8209;version</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;wv</code>            | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                Показать текущую версию проекта                                                                                                 |
|                        <code encoded-by-transform-md="true">&#8209;i</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;info</code>                        | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                               Показать справку и доступные опции                                                                                               |
|                      <code encoded-by-transform-md="true">&#8209;V</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;verbose</code>                       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                  Расширенный вывод логов при выполнении некоторых gulp-тасков                                                                                  |
|                      <code encoded-by-transform-md="true">&#8209;s</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;staging</code>                       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                          Включить конфигурацию <code encoded-by-transform-md="true">staging</code>-окружения на базе правил <code encoded-by-transform-md="true">production</code>-сборки                                                                          |
|                    <code encoded-by-transform-md="true">&#8209;c</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;force&#8209;clean</code>                     | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         | Полная очистка <code encoded-by-transform-md="true">dist/</code> (или Django <code encoded-by-transform-md="true">static/</code> + <code encoded-by-transform-md="true">templates/</code>) и ZIP-архива (если есть). Без флага сохраняются <code encoded-by-transform-md="true">assets/</code>, <code encoded-by-transform-md="true">libs/</code> и <code encoded-by-transform-md="true">rev&#8209;manifest.json</code> — это кэш медиа, ускоряет повторную сборку. В <code encoded-by-transform-md="true">prod</code> флаг включен всегда |
|                       <code encoded-by-transform-md="true">&#8209;l</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;local</code>                        | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                         Сборка с относительными путями для <code encoded-by-transform-md="true">file:///</code>                                                                                          |
|                     <code encoded-by-transform-md="true">&#8209;cm</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;css&#8209;mode</code>                      | <code encoded-by-transform-md="true">string</code>  | <code encoded-by-transform-md="true">scss</code><br /><code encoded-by-transform-md="true">tailwind</code> |         <code encoded-by-transform-md="true">scss</code>          |                                                                                Исходники стилей: <code encoded-by-transform-md="true">scss</code> (<code encoded-by-transform-md="true">src/scss</code>) или <code encoded-by-transform-md="true">tailwind</code> (<code encoded-by-transform-md="true">src/css</code>)                                                                                |
|                      <code encoded-by-transform-md="true">&#8209;jm</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;js&#8209;mode</code>                      | <code encoded-by-transform-md="true">string</code>  |     <code encoded-by-transform-md="true">ts</code><br /><code encoded-by-transform-md="true">js</code>     |          <code encoded-by-transform-md="true">ts</code>           |                                                                                    Исходники скриптов: <code encoded-by-transform-md="true">ts</code> (<code encoded-by-transform-md="true">src/ts</code>) или <code encoded-by-transform-md="true">js</code> (<code encoded-by-transform-md="true">src/js</code>)                                                                                     |
|                  <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;sprite</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;is</code>                   | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                              Встроить SVG-спрайт в HTML (включается автоматически при <code encoded-by-transform-md="true">&#8209;&#8209;local</code>)                                                                               |
|                    <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;css</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;ic</code>                    | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                   Встроить CSS-стили в HTML                                                                                                    |
|                    <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;js</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;ij</code>                     | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                                   Встроить JS-скрипты в HTML                                                                                                   |
|              <code encoded-by-transform-md="true">&#8209;M</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;mobile&#8209;first</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;mf</code>              | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                   Сортировка медиа-запросов PostCSS в порядке <code encoded-by-transform-md="true">mobile&#8209;first</code> (плагин <code encoded-by-transform-md="true">postcss&#8209;sort&#8209;media&#8209;queries</code>; в текущем конфиге отключён, см. файл <code encoded-by-transform-md="true">postcss.config.js</code>)                                   |
|      <code encoded-by-transform-md="true">&#8209;&#8209;django</code><br /><code encoded-by-transform-md="true">&#8209;dj</code><br /><code encoded-by-transform-md="true">&#8209;D</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;django&#8209;build</code>       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                     Сборка под Django: результат пишется в директории Django (объявлены в <code encoded-by-transform-md="true">gulp/config/path.js</code>), в HTML подставляются <code encoded-by-transform-md="true">{% static %}</code>, ревизии отключаются                                     |
|       <code encoded-by-transform-md="true">&#8209;d</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;domain</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;url</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;url</code>        | <code encoded-by-transform-md="true">string</code>  |           —            | <code encoded-by-transform-md="true">http://localhost:3000</code> |                                                                                       Базовый URL сайта, например <code encoded-by-transform-md="true">https://example.com</code>                                                                                        |
|      <code encoded-by-transform-md="true">&#8209;F</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;folder</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;folder</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;sf</code>       | <code encoded-by-transform-md="true">string</code>  |           —            |           <code encoded-by-transform-md="true">/</code>           |                                                                          Имя папки на хостинге или репозитория GitHub (например, <code encoded-by-transform-md="true">my&#8209;repo</code>, <code encoded-by-transform-md="true">www</code>, …)                                                                          |
|      <code encoded-by-transform-md="true">&#8209;P</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;prod&#8209;server</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;server</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;ps</code>       | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                                        Запустить локальный сервер для продакшен-сборки                                                                                         |
|      <code encoded-by-transform-md="true">&#8209;H</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;secure</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;use&#8209;https</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;https</code>      | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                    Принудительно использовать HTTPS при генерации путей и для локального сервера разработки                                                                    |
| <code encoded-by-transform-md="true">&#8209;g</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;gh&#8209;pages</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;demo</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;github</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;gh</code> | <code encoded-by-transform-md="true">boolean</code> |           —            |         <code encoded-by-transform-md="true">false</code>         |                                                                Включить сборку под GitHub Pages (использует URL-ы GitHub, см. файл <code encoded-by-transform-md="true">site.config.json</code> в <code encoded-by-transform-md="true">src/</code>)                                                                |

</div>

Экспериментальные опции:

<div align="center">

|                 Опция                  |    Тип    | Допустимые значения | Значение по умолчанию |                                   Описание                                   |
| :------------------------------------: | :-------: | :-----------------: | :-------------------: | :--------------------------------------------------------------------------: |
| <code encoded-by-transform-md="true">&#8209;o</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;obfuscation</code><br /><code encoded-by-transform-md="true">&#8209;&#8209;obf</code> | <code encoded-by-transform-md="true">boolean</code> |          —          |        <code encoded-by-transform-md="true">false</code>        | Обфускация CSS-классов в HTML, CSS и JS. Несовместимо с флагами <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;*</code> |

</div>

> [!IMPORTANT]
> Сборка прерывается с ошибкой при следующих несовместимых комбинациях флагов:
>
> - <code encoded-by-transform-md="true">NODE_ENV=production</code> + задача <code encoded-by-transform-md="true">dev</code>.
> - <code encoded-by-transform-md="true">NODE_ENV=development</code> + задача <code encoded-by-transform-md="true">prod</code> или флаг <code encoded-by-transform-md="true">&#8209;&#8209;staging</code>.
> - <code encoded-by-transform-md="true">&#8209;&#8209;staging</code> вне production.
> - <code encoded-by-transform-md="true">&#8209;&#8209;obfuscation</code> вместе с любым <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;*</code>.

<p align="right">(<a href="#readme-top">наверх</a>)</p>

#### 📖 Примеры переопределения параметров через NPM-скрипты <a id="examples"></a>

Чтобы передать CLI-флаги без прямого вызова Gulp, используйте разделитель <code encoded-by-transform-md="true">&#8209;&#8209;</code> после npm-команды:

```sh
# production-сборка с кастомным доменом и папкой назначения
npm run prod -- --domain https://my-custom-domain.com --site-folder /my-app/
```

<p align="right">(<a href="#readme-top">наверх</a>)</p>

#### 🏃 NPM скрипты <a id="npm-scripts"></a>

Список npm-скриптов, доступных в проекте:

<div align="center">

|    Скрипт (NPM)     |                                                         Исполняемая команда                                                          |                                         Описание                                          |
| :-----------------: | :----------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------: |
|      <code encoded-by-transform-md="true">prepare</code>      |                                                               <code encoded-by-transform-md="true">husky</code>                                                                |                       Настроить Git-хуки Husky после <code encoded-by-transform-md="true">npm install</code>                        |
|    <code encoded-by-transform-md="true">postinstall</code>    |                                                         <code encoded-by-transform-md="true">npm run md:decode</code>                                                          |                      Запустить <code encoded-by-transform-md="true">md:decode</code> сразу после <code encoded-by-transform-md="true">npm install</code>                      |
|     <code encoded-by-transform-md="true">md:encode</code>     | <code encoded-by-transform-md="true">npx prettier &#8209;&#8209;write "**/*.md" &#8209;&#8209;no&#8209;error&#8209;on&#8209;unmatched&#8209;pattern &amp;&amp; npx tsx docs/utils/transform&#8209;md.ts encode README.md README.ru.md</code> | Отформатировать Markdown через Prettier и закодировать инлайн-код через <code encoded-by-transform-md="true">transform&#8209;md.ts</code> |
|     <code encoded-by-transform-md="true">md:decode</code>     | <code encoded-by-transform-md="true">npx tsx docs/utils/transform&#8209;md.ts decode README.md README.ru.md &amp;&amp; npx prettier &#8209;&#8209;write "**/*.md" &#8209;&#8209;no&#8209;error&#8209;on&#8209;unmatched&#8209;pattern</code> |        Декодировать Markdown из <code encoded-by-transform-md="true">transform&#8209;md.ts</code> и отформатировать через Prettier        |
|       <code encoded-by-transform-md="true">clean</code>       |                                                      <code encoded-by-transform-md="true">gulp clean &#8209;&#8209;force&#8209;clean</code>                                                      |          Полностью очистить <code encoded-by-transform-md="true">dist/</code> (включая медиафайлы) и ZIP-архив (если есть)          |
|        <code encoded-by-transform-md="true">dev</code>        |                                        <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=development gulp &#8209;&#8209;css&#8209;mode=scss</code>                                         |               Запустить dev-сервер с отслеживанием изменений и BrowserSync                |
|      <code encoded-by-transform-md="true">staging</code>      |                                 <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;staging &#8209;&#8209;css&#8209;mode=scss</code>                                  |                Собрать проект в режиме <code encoded-by-transform-md="true">staging</code> на базе production-правил                |
|       <code encoded-by-transform-md="true">prod</code>        |                               <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;prod&#8209;server &#8209;&#8209;css&#8209;mode=scss</code>                                |         Собрать production-версию и запустить локальный сервер для предпросмотра          |
|       <code encoded-by-transform-md="true">start</code>       |                                                            <code encoded-by-transform-md="true">npm run dev</code>                                                             |                                  Запустить <code encoded-by-transform-md="true">npm run dev</code>                                  |
|       <code encoded-by-transform-md="true">build</code>       |                               <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;force&#8209;clean</code>                                |                   Выполнить полную production-сборку с очисткой <code encoded-by-transform-md="true">dist/</code>                   |
|       <code encoded-by-transform-md="true">local</code>       |                           <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;local &#8209;&#8209;force&#8209;clean</code>                            |             Собрать production-версию с относительными путями для <code encoded-by-transform-md="true">file:///</code>              |
|      <code encoded-by-transform-md="true">secure</code>       |                           <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;https &#8209;&#8209;force&#8209;clean</code>                            |                     Собрать production-версию с принудительным HTTPS                      |
|     <code encoded-by-transform-md="true">gh&#8209;pages</code>      |                          <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;gh&#8209;pages &#8209;&#8209;force&#8209;clean</code>                          |                    Собрать production-версию с путями для GitHub Pages                    |
|      <code encoded-by-transform-md="true">django</code>       |                        <code encoded-by-transform-md="true">cross&#8209;env NODE_ENV=production gulp prod &#8209;&#8209;css&#8209;mode=scss &#8209;&#8209;force&#8209;clean &#8209;&#8209;django&#8209;build</code>                        |                Собрать production-версию с генерацией шаблонов для Django                 |
|      <code encoded-by-transform-md="true">archive</code>      |                                                     <code encoded-by-transform-md="true">npm run build &amp;&amp; gulp zip</code>                                                      |                Собрать проект и упаковать <code encoded-by-transform-md="true">dist/</code> в ZIP (папка <code encoded-by-transform-md="true">archive/</code>)                |
|   <code encoded-by-transform-md="true">lint:scripts</code>    |                                                     <code encoded-by-transform-md="true">eslint . &#8209;&#8209;max&#8209;warnings=0</code>                                                      |                       Проверить JavaScript/TypeScript через ESLint                        |
| <code encoded-by-transform-md="true">lint:scripts:fix</code>  |                                                  <code encoded-by-transform-md="true">eslint . &#8209;&#8209;max&#8209;warnings=0 &#8209;&#8209;fix</code>                                                   |                      Проверить JS/TS через ESLint с автоисправлением                      |
|    <code encoded-by-transform-md="true">lint:styles</code>    |                                     <code encoded-by-transform-md="true">stylelint "src/**/\*.scss" "src/**/*.css" &#8209;&#8209;max&#8209;warnings=0</code>                                     |                            Проверить SCSS/CSS через Stylelint                             |
|  <code encoded-by-transform-md="true">lint:styles:fix</code>  |                                  <code encoded-by-transform-md="true">stylelint "src/**/\*.scss" "src/**/*.css" &#8209;&#8209;max&#8209;warnings=0 &#8209;&#8209;fix</code>                                  |                   Проверить SCSS/CSS через Stylelint с автоисправлением                   |
|       <code encoded-by-transform-md="true">lint</code>        |                                          <code encoded-by-transform-md="true">npm&#8209;run&#8209;all &#8209;&#8209;parallel lint:scripts lint:styles</code>                                           |                         Запустить ESLint и Stylelint параллельно                          |
|     <code encoded-by-transform-md="true">lint:fix</code>      |                                      <code encoded-by-transform-md="true">npm&#8209;run&#8209;all &#8209;&#8209;parallel lint:scripts:fix lint:styles:fix</code>                                       |                 Запустить автоисправление ESLint и Stylelint параллельно                  |
|      <code encoded-by-transform-md="true">format</code>       |                                                         <code encoded-by-transform-md="true">prettier . &#8209;&#8209;write</code>                                                         |                     Отформатировать все файлы проекта через Prettier                      |
| <code encoded-by-transform-md="true">test:editorconfig</code> |                                                        <code encoded-by-transform-md="true">editorconfig&#8209;checker</code>                                                        |                      Проверить соответствие правилам <code encoded-by-transform-md="true">.editorconfig</code>                      |
| <code encoded-by-transform-md="true">test:pw:chromium</code>  |                        <code encoded-by-transform-md="true">tsx ./tests/playwright/start_manual_website_test_in_playwright_browsers.ts chromium</code>                         |       Открыть сайт в Chromium (Chrome) через Playwright для ручной проверки вёрстки       |
|  <code encoded-by-transform-md="true">test:pw:firefox</code>  |                         <code encoded-by-transform-md="true">tsx ./tests/playwright/start_manual_website_test_in_playwright_browsers.ts firefox</code>                         |        Открыть сайт в Gecko (Firefox) через Playwright для ручной проверки вёрстки        |
|  <code encoded-by-transform-md="true">test:pw:webkit</code>   |                         <code encoded-by-transform-md="true">tsx ./tests/playwright/start_manual_website_test_in_playwright_browsers.ts webkit</code>                          |        Открыть сайт в WebKit (Safari) через Playwright для ручной проверки вёрстки        |
|    <code encoded-by-transform-md="true">test:pw:all</code>    |                            <code encoded-by-transform-md="true">npm run test:pw:chromium &amp; npm run test:pw:firefox &amp; npm run test:pw:webkit</code>                             |            Запустить ручную проверку вёрстки сразу во всех движках Playwright             |

</div>

<p align="right">(<a href="#readme-top">наверх</a>)</p>

### 🏷️ HTML-маркеры и атрибуты сборки <a id="html-markers"></a>

Шаблоны Nunjucks содержат служебные HTML-комментарии-маркеры. Часть из них используется как точки инъекции для regex-замены, часть — как предупреждения для разработчика: код внутри таких маркеров удалять нельзя.

Пример из <code encoded-by-transform-md="true">src/html/service/head.njk</code>:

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

**Regex-маркеры инъекций (<code encoded-by-transform-md="true">inline&#8209;assets.js</code>):**

- <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE CSS START | DISABLED BY DEFAULT &#8209;&#8209;&#8209;&gt;</code> / <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE CSS END &#8209;&#8209;&#8209;&gt;</code> — область в <code encoded-by-transform-md="true">head.njk</code> вокруг <code encoded-by-transform-md="true">&lt;link rel="stylesheet"&gt;</code>. При активном флаге <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;css</code> заменяется на <code encoded-by-transform-md="true">&lt;style&gt;</code>.
- <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE JS START | DISABLED BY DEFAULT &#8209;&#8209;&#8209;&gt;</code> / <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE THIS COMMENT !!! | INLINE JS END &#8209;&#8209;&#8209;&gt;</code> — области в шаблонах сервисных скриптов (<code encoded-by-transform-md="true">service/scripts__preload.njk</code>, <code encoded-by-transform-md="true">service/scripts__postload.njk</code>). При активном флаге <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;js</code> заменяются на <code encoded-by-transform-md="true">&lt;script&gt;</code>.

**Маркер защищённого Nunjucks-кода:**

- <code encoded-by-transform-md="true">&lt;!&#8209;&#8209; ! DO NOT REMOVE | REQUIRED FOR NUNJUCKS !!! &#8209;&#8209;&#8209;&gt;</code> — визуальное предупреждение для разработчика: внутри блока находится Nunjucks-код, без которого сломается рендер страницы. Сборка этот комментарий не парсит; при минификации в <code encoded-by-transform-md="true">prod</code>/<code encoded-by-transform-md="true">staging</code> он удаляется вместе с остальными комментариями.

**Собственные атрибуты, на которые опирается плагин [posthtml-eleventy-img.js](gulp/plugins/posthtml-eleventy-img.js):**

- <code encoded-by-transform-md="true">data&#8209;my&#8209;widths</code> — переопределяет список ширин для нарезки изображений (строка через запятую, например <code encoded-by-transform-md="true">84,168,252,336</code>; значение <code encoded-by-transform-md="true">auto</code> допустимо). Без атрибута используются <code encoded-by-transform-md="true">defaultWidths</code>: <code encoded-by-transform-md="true">['auto', 375, 640, 1024, 1366, 1920, 2560]</code>.
- <code encoded-by-transform-md="true">data&#8209;my&#8209;preload="true"</code> — включает генерацию <code encoded-by-transform-md="true">&lt;link rel="preload"&gt;</code> для помеченного изображения в <code encoded-by-transform-md="true">&lt;head&gt;</code> (вставляется после <code encoded-by-transform-md="true">meta viewport</code>). Значение должно быть именно строкой <code encoded-by-transform-md="true">"true"</code>.
- <code encoded-by-transform-md="true">data&#8209;my&#8209;picture&#8209;class</code> — задаёт <code encoded-by-transform-md="true">class</code> для сгенерированного тега <code encoded-by-transform-md="true">&lt;picture&gt;</code>; собственный атрибут <code encoded-by-transform-md="true">class</code> на <code encoded-by-transform-md="true">&lt;img&gt;</code> при этом сохраняется.

Все <code encoded-by-transform-md="true">data&#8209;my&#8209;*</code> — служебные: плагин считывает их и удаляет из итогового HTML при сборке.

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- DEVELOPMENT CHALLENGES --->
<!-- ! -------------------------- --->

## 🧠 Сложности при разработке <span id="development-challenges"></span>

- **Подбор пакетов для экосистемы Gulp:** часть библиотек помечена как <code encoded-by-transform-md="true">deprecated</code> или содержит ошибки, а агрессивные оптимизации некоторых PostCSS/PostHTML-плагинов ломали код. Много времени ушло на отбор работоспособных решений. Для видео, аудио и шрифтов подходящих плагинов не нашлось — пришлось использовать внешние утилиты FFmpeg и FoundryTools CLI.
- **Развитие сборки под новые проекты:** система проектировалась и дорабатывалась параллельно с вёрсткой нескольких сайтов. Когда готовых плагинов не хватало, функциональность реализовывалась самостоятельно — так появились поддержка i18n, Tailwind CSS, сборка под Django и собственный PostHTML-плагин для обработки тегов <code encoded-by-transform-md="true">&lt;img&gt;</code> и связанных с ними изображений: преобразование в теги <code encoded-by-transform-md="true">&lt;picture&gt;</code> с <code encoded-by-transform-md="true">w</code>-дескрипторами и нарезка изображений под них. По мере вёрстки новых сайтов — набор возможностей расширялся.
- **Пути к ассетам для разных сценариев сборки:** для сценариев <code encoded-by-transform-md="true">dev</code>, <code encoded-by-transform-md="true">staging</code>, <code encoded-by-transform-md="true">prod</code>, <code encoded-by-transform-md="true">gh&#8209;pages</code> и <code encoded-by-transform-md="true">django</code> префиксы путей различаются. Чтобы не прописывать их вручную в шаблонах, вычисление финального URL и префиксов вынесено в <code encoded-by-transform-md="true">env.js</code> (поддержка <code encoded-by-transform-md="true">src/site.config.json</code>, флагов <code encoded-by-transform-md="true">&#8209;&#8209;domain</code> / <code encoded-by-transform-md="true">&#8209;&#8209;site&#8209;folder</code> и нормализации слэшей).
- **Поддержка двух режимов работы для стилей и скриптов:** сборка должна одинаково работать с Sass/SCSS и Tailwind CSS, а также с JavaScript и TypeScript. Флаги <code encoded-by-transform-md="true">&#8209;&#8209;css&#8209;mode</code> и <code encoded-by-transform-md="true">&#8209;&#8209;js&#8209;mode</code> переключают пути исходников (<code encoded-by-transform-md="true">src/scss</code> / <code encoded-by-transform-md="true">src/css</code>, <code encoded-by-transform-md="true">src/ts</code> / <code encoded-by-transform-md="true">src/js</code>), тип отслеживаемых файлов для watch-задач и состав PostCSS-плагинов.
- **Замена Penthouse на Beasties для Critical CSS:** изначально критический CSS извлекался через Penthouse и Puppeteer, но этот подход запускал тяжёлый headless-браузер на каждой сборке и некорректно работал с Tailwind CSS (слои <code encoded-by-transform-md="true">@layer</code>). Поэтому было принято решение перейти на Beasties: библиотека работает быстрее, без запуска браузера, извлекает стили явно помеченных контейнеров (<code encoded-by-transform-md="true">data&#8209;beasties&#8209;container</code>) вместе со стилями потомков и дополнительно может вставлять теги <code encoded-by-transform-md="true">preload</code> для шрифтов в <code encoded-by-transform-md="true">&lt;head&gt;</code>.
- **Конфликт <code encoded-by-transform-md="true">&#8209;&#8209;obfuscation</code> и <code encoded-by-transform-md="true">&#8209;&#8209;inline&#8209;*</code>:** обфускация селекторов выполняется отдельной задачей над итоговыми файлами и не обрабатывает CSS, встроенный в HTML. Поэтому флаги объявлены взаимоисключающими, а их комбинация проверяется в <code encoded-by-transform-md="true">yargs</code> до старта сборки.

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- KEY SKILLS --->
<!-- ! -------------- --->

## 📈 Полученные навыки <span id="key-skills"></span>

- **Gulp 5:** построение последовательных и параллельных пайплайнов (<code encoded-by-transform-md="true">series</code>/<code encoded-by-transform-md="true">parallel</code>), потоковая обработка разных типов файлов и разработка собственных PostHTML-плагинов.
- **Интернационализация (i18n):** мультиязычная сборка на базе Nunjucks и JSON-словарей: генерация отдельных версий страниц с настройкой URL-префиксов, метатегов <code encoded-by-transform-md="true">hreflang</code> и <code encoded-by-transform-md="true">og:locale</code>.
- **CLI на <code encoded-by-transform-md="true">yargs</code>:** описание флагов командной строки и значений по умолчанию, валидация несовместимых комбинаций, вывод ошибок в консоль.
- **Оптимизация скорости загрузки и широкий охват браузеров:** извлечение Critical CSS через Beasties, адаптивные изображения AVIF/WebP/PNG с <code encoded-by-transform-md="true">w</code>-дескрипторами, предзагрузка (<code encoded-by-transform-md="true">preload</code>) критических ассетов, хеширование имён файлов (<code encoded-by-transform-md="true">gulp&#8209;rev</code>), SVG-спрайты, минификация и очистка кода (<code encoded-by-transform-md="true">html&#8209;minifier&#8209;terser</code>, <code encoded-by-transform-md="true">cssnano</code>, PurgeCSS), различные PostCSS-фоллбэки (в том числе с опорой на <code encoded-by-transform-md="true">.browserslistrc</code>).
- **Качество кода:** настроены утилиты: ESLint, Stylelint, Prettier, EditorConfig, Husky, lint-staged и Commitlint. Такой набор позволяет соблюдать единый стиль кода и стиль коммитов между проектами, а также снижает число потенциальных багов путём проверки кода перед каждым коммитом (любое предупреждение или ошибка блокируют коммит).

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- LICENSE --->
<!-- ! ----------- --->

## 📄 Лицензия <span id="license"></span>

Copyright © 2025–2026 [aLeeTheY](https://github.com/aLeeTheY)

Проект распространяется по лицензии [**MIT**](https://mit-license.org/).<br />Смотрите файл [<code encoded-by-transform-md="true">LICENSE</code>][license-url] для получения подробной информации.

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- CONTACT --->
<!-- ! ----------- --->

## 🤝 Контакты <span id="contact"></span>

<!-- [![GitHub][GitHub-logo]](https://github.com/aLeeTheY)
[![Telegram][Telegram-logo]](https://t.me/aLeeTheY)
[![Gmail][Gmail-logo]](mailto:aleethey@gmail.com) -->

GitHub: [aLeeTheY](https://github.com/aLeeTheY) <br/> Telegram: [@aLeeTheY](https://t.me/aLeeTheY) <br/> Email: [aleethey@gmail.com](mailto:aleethey@gmail.com)

<p align="right">(<a href="#readme-top">наверх</a>)</p>

<!-- ! --- ACKNOWLEDGMENTS --->
<!-- ! ------------------- --->

## 💖 Благодарности <span id="acknowledgments"></span>

[aLeeTheY](https://github.com/aLeeTheY) выражает благодарность разработчикам и сообществам следующих проектов:

- [verstaem.online](https://verstaem.online/) (за дизайн-макет **[Wishbone](https://verstaem.online/layouts/wishbone)**)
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
- [AOS](https://michalsnik.github.io/aos/) (библиотека для анимации при прокрутке)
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

Без этих инструментов разработка данного проекта была бы **невозможна**.

<p align="right">(<a href="#readme-top">наверх</a>)</p>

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
