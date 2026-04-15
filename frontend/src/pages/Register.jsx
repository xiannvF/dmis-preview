import React, { useState } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { donorAPI } from '../services/api';
import { addRegisteredUser, emailExists } from '../utils/authStorage';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const splitName = (name) => {
    const parts = name.trim().split(/\s+/);
    const firstName = parts[0] || 'New';
    const lastName = parts.slice(1).join(' ') || 'Donor';
    return { firstName, lastName };
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/;
      if (!passwordRegex.test(values.password)) {
        message.error('Password must be 8-20 characters with uppercase, lowercase, number, and special character');
        return;
      }

      if (emailExists(values.email)) {
        message.error('This email is already registered.');
        return;
      }

      const { firstName, lastName } = splitName(values.name);

      await donorAPI.create({
        firstName,
        lastName,
        email: values.email,
        phoneNumber: values.phone
      });

      const donors = await donorAPI.search({ email: values.email });
      const donor = donors?.[0];

      if (!donor?.donorId) {
        throw new Error('Registered donor could not be found.');
      }

      addRegisteredUser({
        id: donor.donorId,
        name: values.name.trim(),
        email: values.email,
        password: values.password,
        role: 'Donator'
      });

      message.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      message.error('Registration failed. Please try again with a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <Card title="Register" style={{ textAlign: 'center' }}>
        <Form
          name="register"
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Please input your name!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Enter your full name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please input a valid email!' }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[{ required: true, message: 'Please input your phone number!' }]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="Enter your phone number" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Enter your password" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('The two passwords do not match!'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Confirm your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} style={{ width: '100%' }}>
              Register
            </Button>
          </Form.Item>

          <div style={{ marginTop: 16 }}>
            <Link to="/login">Already have an account? Login here</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Register;
