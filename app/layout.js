import './globals.css';

export const metadata = {
  title: 'Luxe | Hotel Management System',
  description: 'Premium Hotel Management System',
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
