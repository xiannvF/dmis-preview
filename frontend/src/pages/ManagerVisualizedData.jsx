import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  Card,
  Col,
  Empty,
  Row,
  Select,
  Segmented,
  Space,
  Spin,
  Statistic,
  Tag,
  Typography,
  message
} from 'antd';
import {
  EnvironmentOutlined,
  FileExcelOutlined,
  FileImageOutlined,
  FilePdfOutlined,
  FilterOutlined,
  FundOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import ReactECharts from 'echarts-for-react';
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
  supplierAPI,
  taxReceiptAPI
} from '../services/api';

const { Title, Paragraph, Text } = Typography;

const palette = ['#0f766e', '#1d4ed8', '#f59e0b', '#dc2626', '#7c3aed', '#0891b2', '#16a34a', '#ea580c'];
const neutralGridColor = '#e2e8f0';
const emptyChartOption = { series: [{ type: 'bar', data: [] }] };

const pageStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 24
};

const heroStyle = {
  borderRadius: 32,
  overflow: 'hidden',
  background:
    'radial-gradient(circle at top left, rgba(16,185,129,0.22), transparent 28%), radial-gradient(circle at top right, rgba(59,130,246,0.22), transparent 24%), linear-gradient(135deg, #0f172a 0%, #12324d 46%, #14532d 100%)',
  boxShadow: '0 28px 60px rgba(15, 23, 42, 0.24)'
};

const sectionCardStyle = {
  borderRadius: 28,
  border: '1px solid rgba(15, 23, 42, 0.08)',
  boxShadow: '0 18px 42px rgba(15, 23, 42, 0.08)'
};

const chartCardStyle = {
  borderRadius: 24,
  border: '1px solid rgba(15, 23, 42, 0.08)',
  boxShadow: '0 14px 36px rgba(15, 23, 42, 0.06)',
  height: '100%'
};

const cardBodyStyle = { padding: 24 };
const heroBodyStyle = { padding: 32 };

const safeNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const normalizeText = (value) => (value ? String(value).trim() : '');
const getGenderLabel = (value) => {
  const normalized = normalizeText(value).toLowerCase();
  if (normalized === 'male' || normalized === 'm') {
    return 'Male';
  }
  if (normalized === 'female' || normalized === 'f') {
    return 'Female';
  }
  return 'Unknown';
};

const getFullName = (record) => `${normalizeText(record?.firstName)} ${normalizeText(record?.lastName)}`.trim() || 'Unknown';

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(safeNumber(value));

const formatCompactNumber = (value) => {
  const numeric = safeNumber(value);
  if (Math.abs(numeric) >= 1000000) {
    return `${(numeric / 1000000).toFixed(1)}M`;
  }
  if (Math.abs(numeric) >= 1000) {
    return `${(numeric / 1000).toFixed(1)}K`;
  }
  return `${numeric}`;
};

const truncateLabel = (value, max = 16) => {
  const text = normalizeText(value);
  if (text.length <= max) {
    return text;
  }
  return `${text.slice(0, Math.max(4, max - 1))}…`;
};

const groupEventStaffRole = (value) => {
  const normalized = normalizeText(value).toLowerCase();
  if (!normalized) {
    return 'Other';
  }
  if (normalized.includes('program') || normalized.includes('host')) {
    return 'Program';
  }
  if (normalized.includes('volunteer')) {
    return 'Volunteer';
  }
  if (normalized.includes('logistics') || normalized.includes('transport') || normalized.includes('procurement') || normalized.includes('inventory')) {
    return 'Logistics';
  }
  if (normalized.includes('outreach') || normalized.includes('community') || normalized.includes('guest')) {
    return 'Outreach';
  }
  if (normalized.includes('finance') || normalized.includes('records') || normalized.includes('data') || normalized.includes('registration')) {
    return 'Operations';
  }
  if (normalized.includes('medical') || normalized.includes('support') || normalized.includes('quality') || normalized.includes('desk')) {
    return 'Support';
  }
  return 'Other';
};

const getCategoryAxisStyle = (labels, preferredMax = 16) => {
  const longest = labels.reduce((max, item) => Math.max(max, normalizeText(item).length), 0);
  const rotate = labels.length > 12 || longest > preferredMax + 10 ? 28 : labels.length > 8 || longest > preferredMax + 4 ? 18 : 0;
  const axisMax = labels.length > 10 ? Math.max(10, preferredMax - 2) : preferredMax;
  return {
    longest,
    rotate,
    formatter: (value) => truncateLabel(value, axisMax),
    interval: 0,
    hideOverlap: false,
    showMinLabel: true,
    showMaxLabel: true
  };
};

const getHorizontalGridLeft = (labels) => {
  const longest = labels.reduce((max, item) => Math.max(max, normalizeText(item).length), 0);
  return Math.min(188, Math.max(96, 24 + longest * 3.1));
};

const getHorizontalLabelWidth = (labels) => {
  const longest = labels.reduce((max, item) => Math.max(max, normalizeText(item).length), 0);
  return Math.min(164, Math.max(82, longest * 5.8));
};

const getBottomGridSpacing = (labels, preferredMax = 16) => {
  const longest = labels.reduce((max, item) => Math.max(max, normalizeText(item).length), 0);
  if (longest <= preferredMax && labels.length <= 6) {
    return 56;
  }
  if (longest <= preferredMax + 6 && labels.length <= 8) {
    return 82;
  }
  return 108;
};

const buildAxisTooltipFormatter = (formatter) => (params) => {
  const first = params?.[0];
  if (!first) {
    return '';
  }
  const heading = normalizeText(first.axisValueLabel || first.axisValue || first.name);
  const lines = params.map((item) => {
    const rawValue = Array.isArray(item.value) ? item.value[item.value.length - 1] : item.value;
    const value = formatter ? formatter(rawValue) : rawValue;
    return `${item.marker}${normalizeText(item.seriesName) ? `${item.seriesName}: ` : ''}${value}`;
  });
  return [heading, ...lines].join('<br/>');
};

const downloadBlob = (content, fileName, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};

const getDateBucket = (value, granularity) => {
  const date = dayjs(value);
  if (!date.isValid()) {
    return null;
  }
  if (granularity === 'day') {
    return date.format('YYYY-MM-DD');
  }
  if (granularity === 'quarter') {
    return `${date.year()}-Q${Math.floor(date.month() / 3) + 1}`;
  }
  if (granularity === 'year') {
    return date.format('YYYY');
  }
  return date.format('YYYY-MM');
};

const sortBucketKeys = (keys, granularity) =>
  [...keys].sort((left, right) => {
    if (granularity === 'quarter') {
      const [leftYear, leftQuarter] = left.split('-Q');
      const [rightYear, rightQuarter] = right.split('-Q');
      return Number(leftYear) - Number(rightYear) || Number(leftQuarter) - Number(rightQuarter);
    }
    return left.localeCompare(right);
  });

