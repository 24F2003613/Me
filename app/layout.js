import "./globals.css";

export const metadata = {
  title: "Ranindram Dutta | Portfolio",
  description:
    "Electrical Engineering student and Data Science enthusiast building modern web and AI solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
