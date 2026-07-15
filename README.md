# ABC Company — Employee Stock Purchase Plan (ESPP) Microsite

A four-page microsite that helps employees understand, model, and enroll in ABC Company's Employee Stock Purchase Plan (ESPP), which offers shares at a **15% discount**.

> **Note:** ABC Company is a fictional company. All figures, documents, stock prices, and growth projections in this site are illustrative and for demonstration purposes only. They are not financial advice.

## Pages

| Route          | Description                                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`            | Home page with a brief company history, plan benefits, and a "how it works" overview.                                                                   |
| `/calculator`  | Interactive calculator with sliders for salary, contribution rate, share price, and expected growth. Charts project ESPP value over 5 years.            |
| `/documents`   | Investor relations documents — 10-K, proxy statement (DEF 14A), 10-Q, and ESPP plan documents — plus an FAQ.                                             |
| `/enroll`      | Enrollment form with a contribution slider and confirmation state.                                                                                      |

Every page includes a prominent **Enroll now** call to action.

## The calculator

The calculator estimates the value of participating in the ESPP:

- Takes **payroll contributions** (a percentage of salary) and the **current stock price** as inputs via sliders.
- Applies the **15% discount** to show the immediate purchase advantage.
- Projects the investment's **value in 5 years** based on an assumed annual growth rate.
- Compares three scenarios in a chart: total contributed, buying at market price, and buying through the ESPP at the discount.

Calculation logic lives in [`lib/espp.ts`](./lib/espp.ts).

## Tech stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with an accessible navy / teal / orange palette
- **UI components:** [shadcn/ui](https://ui.shadcn.com) (base-nova style)
- **Charts:** [Recharts](https://recharts.org) via the shadcn chart wrapper
- **Icons:** [lucide-react](https://lucide.dev)

## Getting started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available scripts

| Command      | Description                       |
| ------------ | --------------------------------- |
| `pnpm dev`   | Start the development server.     |
| `pnpm build` | Create a production build.        |
| `pnpm start` | Run the production build locally. |
| `pnpm lint`  | Run ESLint.                       |

## Project structure

```
app/
  page.tsx            # Home
  calculator/page.tsx # ESPP calculator
  documents/page.tsx  # Annual documents & FAQ
  enroll/page.tsx     # Enrollment form
  layout.tsx          # Root layout, fonts, metadata
  globals.css         # Theme tokens (navy / teal / orange)
components/
  home/               # Home page sections
  calculator/         # Calculator UI
  documents/          # Document list
  enroll/             # Enrollment form
  site-header.tsx     # Responsive nav with enroll CTA
  site-footer.tsx
  enroll-button.tsx   # Reusable enroll button
  enroll-cta.tsx      # Reusable CTA band
lib/
  espp.ts             # ESPP calculation logic
```

## Deployment

This is a static, client-side site — no environment variables or database are required. Deploy it on [Vercel](https://vercel.com) by importing the repository, or use the **Publish** button in v0.
