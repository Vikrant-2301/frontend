// src/app/u/layout.jsx
// Bare server layout for all /u/* routes.
// AppWrapper (root layout) already hides the global navbar + footer for /u/* paths.
// This layout exists purely so Next.js treats /u/ as its own segment,
// enabling us to add a distinct <html> scroll behavior without the dashboard sidebar.

export default function PublicPortfolioRootLayout({ children }) {
  return children;
}
