'use client';
import { auth } from '@/lib/auth';
import { LoginRequest } from '@/types/auth';
import { Form, Input, Checkbox, Button, FormProps, message } from 'antd';
import React, { useEffect } from 'react';

const LoginPage = () => {
  console.log('RSC Check:', typeof window);

  useEffect(() => {
    message.success('HELLO');
  }, []);
  const onFinish: FormProps<LoginRequest>['onFinish'] = async (values) => {
    try {
      const res = await auth.login(values);
      if (res.success) {
        message.success(res.message);
        console.log('Email:', res.data.email);
      } else {
        message.error(res.message);
      }
    } catch (error) {
      console.log('Login failed:', error);
    }
  };

  const onFinishFailed: FormProps<LoginRequest>['onFinishFailed'] = (
    errorInfo
  ) => {
    console.log('Failed:', errorInfo);
  };
  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <a
          href="#"
          className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white"
        >
          hoanglamnguyentb
        </a>
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white  text-center">
              Đăng nhập
            </h1>
            <Form
              name="basic"
              // labelCol={{ span: 8 }}
              // wrapperCol={{ span: 24 }}
              style={{ maxWidth: 600 }}
              initialValues={{ remember: true }}
              layout="vertical"
              onFinish={onFinish}
              onFinishFailed={onFinishFailed}
              autoComplete="off"
            >
              <Form.Item<LoginRequest>
                label="Email"
                name="email"
                rules={[{ required: true, message: 'Vui lòng nhập Email!' }]}
              >
                <Input placeholder="Nhập email của bạn" />
              </Form.Item>

              <Form.Item<LoginRequest>
                label="Mật khẩu"
                name="password"
                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
              >
                <Input.Password placeholder="Nhập mật khẩu" />
              </Form.Item>

              <Form.Item<LoginRequest>
                name="remember"
                valuePropName="checked"
                label={null}
              >
                <Checkbox>Ghi nhớ đăng nhập</Checkbox>
              </Form.Item>

              <Form.Item label={null}>
                <Button type="primary" htmlType="submit" block>
                  Đăng nhập
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
