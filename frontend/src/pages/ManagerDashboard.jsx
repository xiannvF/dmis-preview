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
  Table,
  Tag,
  Typography,
  message
} from 'antd';
import {
  AreaChartOutlined,
  DollarOutlined,
  TeamOutlined,
  UserOutlined,
  WalletOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { Link } from 'react-router-dom';
import { donorAPI, eventAPI, eventStaffAPI, payableAPI, staffAPI, staffSupplierWorkAPI, supplierAPI } from '../services/api';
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
const renderLinkedDonor = (record) =>
  record?.donorId ? `Yes (#${record.donorId})` : 'No';
const formatYesNo = (value) => (value ? 'Yes' : 'No');

const ManagerDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [donors, setDonors] = useState([]);
  const [payables, setPayables] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [staff, setStaff] = useState([]);
  const [staffSupplierWorks, setStaffSupplierWorks] = useState([]);
  const [eventStaff, setEventStaff] = useState([]);
  const [events, setEvents] = useState([]);
  const [payableModalOpen, setPayableModalOpen] = useState(false);
  const [supplierModalOpen, setSupplierModalOpen] = useState(false);
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [eventStaffModalOpen, setEventStaffModalOpen] = useState(false);
  const [editingPayable, setEditingPayable] = useState(null);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [editingStaff, setEditingStaff] = useState(null);
  const [editingEventStaff, setEditingEventStaff] = useState(null);
  const [payableForm] = Form.useForm();
  const [supplierForm] = Form.useForm();
  const [staffForm] = Form.useForm();
  const [eventStaffForm] = Form.useForm();

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [donorList, payableList, supplierList, staffList, staffSupplierWorkList, eventStaffList, eventList] = await Promise.all([
        donorAPI.getAll(),
        payableAPI.getAll(),
        supplierAPI.getAll(),
        staffAPI.getAll(),
        staffSupplierWorkAPI.getAll(),
        eventStaffAPI.getAll(),
        eventAPI.getAll()
      ]);

      setDonors(donorList || []);
      setPayables(payableList || []);
      setSuppliers(supplierList || []);
      setStaff(staffList || []);
      setStaffSupplierWorks(staffSupplierWorkList || []);
      setEventStaff(eventStaffList || []);
      setEvents(eventList || []);
    } catch (error) {
      message.error('Failed to load manager dashboard data from the database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totalPayable = useMemo(
    () => payables.reduce((sum, item) => sum + Number(item.amountDue || 0), 0),
    [payables]
  );

  const paidAmount = useMemo(
    () =>
      payables
        .filter((item) => String(item.status || '').toLowerCase() === 'paid')
        .reduce((sum, item) => sum + Number(item.amountDue || 0), 0),
    [payables]
  );

  const outstandingAmount = totalPayable - paidAmount;
  const donorOptions = useMemo(
    () =>
      donors.map((item) => ({
        label: `${item.firstName} ${item.lastName} (#${item.donorId})`,
        value: item.donorId
      })),
    [donors]
  );

  const supplierOptions = useMemo(
    () =>
      suppliers.map((item) => ({
        label: `${item.supplierName} (#${item.supplierId})${item.donorId ? ' - Donor supplier' : ''}`,
        value: item.supplierId
      })),
    [suppliers]
  );

  const staffSupplierWorkMap = useMemo(() => {
    const map = new Map();
    staffSupplierWorks.forEach((item) => {
      const list = map.get(item.staffId) || [];
      list.push(item);
      map.set(item.staffId, list);
    });
    return map;
  }, [staffSupplierWorks]);

  const supplierLookup = useMemo(() => {
    const map = new Map();
    suppliers.forEach((item) => {
      map.set(item.supplierId, item);
    });
    return map;
  }, [suppliers]);

  const renderStaffWorkSupplier = (record) => {
    const assignment = (staffSupplierWorkMap.get(record?.staffId) || [])[0];
    if (!assignment) {
      return 'No';
    }
    const supplier = supplierLookup.get(assignment.supplierId);
    return supplier ? supplier.supplierName : `Supplier #${assignment.supplierId}`;
  };

  const metricCards = [
    {
      title: 'Supplier Records',
      value: suppliers.length,
      prefix: <UserOutlined />,
      background: 'linear-gradient(135deg, rgba(14,165,233,0.18) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Staff Records',
      value: staff.length,
      prefix: <TeamOutlined />,
      background: 'linear-gradient(135deg, rgba(245,158,11,0.18) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Assigned Event Staff',
      value: eventStaff.length,
      prefix: <AreaChartOutlined />,
      background: 'linear-gradient(135deg, rgba(16,185,129,0.16) 0%, rgba(255,255,255,1) 80%)'
    },
    {
      title: 'Outstanding Payables',
      value: outstandingAmount,
      prefix: '$',
      precision: 2,
      background: 'linear-gradient(135deg, rgba(220,38,38,0.14) 0%, rgba(255,255,255,1) 80%)'
    }
  ];

  const openPayableModal = (record = null) => {
    setEditingPayable(record);
    payableForm.resetFields();
    if (record) {
      payableForm.setFieldsValue({
        ...record,
        dueDate: formatDate(record.dueDate),
        dateIssued: formatDate(record.dateIssued)
      });
    }
    setPayableModalOpen(true);
  };

  const openSupplierModal = (record = null) => {
    setEditingSupplier(record);
    supplierForm.resetFields();
    if (record) {
      supplierForm.setFieldsValue(record);
    }
    setSupplierModalOpen(true);
  };

  const openStaffModal = (record = null) => {
    setEditingStaff(record);
    staffForm.resetFields();
    if (record) {
      const currentSupplierId = (staffSupplierWorkMap.get(record.staffId) || [])[0]?.supplierId;
      staffForm.setFieldsValue({
        ...record,
        birthDate: formatDate(record.birthDate),
        workSupplierId: currentSupplierId
      });
    }
    setStaffModalOpen(true);
  };

  const openEventStaffModal = (record = null) => {
    setEditingEventStaff(record);
    eventStaffForm.resetFields();
    if (record) {
      eventStaffForm.setFieldsValue(record);
    }
    setEventStaffModalOpen(true);
  };

  const saveEntity = async (request, successText, closeModal) => {
    setLoading(true);
    try {
      await request();
      message.success(successText);
      closeModal(false);
      await loadDashboard();
    } catch (error) {
      message.error(`Failed to save ${successText.toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  };

  const handleStaffSubmit = async (values) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        workSupplierId: undefined
      };

      const workSupplierId = values.workSupplierId;

      let targetStaffId = editingStaff?.staffId;
      if (editingStaff) {
        await staffAPI.update({ ...editingStaff, ...payload });
      } else {
        await staffAPI.create(payload);
        const matchedStaff = await staffAPI.search({ email: values.email });
        targetStaffId = matchedStaff?.[0]?.staffId;
      }

      if (!targetStaffId) {
        throw new Error('Staff record could not be identified after save.');
      }

      await staffSupplierWorkAPI.deleteByStaffId(targetStaffId);
      if (workSupplierId) {
        await staffSupplierWorkAPI.create({ staffId: targetStaffId, supplierId: workSupplierId });
      }

      message.success(editingStaff ? 'Staff updated successfully.' : 'Staff created successfully.');
      setStaffModalOpen(false);
      await loadDashboard();
    } catch (error) {
      message.error('Failed to save staff.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageShellStyle}>
      <Card
        bordered={false}
        style={buildHeroStyle(
          'linear-gradient(135deg, #0f172a 0%, #102a43 38%, #0f3d3e 72%, #d97706 100%)'
        )}
        bodyStyle={heroBodyStyle}
      >
        <div style={heroOrbStyle(-70, -40, 210, 'rgba(245, 158, 11, 0.18)')} />
        <div style={heroOrbStyle(110, 120, 120, 'rgba(14, 165, 233, 0.16)')} />
        <div style={heroOrbStyle(30, 320, 84, 'rgba(16, 185, 129, 0.14)')} />
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} xl={16}>
            <Space direction="vertical" size={14} style={{ width: '100%' }}>
              <Tag color="gold" style={{ width: 'fit-content', border: 'none', borderRadius: 999, padding: '6px 12px' }}>
                Executive Control Layer
              </Tag>
              <Title level={1} style={{ margin: 0, color: '#f8fafc', fontSize: 54, lineHeight: 1.02 }}>
                Manager Dashboard
              </Title>
              <Paragraph style={{ margin: 0, color: 'rgba(248,250,252,0.82)', fontSize: 15, lineHeight: 1.7, maxWidth: 740 }}>
                Welcome, {currentUser.name || 'manager'}. This page is now tuned like an executive console: bold summary
                cards up top, structured management modules below, and a direct path into the full visual analytics board.
              </Paragraph>
              <Space wrap size={[12, 12]}>
                <Link to="/visualized-data">
                  <Button type="primary" icon={<AreaChartOutlined />} style={buildPrimaryButtonStyle('#d97706')}>
                    Open Visualized Data
                  </Button>
                </Link>
                <Button onClick={() => openPayableModal()} style={buildGhostButtonStyle('#fbbf24', '#fef3c7')}>
                  Add Payable
                </Button>
                <Tag color="blue" style={{ borderRadius: 999, padding: '4px 10px' }}>
                  Events: {events.length}
                </Tag>
                <Tag color="green" style={{ borderRadius: 999, padding: '4px 10px' }}>
                  Paid: ${paidAmount.toFixed(2)}
                </Tag>
                <Tag color="red" style={{ borderRadius: 999, padding: '4px 10px' }}>
                  Outstanding: ${outstandingAmount.toFixed(2)}
                </Tag>
              </Space>
            </Space>
          </Col>
          <Col xs={24} xl={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 28,
                background: 'rgba(255,255,255,0.10)',
                border: '1px solid rgba(255,255,255,0.14)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 24px 40px rgba(15, 23, 42, 0.20)'
              }}
              bodyStyle={{ padding: 24 }}
            >
              <Space direction="vertical" size={16} style={{ width: '100%' }}>
                <Text style={{ color: '#f8fafc', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Finance Snapshot
                </Text>
                <Statistic
                  title={<Text style={{ color: 'rgba(248,250,252,0.72)' }}>Total Payable Amount</Text>}
                  value={totalPayable}
                  precision={2}
                  prefix={<WalletOutlined />}
                  valueStyle={{ color: '#f8fafc', fontWeight: 800 }}
                />
                <Row gutter={12}>
                  <Col span={12}>
                    <Card bordered={false} style={{ borderRadius: 20, background: 'rgba(255,255,255,0.10)' }} bodyStyle={{ padding: 18 }}>
                      <Statistic
                        title={<Text style={{ color: 'rgba(248,250,252,0.76)' }}>Suppliers</Text>}
                        value={suppliers.length}
                        prefix={<UserOutlined />}
                        valueStyle={{ color: '#f8fafc', fontSize: 24 }}
                      />
                    </Card>
                  </Col>
                  <Col span={12}>
                    <Card bordered={false} style={{ borderRadius: 20, background: 'rgba(255,255,255,0.10)' }} bodyStyle={{ padding: 18 }}>
                      <Statistic
                        title={<Text style={{ color: 'rgba(248,250,252,0.76)' }}>Staff</Text>}
                        value={staff.length}
                        prefix={<TeamOutlined />}
                        valueStyle={{ color: '#f8fafc', fontSize: 24 }}
                      />
                    </Card>
                  </Col>
                </Row>
              </Space>
            </Card>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        {metricCards.map((item, index) => (
          <Col
            xs={24}
            sm={12}
            xl={index === 0 ? 7 : index === 1 ? 5 : index === 2 ? 7 : 5}
            key={item.title}
          >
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
        title={<Text strong style={{ fontSize: 24, color: '#0f172a' }}>Payable Management</Text>}
        extra={<Button type="primary" onClick={() => openPayableModal()} style={buildPrimaryButtonStyle('#0f766e')}>Add Payable</Button>}
        bordered={false}
        style={sectionCardStyle}
        bodyStyle={sectionBodyStyle}
      >
        <Paragraph style={subtitleStyle}>
          Oversee payable obligations, issue timing, and settlement status with a wider, calmer layout tuned for finance work.
        </Paragraph>
        <Table
          rowKey="payableId"
          loading={loading}
          dataSource={payables}
          pagination={false}
          scroll={tableScroll}
          columns={[
            { title: 'Payable ID', dataIndex: 'payableId' },
            { title: 'Staff ID', dataIndex: 'staffId' },
            { title: 'Supplier ID', dataIndex: 'supplierId' },
            { title: 'Amount Due', dataIndex: 'amountDue' },
            { title: 'Due Date', dataIndex: 'dueDate', render: formatDate },
            { title: 'Status', dataIndex: 'status' },
            { title: 'Date Issued', dataIndex: 'dateIssued', render: formatDate },
            { title: 'Action', render: (_, record) => <Button type="link" onClick={() => openPayableModal(record)}>Edit</Button> }
          ]}
        />
      </Card>

      <Card
        title={<Text strong style={{ fontSize: 24, color: '#0f172a' }}>Supplier Management</Text>}
        extra={<Button onClick={() => openSupplierModal()} style={buildGhostButtonStyle('#0f766e', '#0f766e')}>Add Supplier</Button>}
        bordered={false}
        style={sectionCardStyle}
        bodyStyle={sectionBodyStyle}
      >
        <Paragraph style={subtitleStyle}>
          Supplier profiles now sit in a cleaner procurement section with room to scan contact, geography, and edit actions.
        </Paragraph>
        <Table
          rowKey="supplierId"
          loading={loading}
          dataSource={suppliers}
          pagination={false}
          scroll={tableScroll}
          columns={[
            { title: 'Supplier ID', dataIndex: 'supplierId' },
            { title: 'Supplier Name', dataIndex: 'supplierName' },
            { title: 'Is Donor', render: (_, record) => renderLinkedDonor(record) },
            { title: 'Phone Number', dataIndex: 'phoneNumber' },
            { title: 'Email', dataIndex: 'email' },
            { title: 'Country', dataIndex: 'country' },
            { title: 'City', dataIndex: 'city' },
            { title: 'Action', render: (_, record) => <Button type="link" onClick={() => openSupplierModal(record)}>Edit</Button> }
          ]}
        />
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            title={<Text strong style={{ fontSize: 24, color: '#0f172a' }}>Staff Management</Text>}
            extra={<Button type="primary" onClick={() => openStaffModal()} style={buildPrimaryButtonStyle('#0f766e')}>Add Staff</Button>}
            bordered={false}
            style={sectionCardStyle}
            bodyStyle={sectionBodyStyle}
          >
            <Paragraph style={subtitleStyle}>
              Keep the people side tidy with a broader directory view for staff identity, contact details, type, and role.
            </Paragraph>
            <Table
              rowKey="staffId"
              loading={loading}
              dataSource={staff}
              pagination={false}
              scroll={tableScroll}
              columns={[
                { title: 'Staff ID', dataIndex: 'staffId' },
                { title: 'First Name', dataIndex: 'firstName' },
                { title: 'Last Name', dataIndex: 'lastName' },
                { title: 'Is Donor', render: (_, record) => renderLinkedDonor(record) },
                { title: 'Email', dataIndex: 'email' },
                { title: 'Phone Number', dataIndex: 'phoneNumber' },
                { title: 'Employment Type', dataIndex: 'staffType' },
                { title: 'Works At Our Supplier', render: (_, record) => formatYesNo((staffSupplierWorkMap.get(record.staffId) || []).length > 0) },
                { title: 'Supplier Name', render: (_, record) => renderStaffWorkSupplier(record) },
                { title: 'Role', dataIndex: 'role' },
                { title: 'Action', render: (_, record) => <Button type="link" onClick={() => openStaffModal(record)}>Edit</Button> }
              ]}
            />
          </Card>
        </Col>
        <Col xs={24}>
          <Card
            title={<Text strong style={{ fontSize: 24, color: '#0f172a' }}>Event Staff Management</Text>}
            extra={<Button onClick={() => openEventStaffModal()} style={buildGhostButtonStyle('#d97706', '#b45309')}>Add Event Staff</Button>}
            bordered={false}
            style={sectionCardStyle}
            bodyStyle={sectionBodyStyle}
          >
            <Paragraph style={subtitleStyle}>
              Pair staff with events, assign roles, and adjust hour loads in a dedicated coordination block.
            </Paragraph>
            <Table
              rowKey={(record) => `${record.eventId}-${record.staffId}`}
              loading={loading}
              dataSource={eventStaff}
              pagination={false}
              scroll={tableScroll}
              columns={[
                { title: 'Event ID', dataIndex: 'eventId' },
                { title: 'Staff ID', dataIndex: 'staffId' },
                { title: 'Role', dataIndex: 'role' },
                { title: 'Hours', dataIndex: 'hours' },
                { title: 'Action', render: (_, record) => <Button type="link" onClick={() => openEventStaffModal(record)}>Edit</Button> }
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Modal title={editingPayable ? 'Edit Payable' : 'Add Payable'} open={payableModalOpen} onCancel={() => setPayableModalOpen(false)} footer={null} destroyOnClose>
        <Form
          form={payableForm}
          layout="vertical"
          onFinish={(values) => saveEntity(
            () => editingPayable ? payableAPI.update({ ...editingPayable, ...values }) : payableAPI.create(values),
            editingPayable ? 'Payable updated successfully.' : 'Payable created successfully.',
            setPayableModalOpen
          )}
        >
          <Form.Item name="staffId" label="Staff ID"><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="supplierId" label="Supplier ID"><InputNumber min={1} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="amountDue" label="Amount Due" rules={[{ required: true, message: 'Please enter an amount.' }]}><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="dueDate" label="Due Date" rules={[{ required: true, message: 'Please choose a due date.' }]}><Input type="date" /></Form.Item>
          <Form.Item name="status" label="Status" rules={[{ required: true, message: 'Please select a status.' }]}>
            <Select options={[{ label: 'Pending', value: 'Pending' }, { label: 'Paid', value: 'Paid' }]} />
          </Form.Item>
          <Form.Item name="dateIssued" label="Date Issued" rules={[{ required: true, message: 'Please choose an issue date.' }]}><Input type="date" /></Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#0f766e')}>Save</Button>
            <Button onClick={() => setPayableModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>

      <Modal title={editingSupplier ? 'Edit Supplier' : 'Add Supplier'} open={supplierModalOpen} onCancel={() => setSupplierModalOpen(false)} footer={null} destroyOnClose>
        <Form
          form={supplierForm}
          layout="vertical"
          onFinish={(values) => saveEntity(
            () => editingSupplier ? supplierAPI.update({ ...editingSupplier, ...values }) : supplierAPI.create(values),
            editingSupplier ? 'Supplier updated successfully.' : 'Supplier created successfully.',
            setSupplierModalOpen
          )}
        >
          <Form.Item name="donorId" label="Donor ID Link">
            <Select
              allowClear
              options={donorOptions}
              placeholder="Select donor ID if this supplier is also a donor"
            />
          </Form.Item>
          <Form.Item name="supplierName" label="Supplier Name" rules={[{ required: true, message: 'Please enter a supplier name.' }]}><Input /></Form.Item>
          <Form.Item name="phoneNumber" label="Phone Number"><Input /></Form.Item>
          <Form.Item name="email" label="Email"><Input /></Form.Item>
          <Form.Item name="country" label="Country"><Input /></Form.Item>
          <Form.Item name="location" label="Location"><Input /></Form.Item>
          <Form.Item name="city" label="City"><Input /></Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#0f766e')}>Save</Button>
            <Button onClick={() => setSupplierModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>

      <Modal title={editingStaff ? 'Edit Staff' : 'Add Staff'} open={staffModalOpen} onCancel={() => setStaffModalOpen(false)} footer={null} destroyOnClose>
        <Form
          form={staffForm}
          layout="vertical"
          onFinish={handleStaffSubmit}
        >
          <Form.Item name="donorId" label="Donor ID Link">
            <Select
              allowClear
              options={donorOptions}
              placeholder="Select donor ID if this staff member is also a donor"
            />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}><Form.Item name="firstName" label="First Name" rules={[{ required: true, message: 'Please enter a first name.' }]}><Input /></Form.Item></Col>
            <Col span={12}><Form.Item name="lastName" label="Last Name" rules={[{ required: true, message: 'Please enter a last name.' }]}><Input /></Form.Item></Col>
          </Row>
          <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Please enter an email.' }]}><Input /></Form.Item>
          <Form.Item name="phoneNumber" label="Phone Number"><Input /></Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item name="staffType" label="Employment Type" rules={[{ required: true, message: 'Please choose employee or volunteer.' }]}>
                <Select options={[{ label: 'Employee', value: 'Employee' }, { label: 'Volunteer', value: 'Volunteer' }]} />
              </Form.Item>
            </Col>
            <Col span={12}><Form.Item name="role" label="Role"><Input /></Form.Item></Col>
          </Row>
          <Form.Item name="workSupplierId" label="Supplier Name">
            <Select
              allowClear
              options={supplierOptions}
              placeholder="Select the supplier this staff member works at, or leave empty for No"
            />
          </Form.Item>
          <Form.Item name="schedule" label="Schedule"><Input /></Form.Item>
          <Row gutter={12}>
            <Col span={12}><Form.Item name="birthDate" label="Birth Date"><Input type="date" /></Form.Item></Col>
            <Col span={12}><Form.Item name="gender" label="Gender"><Input /></Form.Item></Col>
          </Row>
          <Form.Item name="country" label="Country"><Input /></Form.Item>
          <Form.Item name="location" label="Location"><Input /></Form.Item>
          <Form.Item name="city" label="City"><Input /></Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#0f766e')}>Save</Button>
            <Button onClick={() => setStaffModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>

      <Modal title={editingEventStaff ? 'Edit Event Staff' : 'Add Event Staff'} open={eventStaffModalOpen} onCancel={() => setEventStaffModalOpen(false)} footer={null} destroyOnClose>
        <Form
          form={eventStaffForm}
          layout="vertical"
          onFinish={(values) => saveEntity(
            () => editingEventStaff ? eventStaffAPI.update({ ...editingEventStaff, ...values }) : eventStaffAPI.create(values),
            editingEventStaff ? 'Event staff updated successfully.' : 'Event staff created successfully.',
            setEventStaffModalOpen
          )}
        >
          <Form.Item name="eventId" label="Event ID" rules={[{ required: true, message: 'Please choose an event.' }]}>
            <Select options={events.map((item) => ({ label: `${item.eventName} (#${item.eventId})`, value: item.eventId }))} disabled={Boolean(editingEventStaff)} />
          </Form.Item>
          <Form.Item name="staffId" label="Staff ID" rules={[{ required: true, message: 'Please choose a staff member.' }]}>
            <Select options={staff.map((item) => ({ label: `${item.firstName} ${item.lastName} (#${item.staffId})`, value: item.staffId }))} disabled={Boolean(editingEventStaff)} />
          </Form.Item>
          <Form.Item name="role" label="Role" rules={[{ required: true, message: 'Please enter a role.' }]}><Input /></Form.Item>
          <Form.Item name="hours" label="Hours"><InputNumber min={0} style={{ width: '100%' }} /></Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading} style={buildPrimaryButtonStyle('#0f766e')}>Save</Button>
            <Button onClick={() => setEventStaffModalOpen(false)}>Cancel</Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
};

export default ManagerDashboard;
