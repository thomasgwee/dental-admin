// Use @/ to point to the root, or use a relative path
import Sidebar from '../app/components/sidebar'; 
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50">
        <div className="flex">
          {/* Sidebar sits on the left */}
          <Sidebar /> 
          
          {/* Main content sits on the right, pushed by margin-left 64 (w-64) */}
          <main className="ml-64 flex-1 min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}