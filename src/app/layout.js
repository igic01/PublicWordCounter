import "./globals.css";

export const metadata = {
  title: "Word Counter",
  description: "Count words from user input",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
