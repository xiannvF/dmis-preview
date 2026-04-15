import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { findUserByCredentials } from '../utils/authStorage';

const Login = ({ setCurrentUser }) => {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    const normalizedValues = {
      ...values,
      email: String(values.email || '').trim().toLowerCase(),
      password: String(values.password || '').trim()
    };

    try {
      const localUser = findUserByCredentials(normalizedValues.email, normalizedValues.password);

      if (localUser) {
        localStorage.setItem('currentUser', JSON.stringify(localUser));
        localStorage.removeItem('token');
        setCurrentUser(localUser);
        message.success('Login successful!');
        return;
      }

      const response = await authAPI.login(normalizedValues);

      if (response && response.user) {
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        if (response.token) {
          localStorage.setItem('token', response.token);
        } else {
          localStorage.removeItem('token');
        }
        setCurrentUser(response.user);
        message.success('Login successful!');
      } else {
        message.error('Invalid email or password');
      }
    } catch (error) {
      message.error('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <Card title="Login" style={{ textAlign: 'center' }}>
        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Please input your email!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Enter your password" />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox>Remember me (7 days)</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} style={{ width: '100%' }}>
              Login
            </Button>
          </Form.Item>

          <div style={{ marginTop: 16 }}>
            <Link to="/register">Don't have an account? Register here</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
