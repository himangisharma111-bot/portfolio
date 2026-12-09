import "./globals.css";

export const metadata = {
  title: "Himangi Sharma — Product Management Portfolio",
  description:
    "Case studies built the honest way: real user research, written PRDs, and interactive prototypes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
