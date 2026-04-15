import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Input, Select, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, LockOutlined } from '@ant-design/icons';
import { addRegisteredUser } from '../utils/authStorage'; 

const { Option } = Select;
const STORAGE_KEY = 'dmis_users';

const DEFAULT_USERS = [
  { id: 1, name: 'John Donor', email: 'donor@example.com', role: 'Donator', status: 'Active' },
  { id: 2, name: 'Jane Staff', email: 'staff@example.com', role: 'Staff', status: 'Active' },
  { id: 3, name: 'Mike Manager', email: 'manager@example.com', role: 'Manager', status: 'Active' }
];

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    try {
      const savedUsers = localStorage.getItem(STORAGE_KEY);
      if (savedUsers) {
        setUsers(JSON.parse(savedUsers));
      } else {
        setUsers(DEFAULT_USERS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      }
    } catch (error) {
      console.error('Failed to load users from localStorage:', error);
      setUsers(DEFAULT_USERS);
    }
  }, []);

  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    }
  }, [users]);

  const handleAddUser = () => {
    setEditingUser(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    form.setFieldsValue({
      name: user.name,
      email: user.email,
      role: user.role
    });
    setModalVisible(true);
  };

  const handleDeleteUser = (userId) => {
    Modal.confirm({
      title: 'Delete User',
      content: 'Are you sure you want to delete this user?',
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: () => {
        const updatedUsers = users.filter((user) => user.id !== userId);
        setUsers(updatedUsers);
        message.success('User deleted successfully');
      }
    });
  };

  const handleResetPassword = () => {
    message.success('Password reset successfully');
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (editingUser) {
        const updatedUsers = users.map((user) =>
          user.id === editingUser.id
            ? {
                ...user,
                name: values.name,
                email: values.email,
                role: values.role,
                password: values.password || user.password
              }
            : user
        );
        setUsers(updatedUsers);
        message.success('User updated successfully');
      } else {
        const nextId =
          users.length > 0 ? Math.max(...users.map((user) => Number(user.id) || 0)) + 1 : 1;

        const newUser = {
          id: nextId,
          name: values.name,
          email: values.email,
          password: values.password,
          role: values.role,
          status: 'Active'
        };

        setUsers([...users, newUser]);
        addRegisteredUser(newUser);  
        message.success('User created successfully');
      }

      setModalVisible(false);
      form.resetFields();
      setEditingUser(null);
    } catch (error) {
      console.error(error);
      message.error('Operation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>User Management</h1>

      <Card
        title="User List"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAddUser}>
            Add User
          </Button>
        }
      >
        <Table
          dataSource={users}
          columns={[
            { title: 'Name', dataIndex: 'name' },
            { title: 'Email', dataIndex: 'email' },
            { title: 'Role', dataIndex: 'role' },
            { title: 'Status', dataIndex: 'status' },
            {
              title: 'Actions',
              key: 'actions',
              render: (_, record) => (
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button icon={<EditOutlined />} onClick={() => handleEditUser(record)}>
                    Edit
                  </Button>
                  <Button icon={<LockOutlined />} onClick={() => handleResetPassword(record.id)}>
                    Reset Password
                  </Button>
                  <Button danger icon={<DeleteOutlined />} onClick={() => handleDeleteUser(record.id)}>
                    Delete
                  </Button>
                </div>
              )
            }
          ]}
          rowKey="id"
        />
      </Card>

      <Modal
        title={editingUser ? 'Edit User' : 'Add User'}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setEditingUser(null);
        }}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please input user name!' }]}
          >
            <Input placeholder="Enter user name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please input user email!' },
              { type: 'email', message: 'Please input a valid email!' }
            ]}
          >
            <Input placeholder="Enter user email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={editingUser ? [] : [{ required: true, message: 'Please input user password!' }]}
          >
            <Input.Password placeholder="Enter user password" />
          </Form.Item>

          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true, message: 'Please select user role!' }]}
          >
            <Select placeholder="Select user role">
              <Option value="Donator">Donator</Option>
              <Option value="Staff">Staff</Option>
              <Option value="Manager">Manager</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} style={{ marginRight: 8 }}>
              {editingUser ? 'Update' : 'Create'}
            </Button>
            <Button
              onClick={() => {
                setModalVisible(false);
                form.resetFields();
                setEditingUser(null);
              }}
            >
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserManagement;