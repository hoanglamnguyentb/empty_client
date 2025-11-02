import './globals.css';
import 'antd/dist/reset.css';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import Providers from './providers';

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
        <main className="h-screen">
          <AntdRegistry>
            <Providers>{children}</Providers>
          </AntdRegistry>
        </main>
      </body>
    </html>
  );
}
