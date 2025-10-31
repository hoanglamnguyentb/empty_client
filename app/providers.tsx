'use client';

import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';

export default function Providers({ children }: { children: React.ReactNode }) {
  return <ConfigProvider locale={viVN}>{children}</ConfigProvider>;
}
