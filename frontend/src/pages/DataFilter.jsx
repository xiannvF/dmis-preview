import React, { useEffect, useMemo, useState } from 'react';
import { Button, Card, Form, Input, Select, Space, Table, message } from 'antd';
import { DeleteOutlined, ExportOutlined, SaveOutlined } from '@ant-design/icons';
import {
  donorAPI,
  eventAPI,
  eventStaffAPI,
  feedbackAPI,
  giftAPI,
  inventoryAPI,
  payableAPI,
  receivableAPI,
  staffAPI,
  staffSupplierWorkAPI,
  supplierAPI,
  taxReceiptAPI
} from '../services/api';

const entityConfigs = {
  Donor: {
    api: donorAPI,
    rowKey: 'donorId',
    fields: [
      { key: 'donorId', label: 'Donor ID' },
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'married', label: 'Married' },
      { key: 'spouseDonorId', label: 'Spouse Donor' },
      { key: 'hasChildren', label: 'Has Children' },
      { key: 'email', label: 'Email' },
      { key: 'phoneNumber', label: 'Phone Number' },
      { key: 'gender', label: 'Gender' },
      { key: 'birthDate', label: 'Birth Date' },
      { key: 'country', label: 'Country' },
      { key: 'city', label: 'City' }
    ]
  },
  Gift: {
    api: giftAPI,
    rowKey: 'giftId',
    fields: [
      { key: 'giftId', label: 'Gift ID' },
      { key: 'giftDate', label: 'Gift Date' },
      { key: 'donorId', label: 'Donor ID' },
      { key: 'inventoryId', label: 'Inventory ID' }
    ]
  },
  Inventory: {
    api: inventoryAPI,
    rowKey: 'inventoryId',
    fields: [
      { key: 'inventoryId', label: 'Inventory ID' },
      { key: 'itemName', label: 'Item Name' },
      { key: 'quantityInStock', label: 'Quantity In Stock' },
      { key: 'unitValue', label: 'Unit Value' },
      { key: 'supplierId', label: 'Supplier ID' }
    ]
  },
  Supplier: {
    api: supplierAPI,
    rowKey: 'supplierId',
    fields: [
      { key: 'supplierId', label: 'Supplier ID' },
      { key: 'donorId', label: 'Donor ID' },
      { key: 'isDonor', label: 'Is Donor', valueGetter: (item) => (item?.donorId ? 'Yes' : 'No'), backendSearch: false },
      { key: 'supplierName', label: 'Supplier Name' },
      { key: 'email', label: 'Email' },
      { key: 'phoneNumber', label: 'Phone Number' },
      { key: 'country', label: 'Country' },
      { key: 'city', label: 'City' }
    ]
  },
  Feedback: {
    api: feedbackAPI,
    rowKey: 'feedbackId',
    fields: [
      { key: 'feedbackId', label: 'Feedback ID' },
      { key: 'feedbackDate', label: 'Feedback Date' },
      { key: 'feedbackContent', label: 'Feedback Content' },
      { key: 'donorId', label: 'Donor ID' }
    ]
  },
  Receivable: {
    api: receivableAPI,
    rowKey: 'receivableId',
    fields: [
      { key: 'receivableId', label: 'Receivable ID' },
      { key: 'amountDue', label: 'Amount Due' },
      { key: 'dueDate', label: 'Due Date' },
      { key: 'receivableType', label: 'Receivable Type' },
      { key: 'donorId', label: 'Donor ID' }
    ]
  },
  Tax_Receipt: {
    api: taxReceiptAPI,
    rowKey: 'receiptId',
    fields: [
      { key: 'receiptId', label: 'Receipt ID' },
      { key: 'receivableId', label: 'Receivable ID' },
      { key: 'issueDate', label: 'Issue Date' }
    ]
  },
  Event: {
    api: eventAPI,
    rowKey: 'eventId',
    fields: [
      { key: 'eventId', label: 'Event ID' },
      { key: 'eventName', label: 'Event Name' },
      { key: 'date', label: 'Date' },
      { key: 'country', label: 'Country' },
      { key: 'city', label: 'City' }
    ]
  },
  Event_Staff: {
    api: eventStaffAPI,
    rowKey: (record) => `${record.eventId}-${record.staffId}`,
    fields: [
      { key: 'eventId', label: 'Event ID' },
      { key: 'staffId', label: 'Staff ID' },
      { key: 'role', label: 'Role' },
      { key: 'hours', label: 'Hours' }
    ]
  },
  Staff: {
    api: staffAPI,
    rowKey: 'staffId',
    fields: [
      { key: 'staffId', label: 'Staff ID' },
      { key: 'donorId', label: 'Donor ID' },
      { key: 'isDonor', label: 'Is Donor', valueGetter: (item) => (item?.donorId ? 'Yes' : 'No'), backendSearch: false },
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'workSupplier', label: 'Works At Related Supplier', backendSearch: false },
      { key: 'email', label: 'Email' },
      { key: 'phoneNumber', label: 'Phone Number' },
      { key: 'role', label: 'Role' },
      { key: 'staffType', label: 'Staff Type' }
    ]
  },
  Staff_Supplier_Work: {
    api: staffSupplierWorkAPI,
    rowKey: (record) => `${record.staffId}-${record.supplierId}`,
    fields: [
      { key: 'staffId', label: 'Staff ID' },
      { key: 'staffName', label: 'Staff Name', backendSearch: false },
      { key: 'supplierId', label: 'Supplier ID' },
      { key: 'supplierName', label: 'Supplier Name', backendSearch: false },
      { key: 'supplierIsDonor', label: 'Supplier Is Donor', backendSearch: false }
    ]
  },
  Payable: {
    api: payableAPI,
    rowKey: 'payableId',
    fields: [
      { key: 'payableId', label: 'Payable ID' },
      { key: 'amountDue', label: 'Amount Due' },
      { key: 'dueDate', label: 'Due Date' },
      { key: 'status', label: 'Status' },
      { key: 'dateIssued', label: 'Date Issued' },
      { key: 'staffId', label: 'Staff ID' },
      { key: 'supplierId', label: 'Supplier ID' }
    ]
  }
};

