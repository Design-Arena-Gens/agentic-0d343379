export const metadata = { title: 'Web macOS', description: 'macOS-like web desktop' };
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[url('/wallpapers/ventura.jpg')] bg-cover bg-center">{children}</body>
    </html>
  );
}
