# Learn Playwright with TypeScript (Page Object Model)

A small Playwright project for learning. Tests run against the public TodoMVC demo app at https://demo.playwright.dev/todomvc/.

## Structure

```
pages/TodoPage.ts      Page Object: locators + actions for the todo page
tests/todo.spec.ts     Tests that use the page object
playwright.config.ts   Browser, reporter and retry settings
```

## Setup (first time)

```powershell
npm install
npx playwright install chromium
```

## Run

```powershell
npm test              # headless run
npm run test:headed   # watch the browser
npm run test:ui       # Playwright UI mode
npm run report        # open the HTML report
```
