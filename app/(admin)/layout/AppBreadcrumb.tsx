import { Breadcrumb } from 'antd';
import React from 'react';

const AppBreadcrumb = () => {
  return (
    <Breadcrumb
      style={{ margin: '16px 0' }}
      items={[{ title: 'User' }, { title: 'Bill' }]}
    />
  );
};

export default AppBreadcrumb;