const aggregateCounts = (items, getter) => {
  const map = new Map();
  items.forEach((item) => {
    const key = normalizeText(getter(item));
    if (!key) {
      return;
    }
    map.set(key, (map.get(key) || 0) + 1);
  });
  return [...map.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((left, right) => right.value - left.value);
};

const aggregateTimeline = (items, dateGetter, granularity, valueGetter = () => 1) => {
  const map = new Map();
  items.forEach((item) => {
    const bucket = getDateBucket(dateGetter(item), granularity);
    if (!bucket) {
      return;
    }
    map.set(bucket, (map.get(bucket) || 0) + safeNumber(valueGetter(item)));
  });
  return sortBucketKeys(map.keys(), granularity).map((bucket) => ({ label: bucket, value: map.get(bucket) || 0 }));
};

const getAge = (birthDate) => {
  const date = dayjs(birthDate);
  if (!date.isValid()) {
    return null;
  }
  const age = dayjs().diff(date, 'year');
  return age >= 0 ? age : null;
};

const getAgeBucket = (birthDate) => {
  const age = getAge(birthDate);
  if (age === null) {
    return 'Unknown';
  }
  if (age <= 30) {
    return '18-30';
  }
  if (age <= 50) {
    return '31-50';
  }
  if (age <= 70) {
    return '51-70';
  }
  return '70+';
};

const getDonationAmountBucket = (amount) => {
  if (amount <= 1000) {
    return '0-1000';
  }
  if (amount <= 5000) {
    return '1001-5000';
  }
  if (amount <= 10000) {
    return '5001-10000';
  }
  return '10000+';
};

const getDonationFrequencyBucket = (count) => {
  if (count <= 1) {
    return '1 time';
  }
  if (count <= 5) {
    return '2-5 times';
  }
  if (count <= 10) {
    return '6-10 times';
  }
  return '10+ times';
};

const getDerivedDonorType = (giftCount, amount) => {
  if (giftCount >= 10 || amount >= 10000) {
    return 'Major donor';
  }
  if (giftCount >= 6) {
    return 'Loyal donor';
  }
  if (giftCount >= 2) {
    return 'Repeat donor';
  }
  return 'One-time donor';
};

const isWithinRange = (value, range) => {
  if (range === 'all') {
    return true;
  }
  const date = dayjs(value);
  if (!date.isValid()) {
    return false;
  }
  const today = dayjs();
  if (range === 'day') {
    return date.isAfter(today.subtract(1, 'day')) || date.isSame(today.subtract(1, 'day'), 'day');
  }
  if (range === 'month') {
    return date.isAfter(today.subtract(1, 'month')) || date.isSame(today.subtract(1, 'month'), 'day');
  }
  if (range === 'quarter') {
    return date.isAfter(today.subtract(3, 'month')) || date.isSame(today.subtract(3, 'month'), 'day');
  }
  if (range === 'year') {
    return date.isAfter(today.subtract(1, 'year')) || date.isSame(today.subtract(1, 'year'), 'day');
  }
  return true;
};

const buildPieOption = (data, colors = palette) => ({
  color: colors,
  tooltip: { trigger: 'item' },
  legend: { bottom: 0, type: 'scroll', textStyle: { color: '#334155' } },
  series: [
    {
      type: 'pie',
      radius: ['42%', '72%'],
      center: ['50%', '44%'],
      avoidLabelOverlap: true,
      itemStyle: {
        borderColor: '#fff',
        borderWidth: 3,
        borderRadius: 14
      },
      label: { show: false },
      labelLine: { show: false },
      data
    }
  ]
});

const buildBarOption = (data, color, formatter, config = {}) => {
  const labels = data.map((item) => item.name);
  const axisStyle = getCategoryAxisStyle(labels, config.preferredLabelMax || 16);
  const showLabel = config.forceLabels ?? (data.length <= 6);
  const bottomSpacing = getBottomGridSpacing(labels, config.preferredLabelMax || 16);

  return ({
  color: [color],
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    valueFormatter: formatter,
    formatter: buildAxisTooltipFormatter(formatter)
  },
  grid: { left: 68, right: 36, top: 28, bottom: axisStyle.rotate ? bottomSpacing : Math.max(60, bottomSpacing - 16), containLabel: true },
  xAxis: {
    type: 'category',
    data: labels,
    boundaryGap: true,
    axisLine: { lineStyle: { color: '#cbd5e1' } },
    axisLabel: {
      ...axisStyle,
      width: Math.min(104, Math.max(56, axisStyle.longest * 6)),
      overflow: 'truncate',
      margin: 16
    },
    axisTick: { alignWithLabel: true }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      formatter: (value) => (formatter ? formatCompactNumber(value) : value),
      showMinLabel: true,
      showMaxLabel: true
    },
    splitLine: { lineStyle: { color: neutralGridColor } }
  },
  series: [
    {
      type: 'bar',
      data: data.map((item) => item.value),
      barMaxWidth: config.barMaxWidth || 36,
      itemStyle: { color, borderRadius: [12, 12, 0, 0] },
      label: {
        show: showLabel,
        position: 'top',
        formatter: (params) => (formatter ? formatter(params.value) : params.value)
      }
    }
  ]
});
};

const buildLineOption = (data, color, formatter) => {
  const labels = data.map((item) => item.label);
  const axisStyle = getCategoryAxisStyle(labels, 12);
  const bottomSpacing = getBottomGridSpacing(labels, 12);

  return ({
  color: [color],
  tooltip: { trigger: 'axis', valueFormatter: formatter, formatter: buildAxisTooltipFormatter(formatter) },
  grid: { left: 68, right: 36, top: 28, bottom: axisStyle.rotate ? bottomSpacing : Math.max(56, bottomSpacing - 18), containLabel: true },
  xAxis: {
    type: 'category',
    data: labels,
    boundaryGap: true,
    axisLine: { lineStyle: { color: '#cbd5e1' } },
    axisLabel: {
      ...axisStyle,
      width: Math.min(96, Math.max(54, axisStyle.longest * 5.6)),
      overflow: 'truncate',
      margin: 16
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      formatter: (value) => (formatter ? formatCompactNumber(value) : value),
      showMinLabel: true,
      showMaxLabel: true
    },
    splitLine: { lineStyle: { color: neutralGridColor } }
  },
  series: [
    {
      type: 'line',
      smooth: true,
      symbolSize: 10,
      data: data.map((item) => item.value),
      lineStyle: { width: 4 },
      areaStyle: { color: `${color}22` }
    }
  ]
});
};

const buildHorizontalBarOption = (data, color, formatter, config = {}) => {
  const labels = data.map((item) => item.name);
  const gridLeft = getHorizontalGridLeft(labels);
  const labelWidth = getHorizontalLabelWidth(labels);
  const showLabel = config.forceLabels ?? true;
  const maxChars = Math.max(10, Math.floor(labelWidth / 8));

  return ({
  color: [color],
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: formatter, formatter: buildAxisTooltipFormatter(formatter) },
  grid: { left: gridLeft, right: 34, top: 24, bottom: 20, containLabel: false },
  xAxis: {
    type: 'value',
    axisLabel: {
      formatter: (value) => (formatter ? formatCompactNumber(value) : value),
      showMinLabel: true,
      showMaxLabel: true,
      hideOverlap: false,
      margin: 12
    },
    splitLine: { lineStyle: { color: neutralGridColor } }
  },
  yAxis: {
    type: 'category',
    data: labels,
    axisLabel: {
      width: labelWidth,
      overflow: 'truncate',
      formatter: (value) => truncateLabel(value, maxChars),
      margin: 8,
      showMinLabel: true,
      showMaxLabel: true
    },
    axisTick: { alignWithLabel: true }
  },
  series: [
    {
      type: 'bar',
      data: data.map((item) => item.value),
      barMaxWidth: config.barMaxWidth || 22,
      itemStyle: { color, borderRadius: [0, 12, 12, 0] },
      label: {
        show: showLabel,
        position: 'right',
        formatter: (params) => (formatter ? formatter(params.value) : params.value)
      }
    }
  ]
});
};

