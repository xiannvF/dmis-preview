import React, { useState } from 'react';
import { Button, Card, DatePicker, Form, Select, Space, Table, message } from 'antd';
import { ExportOutlined, SaveOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import {
  donorAPI,
  eventAPI,
  eventStaffAPI,
  feedbackAPI,
  inventoryAPI,
  payableAPI,
  receivableAPI,
  staffAPI,
  staffSupplierWorkAPI,
  supplierAPI,
  taxReceiptAPI
} from '../services/api';

const { RangePicker } = DatePicker;

const reportTypes = [
  { value: 'Donation Summary', label: 'Donation Summary Report' },
  { value: 'Donor Details', label: 'Donor Details Report' },
  { value: 'Inventory Ledger', label: 'Inventory Ledger Report' },
  { value: 'Inventory Alert', label: 'Inventory Alert Report' },
  { value: 'Receivables', label: 'Receivables Report' },
  { value: 'Payables', label: 'Payables Report' },
  { value: 'Tax Receipts', label: 'Tax Receipts Report' },
  { value: 'Event Execution', label: 'Event Execution Report' },
  { value: 'Staff Hours', label: 'Staff Hours Report' },
  { value: 'Feedback', label: 'Donor Feedback Report' }
];

const formatDate = (value) => (value ? dayjs(value).format('YYYY-MM-DD') : '');
const formatYesNo = (value) => (value ? 'Yes' : 'No');

const withinDateRange = (value, dateRange) => {
  if (!dateRange || !value) {
    return true;
  }

  const current = dayjs(value);
  return (
    current.isAfter(dateRange[0].startOf('day')) &&
    current.isBefore(dateRange[1].endOf('day'))
  ) || current.isSame(dateRange[0], 'day') || current.isSame(dateRange[1], 'day');
};

const Reports = () => {
  const [form] = Form.useForm();
  const [selectedReport, setSelectedReport] = useState('Donation Summary');
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);

  const buildDonationSummary = (receivables) => {
    const grouped = receivables.reduce((acc, item) => {
      const month = dayjs(item.dueDate).format('YYYY-MM');
      if (!acc[month]) {
        acc[month] = { id: month, month, amount: 0, count: 0 };
      }
      acc[month].amount += Number(item.amountDue || 0);
      acc[month].count += 1;
      return acc;
    }, {});

    return Object.values(grouped).sort((a, b) => a.month.localeCompare(b.month));
  };

  const buildDonorDetails = (donors, receivables) => {
    const donorLookup = new Map();
    donors.forEach((donor) => {
      donorLookup.set(donor.donorId, donor);
    });

    return donors.map((donor) => {
      const donorReceivables = receivables.filter((item) => item.donorId === donor.donorId);
      const spouse = donor.spouseDonorId ? donorLookup.get(donor.spouseDonorId) : null;
      return {
        id: donor.donorId,
        name: `${donor.firstName} ${donor.lastName}`,
        email: donor.email,
        married: formatYesNo(donor.married),
        spouseDonor: spouse ? `${spouse.firstName} ${spouse.lastName} (#${spouse.donorId})` : (donor.spouseDonorId ? `Donor #${donor.spouseDonorId}` : ''),
        hasChildren: formatYesNo(donor.hasChildren),
        donations: donorReceivables.length,
        totalAmount: donorReceivables.reduce((sum, item) => sum + Number(item.amountDue || 0), 0)
      };
    });
  };

  const buildInventoryLedger = (inventory, suppliers) => {
    return inventory.map((item) => {
      const supplier = suppliers.find((entry) => entry.supplierId === item.supplierId);
      return {
        id: item.inventoryId,
        item: item.itemName,
        quantity: item.quantityInStock,
        value: Number(item.quantityInStock || 0) * Number(item.unitValue || 0),
        supplier: supplier ? supplier.supplierName : `Supplier #${item.supplierId ?? ''}`
      };
    });
  };

  const buildInventoryAlert = (inventory) => {
    return inventory
      .filter((item) => Number(item.quantityInStock || 0) < 50)
      .map((item) => ({
        id: item.inventoryId,
        itemName: item.itemName,
        quantityInStock: item.quantityInStock,
        unitValue: item.unitValue
      }));
  };

  const buildEventExecution = (events, eventStaff) => {
    return events.map((event) => {
      const assignments = eventStaff.filter((item) => item.eventId === event.eventId);
      return {
        id: event.eventId,
        eventName: event.eventName,
        date: event.date,
        city: event.city,
        assignedStaff: assignments.length,
        totalHours: assignments.reduce((sum, item) => sum + Number(item.hours || 0), 0)
      };
    });
  };

  const buildStaffHours = (eventStaff, staff, staffSupplierWork, suppliers) => {
    const supplierLookup = new Map();
    suppliers.forEach((supplier) => {
      supplierLookup.set(supplier.supplierId, supplier);
    });

    const staffSupplierMap = new Map();
    staffSupplierWork.forEach((item) => {
      const list = staffSupplierMap.get(item.staffId) || [];
      list.push(item);
      staffSupplierMap.set(item.staffId, list);
    });

    return staff.map((member) => {
      const assignments = eventStaff.filter((item) => item.staffId === member.staffId);
      const matchedSupplier = (staffSupplierMap.get(member.staffId) || [])[0];
      const externalSupplierSummary = matchedSupplier
        ? (supplierLookup.get(matchedSupplier.supplierId)?.supplierName || `Supplier #${matchedSupplier.supplierId}`)
        : 'No';

      return {
        id: member.staffId,
        name: `${member.firstName} ${member.lastName}`,
        role: member.role,
        staffType: member.staffType,
        workSupplier: externalSupplierSummary,
        hours: assignments.reduce((sum, item) => sum + Number(item.hours || 0), 0),
        assignments: assignments.length
      };
    });
  };

  const getColumns = () => {
    const columnsMap = {
      'Donation Summary': [
        { title: 'Month', dataIndex: 'month' },
        { title: 'Amount (USD)', dataIndex: 'amount' },
        { title: 'Donation Count', dataIndex: 'count' }
      ],
      'Donor Details': [
        { title: 'Name', dataIndex: 'name' },
        { title: 'Email', dataIndex: 'email' },
        { title: 'Married', dataIndex: 'married' },
        { title: 'Spouse Donor', dataIndex: 'spouseDonor' },
        { title: 'Has Children', dataIndex: 'hasChildren' },
        { title: 'Donations', dataIndex: 'donations' },
        { title: 'Total Amount (USD)', dataIndex: 'totalAmount' }
      ],
      'Inventory Ledger': [
        { title: 'Item', dataIndex: 'item' },
        { title: 'Quantity', dataIndex: 'quantity' },
        { title: 'Value (USD)', dataIndex: 'value' },
        { title: 'Supplier', dataIndex: 'supplier' }
      ],
      'Inventory Alert': [
        { title: 'Item Name', dataIndex: 'itemName' },
        { title: 'Quantity In Stock', dataIndex: 'quantityInStock' },
        { title: 'Unit Value', dataIndex: 'unitValue' }
      ],
      Receivables: [
        { title: 'Receivable ID', dataIndex: 'receivableId' },
        { title: 'Donor ID', dataIndex: 'donorId' },
        { title: 'Amount Due', dataIndex: 'amountDue' },
        { title: 'Due Date', dataIndex: 'dueDate', render: formatDate },
        { title: 'Receivable Type', dataIndex: 'receivableType' }
      ],
      Payables: [
        { title: 'Payable ID', dataIndex: 'payableId' },
        { title: 'Staff ID', dataIndex: 'staffId' },
        { title: 'Supplier ID', dataIndex: 'supplierId' },
        { title: 'Amount Due', dataIndex: 'amountDue' },
        { title: 'Due Date', dataIndex: 'dueDate', render: formatDate },
        { title: 'Status', dataIndex: 'status' }
      ],
      'Tax Receipts': [
        { title: 'Receipt ID', dataIndex: 'receiptId' },
        { title: 'Receivable ID', dataIndex: 'receivableId' },
        { title: 'Issue Date', dataIndex: 'issueDate', render: formatDate }
      ],
      'Event Execution': [
        { title: 'Event Name', dataIndex: 'eventName' },
        { title: 'Date', dataIndex: 'date', render: formatDate },
        { title: 'City', dataIndex: 'city' },
        { title: 'Assigned Staff', dataIndex: 'assignedStaff' },
        { title: 'Total Hours', dataIndex: 'totalHours' }
      ],
      'Staff Hours': [
        { title: 'Name', dataIndex: 'name' },
        { title: 'Role', dataIndex: 'role' },
        { title: 'Staff Type', dataIndex: 'staffType' },
        { title: 'Works At Related Supplier', dataIndex: 'workSupplier' },
        { title: 'Assignments', dataIndex: 'assignments' },
        { title: 'Hours', dataIndex: 'hours' }
      ],
      Feedback: [
        { title: 'Feedback ID', dataIndex: 'feedbackId' },
        { title: 'Donor ID', dataIndex: 'donorId' },
        { title: 'Feedback Date', dataIndex: 'feedbackDate', render: formatDate },
        { title: 'Feedback Content', dataIndex: 'feedbackContent' }
      ]
    };

    return columnsMap[selectedReport] || [];
  };

  const handleGenerateReport = async () => {
    setLoading(true);

    try {
      const values = await form.validateFields();
      const dateRange = values.dateRange || null;

      let rows = [];
      switch (selectedReport) {
        case 'Donation Summary': {
          const receivables = (await receivableAPI.getAll()).filter((item) => withinDateRange(item.dueDate, dateRange));
          rows = buildDonationSummary(receivables);
          break;
        }
        case 'Donor Details': {
          const [donors, receivables] = await Promise.all([donorAPI.getAll(), receivableAPI.getAll()]);
          rows = buildDonorDetails(donors, receivables.filter((item) => withinDateRange(item.dueDate, dateRange)));
          break;
        }
        case 'Inventory Ledger': {
          const [inventory, suppliers] = await Promise.all([inventoryAPI.getAll(), supplierAPI.getAll()]);
          rows = buildInventoryLedger(inventory, suppliers);
          break;
        }
        case 'Inventory Alert': {
          const inventory = await inventoryAPI.getAll();
          rows = buildInventoryAlert(inventory);
          break;
        }
        case 'Receivables': {
          rows = (await receivableAPI.getAll()).filter((item) => withinDateRange(item.dueDate, dateRange));
          break;
        }
        case 'Payables': {
          rows = (await payableAPI.getAll()).filter((item) => withinDateRange(item.dueDate, dateRange));
          break;
        }
        case 'Tax Receipts': {
          rows = (await taxReceiptAPI.getAll()).filter((item) => withinDateRange(item.issueDate, dateRange));
          break;
        }
        case 'Event Execution': {
          const [events, eventStaff] = await Promise.all([eventAPI.getAll(), eventStaffAPI.getAll()]);
          rows = buildEventExecution(events.filter((item) => withinDateRange(item.date, dateRange)), eventStaff);
          break;
        }
        case 'Staff Hours': {
          const [eventStaff, staff, staffSupplierWork, suppliers] = await Promise.all([
            eventStaffAPI.getAll(),
            staffAPI.getAll(),
            staffSupplierWorkAPI.getAll(),
            supplierAPI.getAll()
          ]);
          rows = buildStaffHours(eventStaff, staff, staffSupplierWork, suppliers);
          break;
        }
        case 'Feedback': {
          rows = (await feedbackAPI.getAll()).filter((item) => withinDateRange(item.feedbackDate, dateRange));
          break;
        }
        default:
          rows = [];
      }

      setReportData(rows);
      message.success('Report generated successfully from database data.');
    } catch (error) {
      setReportData([]);
      message.error('Failed to generate report from the database.');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!reportData.length) {
      message.warning('No data to export');
      return;
    }

    const columns = getColumns();
    const headers = columns.map((col) => col.title);
    const rows = reportData.map((item) => columns.map((col) => {
      const value = item[col.dataIndex];
      return typeof col.render === 'function' ? col.render(value, item) : (value ?? '');
    }));
    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `report_${selectedReport.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    message.success('Report exported successfully.');
  };

  return (
    <div>
      <h1>Reports</h1>

      <Card title="Generate Report" style={{ marginBottom: 24 }}>
        <Form form={form} layout="vertical">
          <Form.Item label="Report Type">
            <Select value={selectedReport} onChange={setSelectedReport} style={{ width: 320 }}>
              {reportTypes.map((report) => (
                <Select.Option key={report.value} value={report.value}>
                  {report.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="dateRange" label="Date Range">
            <RangePicker style={{ width: 320 }} />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" onClick={handleGenerateReport} loading={loading}>
                Generate Report
              </Button>
              <Button icon={<SaveOutlined />} onClick={() => message.success('Report template saved successfully.')}>
                Save Template
              </Button>
              <Button icon={<ExportOutlined />} onClick={handleExport}>
                Export CSV
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      <Card title={`${selectedReport} Report`}>
        <Table
          dataSource={reportData}
          columns={getColumns()}
          rowKey={(record) => record.id ?? record.receivableId ?? record.payableId ?? record.receiptId ?? record.feedbackId ?? JSON.stringify(record)}
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default Reports;
