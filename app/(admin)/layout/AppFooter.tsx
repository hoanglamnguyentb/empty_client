import { HeartFilled } from '@ant-design/icons';
import { Footer } from 'antd/es/layout/layout';
import React from 'react';

const AppFooter = () => {
  return (
    <Footer style={{ textAlign: 'center' }}>
      Made with <HeartFilled className="text-pink-400!" />{' '}
      hoanglamnguyentb@gmail.com
    </Footer>
  );
};

export default AppFooter;