const buildStackedBarOption = (categories, series, config = {}) => {
  const axisStyle = getCategoryAxisStyle(categories, config.preferredLabelMax || 14);
  const bottomSpacing = getBottomGridSpacing(categories, config.preferredLabelMax || 14);

  return ({
  color: palette,
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: buildAxisTooltipFormatter() },
  legend: { top: 0, type: 'scroll', textStyle: { color: '#334155' } },
  grid: { left: 60, right: 36, top: 88, bottom: axisStyle.rotate ? bottomSpacing : Math.max(60, bottomSpacing - 16), containLabel: true },
  xAxis: {
    type: 'category',
    data: categories,
    axisLabel: {
      ...axisStyle,
      width: Math.min(104, Math.max(54, axisStyle.longest * 6)),
      overflow: 'truncate',
      margin: 16
    },
    axisTick: { alignWithLabel: true }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      showMinLabel: true,
      showMaxLabel: true
    },
    splitLine: { lineStyle: { color: neutralGridColor } }
  },
  series: series.map((item) => ({
    ...item,
    label: { show: false }
  }))
});
};

const ManagerVisualizedData = () => {
  const chartRefs = useRef({});
  const [loading, setLoading] = useState(false);
  const [granularity, setGranularity] = useState('month');
  const [timeRange, setTimeRange] = useState('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [donorTypeFilter, setDonorTypeFilter] = useState('all');
  const [donors, setDonors] = useState([]);
  const [gifts, setGifts] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [receivables, setReceivables] = useState([]);
  const [payables, setPayables] = useState([]);
  const [events, setEvents] = useState([]);
  const [eventStaff, setEventStaff] = useState([]);
  const [staff, setStaff] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [taxReceipts, setTaxReceipts] = useState([]);

  const loadVisualizationData = async () => {
    setLoading(true);
    try {
      const [
        donorList,
        giftList,
        inventoryList,
        receivableList,
        payableList,
        eventList,
        eventStaffList,
        staffList,
        supplierList,
        feedbackList,
        taxReceiptList
      ] = await Promise.all([
        donorAPI.getAll(),
        giftAPI.getAll(),
        inventoryAPI.getAll(),
        receivableAPI.getAll(),
        payableAPI.getAll(),
        eventAPI.getAll(),
        eventStaffAPI.getAll(),
        staffAPI.getAll(),
        supplierAPI.getAll(),
        feedbackAPI.getAll(),
        taxReceiptAPI.getAll()
      ]);

      setDonors(donorList || []);
      setGifts(giftList || []);
      setInventory(inventoryList || []);
      setReceivables(receivableList || []);
      setPayables(payableList || []);
      setEvents(eventList || []);
      setEventStaff(eventStaffList || []);
      setStaff(staffList || []);
      setSuppliers(supplierList || []);
      setFeedback(feedbackList || []);
      setTaxReceipts(taxReceiptList || []);
    } catch (error) {
      message.error('Failed to load visualization data from the database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVisualizationData();
  }, []);

  const donorGiftMap = useMemo(() => {
    const map = new Map();
    gifts.forEach((gift) => {
      const list = map.get(gift.donorId) || [];
      list.push(gift);
      map.set(gift.donorId, list);
    });
    return map;
  }, [gifts]);

  const donorReceivableMap = useMemo(() => {
    const map = new Map();
    receivables.forEach((receivable) => {
      const list = map.get(receivable.donorId) || [];
      list.push(receivable);
      map.set(receivable.donorId, list);
    });
    return map;
  }, [receivables]);

  const donorProfiles = useMemo(
    () =>
      donors.map((donor) => {
        const donorGifts = donorGiftMap.get(donor.donorId) || [];
        const donorReceivables = donorReceivableMap.get(donor.donorId) || [];
        const totalAmount = donorReceivables.reduce((sum, item) => sum + safeNumber(item.amountDue), 0);
        const giftCount = donorGifts.length;
        return {
          ...donor,
          donorType: getDerivedDonorType(giftCount, totalAmount),
          giftCount,
          totalAmount
        };
      }),
    [donorGiftMap, donorReceivableMap, donors]
  );

  const donorProfileMap = useMemo(() => {
    const map = new Map();
    donorProfiles.forEach((profile) => {
      map.set(profile.donorId, profile);
    });
    return map;
  }, [donorProfiles]);

  const allCountries = useMemo(() => {
    const values = [
      ...donors.map((item) => item.country),
      ...events.map((item) => item.country),
      ...staff.map((item) => item.country),
      ...suppliers.map((item) => item.country)
    ]
      .map(normalizeText)
      .filter(Boolean);
    return [...new Set(values)].sort((left, right) => left.localeCompare(right));
  }, [donors, events, staff, suppliers]);

  const allCities = useMemo(() => {
    const values = [
      ...donors.filter((item) => countryFilter === 'all' || item.country === countryFilter).map((item) => item.city),
      ...events.filter((item) => countryFilter === 'all' || item.country === countryFilter).map((item) => item.city),
      ...staff.filter((item) => countryFilter === 'all' || item.country === countryFilter).map((item) => item.city),
      ...suppliers.filter((item) => countryFilter === 'all' || item.country === countryFilter).map((item) => item.city)
    ]
      .map(normalizeText)
      .filter(Boolean);
    return [...new Set(values)].sort((left, right) => left.localeCompare(right));
  }, [countryFilter, donors, events, staff, suppliers]);

  const donorTypeOptions = useMemo(
    () => [...new Set(donorProfiles.map((item) => item.donorType))].sort((left, right) => left.localeCompare(right)),
    [donorProfiles]
  );

  const filteredDonorProfiles = useMemo(
    () =>
      donorProfiles.filter((donor) => {
        const matchesCountry = countryFilter === 'all' || donor.country === countryFilter;
        const matchesCity = cityFilter === 'all' || donor.city === cityFilter;
        const matchesType = donorTypeFilter === 'all' || donor.donorType === donorTypeFilter;
        return matchesCountry && matchesCity && matchesType;
      }),
    [cityFilter, countryFilter, donorProfiles, donorTypeFilter]
  );

  const filteredDonorIds = useMemo(
    () => new Set(filteredDonorProfiles.map((item) => item.donorId)),
    [filteredDonorProfiles]
  );

  const filteredGifts = useMemo(
    () =>
      gifts.filter(
        (gift) => filteredDonorIds.has(gift.donorId) && isWithinRange(gift.giftDate, timeRange)
      ),
    [filteredDonorIds, gifts, timeRange]
  );

  const filteredReceivables = useMemo(
    () =>
      receivables.filter(
        (receivable) => filteredDonorIds.has(receivable.donorId) && isWithinRange(receivable.dueDate, timeRange)
      ),
    [filteredDonorIds, receivables, timeRange]
  );

  const filteredFeedback = useMemo(
    () =>
      feedback.filter(
        (item) => filteredDonorIds.has(item.donorId) && isWithinRange(item.feedbackDate, timeRange)
      ),
    [feedback, filteredDonorIds, timeRange]
  );

  const filteredEvents = useMemo(
    () =>
      events.filter((event) => {
        const matchesCountry = countryFilter === 'all' || event.country === countryFilter;
        const matchesCity = cityFilter === 'all' || event.city === cityFilter;
        return matchesCountry && matchesCity && isWithinRange(event.date, timeRange);
      }),
    [cityFilter, countryFilter, events, timeRange]
  );

  const filteredEventIds = useMemo(() => new Set(filteredEvents.map((item) => item.eventId)), [filteredEvents]);

  const filteredEventStaff = useMemo(
    () => eventStaff.filter((item) => filteredEventIds.has(item.eventId)),
    [eventStaff, filteredEventIds]
  );

  const filteredStaff = useMemo(
    () =>
      staff.filter((member) => {
        const matchesCountry = countryFilter === 'all' || member.country === countryFilter;
        const matchesCity = cityFilter === 'all' || member.city === cityFilter;
        return matchesCountry && matchesCity;
      }),
    [cityFilter, countryFilter, staff]
  );

  const filteredStaffIds = useMemo(() => new Set(filteredStaff.map((item) => item.staffId)), [filteredStaff]);

  const filteredSuppliers = useMemo(
    () =>
      suppliers.filter((supplier) => {
        const matchesCountry = countryFilter === 'all' || supplier.country === countryFilter;
        const matchesCity = cityFilter === 'all' || supplier.city === cityFilter;
        return matchesCountry && matchesCity;
      }),
    [cityFilter, countryFilter, suppliers]
  );

  const filteredSupplierIds = useMemo(() => new Set(filteredSuppliers.map((item) => item.supplierId)), [filteredSuppliers]);

  const filteredInventory = useMemo(
    () =>
      inventory.filter(
        (item) => (countryFilter === 'all' && cityFilter === 'all') || filteredSupplierIds.has(item.supplierId)
      ),
    [cityFilter, countryFilter, filteredSupplierIds, inventory]
  );

  const filteredPayables = useMemo(
    () =>
      payables.filter((payable) => {
        const matchesTime = isWithinRange(payable.dueDate, timeRange);
        if (countryFilter === 'all' && cityFilter === 'all') {
          return matchesTime;
        }
        const staffMatch = filteredStaffIds.has(payable.staffId);
        const supplierMatch = filteredSupplierIds.has(payable.supplierId);
        return matchesTime && (staffMatch || supplierMatch);
      }),
    [cityFilter, countryFilter, filteredStaffIds, filteredSupplierIds, payables, timeRange]
  );

  const filteredTaxReceipts = useMemo(
    () =>
      taxReceipts.filter((receipt) => {
        if (!isWithinRange(receipt.issueDate, timeRange)) {
          return false;
        }
        const relatedReceivable = receivables.find((item) => item.receivableId === receipt.receivableId);
        return relatedReceivable ? filteredDonorIds.has(relatedReceivable.donorId) : countryFilter === 'all' && cityFilter === 'all';
      }),
    [cityFilter, countryFilter, filteredDonorIds, receivables, taxReceipts, timeRange]
  );

  const dashboardMetrics = useMemo(
    () => ({
      donors: filteredDonorProfiles.length,
      donations: filteredReceivables.reduce((sum, item) => sum + safeNumber(item.amountDue), 0),
      inventoryValue: filteredInventory.reduce(
        (sum, item) => sum + safeNumber(item.quantityInStock) * safeNumber(item.unitValue),
        0
      ),
      events: filteredEvents.length,
      payables: filteredPayables.reduce((sum, item) => sum + safeNumber(item.amountDue), 0),
      feedback: filteredFeedback.length
    }),
    [filteredDonorProfiles, filteredEvents, filteredFeedback, filteredInventory, filteredPayables, filteredReceivables]
  );

  const latestVisibleDate = useMemo(() => {
    const dates = [
      ...filteredGifts.map((item) => item.giftDate),
      ...filteredReceivables.map((item) => item.dueDate),
      ...filteredFeedback.map((item) => item.feedbackDate),
      ...filteredEvents.map((item) => item.date),
      ...filteredTaxReceipts.map((item) => item.issueDate),
      ...filteredPayables.map((item) => item.dueDate)
    ]
      .map((item) => dayjs(item))
      .filter((item) => item.isValid())
      .sort((left, right) => right.valueOf() - left.valueOf());

    return dates.length ? dates[0].format('YYYY-MM-DD') : 'N/A';
  }, [filteredEvents, filteredFeedback, filteredGifts, filteredPayables, filteredReceivables, filteredTaxReceipts]);

  const metricCards = [
    {
      key: 'donors',
      title: 'Active Donors',
      value: dashboardMetrics.donors,
      prefix: null,
      color: '#0f766e',
      background: 'linear-gradient(135deg, rgba(15,118,110,0.16), rgba(255,255,255,0.95) 65%)',
      span: { xs: 24, sm: 12, xl: 5 }
    },
    {
      key: 'donations',
      title: 'Donation Income',
      value: dashboardMetrics.donations,
      prefix: '$',
      color: '#1d4ed8',
      background: 'linear-gradient(145deg, rgba(29,78,216,0.14), rgba(255,255,255,0.96) 72%)',
      span: { xs: 24, sm: 12, xl: 7 }
    },
    {
      key: 'events',
      title: 'Events in Scope',
      value: dashboardMetrics.events,
      prefix: null,
      color: '#7c3aed',
      background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(255,255,255,0.96) 68%)',
      span: { xs: 24, sm: 12, xl: 4 }
    },
    {
      key: 'inventory',
      title: 'Inventory Value',
      value: dashboardMetrics.inventoryValue,
      prefix: '$',
      color: '#ea580c',
      background: 'linear-gradient(145deg, rgba(234,88,12,0.13), rgba(255,255,255,0.96) 72%)',
      span: { xs: 24, sm: 12, xl: 4 }
    },
    {
      key: 'feedback',
      title: 'Feedback Records',
      value: dashboardMetrics.feedback,
      prefix: null,
      color: '#0891b2',
      background: 'linear-gradient(135deg, rgba(8,145,178,0.14), rgba(255,255,255,0.95) 70%)',
      span: { xs: 24, sm: 12, xl: 4 }
    }
  ];

  const donorGenderData = useMemo(
    () => aggregateCounts(filteredDonorProfiles, (item) => getGenderLabel(item.gender)),
    [filteredDonorProfiles]
  );

  const donorRegionData = useMemo(
    () =>
      aggregateCounts(filteredDonorProfiles, (item) => `${normalizeText(item.country) || 'Unknown'} / ${normalizeText(item.city) || 'Unknown'}`).slice(0, 8),
    [filteredDonorProfiles]
  );

  const donorAgeData = useMemo(() => {
    const order = ['18-30', '31-50', '51-70', '70+', 'Unknown'];
    const map = new Map(order.map((item) => [item, 0]));
    filteredDonorProfiles.forEach((item) => {
      const bucket = getAgeBucket(item.birthDate);
      map.set(bucket, (map.get(bucket) || 0) + 1);
    });
    return order.map((name) => ({ name, value: map.get(name) || 0 }));
  }, [filteredDonorProfiles]);

  const donorAmountData = useMemo(() => {
    const order = ['0-1000', '1001-5000', '5001-10000', '10000+'];
    const map = new Map(order.map((item) => [item, 0]));
    filteredDonorProfiles.forEach((donor) => {
      const bucket = getDonationAmountBucket(donor.totalAmount);
      map.set(bucket, (map.get(bucket) || 0) + 1);
    });
    return order.map((name) => ({ name, value: map.get(name) || 0 }));
  }, [filteredDonorProfiles]);

  const donorFrequencyData = useMemo(() => {
    const order = ['1 time', '2-5 times', '6-10 times', '10+ times'];
    const map = new Map(order.map((item) => [item, 0]));
    filteredDonorProfiles.forEach((donor) => {
      const bucket = getDonationFrequencyBucket(donor.giftCount);
      map.set(bucket, (map.get(bucket) || 0) + 1);
    });
    return order.map((name) => ({ name, value: map.get(name) || 0 }));
  }, [filteredDonorProfiles]);

  const inventoryStockData = useMemo(
    () =>
      filteredInventory
        .map((item) => ({
          name: item.itemName || `Item ${item.inventoryId}`,
          value: safeNumber(item.quantityInStock)
        }))
        .sort((left, right) => right.value - left.value)
        .slice(0, 8),
    [filteredInventory]
  );

  const giftTrendData = useMemo(
    () => aggregateTimeline(filteredGifts, (item) => item.giftDate, granularity, () => 1),
    [filteredGifts, granularity]
  );

  const receivableTrendData = useMemo(
    () => aggregateTimeline(filteredReceivables, (item) => item.dueDate, granularity, (item) => item.amountDue),
    [filteredReceivables, granularity]
  );

  const eventTrendData = useMemo(
    () => aggregateTimeline(filteredEvents, (item) => item.date, granularity, () => 1),
    [filteredEvents, granularity]
  );

  const eventRegionData = useMemo(
    () =>
      aggregateCounts(filteredEvents, (item) => `${normalizeText(item.country) || 'Unknown'} / ${normalizeText(item.city) || 'Unknown'}`).slice(0, 7),
    [filteredEvents]
  );

  const eventHoursSeries = useMemo(() => {
    const topEvents = [...filteredEvents]
      .sort((left, right) => dayjs(right.date).valueOf() - dayjs(left.date).valueOf())
      .slice(0, 6);
    const categories = topEvents.map((item) => item.eventName || `Event ${item.eventId}`);
    const roleTotals = new Map();

    topEvents.forEach((event) => {
      filteredEventStaff
        .filter((item) => item.eventId === event.eventId)
        .forEach((item) => {
          const groupedRole = groupEventStaffRole(item.role);
          roleTotals.set(groupedRole, (roleTotals.get(groupedRole) || 0) + safeNumber(item.hours));
        });
    });

    const roles = [...roleTotals.entries()]
      .sort((left, right) => right[1] - left[1])
      .slice(0, 5)
      .map(([role]) => role);

    const series = roles.map((role, index) => ({
      name: role,
      type: 'bar',
      stack: 'hours',
      emphasis: { focus: 'series' },
      itemStyle: { borderRadius: [8, 8, 0, 0], color: palette[index % palette.length] },
      data: topEvents.map((event) =>
        filteredEventStaff
          .filter((item) => item.eventId === event.eventId && groupEventStaffRole(item.role) === role)
          .reduce((sum, item) => sum + safeNumber(item.hours), 0)
      )
    }));

    return { categories, series };
  }, [filteredEventStaff, filteredEvents]);

  const eventDonationData = useMemo(
    () =>
      filteredEvents
        .map((event) => {
          const eventBucket = getDateBucket(event.date, granularity);
          const amount = filteredReceivables
            .filter((receivable) => {
              const donor = donorProfileMap.get(receivable.donorId);
              if (!donor) {
                return false;
              }
              const sameCountry = normalizeText(donor.country) === normalizeText(event.country);
              const sameCity = normalizeText(donor.city) === normalizeText(event.city);
              const sameBucket = getDateBucket(receivable.dueDate, granularity) === eventBucket;
              return sameBucket && (sameCity || sameCountry);
            })
            .reduce((sum, item) => sum + safeNumber(item.amountDue), 0);
          return {
            name: event.eventName || `Event ${event.eventId}`,
            value: amount
          };
        })
        .sort((left, right) => right.value - left.value)
        .slice(0, 8),
    [donorProfileMap, filteredEvents, filteredReceivables, granularity]
  );

  const staffGenderData = useMemo(() => aggregateCounts(filteredStaff, (item) => getGenderLabel(item.gender)), [filteredStaff]);

  const staffAgeData = useMemo(() => {
    const order = ['18-30', '31-50', '51-70', '70+', 'Unknown'];
    const map = new Map(order.map((item) => [item, 0]));
    filteredStaff.forEach((item) => {
      const bucket = getAgeBucket(item.birthDate);
      map.set(bucket, (map.get(bucket) || 0) + 1);
    });
    return order.map((name) => ({ name, value: map.get(name) || 0 }));
  }, [filteredStaff]);

  const staffRegionData = useMemo(
    () =>
      aggregateCounts(filteredStaff, (item) => `${normalizeText(item.country) || 'Unknown'} / ${normalizeText(item.city) || 'Unknown'}`).slice(0, 7),
    [filteredStaff]
  );

  const staffRoleData = useMemo(() => aggregateCounts(filteredStaff, (item) => item.role || 'Unknown').slice(0, 8), [filteredStaff]);

  const staffPayableData = useMemo(
    () =>
      filteredStaff
        .map((member) => ({
          name: getFullName(member),
          value: filteredPayables
            .filter((payable) => payable.staffId === member.staffId)
            .reduce((sum, item) => sum + safeNumber(item.amountDue), 0)
        }))
        .filter((item) => item.value > 0)
        .sort((left, right) => right.value - left.value)
        .slice(0, 8),
    [filteredPayables, filteredStaff]
  );

  const supplierRegionData = useMemo(
    () =>
      aggregateCounts(filteredSuppliers, (item) => `${normalizeText(item.country) || 'Unknown'} / ${normalizeText(item.city) || 'Unknown'}`).slice(0, 7),
    [filteredSuppliers]
  );

  const payableTrendData = useMemo(
    () => aggregateTimeline(filteredPayables, (item) => item.dueDate, granularity, (item) => item.amountDue),
    [filteredPayables, granularity]
  );

  const payableStatusData = useMemo(() => {
    const today = dayjs();
    const map = new Map([
      ['Overdue', 0],
      ['Not overdue', 0]
    ]);
    filteredPayables.forEach((item) => {
      const dueDate = dayjs(item.dueDate);
      const status = normalizeText(item.status).toLowerCase();
      const isPaid = status === 'paid';
      const overdue = !isPaid && dueDate.isValid() && dueDate.isBefore(today, 'day');
      map.set(overdue ? 'Overdue' : 'Not overdue', (map.get(overdue ? 'Overdue' : 'Not overdue') || 0) + 1);
    });
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [filteredPayables]);

  const supplierPurchaseData = useMemo(
    () =>
      filteredSuppliers
        .map((supplier) => ({
          name: supplier.supplierName || `Supplier ${supplier.supplierId}`,
          value: filteredInventory
            .filter((item) => item.supplierId === supplier.supplierId)
            .reduce((sum, item) => sum + safeNumber(item.quantityInStock) * safeNumber(item.unitValue), 0)
        }))
        .filter((item) => item.value > 0)
        .sort((left, right) => right.value - left.value)
        .slice(0, 8),
    [filteredInventory, filteredSuppliers]
  );

  const feedbackTrendData = useMemo(
    () => aggregateTimeline(filteredFeedback, (item) => item.feedbackDate, granularity, () => 1),
    [filteredFeedback, granularity]
  );

  const feedbackSourceData = useMemo(() => {
    const topRegions = aggregateCounts(
      filteredFeedback,
      (item) => {
        const donor = donorProfileMap.get(item.donorId);
        return donor ? `${normalizeText(donor.country) || 'Unknown'} / ${normalizeText(donor.city) || 'Unknown'}` : 'Unknown';
      }
    ).slice(0, 6);

    const genderBuckets = ['Male', 'Female', 'Unknown'];
    const series = genderBuckets.map((gender, index) => ({
      name: gender,
      type: 'bar',
      stack: 'feedback',
      itemStyle: { color: palette[index % palette.length], borderRadius: [8, 8, 0, 0] },
      data: topRegions.map((region) =>
        filteredFeedback.filter((item) => {
          const donor = donorProfileMap.get(item.donorId);
          const regionName = donor
            ? `${normalizeText(donor.country) || 'Unknown'} / ${normalizeText(donor.city) || 'Unknown'}`
            : 'Unknown';
          const donorGender = getGenderLabel(donor?.gender);
          return regionName === region.name && donorGender === gender;
        }).length
      )
    }));

    return { categories: topRegions.map((item) => item.name), series };
  }, [donorProfileMap, filteredFeedback]);

  const receiptTrendData = useMemo(
    () => aggregateTimeline(filteredTaxReceipts, (item) => item.issueDate, granularity, () => 1),
    [filteredTaxReceipts, granularity]
  );

  const buildCsvSections = () => {
    const sections = [
      ['Dashboard KPI', 'Metric,Value', `Donors,${dashboardMetrics.donors}`, `Donation Income,${dashboardMetrics.donations}`, `Inventory Value,${dashboardMetrics.inventoryValue}`, `Events,${dashboardMetrics.events}`, `Payables,${dashboardMetrics.payables}`, `Feedback,${dashboardMetrics.feedback}`],
      ['Donor Gender', 'Category,Count', ...donorGenderData.map((item) => `${item.name},${item.value}`)],
      ['Donor Region', 'Region,Count', ...donorRegionData.map((item) => `${item.name},${item.value}`)],
      ['Donor Age', 'Age Bucket,Count', ...donorAgeData.map((item) => `${item.name},${item.value}`)],
      ['Donor Amount Distribution', 'Amount Bucket,Count', ...donorAmountData.map((item) => `${item.name},${item.value}`)],
      ['Donor Frequency', 'Frequency Bucket,Count', ...donorFrequencyData.map((item) => `${item.name},${item.value}`)],
      ['Gift Trend', 'Period,Count', ...giftTrendData.map((item) => `${item.label},${item.value}`)],
      ['Receivable Trend', 'Period,Amount', ...receivableTrendData.map((item) => `${item.label},${item.value}`)],
      ['Payable Trend', 'Period,Amount', ...payableTrendData.map((item) => `${item.label},${item.value}`)],
      ['Feedback Trend', 'Period,Count', ...feedbackTrendData.map((item) => `${item.label},${item.value}`)]
    ];

    return sections.map((section) => section.join('\n')).join('\n\n');
  };

  const exportCsv = () => {
    downloadBlob(buildCsvSections(), `manager-visualized-data-${dayjs().format('YYYYMMDD-HHmmss')}.csv`, 'text/csv;charset=utf-8;');
    message.success('Filtered analytics data exported as Excel-compatible CSV.');
  };

  const exportPdf = () => {
    window.print();
  };

  const downloadChartImage = (chartKey, fileName) => {
    const chartRef = chartRefs.current[chartKey];
    const instance = chartRef?.getEchartsInstance?.();
    if (!instance) {
      message.warning('This chart is not ready for image export yet.');
      return;
    }
    const url = instance.getDataURL({
      type: 'png',
      pixelRatio: 2,
      backgroundColor: '#ffffff'
    });
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}.png`;
    link.click();
  };

  const resetFilters = () => {
    setGranularity('month');
    setTimeRange('all');
    setCountryFilter('all');
    setCityFilter('all');
    setDonorTypeFilter('all');
  };

  const renderChart = (chartKey, option, height = 320) => {
    if (loading) {
      return (
        <div style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Spin />
        </div>
      );
    }

    const hasSeries = Array.isArray(option?.series)
      ? option.series.some((series) => Array.isArray(series.data) ? series.data.length > 0 : false)
      : false;

    if (!hasSeries) {
      return (
        <div style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Empty description="No data available for the current filters" />
        </div>
      );
    }

    return (
      <ReactECharts
        ref={(node) => {
          if (node) {
            chartRefs.current[chartKey] = node;
          } else {
            delete chartRefs.current[chartKey];
          }
        }}
        option={option}
        style={{ height }}
        opts={{ renderer: 'canvas' }}
      />
    );
  };

  const renderChartCard = (chartKey, title, description, option, height = 320) => (
    <Card
      bordered={false}
      style={chartCardStyle}
      bodyStyle={cardBodyStyle}
      extra={
        <Button
          size="small"
          icon={<FileImageOutlined />}
          onClick={() => downloadChartImage(chartKey, chartKey)}
        >
          PNG
        </Button>
      }
    >
      <Space direction="vertical" size={6} style={{ width: '100%', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0, color: '#0f172a' }}>
          {title}
        </Title>
        <Paragraph style={{ margin: 0, color: '#64748b', minHeight: 44 }}>{description}</Paragraph>
      </Space>
      {renderChart(chartKey, option, height)}
    </Card>
  );

  return (
    <div style={pageStyle}>
      <Card bordered={false} style={heroStyle} bodyStyle={heroBodyStyle}>
        <Space direction="vertical" size={18} style={{ width: '100%' }}>
          <Tag color="cyan" style={{ width: 'fit-content', border: 'none', borderRadius: 999, padding: '6px 12px' }}>
            Manager Visualized Data
          </Tag>
          <Title level={2} style={{ margin: 0, color: '#f8fafc' }}>
            MIS Visual Analytics Board
          </Title>
          <Paragraph style={{ margin: 0, maxWidth: 900, color: 'rgba(248,250,252,0.84)', fontSize: 16, lineHeight: 1.8 }}>
            The old charts have been replaced with a document-driven analytics board covering donor, inventory, receivable,
            event, staff, supplier, and feedback insights. All views react to the same time, region, and donor type filters.
          </Paragraph>
          <Space wrap size={[10, 10]}>
            <Tag color="green">Donor</Tag>
            <Tag color="gold">Gift & Inventory</Tag>
            <Tag color="blue">Receivable & Tax Receipt</Tag>
            <Tag color="purple">Event</Tag>
            <Tag color="magenta">Staff</Tag>
            <Tag color="orange">Supplier & Payable</Tag>
            <Tag color="cyan">Feedback</Tag>
            <Tag color="lime">Latest visible date: {latestVisibleDate}</Tag>
          </Space>
        </Space>
      </Card>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={18} style={{ width: '100%' }}>
          <Space wrap size={[12, 12]} style={{ justifyContent: 'space-between' }}>
            <Space wrap size={[12, 12]}>
              <Tag icon={<FilterOutlined />} color="blue" style={{ borderRadius: 999, padding: '4px 10px' }}>
                Unified Filters
              </Tag>
              <Tag icon={<EnvironmentOutlined />} color="green" style={{ borderRadius: 999, padding: '4px 10px' }}>
                Region-aware analytics
              </Tag>
              <Tag icon={<FundOutlined />} color="gold" style={{ borderRadius: 999, padding: '4px 10px' }}>
                Excel / PDF / PNG export
              </Tag>
            </Space>
            <Space wrap>
              <Button icon={<FileExcelOutlined />} onClick={exportCsv}>
                Export Excel CSV
              </Button>
              <Button icon={<FilePdfOutlined />} onClick={exportPdf}>
                Export PDF
              </Button>
              <Button icon={<ReloadOutlined />} onClick={resetFilters}>
                Reset
              </Button>
            </Space>
          </Space>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={12} xl={6}>
              <Text style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Time granularity</Text>
              <Segmented
                block
                value={granularity}
                onChange={setGranularity}
                options={[
                  { label: 'Day', value: 'day' },
                  { label: 'Month', value: 'month' },
                  { label: 'Quarter', value: 'quarter' },
                  { label: 'Year', value: 'year' }
                ]}
              />
            </Col>
            <Col xs={24} md={12} xl={6}>
              <Text style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Time range</Text>
              <Select
                style={{ width: '100%' }}
                value={timeRange}
                onChange={setTimeRange}
                options={[
                  { label: 'All time', value: 'all' },
                  { label: 'Last day', value: 'day' },
                  { label: 'Last month', value: 'month' },
                  { label: 'Last quarter', value: 'quarter' },
                  { label: 'Last year', value: 'year' }
                ]}
              />
            </Col>
            <Col xs={24} md={12} xl={6}>
              <Text style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Country</Text>
              <Select
                style={{ width: '100%' }}
                value={countryFilter}
                onChange={(value) => {
                  setCountryFilter(value);
                  setCityFilter('all');
                }}
                options={[{ label: 'All countries', value: 'all' }, ...allCountries.map((item) => ({ label: item, value: item }))]}
              />
            </Col>
            <Col xs={24} md={12} xl={6}>
              <Text style={{ display: 'block', marginBottom: 8, color: '#475569' }}>City</Text>
              <Select
                style={{ width: '100%' }}
                value={cityFilter}
                onChange={setCityFilter}
                options={[{ label: 'All cities', value: 'all' }, ...allCities.map((item) => ({ label: item, value: item }))]}
              />
            </Col>
            <Col xs={24} md={12} xl={6}>
              <Text style={{ display: 'block', marginBottom: 8, color: '#475569' }}>Donor type</Text>
              <Select
                style={{ width: '100%' }}
                value={donorTypeFilter}
                onChange={setDonorTypeFilter}
                options={[
                  { label: 'All donor types', value: 'all' },
                  ...donorTypeOptions.map((item) => ({ label: item, value: item }))
                ]}
              />
            </Col>
          </Row>
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        {metricCards.map((item) => (
          <Col key={item.key} {...item.span}>
            <Card
              bordered={false}
              style={{ ...chartCardStyle, background: item.background }}
              bodyStyle={{ ...cardBodyStyle, minHeight: item.key === 'donations' ? 150 : 136 }}
            >
              <Statistic
                title={item.title}
                value={item.value}
                precision={item.prefix === '$' ? 0 : undefined}
                prefix={item.prefix}
                valueStyle={{ color: item.color, fontWeight: 800 }}
              />
            </Card>
          </Col>
        ))}
        <Col xs={24} sm={12} xl={4}>
          <Card
            bordered={false}
            style={{ ...chartCardStyle, background: 'linear-gradient(145deg, rgba(220,38,38,0.14), rgba(255,255,255,0.96) 72%)' }}
            bodyStyle={{ ...cardBodyStyle, minHeight: 136 }}
          >
            <Statistic title="Payables" value={dashboardMetrics.payables} precision={0} prefix="$" valueStyle={{ color: '#dc2626', fontWeight: 800 }} />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0, color: '#0f172a' }}>
              Donor Analytics
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#64748b' }}>
              Gender ratio, region footprint, age structure, donation amount distribution, and donation frequency are shown
              here exactly around the donor dimensions requested in the document.
            </Paragraph>
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={11} xl={7}>
              {renderChartCard(
                'donor-gender',
                'Donor Gender Ratio',
                'Shows the male/female donor proportion and highlights the overall donor gender structure.',
                donorGenderData.length ? buildPieOption(donorGenderData, ['#0f766e', '#f59e0b', '#94a3b8']) : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={13} xl={9}>
              {renderChartCard(
                'donor-region',
                'Donor Region Distribution',
                'Counts donor volume by country and city to identify the foundation’s core donor regions.',
                donorRegionData.length ? buildHorizontalBarOption(donorRegionData, '#1d4ed8') : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={24} xl={8}>
              {renderChartCard(
                'donor-age',
                'Donor Age Distribution',
                'Groups donors into 18-30, 31-50, 51-70, and 70+ buckets for age structure analysis.',
                donorAgeData.length ? buildBarOption(donorAgeData, '#f59e0b', undefined, { forceLabels: true, barMaxWidth: 44 }) : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={13}>
              {renderChartCard(
                'donor-amount',
                'Donation Amount Distribution',
                'Uses total receivable amount per donor to show the spread from small to major donations.',
                donorAmountData.length ? buildBarOption(donorAmountData, '#dc2626', undefined, { forceLabels: true }) : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={11}>
              {renderChartCard(
                'donor-frequency',
                'Donation Frequency Analysis',
                'Counts donors by one-time, repeat, loyal, and high-frequency giving behavior.',
                donorFrequencyData.length ? buildBarOption(donorFrequencyData, '#7c3aed', undefined, { forceLabels: true, preferredLabelMax: 12 }) : emptyChartOption
              )}
            </Col>
          </Row>
        </Space>
      </Card>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0, color: '#0f172a' }}>
              Gift & Inventory Analytics
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#64748b' }}>
              Stock balance and gift issuance rhythm help the manager watch inventory pressure and seasonal service delivery.
            </Paragraph>
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} xl={11}>
              {renderChartCard(
                'inventory-stock',
                'Inventory Stock Status',
                'Displays the current stock quantity by item name and supports low-stock screening in the filtered region scope.',
                inventoryStockData.length ? buildHorizontalBarOption(inventoryStockData, '#16a34a', undefined, { truncateAt: 20 }) : emptyChartOption,
                340
              )}
            </Col>
            <Col xs={24} xl={13}>
              {renderChartCard(
                'gift-trend',
                'Gift Distribution Trend',
                `Counts gift issuance by ${granularity} to show the time trend of delivered gifts.`,
                giftTrendData.length ? buildLineOption(giftTrendData, '#0891b2') : emptyChartOption,
                340
              )}
            </Col>
          </Row>
        </Space>
      </Card>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0, color: '#0f172a' }}>
              Receivable & Tax Receipt Analytics
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#64748b' }}>
              The document asks for donation income trend analysis. A supporting tax receipt trend is included to keep the
              receivable workflow visible to managers.
            </Paragraph>
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} xl={15}>
              {renderChartCard(
                'receivable-trend',
                'Donation Income Trend',
                `Aggregates total receivable amount by ${granularity} to show growth and fluctuation in donation income.`,
                receivableTrendData.length
                  ? buildLineOption(receivableTrendData, '#0f766e', (value) => formatCurrency(value))
                  : emptyChartOption,
                340
              )}
            </Col>
            <Col xs={24} xl={9}>
              {renderChartCard(
                'receipt-trend',
                'Tax Receipt Issuance Trend',
                'Supplementary view showing how many tax receipts were issued over time for the currently filtered donor scope.',
                receiptTrendData.length ? buildLineOption(receiptTrendData, '#f59e0b') : emptyChartOption,
                340
              )}
            </Col>
          </Row>
        </Space>
      </Card>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0, color: '#0f172a' }}>
              Event & Event Staff Analytics
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#64748b' }}>
              Covers event cadence, regional concentration, role-based staffing hours, and the donation effect associated
              with event time and geography.
            </Paragraph>
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} xl={12}>
              {renderChartCard(
                'event-trend',
                'Event Hosting Trend',
                `Counts the number of events by ${granularity} to reveal the foundation’s activity rhythm.`,
                eventTrendData.length ? buildLineOption(eventTrendData, '#1d4ed8') : emptyChartOption
              )}
            </Col>
            <Col xs={24} xl={10}>
              {renderChartCard(
                'event-region',
                'Event Region Distribution',
                'Counts event volume by country and city so the manager can identify core activity areas.',
                eventRegionData.length ? buildHorizontalBarOption(eventRegionData, '#7c3aed') : emptyChartOption
              )}
            </Col>
            <Col xs={24} xl={13}>
              {renderChartCard(
                'event-hours',
                'Event Staff Hours by Role',
                'Shows labor consumption by event and role with a stacked bar to evaluate manpower efficiency.',
                eventHoursSeries.categories.length
                  ? buildStackedBarOption(eventHoursSeries.categories, eventHoursSeries.series, { preferredLabelMax: 12 })
                  : emptyChartOption,
                360
              )}
            </Col>
            <Col xs={24} xl={11}>
              {renderChartCard(
                'event-donation',
                'Event-Donation Association',
                `Estimates donation amount per event using the same ${granularity} bucket plus matching region between events and donor receivables.`,
                eventDonationData.length
                  ? buildHorizontalBarOption(eventDonationData, '#ea580c', (value) => formatCurrency(value), { truncateAt: 22 })
                  : emptyChartOption,
                360
              )}
            </Col>
          </Row>
        </Space>
      </Card>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0, color: '#0f172a' }}>
              Staff Analytics
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#64748b' }}>
              The manager can inspect staff structure by gender, age, region, role, and payable burden.
            </Paragraph>
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={11} xl={7}>
              {renderChartCard(
                'staff-gender',
                'Staff Gender Structure',
                'Shows gender composition across the staff records visible under the current region filters.',
                staffGenderData.length ? buildPieOption(staffGenderData, ['#0f766e', '#f59e0b', '#94a3b8']) : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={13} xl={8}>
              {renderChartCard(
                'staff-age',
                'Staff Age Structure',
                'Groups staff members by age bucket to reveal the workforce age profile.',
                staffAgeData.length ? buildBarOption(staffAgeData, '#1d4ed8', undefined, { forceLabels: true, barMaxWidth: 40 }) : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={24} xl={9}>
              {renderChartCard(
                'staff-region',
                'Staff Region Distribution',
                'Counts staff by country and city for regional workforce planning.',
                staffRegionData.length ? buildHorizontalBarOption(staffRegionData, '#16a34a') : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={10}>
              {renderChartCard(
                'staff-role',
                'Staff Role Distribution',
                'Shows how many staff belong to each role so managers can inspect the role mix.',
                staffRoleData.length ? buildHorizontalBarOption(staffRoleData, '#7c3aed', undefined, { truncateAt: 20 }) : emptyChartOption
              )}
            </Col>
            <Col xs={24} lg={14}>
              {renderChartCard(
                'staff-payable',
                'Staff Payable Analysis',
                'Aggregates payable amount by staff member to help monitor human resource cost exposure.',
                staffPayableData.length
                  ? buildHorizontalBarOption(staffPayableData, '#dc2626', (value) => formatCurrency(value))
                  : emptyChartOption
              )}
            </Col>
          </Row>
        </Space>
      </Card>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0, color: '#0f172a' }}>
              Supplier & Payable Analytics
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#64748b' }}>
              Supplier geography, payment trend, overdue ratio, and procurement concentration together support supply-chain
              and cash-outflow management.
            </Paragraph>
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} xl={10}>
              {renderChartCard(
                'supplier-region',
                'Supplier Region Distribution',
                'Counts supplier records by country and city to support regional supply planning.',
                supplierRegionData.length ? buildHorizontalBarOption(supplierRegionData, '#0891b2') : emptyChartOption
              )}
            </Col>
            <Col xs={24} xl={14}>
              {renderChartCard(
                'payable-trend',
                'Payable Trend',
                `Aggregates payable amount by ${granularity} to track the rhythm of outgoing payments.`,
                payableTrendData.length
                  ? buildLineOption(payableTrendData, '#dc2626', (value) => formatCurrency(value))
                  : emptyChartOption
              )}
            </Col>
            <Col xs={24} xl={9}>
              {renderChartCard(
                'payable-overdue',
                'Payable Overdue Analysis',
                'Shows the share of overdue and non-overdue payables for payment control.',
                payableStatusData.length ? buildPieOption(payableStatusData, ['#dc2626', '#16a34a']) : emptyChartOption
              )}
            </Col>
            <Col xs={24} xl={15}>
              {renderChartCard(
                'supplier-purchase',
                'Supplier Procurement Amount',
                'Estimates procurement amount from inventory value to identify core suppliers.',
                supplierPurchaseData.length
                  ? buildHorizontalBarOption(supplierPurchaseData, '#f59e0b', (value) => formatCurrency(value), { truncateAt: 22 })
                  : emptyChartOption,
                340
              )}
            </Col>
          </Row>
        </Space>
      </Card>

      <Card bordered={false} style={sectionCardStyle} bodyStyle={cardBodyStyle}>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <div>
            <Title level={3} style={{ margin: 0, color: '#0f172a' }}>
              Feedback Analytics
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#64748b' }}>
              Feedback is shown as an integrated donor-facing insight. This keeps the page aligned with the document’s
              feedback analysis ideas while avoiding a disconnected standalone module.
            </Paragraph>
          </div>
          <Row gutter={[16, 16]}>
            <Col xs={24} xl={12}>
              {renderChartCard(
                'feedback-trend',
                'Feedback Time Trend',
                `Counts feedback records by ${granularity} to monitor changes in donor response volume over time.`,
                feedbackTrendData.length ? buildLineOption(feedbackTrendData, '#0f766e') : emptyChartOption
              )}
            </Col>
            <Col xs={24} xl={12}>
              {renderChartCard(
                'feedback-source',
                'Feedback Source Distribution',
                'Stacks feedback counts by donor region and gender to reveal where feedback is concentrated.',
                feedbackSourceData.categories.length
                  ? buildStackedBarOption(feedbackSourceData.categories, feedbackSourceData.series)
                  : emptyChartOption
              )}
            </Col>
          </Row>
        </Space>
      </Card>
    </div>
  );
};

export default ManagerVisualizedData;
