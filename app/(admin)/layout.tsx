'use client';
import { Breadcrumb, Layout, theme } from 'antd';
import { Content } from 'antd/es/layout/layout';
import Sider from 'antd/es/layout/Sider';
import React, { useState } from 'react';
import AdminMenu from './layout/AdminMenu';
import AppFooter from './layout/AppFooter';
import AppHeader from './layout/AppHeader';
import AppBreadcrumb from './layout/AppBreadcrumb';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <Layout hasSider>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="overflow-auto h-screen sticky! left-0 top-0 bottom-0 scrollbar-thin"
      >
        <div className="demo-logo-vertical" />
        <AdminMenu></AdminMenu>
      </Sider>
      <Layout>
        <AppHeader
          collapsed={collapsed}
          setCollapsed={() => setCollapsed(!collapsed)}
        ></AppHeader>
        <Content style={{ padding: '0 48px' }}>
          <AppBreadcrumb></AppBreadcrumb>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {children}
          </div>
        </Content>
        <AppFooter></AppFooter>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
