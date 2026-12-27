import "./globals.css";

export const metadata = {
  title: "GitHub Dashboard",
  description: "A GitHub-style profile dashboard frontend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
