import React, { useEffect, useMemo, useState } from 'react';
import {
  Button,
  Card,
  Col,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
  message
} from 'antd';
import {
  CalendarOutlined,
  CompassOutlined,
  InboxOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { eventAPI, inventoryAPI } from '../services/api';
import {
  buildGhostButtonStyle,
  buildHeroStyle,
  buildMetricCardStyle,
  buildPrimaryButtonStyle,
  heroBodyStyle,
  heroOrbStyle,
  metricBodyStyle,
  pageShellStyle,
  sectionBodyStyle,
  sectionCardStyle,
  subtitleStyle,
  tableScroll,
  titleStyle
} from '../utils/dashboardTheme';

const { Title, Paragraph, Text } = Typography;
const formatDate = (value) => (value ? dayjs(value).format('YYYY-MM-DD') : '');

const StaffDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [inventoryData, setInventoryData] = useState([]);
  const [eventData, setEventData] = useState([]);
  const [inventoryModalOpen, setInventoryModalOpen] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingInventory, setEditingInventory] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [inventoryForm] = Form.useForm();
  const [eventForm] = Form.useForm();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [inventory, events] = await Promise.all([inventoryAPI.getAll(), eventAPI.getAll()]);
      setInventoryData(inventory || []);
      setEventData(events || []);
    } catch (error) {
      message.error('Failed to load staff dashboard data from the database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totalUnits = useMemo(
    () => inventoryData.reduce((sum, item) => sum + Number(item.quantityInStock || 0), 0),
    [inventoryData]
  );

  const totalInventoryValue = useMemo(
    () =>
      inventoryData.reduce(
        (sum, item) => sum + Number(item.quantityInStock || 0) * Number(item.unitValue || 0),
        0
      ),
    [inventoryData]
  );

  const nextEventDate = useMemo(
    () =>
      eventData.length
        ? eventData
            .map((item) => item.date)
            .sort((left, right) => dayjs(left).valueOf() - dayjs(right).valueOf())[0]
        : null,
    [eventData]
  );

  const openInventoryModal = (record = null) => {
    setEditingInventory(record);
    inventoryForm.resetFields();
    if (record) {
      inventoryForm.setFieldsValue(record);
    }
    setInventoryModalOpen(true);
  };

  const openEventModal = (record = null) => {
    setEditingEvent(record);
    eventForm.resetFields();
    if (record) {
      eventForm.setFieldsValue({
        ...record,
        date: formatDate(record.date)
      });
    }
    setEventModalOpen(true);
  };

  const handleInventorySubmit = async (values) => {
    setLoading(true);
    try {
      if (editingInventory) {
        await inventoryAPI.update({ ...editingInventory, ...values });
        message.success('Inventory updated successfully.');
      } else {
        await inventoryAPI.create(values);
        message.success('Inventory created successfully.');
      }
      setInventoryModalOpen(false);
      await loadDashboard();
    } catch (error) {
      message.error('Failed to save inventory.');
    } finally {
      setLoading(false);
    }
  };

  const handleEventSubmit = async (values) => {
    setLoading(true);
    try {
      if (editingEvent) {
        await eventAPI.update({ ...editingEvent, ...values });
        message.success('Event updated successfully.');
      } else {
        await eventAPI.create(values);
        message.success('Event created successfully.');
      }
      setEventModalOpen(false);
      await loadDashboard();
    } catch (error) {
      message.error('Failed to save event.');
    } finally {
      setLoading(false);
    }
  };

  const metricCards = [
    {
      title: 'Inventory Records',
      value: inventoryData.length,
      prefix: <InboxOutlined />,
      background: 'linear-gradient(135deg, rgba(8,145,178,0.18) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Units In Stock',
      value: totalUnits,
      prefix: <ThunderboltOutlined />,
      background: 'linear-gradient(135deg, rgba(59,130,246,0.16) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Inventory Value',
      value: totalInventoryValue,
      prefix: '$',
      precision: 2,
      background: 'linear-gradient(135deg, rgba(16,185,129,0.16) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Event Records',
      value: eventData.length,
      prefix: <CalendarOutlined />,
      background: 'linear-gradient(135deg, rgba(249,115,22,0.16) 0%, rgba(255,255,255,1) 80%)'
    }
  ];

  return (
    <div style={pageShellStyle}>
      <Card
        bordered={false}
        style={buildHeroStyle(
          'linear-gradient(135deg, #eff6ff 0%, #ecfeff 26%, #dbeafe 58%, #cffafe 100%)'
        )}
        bodyStyle={heroBodyStyle}
      >
        <div style={heroOrbStyle(-60, -30, 190, 'rgba(14, 165, 233, 0.18)')} />
        <div style={heroOrbStyle(120, 120, 110, 'rgba(20, 184, 166, 0.18)')} />
        <div style={heroOrbStyle(26, 320, 80, 'rgba(249, 115, 22, 0.12)')} />
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} xl={16}>
            <Space direction="vertical" size={14} style={{ width: '100%' }}>
              <Tag color="cyan" style={{ width: 'fit-content', border: 'none', borderRadius: 999, padding: '6px 12px' }}>
                Operations Floor
              </Tag>
              <Title level={1} style={{ ...titleStyle, fontSize: 54, lineHeight: 1.02 }}>
                Staff Dashboard
              </Title>
              <Paragraph style={{ ...subtitleStyle, maxWidth: 720 }}>
                Hi {currentUser.name || 'staff member'}. This workspace keeps inventory and event operations moving with a
                cleaner layout, stronger visual hierarchy, and live records flowing in from the database.
              </Paragraph>
              <Space wrap size={[12, 12]}>
                <Button type="primary" onClick={() => openInventoryModal()} style={buildPrimaryButtonStyle('#0284c7')}>
                  Add Inventory
                </Button>
                <Button onClick={() => openEventModal()} style={buildGhostButtonStyle('#0f766e', '#0f766e')}>
                  Add Event
                </Button>
                <Tag color="blue" style={{ borderRadius: 999, padding: '4px 10px' }}>
                  Next Event: {nextEventDate ? formatDate(nextEventDate) : 'No event scheduled'}
                </Tag>
              </Space>
            </Space>
          </Col>
          <Col xs={24} xl={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 28,
                background: 'rgba(255,255,255,0.82)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 24px 40px rgba(2, 132, 199, 0.10)'
              }}
              bodyStyle={{ padding: 24 }}
            >
              <Space direction="vertical" size={16} style={{ width: '100%' }}>
                <Text style={{ color: '#0369a1', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Live Operations Snapshot
                </Text>
                <Statistic
                  title="Inventory Value"
                  value={totalInventoryValue}
                  precision={2}
                  prefix="$"
                  valueStyle={{ color: '#0f172a', fontWeight: 800 }}
                />
                <Row gutter={12}>
                  <Col span={12}>
                    <Card bordered={false} style={{ borderRadius: 20, background: '#f0f9ff' }} bodyStyle={{ padding: 18 }}>
                      <Statistic title="Units" value={totalUnits} prefix={<CompassOutlined />} valueStyle={{ fontSize: 24 }} />
                    </Card>
                  </Col>
                  <Col span={12}>
                    <Card bordered={false} style={{ borderRadius: 20, background: '#fff7ed' }} bodyStyle={{ padding: 18 }}>
                      <Statistic title="Events" value={eventData.length} prefix={<CalendarOutlined />} valueStyle={{ fontSize: 24 }} />
                    </Card>
                  </Col>
                </Row>
              </Space>
            </Card>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        {metricCards.map((item) => (
          <Col xs={24} sm={12} xl={6} key={item.title}>
            <Card bordered={false} style={buildMetricCardStyle(item.background)} bodyStyle={metricBodyStyle}>
              <Statistic
                title={<Text style={{ color: '#334155' }}>{item.title}</Text>}
                value={item.value}
                precision={item.precision}
                prefix={item.prefix}
                valueStyle={{ color: '#0f172a', fontWeight: 800 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Card
        title={<Text strong style={{ fontSize: 24, color: '#0f172a' }}>Inventory Management</Text>}
        extra={<Button type="primary" onClick={() => openInventoryModal()} style={buildPrimaryButtonStyle('#0284c7')}>Add Inventory</Button>}
        bordered={false}
        style={sectionCardStyle}
        bodyStyle={sectionBodyStyle}
      >
        <Paragraph style={subtitleStyle}>
          Manage live inventory quantities, supplier references, and unit values without leaving the operations board.
        </Paragraph>
        <Table
          rowKey="inventoryId"
          loading={loading}
          dataSource={inventoryData}
          pagination={false}
          scroll={tableScroll}
          columns={[
            { title: 'Inventory ID', dataIndex: 'inventoryId' },
            { title: 'Supplier ID', dataIndex: 'supplierId' },
            { title: 'Item Name', dataIndex: 'itemName' },
            { title: 'Quantity In Stock', dataIndex: 'quantityInStock' },
            { title: 'Unit Value', dataIndex: 'unitValue' },
            {
              title: 'Action',
              render: (_, record) => <Button type="link" onClick={() => openInventoryModal(record)}>Edit</Button>
            }
          ]}
        />
      </Card>

      <Card
        title={<Text strong style={{ fontSize: 24, color: '#0f172a' }}>Event Management</Text>}
        extra={<Button onClick={() => openEventModal()} style={buildGhostButtonStyle('#0284c7', '#0369a1')}>Add Event</Button>}
        bordered={false}
        style={sectionCardStyle}
        bodyStyle={sectionBodyStyle}
      >
        <Paragraph style={subtitleStyle}>
          Maintain event details, schedules, and locations in a cleaner planning view built for quick staff updates.
        </Paragraph>
        <Table
          rowKey="eventId"
          loading={loading}
          dataSource={eventData}
          pagination={false}
          scroll={tableScroll}
          columns={[
            { title: 'Event ID', dataIndex: 'eventId' },
            { title: 'Event Name', dataIndex: 'eventName' },
            { title: 'Date', dataIndex: 'date', render: formatDate },
            { title: 'Country', dataIndex: 'country' },
            { title: 'Location', dataIndex: 'location' },
            { title: 'City', dataIndex: 'city' },
            {
              title: 'Action',
              render: (_, record) => <Button type="link" onClick={() => openEventModal(record)}>Edit</Button>
            }
          ]}
        />
      </Card>

      <Modal
        title={editingInventory ? 'Edit Inventory' : 'Add Inventory'}
        open={inventoryModalOpen}
        onCancel={() => setInventoryModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={inventoryForm} layout="vertical" onFinish={handleInventorySubmit}>
          <Form.Item name="supplierId" label="Supplier ID">
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="itemName" label="Item Name" rules={[{ required: true, message: 'Please enter an item name.' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="quantityInStock" label="Quantity In Stock" rules={[{ required: true, message: 'Please enter a quantity.' }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="unitValue" label="Unit Value" rules={[{ required: true, message: 'Please enter a unit value.' }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#0284c7')}>Save</Button>
            <Button onClick={() => setInventoryModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>

      <Modal
        title={editingEvent ? 'Edit Event' : 'Add Event'}
        open={eventModalOpen}
        onCancel={() => setEventModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={eventForm} layout="vertical" onFinish={handleEventSubmit}>
          <Form.Item name="eventName" label="Event Name" rules={[{ required: true, message: 'Please enter an event name.' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="date" label="Date" rules={[{ required: true, message: 'Please choose a date.' }]}>
            <Input type="date" />
          </Form.Item>
          <Form.Item name="country" label="Country">
            <Input />
          </Form.Item>
          <Form.Item name="location" label="Location">
            <Input />
          </Form.Item>
          <Form.Item name="city" label="City">
            <Input />
          </Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#0284c7')}>Save</Button>
            <Button onClick={() => setEventModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
};

export default StaffDashboard;
