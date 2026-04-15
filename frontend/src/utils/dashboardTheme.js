export const pageShellStyle = {
  fontFamily: '"Avenir Next", "Trebuchet MS", "Segoe UI", sans-serif',
  display: 'flex',
  flexDirection: 'column',
  gap: 24
};

export const tableScroll = { x: 'max-content' };

export const buildHeroStyle = (background) => ({
  borderRadius: 32,
  overflow: 'hidden',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background,
  boxShadow: '0 28px 70px rgba(15, 23, 42, 0.14)'
});

export const heroBodyStyle = {
  padding: 32,
  position: 'relative'
};

export const heroOrbStyle = (top, right, size, color) => ({
  position: 'absolute',
  top,
  right,
  width: size,
  height: size,
  borderRadius: '50%',
  background: color,
  filter: 'blur(2px)',
  opacity: 0.9
});

export const buildMetricCardStyle = (background) => ({
  borderRadius: 24,
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background,
  boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)'
});

export const metricBodyStyle = {
  padding: 24
};

export const sectionCardStyle = {
  borderRadius: 28,
  border: '1px solid rgba(15, 23, 42, 0.08)',
  boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)'
};

export const sectionBodyStyle = {
  padding: 24
};

export const buildPrimaryButtonStyle = (background) => ({
  borderRadius: 999,
  border: 'none',
  background,
  boxShadow: `0 16px 28px ${background}33`
});

export const buildGhostButtonStyle = (borderColor, color) => ({
  borderRadius: 999,
  borderColor,
  color,
  background: 'rgba(255,255,255,0.08)',
  backdropFilter: 'blur(6px)'
});

export const titleStyle = {
  margin: 0,
  color: '#0f172a'
};

export const subtitleStyle = {
  margin: 0,
  color: '#475569',
  fontSize: 15,
  lineHeight: 1.7
};

