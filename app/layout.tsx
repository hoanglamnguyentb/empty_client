import './globals.css';

export const metadata = {
  title: 'MyProject',
  description: 'Next.js frontend for .NET API',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main style={{ maxWidth: 960, margin: '0 auto', padding: 24 }}>
          <h1>MyProject</h1>
          {children}
        </main>
      </body>
    </html>
  );
}
