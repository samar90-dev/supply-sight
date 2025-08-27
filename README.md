# SupplySight Dashboard

A Daily Inventory Dashboard for SupplySight, built with React, Tailwind CSS, and GraphQL.

## Features

- **Dashboard Layout**: Top bar with date range chips, KPI cards, line chart, filters, and products table.
- **KPI Cards**: Total Stock, Total Demand, Fill Rate.
- **Line Chart**: Stock vs Demand trend using Recharts.
- **Filters**: Search by name/SKU/ID, warehouse dropdown, status dropdown.
- **Products Table**: Paginated table with status pills and row click for details.
- **Product Drawer**: View details, update demand, transfer stock.
- **GraphQL Server**: Mock Apollo Server with sample data.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Apollo Client, Recharts
- **Backend**: Apollo Server 5, GraphQL
- **Tools**: ESLint, Git

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the GraphQL server: `npm run server`
4. Start the frontend: `npm run dev`
5. Open http://localhost:5173

## Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run server` - Start GraphQL server
- `npm run lint` - Run ESLint

## Business Logic

- **Status**: Healthy (stock > demand), Low (stock = demand), Critical (stock < demand)
- **Fill Rate**: (sum(min(stock, demand)) / sum(demand)) * 100%

## Notes

See [NOTES.md](NOTES.md) for decisions, trade-offs, and improvements.
