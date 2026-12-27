# Wellbeing — Health Education Platform

A modern, responsive, and multilingual web application built to provide accessible health education resources.

## Tech Stack

- **Framework:** React + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + PostCSS
- **Code Quality & Testing:** ESLint, custom multilingual verification (`test_multilingual.cjs`), and automated test suite (`test_suite.mjs`)

## Project Structure

```text
well_being/
├── src/                      # Application source code and UI components
├── promptchain/              # Prompt workflows and generation scripts
├── index.html                # Application entry point
├── package.json              # Dependencies and npm scripts
├── tailwind.config.js        # Tailwind CSS configuration
├── vite.config.ts            # Vite bundler configuration
├── test_multilingual.cjs     # Multilingual support checks
├── test_suite.mjs            # Automated functional test suite
└── THIRD_PARTY_NOTICES.md    # Open-source dependency license audit
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or higher recommended)
- npm

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MohdAzeez9032/well_being.git
   cd well_being
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (usually `http://localhost:5173`) to view the app in your browser.

## Available Scripts

- `npm run dev` — Starts the local Vite development server
- `npm run build` — Compiles TypeScript and builds the production bundle
- `npm run preview` — Previews the production build locally
- `npm run lint` — Runs ESLint across the codebase
- `node test_multilingual.cjs` — Runs multilingual verification checks
- `node test_suite.mjs` — Executes the automated test suite

## License & Attribution

Third-party open-source package licenses and copyright notices are documented in [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).
