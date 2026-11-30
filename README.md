# Arjun Manivannan’s portfolio

A personal portfolio of backend systems, meeting agents and developer guides. Each project has a short case study and a link to its source.

[Visit the portfolio](https://www.arjunmanivannan.com/) · [Browse the five projects](https://www.arjunmanivannan.com/#studio-work)

[![Portfolio homepage with Arjun’s introduction and navigation](docs/portfolio-home.png)](https://www.arjunmanivannan.com/)

## Inside the site

The project selection includes Lingo’s multilingual captions, the Universal Agent Adapter, Trace’s decision review workflow, Dynamic Wallet Trust Scoring and Interview Copilot. The writing section collects hands-on guides. The interests section includes a playable knight puzzle.

## Run locally

Use Node.js 22.13 or later and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Vinext. Run `npm run test:chess` to check the knight puzzle’s movement rules and win conditions. Use `npm run build` for the Vinext build or `npm run build:vercel` for the Next.js build used on Vercel.

The homepage is defined in [app/page.tsx](app/page.tsx). Its [studio component](app/alternate/studio.tsx) renders the [project list](app/alternate/studio-projects.ts).
