import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, ConfigProvider } from 'antd';
import { Link, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HomeOutlined, InboxOutlined, DollarOutlined, UserOutlined, LogoutOutlined, AreaChartOutlined } from '@ant-design/icons';

// Import pages
import Login from './pages/Login';
import Register from './pages/Register';
import DonatorDashboard from './pages/DonatorDashboard';
import StaffDashboard from './pages/StaffDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import ManagerVisualizedData from './pages/ManagerVisualizedData';
import DataFilter from './pages/DataFilter';
import Reports from './pages/Reports';
import UserManagement from './pages/UserManagement';

const { Header, Sider, Content } = Layout;

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  // Check if user is logged in
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    setCurrentUser(null);
  };

  // Get menu items based on user role
  const getMenuItems = () => {
    if (!currentUser) return [];

    const baseItems = [
      {
        key: 'dashboard',
        icon: <HomeOutlined />,
        label: <Link to="/dashboard">Dashboard</Link>
      },
      {
        key: 'filter',
        icon: <InboxOutlined />,
        label: <Link to="/filter">Data Filter</Link>
      },
      {
        key: 'reports',
        icon: <DollarOutlined />,
        label: <Link to="/reports">Reports</Link>
      }
    ];

    if (currentUser.role === 'Manager') {
      baseItems.push(
        {
          key: 'visualized-data',
          icon: <AreaChartOutlined />,
          label: <Link to="/visualized-data">Visualized Data</Link>
        },
        {
          key: 'users',
          icon: <UserOutlined />,
          label: <Link to="/users">User Management</Link>
        }
      );
    }

    return baseItems;
  };

  const getSelectedMenuKey = () => {
    if (location.pathname.startsWith('/visualized-data')) return ['visualized-data'];
    if (location.pathname.startsWith('/filter')) return ['filter'];
    if (location.pathname.startsWith('/reports')) return ['reports'];
    if (location.pathname.startsWith('/users')) return ['users'];
    return ['dashboard'];
  };

  // Get dashboard component based on user role
  const getDashboardComponent = () => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case 'Donator':
        return <DonatorDashboard />;
      case 'Staff':
        return <StaffDashboard />;
      case 'Manager':
        return <ManagerDashboard />;
      default:
        return null;
    }
  };

  // Public routes
  if (!currentUser) {
    return (
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#1890ff',
          },
        }}
      >
        <Layout style={{ minHeight: '100vh' }}>
          <Content style={{ padding: '50px' }}>
            <Routes>
              <Route path="/login" element={<Login setCurrentUser={setCurrentUser} />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          </Content>
        </Layout>
      </ConfigProvider>
    );
  }

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Layout style={{ minHeight: '100vh' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
          <div className="logo" style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '16px', fontWeight: 'bold' }}>
            DMIS
          </div>
          <Menu theme="dark" mode="inline" selectedKeys={getSelectedMenuKey()} items={getMenuItems()} />
        </Sider>
        <Layout>
          <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' }}>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'white' }}>
              Donation Management Information System
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: 'white' }}>Welcome, {currentUser.name}</span>
              <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout} style={{ color: 'white' }}>
                Logout
              </Button>
            </div>
          </Header>
          <Content style={{ margin: '24px', padding: '24px', background: 'white', borderRadius: '8px' }}>
            <Routes>
              <Route path="/dashboard" element={getDashboardComponent()} />
              <Route path="/visualized-data" element={currentUser.role === 'Manager' ? <ManagerVisualizedData /> : <Navigate to="/dashboard" />} />
              <Route path="/filter" element={<DataFilter />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/users" element={currentUser.role === 'Manager' ? <UserManagement /> : <Navigate to="/dashboard" />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
