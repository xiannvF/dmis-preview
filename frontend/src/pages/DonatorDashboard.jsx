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
  Select,
  Space,
  Statistic,
  Switch,
  Table,
  Tag,
  Typography,
  message
} from 'antd';
import {
  DollarCircleOutlined,
  GiftOutlined,
  HeartOutlined,
  MessageOutlined,
  SmileOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { feedbackAPI, giftAPI, inventoryAPI, receivableAPI } from '../services/api';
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

const dateInputProps = { type: 'date' };
const formatDate = (value) => (value ? dayjs(value).format('YYYY-MM-DD') : '');

const DonatorDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [feedbackData, setFeedbackData] = useState([]);
  const [receivableData, setReceivableData] = useState([]);
  const [giftData, setGiftData] = useState([]);
  const [inventoryOptions, setInventoryOptions] = useState([]);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [receivableModalOpen, setReceivableModalOpen] = useState(false);
  const [editingFeedback, setEditingFeedback] = useState(null);
  const [feedbackForm] = Form.useForm();
  const [receivableForm] = Form.useForm();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const donorId = currentUser.id;

  const loadDashboard = async () => {
    if (!donorId) {
      message.error('Current donor information is missing. Please log in again.');
      return;
    }

    setLoading(true);
    try {
      const [feedbacks, receivables, gifts, inventory] = await Promise.all([
        feedbackAPI.search({ donorId }),
        receivableAPI.search({ donorId }),
        giftAPI.search({ donorId }),
        inventoryAPI.getAll()
      ]);

      setFeedbackData(feedbacks || []);
      setReceivableData(receivables || []);
      setGiftData(gifts || []);
      setInventoryOptions(inventory || []);
    } catch (error) {
      message.error('Failed to load donor dashboard data from the database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totalDonationAmount = useMemo(
    () => receivableData.reduce((sum, item) => sum + Number(item.amountDue || 0), 0),
    [receivableData]
  );

  const latestFeedbackDate = useMemo(
    () =>
      feedbackData.length
        ? feedbackData
            .map((item) => item.feedbackDate)
            .sort((left, right) => dayjs(right).valueOf() - dayjs(left).valueOf())[0]
        : null,
    [feedbackData]
  );

  const latestGiftDate = useMemo(
    () =>
      giftData.length
        ? giftData
            .map((item) => item.giftDate)
            .sort((left, right) => dayjs(right).valueOf() - dayjs(left).valueOf())[0]
        : null,
    [giftData]
  );

  const metricCards = [
    {
      title: 'Receivable Records',
      value: receivableData.length,
      icon: <DollarCircleOutlined />,
      background: 'linear-gradient(135deg, rgba(245,158,11,0.18) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Total Donation Intent',
      value: totalDonationAmount,
      precision: 2,
      prefix: '$',
      background: 'linear-gradient(135deg, rgba(15,118,110,0.16) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Feedback Records',
      value: feedbackData.length,
      icon: <MessageOutlined />,
      background: 'linear-gradient(135deg, rgba(251,113,133,0.16) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Gift Records',
      value: giftData.length,
      icon: <GiftOutlined />,
      background: 'linear-gradient(135deg, rgba(14,165,233,0.16) 0%, rgba(255,255,255,1) 80%)'
    }
  ];

  const openNewFeedbackModal = () => {
    setEditingFeedback(null);
    feedbackForm.resetFields();
    feedbackForm.setFieldsValue({ feedbackDate: formatDate(new Date()) });
    setFeedbackModalOpen(true);
  };

  const openEditFeedbackModal = (record) => {
    setEditingFeedback(record);
    feedbackForm.setFieldsValue({
      feedbackContent: record.feedbackContent,
      feedbackDate: formatDate(record.feedbackDate)
    });
    setFeedbackModalOpen(true);
  };

  const handleFeedbackSubmit = async (values) => {
    setLoading(true);
    try {
      const payload = {
        donorId,
        feedbackContent: values.feedbackContent,
        feedbackDate: values.feedbackDate
      };

      if (editingFeedback) {
        await feedbackAPI.update({ ...payload, feedbackId: editingFeedback.feedbackId });
        message.success('Feedback updated successfully.');
      } else {
        await feedbackAPI.create(payload);
        message.success('Feedback created successfully.');
      }

      setFeedbackModalOpen(false);
      feedbackForm.resetFields();
      await loadDashboard();
    } catch (error) {
      message.error('Failed to save feedback.');
    } finally {
      setLoading(false);
    }
  };

  const handleReceivableSubmit = async (values) => {
    setLoading(true);
    try {
      const receivablePayload = {
        donorId,
        amountDue: values.amountDue,
        dueDate: values.dueDate,
        receivableType: values.receivableType
      };

      await receivableAPI.create(receivablePayload);

      if (values.createGift) {
        await giftAPI.create({
          donorId,
          inventoryId: values.inventoryId,
          giftDate: values.giftDate || values.dueDate
        });
      }

      message.success('Donation receivable saved to the database.');
      setReceivableModalOpen(false);
      receivableForm.resetFields();
      await loadDashboard();
    } catch (error) {
      message.error('Failed to create donation receivable.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageShellStyle}>
      <Card
        bordered={false}
        style={buildHeroStyle(
          'linear-gradient(135deg, #fff4e6 0%, #fff9f2 30%, #fef3c7 66%, #fde68a 100%)'
        )}
        bodyStyle={heroBodyStyle}
      >
        <div style={heroOrbStyle(-50, -30, 180, 'rgba(251, 191, 36, 0.22)')} />
        <div style={heroOrbStyle(90, 120, 110, 'rgba(244, 114, 182, 0.16)')} />
        <div style={heroOrbStyle(10, 300, 72, 'rgba(20, 184, 166, 0.14)')} />
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} xl={16}>
            <Space direction="vertical" size={14} style={{ width: '100%' }}>
              <Tag color="gold" style={{ width: 'fit-content', border: 'none', borderRadius: 999, padding: '6px 12px' }}>
                Donor Experience Hub
              </Tag>
              <Title level={1} style={{ ...titleStyle, fontSize: 54, lineHeight: 1.02 }}>
                Donor Dashboard
              </Title>
              <Paragraph style={{ ...subtitleStyle, maxWidth: 720 }}>
                Welcome back, {currentUser.name || 'donor'}. This page keeps your pledges, gifts, and feedback in one warm,
                clear workspace, with every record loaded directly from the live database.
              </Paragraph>
              <Space wrap size={[12, 12]}>
                <Button type="primary" onClick={() => setReceivableModalOpen(true)} style={buildPrimaryButtonStyle('#ea580c')}>
                  Add Donation
                </Button>
                <Button onClick={openNewFeedbackModal} style={buildGhostButtonStyle('#c2410c', '#9a3412')}>
                  Add Feedback
                </Button>
                <Tag color="orange" style={{ borderRadius: 999, padding: '4px 10px' }}>
                  Latest Gift: {latestGiftDate ? formatDate(latestGiftDate) : 'No gift yet'}
                </Tag>
                <Tag color="cyan" style={{ borderRadius: 999, padding: '4px 10px' }}>
                  Latest Feedback: {latestFeedbackDate ? formatDate(latestFeedbackDate) : 'No feedback yet'}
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
                boxShadow: '0 24px 40px rgba(234, 88, 12, 0.10)'
              }}
              bodyStyle={{ padding: 24 }}
            >
              <Space direction="vertical" size={14} style={{ width: '100%' }}>
                <Text style={{ color: '#9a3412', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Gratitude Snapshot
                </Text>
                <Statistic
                  title="Total Donation Intent"
                  value={totalDonationAmount}
                  precision={2}
                  prefix="$"
                  valueStyle={{ color: '#9a3412', fontWeight: 800 }}
                />
                <Row gutter={12}>
                  <Col span={12}>
                    <Card bordered={false} style={{ borderRadius: 20, background: '#fff7ed' }} bodyStyle={{ padding: 18 }}>
                      <Statistic title="Gifts" value={giftData.length} prefix={<GiftOutlined />} valueStyle={{ fontSize: 24 }} />
                    </Card>
                  </Col>
                  <Col span={12}>
                    <Card bordered={false} style={{ borderRadius: 20, background: '#fff1f2' }} bodyStyle={{ padding: 18 }}>
                      <Statistic title="Feedback" value={feedbackData.length} prefix={<SmileOutlined />} valueStyle={{ fontSize: 24 }} />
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
                title={<Text style={{ color: '#7c2d12' }}>{item.title}</Text>}
                value={item.value}
                precision={item.precision}
                prefix={item.prefix || item.icon}
                valueStyle={{ color: '#111827', fontWeight: 800 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Card
        title={<Text strong style={{ fontSize: 24, color: '#7c2d12' }}>Donation Receivables</Text>}
        extra={<Button type="primary" onClick={() => setReceivableModalOpen(true)} style={buildPrimaryButtonStyle('#ea580c')}>Add Donation</Button>}
        bordered={false}
        style={sectionCardStyle}
        bodyStyle={sectionBodyStyle}
      >
        <Paragraph style={subtitleStyle}>
          Track every receivable linked to your donor profile, including pledge status, due date, and donation type.
        </Paragraph>
        <Table
          loading={loading}
          rowKey="receivableId"
          dataSource={receivableData}
          pagination={false}
          scroll={tableScroll}
          columns={[
            { title: 'Receivable ID', dataIndex: 'receivableId' },
            { title: 'Amount Due', dataIndex: 'amountDue' },
            { title: 'Due Date', dataIndex: 'dueDate', render: formatDate },
            { title: 'Receivable Type', dataIndex: 'receivableType' }
          ]}
        />
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={11}>
          <Card
            title={<Text strong style={{ fontSize: 24, color: '#7c2d12' }}>Feedback Journal</Text>}
            extra={<Button onClick={openNewFeedbackModal} style={buildGhostButtonStyle('#fb923c', '#9a3412')}>Add Feedback</Button>}
            bordered={false}
            style={sectionCardStyle}
            bodyStyle={sectionBodyStyle}
          >
            <Paragraph style={subtitleStyle}>
              Keep your notes, thanks, and suggestions visible for the team. You can update entries any time.
            </Paragraph>
            <Table
              loading={loading}
              rowKey="feedbackId"
              dataSource={feedbackData}
              pagination={false}
              scroll={tableScroll}
              columns={[
                { title: 'Feedback ID', dataIndex: 'feedbackId' },
                { title: 'Feedback Date', dataIndex: 'feedbackDate', render: formatDate },
                { title: 'Feedback Content', dataIndex: 'feedbackContent' },
                {
                  title: 'Action',
                  render: (_, record) => <Button type="link" onClick={() => openEditFeedbackModal(record)}>Edit</Button>
                }
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} xl={13}>
          <Card
            title={<Text strong style={{ fontSize: 24, color: '#7c2d12' }}>Gift Records</Text>}
            bordered={false}
            style={sectionCardStyle}
            bodyStyle={sectionBodyStyle}
          >
            <Paragraph style={subtitleStyle}>
              Every gift record below is pulled from the database and tied back to your donor account.
            </Paragraph>
            <Table
              loading={loading}
              rowKey="giftId"
              dataSource={giftData}
              pagination={false}
              scroll={tableScroll}
              columns={[
                { title: 'Gift ID', dataIndex: 'giftId' },
                { title: 'Inventory ID', dataIndex: 'inventoryId' },
                { title: 'Gift Date', dataIndex: 'giftDate', render: formatDate },
                { title: 'Donor ID', dataIndex: 'donorId' }
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Modal
        title={editingFeedback ? 'Edit Feedback' : 'Add Feedback'}
        open={feedbackModalOpen}
        onCancel={() => setFeedbackModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={feedbackForm} layout="vertical" onFinish={handleFeedbackSubmit}>
          <Form.Item
            name="feedbackDate"
            label="Feedback Date"
            rules={[{ required: true, message: 'Please choose a feedback date.' }]}
          >
            <Input {...dateInputProps} />
          </Form.Item>
          <Form.Item
            name="feedbackContent"
            label="Feedback Content"
            rules={[{ required: true, message: 'Please enter feedback content.' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#ea580c')}>Save</Button>
            <Button onClick={() => setFeedbackModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>

      <Modal
        title="Add Donation Receivable"
        open={receivableModalOpen}
        onCancel={() => setReceivableModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={receivableForm}
          layout="vertical"
          initialValues={{ receivableType: 'Donation', createGift: false }}
          onFinish={handleReceivableSubmit}
        >
          <Form.Item
            name="amountDue"
            label="Amount Due"
            rules={[{ required: true, message: 'Please enter the donation amount.' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="dueDate"
            label="Due Date"
            rules={[{ required: true, message: 'Please choose a due date.' }]}
          >
            <Input {...dateInputProps} />
          </Form.Item>
          <Form.Item
            name="receivableType"
            label="Receivable Type"
            rules={[{ required: true, message: 'Please choose a receivable type.' }]}
          >
            <Select
              options={[
                { label: 'Donation', value: 'Donation' },
                { label: 'Pledge', value: 'Pledge' }
              ]}
            />
          </Form.Item>
          <Form.Item name="createGift" label="Create Gift Record" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Form.Item noStyle shouldUpdate={(prev, next) => prev.createGift !== next.createGift}>
            {({ getFieldValue }) =>
              getFieldValue('createGift') ? (
                <>
                  <Form.Item
                    name="inventoryId"
                    label="Gift Inventory Item"
                    rules={[{ required: true, message: 'Please choose a gift inventory item.' }]}
                  >
                    <Select
                      options={inventoryOptions.map((item) => ({
                        label: `${item.itemName} (Inventory #${item.inventoryId})`,
                        value: item.inventoryId
                      }))}
                    />
                  </Form.Item>
                  <Form.Item
                    name="giftDate"
                    label="Gift Date"
                    rules={[{ required: true, message: 'Please choose a gift date.' }]}
                  >
                    <Input {...dateInputProps} />
                  </Form.Item>
                </>
              ) : null
            }
          </Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#ea580c')}>Save</Button>
            <Button onClick={() => setReceivableModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
};

export default DonatorDashboard;
