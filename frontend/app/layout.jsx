import "./globals.css";

export const metadata = {
  title: "Hirusha Plant Nursery",
  description: "Plant Nursery Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-green-50 text-gray-800">
        {children}
      </body>
    </html>
  );
}
