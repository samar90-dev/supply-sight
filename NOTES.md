# SupplySight Dashboard - NOTES

## Decisions and Trade-offs

### Project Setup
- **Vite + React**: Chosen for fast development and modern tooling. Trade-off: Less configuration than Create React App, but quicker setup.
- **Tailwind CSS**: Used for rapid UI development. Custom colors added for status pills (green/yellow/red).
- **ES Modules**: Project set to "type": "module" for consistency. Required converting server files to ES modules.

### GraphQL Server
- **Apollo Server Standalone**: Switched from Express integration to standalone for simplicity and to avoid import issues with v5.
- **In-Memory Data**: Used for mock data storage. Trade-off: Not persistent; suitable for demo but not production.
- **Mock KPI Generation**: Random data based on range. Trade-off: Not realistic trends; improves with real data integration.

### Frontend
- **Apollo Client**: For GraphQL queries/mutations. Cache enabled for performance.
- **Recharts**: For line chart visualization. Lightweight and React-friendly.
- **Component Structure**: Modular components for maintainability. Trade-off: More files, but better organization.

### Business Logic
- **Status Calculation**: Computed client-side for flexibility. Matches spec (Healthy >, Low =, Critical <).
- **Fill Rate**: Calculated as (sum(min(stock, demand)) / sum(demand)) * 100%. Implemented accurately.
- **Filtering**: Live updates via GraphQL variables. Debounced search for performance.

## What I'd Improve with More Time

### Features
- **Real Database**: Integrate PostgreSQL or MongoDB for persistent data.
- **Authentication**: Add user login and role-based access.
- **Real-time Updates**: Use GraphQL subscriptions for live inventory changes.
- **Advanced Filtering**: Date range filters, sorting options.
- **Export Functionality**: CSV/PDF export for reports.
- **Notifications**: Alerts for low stock or critical items.

### UX/UI
- **Responsive Design**: Better mobile support with breakpoints.
- **Loading States**: Skeleton loaders and better error handling.
- **Animations**: Smooth transitions for drawer and filters.
- **Dark Mode**: Toggle for user preference.
- **Accessibility**: ARIA labels and keyboard navigation.

### Performance
- **Pagination Optimization**: Server-side pagination for large datasets.
- **Caching**: More aggressive Apollo cache policies.
- **Code Splitting**: Lazy load components for faster initial load.

### Testing
- **Unit Tests**: Jest + React Testing Library for components.
- **Integration Tests**: Test GraphQL resolvers and mutations.
- **E2E Tests**: Playwright or Cypress for full user flows.

### DevOps
- **Docker**: Containerize app for easy deployment.
- **CI/CD**: GitHub Actions for automated testing and deployment.
- **Monitoring**: Add logging and error tracking (e.g., Sentry).

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS, Apollo Client, Recharts
- **Backend**: Apollo Server 5, GraphQL
- **Tools**: ESLint, Git

## Running the Project
1. Install dependencies: `npm install`
2. Start server: `npm run server` (http://localhost:4000)
3. Start frontend: `npm run dev` (http://localhost:5173)

## Challenges Faced
- Apollo Server v5 import issues; resolved by using standalone server.
- ES module conversion for server files.
- Ensuring accurate business logic for status and fill rate calculations.

Overall, this implementation meets the core requirements with a clean, functional dashboard. With more time, I'd focus on production readiness and advanced features.
