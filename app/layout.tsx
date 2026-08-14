import './global.css';
import { Sidebar } from './components/sidebar';

export const metadata = {
  title: "Vocafe",
  description: "Brewing your perfect day one cup at a time",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
