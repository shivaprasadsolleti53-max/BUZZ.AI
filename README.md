# OrderBridge

Voice-to-order intake and draft purchase order structuring for wholesale distributors and small retailers.

## Overview

OrderBridge converts incoming retailer voice notes, order photos, and text messages into structured fields (`Input Channel`, `Product Name`, `Quantity`, `Unit`, and `Draft PO Status`) so distributors can consolidate dozens of daily unstructured orders into one clean purchase order list without manual transcription.

## Key Capabilities

- **Four-step intake workflow**: Captures voice notes, photos, and text messages, extracts structured line items, isolates unclear lines as `Flagged for Confirmation`, and compiles confirmed lines into a unified distributor order list.
- **Product-name matching & ambiguous quantity resolution**: Handles shorthand item names and flags missing units or imprecise counts instead of guessing silently.
- **Interactive Draft PO Structurer**: Client-side workbench starting from a blank input state where visitors enter their own order lines to inspect live `Confirmed` vs. `Flagged for Confirmation` classification.
- **Distributor pricing & onboarding**: Tiered monthly subscription model (`₹1,499–₹4,999/month per distributor`) by volume and integration scope, paired with a validated onboarding inquiry form.

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- Lucide Icons (`lucide-react`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run build
npm run lint
```

## Design Credit

Refined using the [unslop](https://github.com/heydamir/unslop) design audit and nine-pass methodology by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed under CC BY 4.0.
