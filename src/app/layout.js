export const metadata = {
  title: "Simple Card Draw",
  description: "One-at-a-time card draw with animation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
