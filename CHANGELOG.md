# Changelog

All notable changes to this project are recorded here. Commits follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) in the form `type(scope): summary`, and this file follows the grouping of [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Releases are tagged `vX.Y.Z`. Changes that have not been released yet go under Unreleased.

## Scopes

| Scope | Covers |
| --- | --- |
| `generator` | Sudoku generator, solver, grading and levels |
| `rng` | Seeded random numbers and repeatable output |
| `book` | Puzzle book configuration, generator, worker, preview, builder UI, covers and codes |
| `pdf` | Tagged PDF toolkit, embedded fonts and alphabets |
| `export` | Single-board PDF, PNG and JPG export |
| `theme` | Palettes, light and dark mode, theme settings |
| `effects` | Three.js backgrounds and Phaser particles |
| `game` | The playable board, hints, notes, saving, daily puzzle, sharing and statistics |
| `ui` | Global styling |
| `app` | Next.js App Router structure, error pages and health check |
| `ads` | AdSense slot |
| `consent` | Consent banner and ad loading rules |
| `legal` | Privacy policy, accessibility statement and footer |
| `seo` | Metadata, social cards, icons, manifest, robots and sitemap |
| `security` | Security headers and Content-Security-Policy |
| `a11y` | Accessibility audits |
| `e2e` | Playwright browser tests |
| `core` | Unit tests across modules |
| `lint`, `ci`, `git`, `deps`, `project`, `repo` | Tooling, workflow and repository housekeeping |
| `i18n` | Interface languages and right-to-left support |
| `pwa` | Service worker and offline use |
| `monitoring` | Error reporting |
| `backup` | Saving progress to a file and opening it |
| `contributing`, `github` | Contributor guide and issue templates |
| `build` | Production build and its settings |
| `release` | Version bumps |
| `guide`, `about` | Guide pages and the about page |
| `readme`, `changelog`, `testing` | Documentation |

## [Unreleased]

_Nothing yet._

## [1.4.2] - 2026-12-02

### Bug fixes

- **ads:** show the play ad between the new game controls and the statistics ([`7c18c61`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/7c18c617e27d9715ef8c700e73f9b07bf1d023aa))

## [1.4.1] - 2026-12-02

### Bug fixes

- **ads:** allow Google's ad traffic quality check in the content security policy ([`9c21675`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/9c216755c1a253f2e77a80aab5f5a67fa5133ae2))

## [1.4.0] - 2026-12-02

### Features

- **ads:** add a header ad slot between the title block and the game ([`de9efb7`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/de9efb7e3bebd87a98355cdd494fc7664bbf3a3f))

### Chores

- **deps:** update pdfkit to 0.21, along with vite, vitest, axe-core and type packages ([`56bb59a`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/56bb59a4a2cb0523ee28eef730a4dfd088953bcd))
- **deps:** bump actions/checkout from 4 to 7 ([`9ab88e4`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/9ab88e4514d54c065954c3dd01feadc14dd4bcfe))
- **deps:** bump actions/setup-node from 4 to 7 ([`a4f7840`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/a4f78402a26a7d45b3a87373414ac99a6d6fde93))
- **deps:** bump actions/upload-artifact from 4 to 7 ([`fd6680c`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/fd6680c1515469c2a987f5efe730485b8f5fcee6))

## [1.3.1] - 2026-12-01

### Bug fixes

- **game:** treat a worker reply that is not a game as a failure and make the puzzle on the page ([`23588b3`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/23588b3c8d4c6042c0ccd6444e8b4aeb6afeee6c))
- **game:** never leave the board on "Preparing your puzzle" when the background worker goes silent ([`cf9d002`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/cf9d002498f526a2f5b8155dbab1933ee653205d))
- **build:** accept a site URL typed without https and never fail the build on a bad one ([`8dfffc8`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/8dfffc8f010dcd23440c34d73da8fbc0237480d5))

### Tests

- **e2e:** wait for the background puzzle in the remaining tests and fix an ambiguous heading ([`e6346f8`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/e6346f8057cedaee3aaf652cffdbee9613fecfa3))

## [1.3.0] - 2026-11-16

### Features

- **guide:** add a solving techniques guide with a diagram for each technique ([`4463480`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/44634808c73beeb5f3e75cf809268a349e704b55))
- **guide:** add a how-to-play guide ([`c38fb96`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/c38fb964637cb1cb5f3d74467e3050a9350280c2))
- **guide:** add a guide to making a sudoku puzzle book ([`b0a2649`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b0a2649159f6d864e034ad43aa959cb05f9a89aa))
- **about:** add an about page ([`43ff7ab`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/43ff7abe9b8fe643b1195dc00483a500ae1b27c7))
- **seo:** link the guides from the footer and home page and add them to the sitemap ([`97932d2`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/97932d24d8f28a2704f4383bc704e0f52a9ca859))

### Bug fixes

- **seo:** use Vercel's production address when the site URL is not set ([`628c31b`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/628c31b4edc52296947fdcbe1bbc2ef6ba25dec5))

### Documentation

- **readme:** describe the guide pages ([`c308795`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/c308795289522148b29399543293d4f7e56bca6d))

### Tests

- **e2e:** check the guide pages are real, accessible and fit at 320 pixels ([`c50f34e`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/c50f34e894ebac4e6082998ba4097076439c14e8))

## [1.2.0] - 2026-11-15

### Features

- **book:** draw an ISBN barcode on the back cover from the number you type ([`d27a008`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/d27a0085d97762a8aeca5839548c19b18a245c86))
- **monitoring:** alert on new errors and log server errors too ([`8484d80`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/8484d808066c8c11279fe6a30cd1b915bd5ca2a7))
- **ads:** add the AdSense verification tag and a step-by-step setup guide ([`b81cdf8`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b81cdf8d7386af3a1a249e5151ec85bcc27ec772))

### Bug fixes

- **generator:** give the hardest levels more tries so puzzles grade as asked ([`8878635`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/887863580d550f423a109aeda7a871dc8dac2444))

### Performance

- **game:** make puzzles in a background worker so new games never freeze the page ([`0406e5c`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/0406e5c41f0bf5be1e5be94e09a6a9416993fe11))
- **effects:** bundle only the Three.js classes the backdrops use ([`b03737e`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b03737e990badb24dad48098d39ed9ba20eb9194))
- **effects:** start the 3D backdrop off for phones, data saver and reduced motion ([`33d0f1c`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/33d0f1cc1fcb36d152b91230c72da05e9a5d687f))
- **app:** let pages enter the back/forward cache ([`0a80058`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/0a80058cbd0e9825eefd3f5cfe38c17ba0fade30))

### Tests

- **e2e:** wait for the background puzzle before using the board ([`07178fb`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/07178fb80f73f316f7217c247582c4f754d55efc))

## [1.1.0] - 2026-11-15

### Features

- **game:** add a pause button and pause automatically when the tab is hidden ([`70ccb3b`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/70ccb3b71626212cc72b91a0737174dee7235d72))
- **backup:** save progress to a JSON file and open it on another device ([`320f537`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/320f537238e99d1cf393d96ff2ed5142f1a3d12c))
- **game:** add automatic notes, an optional mistake limit and a keyboard shortcut list ([`072c5c6`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/072c5c6f8ea4344caf4bf938730a2e4eba8665f7))
- **game:** show the level a puzzle really graded as and report off-grade book puzzles ([`657b4a3`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/657b4a307002f87ae37f3306f05b3f3692c0e2a6))
- **book:** never repeat a puzzle inside one book ([`e8f76ea`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/e8f76ea2032860a2a47ceedb50eae2a8ad4412f5))
- **pwa:** work offline after the first visit with a service worker ([`48b0c12`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/48b0c12205347bebb7ab2d1e56bab7d3460c6a68))
- **book:** print the ink saver in pure black ink instead of RGB ([`b31148d`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b31148d845eb5dcdc623ee6db89145062d086374))
- **book:** add optional puzzle names and notes pages ([`d7d53c7`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/d7d53c779bbdc5a0abd28b7adaab253568e970d1))
- **book:** show a live cover preview while the book is being set up ([`df3669e`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/df3669e9c23ddbad935e7af29aace98e1eaee508))
- **book:** set Arabic, Hebrew, Devanagari and Thai text in the PDF ([`9a7df90`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/9a7df908e98d6e3041c090726a59f38b4a986959))
- **book:** let authors add their own font for Chinese, Japanese, Korean and other alphabets ([`01c16d4`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/01c16d4432b8754d340be983d48344b3bcbb34c1))
- **i18n:** translate the game into Bahasa Melayu, Spanish and Arabic ([`5a16526`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/5a16526afdb9521e2f310f3e5b4ac5583311c653))
- **monitoring:** report browser errors to the site's own log ([`2be636d`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/2be636dbdafa7c9b4681057ced911e3140678f14))
- **security:** replace unsafe-inline scripts with a per-request nonce in the CSP ([`5363fe2`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/5363fe2772fe075fdb50eb14526bbe1c2e9a234b))

### Bug fixes

- **layout:** stop the board jumping when the game finishes loading ([`a916e06`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/a916e066cbd485a71a490ef345ca74ec11ea2907))

### Performance

- **bundle:** load Phaser, Three.js and the book maker only when they are needed ([`db9a330`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/db9a330d02f4dbd801a2b3af9f3db4b3c0fc32a2))

### Continuous integration

- **deps:** add Dependabot for npm packages and GitHub Actions ([`628fc09`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/628fc09a75db96096a18a5c76bff041701f1f863))

### Documentation

- **contributing:** add a contributing guide and a security policy ([`b450b80`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b450b806d41876337b44a0f108cd0863f224d116))
- **readme:** describe pause, backup, offline, languages, book extras and the nonce CSP ([`0a28f17`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/0a28f17bebed04ff6b94f6228f5f54dfbb84759c))
- **legal:** refresh the policy date for the offline cache and error reports ([`2c27278`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/2c272785672baeaecf432fbd9b0efecd7e5f5281))

### Chores

- **github:** add issue templates and a pull request template ([`a59e767`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/a59e767a390a60a18555ccfcfa1b67e632e53d9d))

## [1.0.0] - 2026-11-15

### Features

- **app:** add styled 404 and error pages and a health check ([`9b62c75`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/9b62c7562841bafd4155021fcef8eb102e5b76d6))
- **security:** add security headers and a Content-Security-Policy for AdSense ([`27f4954`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/27f495412c2da7dbf9a5eaa396938384e4855b43))
- **seo:** add metadata, social cards, icons, manifest, robots and sitemap ([`30fa957`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/30fa9579c1ff8214872abc3ef9fa2fd713160ac0))
- **book:** fall back to the main thread when Web Workers are unavailable ([`2961474`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/2961474cbc07c3d6c9d6e82ce14ed78e7853d3db))
- **pdf:** set text in Cyrillic, Greek, Vietnamese and Latin Extended ([`bb0f327`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/bb0f32799d78e90fa56f0a8b298787b2ba7bb69d))
- **book:** add shareable book codes that capture the seed and puzzle counts ([`dc0d8d5`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/dc0d8d56dbf160df69022ac68bf6dd83bc2b77b6))
- **book:** make the back cover barcode area optional ([`5dd3302`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/5dd3302b55263a5882454ef8af8d00c824ccad33))
- **book:** add a black-and-white ink-saving mode for print ([`07ed23d`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/07ed23d383f662367c11f90268e7dbf5b3c2c9c7))
- **book:** add cover options for subtitle, colours, picture and grid ([`b6add79`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b6add7990e1c2aef7b18180e15e6406af329b25b))
- **game:** add save and resume, undo, notes, explained hints, daily puzzle, sharing and statistics ([`5453214`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/545321466264d7c25ce9cadff1ebd51715001c7b))
- **game:** add saveable game state with undo, redo, notes, daily puzzle and share links ([`5335924`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/5335924575ef2ae34a96c01496d7022c8aa3e0ce))
- **generator:** grade puzzles by solving technique, not clue count ([`567ee42`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/567ee427fa30e8ff367ec64f0b39750d03d8d9dc))
- **legal:** add privacy and cookie policy, accessibility statement and footer ([`470f08f`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/470f08f5e33e61576c70e3c808611c2f135a82ce))
- **consent:** ask before loading ads and respect the choice ([`102fa6b`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/102fa6b9c6e88504f667a150a946a0c16eb91678))
- **export:** theme single-board PNG, JPG and PDF exports ([`3d42192`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/3d4219257b922371887b49a1eeef8cd0cd3ddeac))
- **book:** add print, large print, seed and copyright options to the builder ([`9e8dfe4`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/9e8dfe4503323a6ca0e97c01d6129a25eb34af23))
- **book:** preview books page by page before downloading ([`0b860a6`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/0b860a631606f50f89300fdbcc1d0a9ea1a627f8))
- **book:** build books in a web worker ([`cc04208`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/cc0420806132b90950bf8ba4bc8b741140d6ac41))
- **book:** add print-ready, large print and seeded book generator ([`e1451bf`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/e1451bf89b79f85f53db2e2ea19a7b8e00f41087))
- **pdf:** add tagged PDF toolkit with embedded fonts ([`126f6d0`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/126f6d054fbec4efa31c5d92d8d496710e771e72))
- **book:** add book configuration for trim sizes, bleed and spine width ([`3803faa`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/3803faadbb34e9ddf93aba014b2e68960b9e65cd))
- **rng:** add seeded random generation for repeatable puzzles ([`75b987c`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/75b987cb9d122d7f37d218327e2cc73ca40a35c8))
- **game:** add playable board with keyboard and screen reader support ([`9de32e1`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/9de32e1d44462dd8d62a22eecf47452c851842db))
- **ads:** add AdSense slot that only renders when an ad is filled ([`8130656`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/8130656973146a32907b685592d48fc7333c3b86))
- **book:** add book builder interface ([`f4c3e5e`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/f4c3e5e39230d6b8a82ffa21305538798809acd0))
- **effects:** add themed Three.js backgrounds and Phaser particles ([`b116bf5`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b116bf57878e90c1b5b660f62c89df1bd693b480))
- **theme:** add theme provider and display settings ([`dae00c4`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/dae00c467e0cef363709a9fd5ef83b94a59f221f))
- **book:** add themed puzzle book PDF generator ([`521317c`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/521317c618a755cf689032d82931c2a2b7c59f72))
- **theme:** add WCAG-checked palette engine with light and dark modes ([`338c97b`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/338c97b740334d7a722e6e043a57b1b6497d8f23))
- **export:** add PDF, PNG and JPG export for single boards ([`810d52b`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/810d52b079423c1c06994dbd07e1a956c85ac541))
- **generator:** add sudoku generator, solver and ten difficulty levels ([`a7dbaaf`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/a7dbaaf3928dda2390598217beb68574d8d1b300))

### Bug fixes

- **effects:** mount the particle layer only while effects are on ([`db65fb9`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/db65fb9c5d54edf5cbe9ef454d429aac793c75ff))
- **ui:** use two columns for the tool buttons on narrow screens ([`fa5d048`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/fa5d048cb1ff838a0d90f61c3d067beefbd3b3d1))
- **theme:** pick the better of black or white when nudging colours on mid-tones ([`c3278a0`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/c3278a0c2cc8ddb1c20ac9fda1ce57dda101cfde))
- **effects:** stop overlapping sun layers from z-fighting ([`2e5a4f6`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/2e5a4f6b069cb59497b79f4ac823f479a1a9a344))
- **ui:** put the footer on an opaque panel ([`b60ed39`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/b60ed39cfb8360612031881aeb8eb20f444cbd41))
- **game:** start the timer on the first board interaction ([`ab15c60`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/ab15c60989d7c59d533ae3a3ef268a3b709ad955))

### Refactoring

- **lint:** resolve React Hooks and typing violations ([`0417d7f`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/0417d7faedd67c0406eb8ae93bedff4951efabcc))
- **app:** migrate from Pages Router to App Router ([`3b5d034`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/3b5d034690e879979bfb31c7298c1f40c6619647))

### Styling

- **ui:** add responsive light and dark styling ([`43d3f7c`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/43d3f7c13c2c267a4fae19a44f54f23947d4cfb5))

### Tests

- **e2e:** add Playwright browser tests that run against production builds ([`e32a4a2`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/e32a4a2ebf720702b0e79827f6db73dd2705f340))
- **a11y:** add a browser contrast audit for every theme and mode ([`c9de0f4`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/c9de0f4514f6f74ec238361327272955ef3d27c9))
- **core:** add Vitest suite for generator, seeding, contrast and books ([`36e6d5e`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/36e6d5e098a069c6232823dcf6b0ac2ed64945e3))

### Continuous integration

- **github:** add a weekly canary run on Ubuntu 26.04 ([`bc85228`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/bc852281aa4c1491f10c1322528061e96c15ef09))
- **github:** pin the runners to Ubuntu 24.04 ([`fee8610`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/fee8610fbb64fad598a0a7b1f29f285ae985f332))
- **github:** also run on ci branches and allow manual runs ([`ff3db66`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/ff3db66c5a826ed9e023310e2e0eef0865ec15c9))
- **github:** add a browser test job ([`37f8a1e`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/37f8a1ee44f3a8a17784b43ca55eb6dd13146370))
- **github:** run lint, typecheck, tests and build on every push ([`bc57bcd`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/bc57bcdf4ae66d63c642f0089ec9b91aaa32d985))

### Chores

- **git:** ignore env files, normalise line endings and mark the package private ([`beec339`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/beec339b98ac9406d7d00daf88147a087c535303))
- **lint:** add ESLint flat config and replace the removed next lint ([`7ccdfc9`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/7ccdfc98514231004425a580f3b706969a40e56b))
- **deps:** upgrade Next.js, React and TypeScript to latest ([`4edfc38`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/4edfc3836fb87a2f3b159d5d289c3317db77d5cd))

### Documentation

- **legal:** state the WCAG, ATAG and UAAG scope in the accessibility statement ([`3cc9f50`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/3cc9f50313287a4d96512648fef09df9d8cfc1b4))
- **readme:** document the new play and book features, testing and deployment ([`a3d3718`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/a3d3718b5db837417d22417be97cbbe0563c9105))
- **testing:** add a guide for the checks that need a person ([`d41bd5f`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/d41bd5f569a7d3fc829f45372432b14c7075ed1f))
- **legal:** describe the saved game and statistics in the policies ([`75b848a`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/75b848a8954b7aebeb7dc34c03aeb4f577965c66))
- **changelog:** add structured changelog ([`995af2e`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/995af2eaecc8770b13c8fdc44b263a45c3c65734))
- **readme:** document features, scripts, configuration and ads ([`e16ca8b`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/e16ca8b70cea30ddd758ee0f17a37d71bc397c3c))

## Initial scaffolding (April 2023)

- 2023-04-12 **chore(repo):** initial commit ([`d0a3f96`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/d0a3f966c56d6a4efaff130644fc6210ee6dffdf))
- 2023-04-12 **chore(project):** scaffold Next.js TypeScript base project ([`db715e2`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/db715e259232de6156bd967f10e778459c94cb96))
- 2023-04-13 **chore(project):** update package metadata and tsconfig formatting ([`1d63743`](https://github.com/nizarsyahmi37/SudokuGenerator/commit/1d637432316e87a33e379b53a6c95aa7d2d18392))
