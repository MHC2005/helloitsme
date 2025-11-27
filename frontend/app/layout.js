export const metadata = {
  title: "HumanProof",
  description: "Soulbound identity verification"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", padding: 20, background: "#f5f5f5" }}>
        {children}
      </body>
    </html>
  );
}
