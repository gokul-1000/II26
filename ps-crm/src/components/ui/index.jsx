import React from 'react';

// Badge
export const Badge = ({ children, variant = 'default', size = 'sm' }) => {
  const variants = {
    default: { background: 'var(--canvas-warm)', color: 'var(--ink-light)' },
    open: { background: 'var(--accent-saffron-pale)', color: 'var(--accent-saffron)' },
    progress: { background: 'var(--accent-blue-pale)', color: 'var(--accent-blue-light)' },
    resolved: { background: 'var(--accent-green-pale)', color: 'var(--accent-green)' },
    escalated: { background: 'var(--accent-red-pale)', color: 'var(--accent-red)' },
    pending: { background: 'var(--accent-amber-pale)', color: 'var(--accent-amber)' },
    critical: { background: 'var(--accent-red-pale)', color: 'var(--accent-red)' },
    high: { background: 'var(--accent-saffron-pale)', color: 'var(--accent-saffron)' },
    medium: { background: 'var(--accent-amber-pale)', color: 'var(--accent-amber)' },
    low: { background: 'var(--accent-green-pale)', color: 'var(--accent-green)' },
  };
  const style = variants[variant] || variants.default;
  return (
    <span style={{
      ...style,
      fontFamily: 'var(--font-body)',
      fontSize: size === 'sm' ? '11px' : '12px',
      fontWeight: 600,
      padding: size === 'sm' ? '2px 8px' : '4px 10px',
      borderRadius: 'var(--r-full)',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      whiteSpace: 'nowrap',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
    }}>
      {children}
    </span>
  );
};

// Card
export const Card = ({ children, style = {}, hover = false, onClick, padding = 'var(--space-6)' }) => (
  <div
    onClick={onClick}
    style={{
      background: 'var(--surface)',
      border: 'var(--border)',
      borderRadius: 'var(--r-lg)',
      padding,
      boxShadow: 'var(--shadow-xs)',
      transition: 'var(--t-base)',
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}
    onMouseEnter={hover ? (e) => {
      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      e.currentTarget.style.transform = 'translateY(-1px)';
    } : undefined}
    onMouseLeave={hover ? (e) => {
      e.currentTarget.style.boxShadow = 'var(--shadow-xs)';
      e.currentTarget.style.transform = 'translateY(0)';
    } : undefined}
  >
    {children}
  </div>
);

// KPI Card
export const KPICard = ({ label, value, sub, icon: Icon, color = 'var(--accent-blue)', trend, trendPositive }) => (
  <Card hover style={{ position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: 0, right: 0, width: 80, height: 80, background: color, opacity: 0.06, borderRadius: '0 var(--r-lg) 0 100%' }} />
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
      <span style={{ fontSize: 13, color: 'var(--ink-light)', fontWeight: 500 }}>{label}</span>
      {Icon && (
        <span style={{ width: 32, height: 32, background: color, borderRadius: 'var(--r-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.9 }}>
          <Icon size={16} color="white" />
        </span>
      )}
    </div>
    <div style={{ fontSize: 32, fontFamily: 'var(--font-display)', color: 'var(--ink)', lineHeight: 1, marginBottom: 'var(--space-2)' }}>
      {value}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {sub && <span style={{ fontSize: 12, color: 'var(--ink-light)' }}>{sub}</span>}
      {trend && (
        <span style={{ fontSize: 11, fontWeight: 600, color: trendPositive ? 'var(--accent-green)' : 'var(--accent-red)' }}>
          {trendPositive ? '↑' : '↓'} {trend}
        </span>
      )}
    </div>
  </Card>
);

// Section header
export const SectionHeader = ({ title, subtitle, action }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
    <div>
      <h2 style={{ fontSize: 20, marginBottom: 2 }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 13, color: 'var(--ink-light)' }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

// Divider
export const Divider = ({ style = {} }) => (
  <div style={{ height: 1, background: 'rgba(13,27,42,0.07)', ...style }} />
);

// Avatar
export const Avatar = ({ initials, size = 36, color = 'var(--accent-blue)' }) => (
  <div style={{
    width: size, height: size, borderRadius: 'var(--r-full)',
    background: color, color: 'white',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: size * 0.33, fontWeight: 600, flexShrink: 0,
    fontFamily: 'var(--font-body)',
  }}>
    {initials}
  </div>
);

// Button
export const Button = ({ children, variant = 'primary', size = 'md', onClick, icon: Icon, style = {} }) => {
  const styles = {
    primary: { background: 'var(--accent-blue)', color: 'white', border: 'none' },
    secondary: { background: 'var(--canvas-warm)', color: 'var(--ink)', border: 'var(--border)' },
    ghost: { background: 'transparent', color: 'var(--ink-light)', border: 'var(--border)' },
    danger: { background: 'var(--accent-red-pale)', color: 'var(--accent-red)', border: 'none' },
  };
  const sizes = {
    sm: { fontSize: 12, padding: '6px 12px', gap: 4 },
    md: { fontSize: 13, padding: '8px 16px', gap: 6 },
    lg: { fontSize: 14, padding: '10px 20px', gap: 8 },
  };
  return (
    <button
      onClick={onClick}
      style={{
        ...styles[variant],
        ...sizes[size],
        borderRadius: 'var(--r-md)',
        fontFamily: 'var(--font-body)',
        fontWeight: 500,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        transition: 'var(--t-fast)',
        ...style,
      }}
    >
      {Icon && <Icon size={size === 'sm' ? 13 : 15} />}
      {children}
    </button>
  );
};

// Sentiment dot
export const SentimentDot = ({ sentiment }) => {
  const colors = {
    angry: 'var(--accent-red)',
    frustrated: 'var(--accent-saffron)',
    dissatisfied: 'var(--accent-amber)',
    neutral: 'var(--ink-light)',
    satisfied: 'var(--accent-green)',
  };
  return (
    <span style={{
      display: 'inline-block', width: 8, height: 8,
      borderRadius: 'var(--r-full)',
      background: colors[sentiment] || 'var(--ink-light)',
      flexShrink: 0,
    }} />
  );
};

// Empty state
export const EmptyState = ({ icon: Icon, title, body }) => (
  <div style={{ textAlign: 'center', padding: 'var(--space-12) var(--space-6)', color: 'var(--ink-light)' }}>
    {Icon && <Icon size={40} style={{ opacity: 0.3, marginBottom: 'var(--space-4)' }} />}
    <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--ink)', marginBottom: 'var(--space-2)' }}>{title}</div>
    <div style={{ fontSize: 13 }}>{body}</div>
  </div>
);

// Score ring (SVG)
export const ScoreRing = ({ score, size = 56, strokeWidth = 5 }) => {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 75 ? 'var(--accent-green)' : score >= 50 ? 'var(--accent-amber)' : 'var(--accent-red)';
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--canvas-warm)" strokeWidth={strokeWidth} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle"
        style={{ transform: 'rotate(90deg)', transformOrigin: '50% 50%', fill: 'var(--ink)', fontSize: size * 0.22, fontWeight: 700, fontFamily: 'var(--font-body)' }}>
        {score}
      </text>
    </svg>
  );
};