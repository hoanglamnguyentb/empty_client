import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import { Button, theme } from 'antd';
import { Header } from 'antd/es/layout/layout';
import React from 'react';

type AppHeaderProps = {
    collapsed: boolean,
    setCollapsed: () => void
}

const AppHeader = ({collapsed, setCollapsed} : AppHeaderProps) => {
      const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
    return (
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={setCollapsed}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
        </Header>
    );
};

export default AppHeader;