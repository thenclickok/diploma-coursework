# Money Builder (Investment Calculator)

An interactive investment growth calculator built with React and Vite. Users can model compound investment returns over time with multi-currency formatting (GBP, USD, EUR), switch between yearly and monthly breakdowns, visualise growth on an interactive chart, and export a formatted multi-page PDF report.

## Live Demo

[View Live App on Netlify](https://investment-calc-project.netlify.app/)

## Features

- **Real-Time Compound Growth Calculations:** Dynamically computes periodic interest, cumulative interest, invested capital, and total investment value based on user inputs.
- **Multi-Currency Support:** Switch between £ (GBP), $ (USD), and € (EUR) with locale-aware formatting powered by `Intl.NumberFormat`.
- **Yearly & Monthly Projection Views:** Toggle between annual and monthly compounding schedules across both the results table and chart.
- **Interactive Data Visualisation:** Renders a dual-line comparison chart (Total Investment Value vs. Invested Capital) using `Chart.js` and `react-chartjs-2`.
- **One-Click PDF Export:** Generates and downloads a multi-page `Investment Report.pdf` summary directly in the browser via `jsPDF`.
- **Input Validation & Reset:** Validates user inputs in real time with clear error feedback and includes a reset option to restore default figures.

## React Concepts Used

- **Component-Based Architecture:** Modular UI split into focused, reusable components (`Header`, `UserInput`, `OutputData`, and `InvestmentChart`) coordinated by a top-level `App` component.
- **State Management & Lifting State Up (`useState`):** Core application state (`userInput`, `currency`, `timeframe`, and `isLoading`) is managed in `App.jsx` as a single source of truth and passed down to child components via props.
- **Controlled Components & Two-Way Binding:** Form inputs, currency radio pills, and view toggle buttons derive their values from React state and propagate updates upward through callback props.
- **Performance Optimisation (`useMemo`):** Memoises `calculateInvestmentResults` so heavy compounding loops only re-run when input values, validity, or timeframe change—avoiding unnecessary recalculations on currency switches.
- **Refs & Timer Management (`useRef`):** Persists the timeout ID in `loadingTimerRef` across renders to reset the loading spinner cleanly on each keystroke without re-rendering the entire component.
- **Conditional Rendering & Derived State:** Computes `isInputValid` and `resultData` directly from state during render to conditionally display validation messages, the loading spinner, or the results table, PDF download button, and chart.

## Tech Stack

- **Frontend:** React 19, Vite, JavaScript (ES6+), CSS3
- **Charts:** `chart.js`, `react-chartjs-2`
- **PDF Generation:** `jspdf`
- **Deployment:** Netlify

## Running Locally

1. Clone the repository and open the project folder:

```bash
git clone [https://github.com/thenclickok/diploma-coursework.git](https://github.com/thenclickok/diploma-coursework.git)
cd diploma-coursework/investment-calc-project
```

2. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

3. Open the local URL shown in your terminal (typically `http://localhost:5173`).