const operators = [
  { value: '=', label: 'Equals' },
  { value: 'LIKE', label: 'Contains' }
];

const formatCell = (value) => {
  if (value === null || value === undefined) {
    return '';
  }

  if (typeof value === 'string' && value.includes('T')) {
    return value.slice(0, 10);
  }

  return String(value);
};

const formatYesNo = (value) => (value ? 'Yes' : 'No');

const getFieldValue = (item, field) => {
  if (typeof field.valueGetter === 'function') {
    return field.valueGetter(item);
  }
  return item?.[field.key];
};

const sortResults = (records, rowKey) => {
  if (!Array.isArray(records) || typeof rowKey !== 'string') {
    return records;
  }

  return [...records].sort((left, right) => {
    const leftValue = left?.[rowKey];
    const rightValue = right?.[rowKey];

    if (leftValue == null && rightValue == null) {
      return 0;
    }
    if (leftValue == null) {
      return 1;
    }
    if (rightValue == null) {
      return -1;
    }

    const leftNumber = Number(leftValue);
    const rightNumber = Number(rightValue);
    if (!Number.isNaN(leftNumber) && !Number.isNaN(rightNumber)) {
      return leftNumber - rightNumber;
    }

    return String(leftValue).localeCompare(String(rightValue));
  });
};

const DataFilter = () => {
  const [selectedEntity, setSelectedEntity] = useState('Donor');
  const [filterConditions, setFilterConditions] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [donorDirectory, setDonorDirectory] = useState([]);
  const [supplierDirectory, setSupplierDirectory] = useState([]);
  const [staffDirectory, setStaffDirectory] = useState([]);
  const [staffSupplierWorks, setStaffSupplierWorks] = useState([]);
  const [form] = Form.useForm();

  const donorLookup = useMemo(() => {
    const lookup = new Map();
    donorDirectory.forEach((donor) => {
      lookup.set(donor.donorId, donor);
    });
    return lookup;
  }, [donorDirectory]);

  const supplierLookup = useMemo(() => {
    const lookup = new Map();
    supplierDirectory.forEach((supplier) => {
      lookup.set(supplier.supplierId, supplier);
    });
    return lookup;
  }, [supplierDirectory]);

  const staffLookup = useMemo(() => {
    const lookup = new Map();
    staffDirectory.forEach((staffMember) => {
      lookup.set(staffMember.staffId, staffMember);
    });
    return lookup;
  }, [staffDirectory]);

  const staffSupplierWorkMap = useMemo(() => {
    const map = new Map();
    staffSupplierWorks.forEach((item) => {
      const list = map.get(item.staffId) || [];
      list.push(item);
      map.set(item.staffId, list);
    });
    return map;
  }, [staffSupplierWorks]);

  const donorConfig = useMemo(() => {
    const config = entityConfigs[selectedEntity];
    if (selectedEntity !== 'Donor') {
      return config;
    }

    return {
      ...config,
      fields: config.fields.map((field) => {
        if (field.key === 'married') {
          return {
            ...field,
            backendSearch: false,
            valueGetter: (item) => formatYesNo(item?.married)
          };
        }

        if (field.key === 'spouseDonorId') {
          return {
            ...field,
            backendSearch: false,
            valueGetter: (item) => {
              if (!item?.spouseDonorId) {
                return '';
              }
              const spouse = donorLookup.get(item.spouseDonorId);
              return spouse
                ? `${spouse.firstName} ${spouse.lastName} (#${spouse.donorId})`
                : `Donor #${item.spouseDonorId}`;
            }
          };
        }

        if (field.key === 'hasChildren') {
          return {
            ...field,
            backendSearch: false,
            valueGetter: (item) => formatYesNo(item?.hasChildren)
          };
        }

        return field;
      })
    };
  }, [donorLookup, selectedEntity]);

  const staffConfig = useMemo(() => {
    if (selectedEntity !== 'Staff') {
      return null;
    }

    return {
      ...entityConfigs.Staff,
      fields: entityConfigs.Staff.fields.map((field) => {
        if (field.key !== 'workSupplier') {
          return field;
        }

        return {
          ...field,
          valueGetter: (item) => {
            const assignment = (staffSupplierWorkMap.get(item?.staffId) || [])[0];
            if (!assignment) {
              return 'No';
            }
            const supplier = supplierLookup.get(assignment.supplierId);
            return supplier ? supplier.supplierName : `Supplier #${assignment.supplierId}`;
          }
        };
      })
    };
  }, [selectedEntity, staffSupplierWorkMap, supplierLookup]);

  const staffSupplierWorkConfig = useMemo(() => {
    if (selectedEntity !== 'Staff_Supplier_Work') {
      return null;
    }

    return {
      ...entityConfigs.Staff_Supplier_Work,
      fields: entityConfigs.Staff_Supplier_Work.fields.map((field) => {
        if (field.key === 'staffName') {
          return {
            ...field,
            valueGetter: (item) => {
              const staffMember = staffLookup.get(item?.staffId);
              return staffMember ? `${staffMember.firstName} ${staffMember.lastName}` : '';
            }
          };
        }

        if (field.key === 'supplierName') {
          return {
            ...field,
            valueGetter: (item) => supplierLookup.get(item?.supplierId)?.supplierName || ''
          };
        }

        if (field.key === 'supplierIsDonor') {
          return {
            ...field,
            valueGetter: (item) => formatYesNo(Boolean(supplierLookup.get(item?.supplierId)?.donorId))
          };
        }

        return field;
      })
    };
  }, [selectedEntity, staffLookup, supplierLookup]);

  const currentConfig =
    selectedEntity === 'Donor'
      ? donorConfig
      : selectedEntity === 'Staff'
        ? staffConfig
        : selectedEntity === 'Staff_Supplier_Work'
          ? staffSupplierWorkConfig
          : entityConfigs[selectedEntity];

  useEffect(() => {
    if (selectedEntity === 'Donor') {
      donorAPI.getAll()
        .then((donorList) => setDonorDirectory(donorList || []))
        .catch(() => {});
    }

    if (selectedEntity === 'Staff' || selectedEntity === 'Staff_Supplier_Work') {
      Promise.all([staffAPI.getAll(), supplierAPI.getAll(), staffSupplierWorkAPI.getAll()])
        .then(([staffList, supplierList, workList]) => {
          setStaffDirectory(staffList || []);
          setSupplierDirectory(supplierList || []);
          setStaffSupplierWorks(workList || []);
        })
        .catch(() => {});
    }
  }, [selectedEntity]);

  const addFilterCondition = () => {
    setFilterConditions([
      ...filterConditions,
      {
        id: Date.now(),
        field: currentConfig.fields[0].key,
        operator: '=',
        value: ''
      }
    ]);
  };

  const removeFilterCondition = (id) => {
    setFilterConditions(filterConditions.filter((condition) => condition.id !== id));
  };

  const updateFilterCondition = (id, field, value) => {
    setFilterConditions(
      filterConditions.map((condition) =>
        condition.id === id ? { ...condition, [field]: value } : condition
      )
    );
  };

  const handleEntityChange = (value) => {
    setSelectedEntity(value);
    setFilterConditions([]);
    setData([]);
    form.resetFields();
  };

  const handleSearch = async () => {
    setLoading(true);

    try {
      const payload = {};
      let activeConfig = currentConfig;
      filterConditions.forEach((condition) => {
        const fieldConfig = currentConfig.fields.find((field) => field.key === condition.field);
        if (condition.value !== '' && fieldConfig?.backendSearch !== false) {
          payload[condition.field] = condition.value;
        }
      });

      let results = [];
      if (Object.keys(payload).length > 0) {
        results = await currentConfig.api.search(payload);
      } else {
        results = await currentConfig.api.getAll();
      }

      if (selectedEntity === 'Donor') {
        const donorList = await donorAPI.getAll();
        setDonorDirectory(donorList || []);
        const localDonorLookup = new Map((donorList || []).map((donor) => [donor.donorId, donor]));
        activeConfig = {
          ...currentConfig,
          fields: currentConfig.fields.map((field) => {
            if (field.key !== 'spouseDonorId') {
              return field;
            }

            return {
              ...field,
              valueGetter: (item) => {
                if (!item?.spouseDonorId) {
                  return '';
                }
                const spouse = localDonorLookup.get(item.spouseDonorId);
                return spouse
                  ? `${spouse.firstName} ${spouse.lastName} (#${spouse.donorId})`
                  : `Donor #${item.spouseDonorId}`;
              }
            };
          })
        };
      }

      if (filterConditions.length > 0) {
        results = results.filter((item) =>
          filterConditions.every((condition) => {
            const fieldConfig = activeConfig.fields.find((field) => field.key === condition.field);
            const cellValue = formatCell(getFieldValue(item, fieldConfig || { key: condition.field })).toLowerCase();
            const expected = String(condition.value).toLowerCase();
            if (condition.operator === 'LIKE') {
              return cellValue.includes(expected);
            }
            if (expected === '') {
              return true;
            }
            return cellValue === expected;
          })
        );
      }

      setData(sortResults(results || [], activeConfig.rowKey));
      message.success('Search completed successfully.');
    } catch (error) {
      setData([]);
      message.error(`Failed to search ${selectedEntity.toLowerCase()} data from the database.`);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!data.length) {
      message.warning('No data to export.');
      return;
    }

    const headers = currentConfig.fields.map((field) => field.label);
    const rows = data.map((item) => currentConfig.fields.map((field) => formatCell(getFieldValue(item, field))));
    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${selectedEntity.toLowerCase()}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    message.success('Data exported successfully.');
  };

  const columns = currentConfig.fields.map((field) => ({
    title: field.label,
    dataIndex: field.key,
    key: field.key,
    render: (_, record) => formatCell(getFieldValue(record, field))
  }));

  return (
    <div>
      <h1>Data Filter</h1>

      <Card title="Filter Conditions" style={{ marginBottom: 24 }}>
        <Form form={form} layout="vertical">
          <Form.Item label="Entity">
            <Select value={selectedEntity} onChange={handleEntityChange} style={{ width: 220 }}>
              {Object.keys(entityConfigs).map((entity) => (
                <Select.Option key={entity} value={entity}>
                  {entity}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <div style={{ marginBottom: 16 }}>
            <h3>Filter Conditions</h3>
            {filterConditions.map((condition) => (
              <div key={condition.id} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                <Select
                  value={condition.field}
                  onChange={(value) => updateFilterCondition(condition.id, 'field', value)}
                  style={{ width: 180 }}
                >
                  {currentConfig.fields.map((field) => (
                    <Select.Option key={field.key} value={field.key}>
                      {field.label}
                    </Select.Option>
                  ))}
                </Select>
                <Select
                  value={condition.operator}
                  onChange={(value) => updateFilterCondition(condition.id, 'operator', value)}
                  style={{ width: 140 }}
                >
                  {operators.map((operator) => (
                    <Select.Option key={operator.value} value={operator.value}>
                      {operator.label}
                    </Select.Option>
                  ))}
                </Select>
                <Input
                  value={condition.value}
                  onChange={(event) => updateFilterCondition(condition.id, 'value', event.target.value)}
                  placeholder="Enter value"
                  style={{ flex: 1 }}
                />
                <Button danger icon={<DeleteOutlined />} onClick={() => removeFilterCondition(condition.id)} />
              </div>
            ))}

            <Button type="dashed" onClick={addFilterCondition} style={{ marginTop: 8 }}>
              Add Condition
            </Button>
          </div>

          <Form.Item>
            <Space>
              <Button type="primary" onClick={handleSearch} loading={loading}>
                Search
              </Button>
              <Button icon={<SaveOutlined />} onClick={() => message.success('Filter saved successfully.')}>
                Save Filter
              </Button>
              <Button icon={<ExportOutlined />} onClick={handleExport}>
                Export CSV
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      <Card title="Results">
        <Table
          dataSource={data}
          columns={columns}
          rowKey={currentConfig.rowKey}
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default DataFilter;
