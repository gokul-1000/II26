import React, { useState } from 'react';
import { WARDS } from '../data/mockData';
import { Card, SectionHeader, ScoreRing, Badge } from '../components/ui';

const getScoreColor = (score) => {
  if (score >= 75) return 'var(--accent-green)';
  if (score >= 50) return 'var(--accent-amber)';
  return 'var(--accent-red)';
};

const WardCard = ({ ward, selected, onClick }) => (
  <div
    onClick={() => onClick(ward)}
    style={{
      padding: 'var(--space-4)', borderRadius: 'var(--r-md)',
      border: selected ? `2px solid var(--accent-blue)` : 'var(--border)',
      background: selected ? 'var(--accent-blue-pale)' : 'var(--surface)',
      cursor: 'pointer', transition: 'var(--t-fast)',
      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
    }}
    onMouseEnter={e => { if (!selected) e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
    onMouseLeave={e => { if (!selected) e.currentTarget.style.boxShadow = 'none'; }}
  >
    <ScoreRing score={ward.healthScore} size={48} strokeWidth={4} />
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{ward.name}</div>
      <div style={{ fontSize: 11, color: 'var(--ink-light)', marginBottom: 2 }}>{ward.totalComplaints} complaints</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: getScoreColor(ward.healthScore) }} />
        <span style={{ fontSize: 10, color: 'var(--ink-light)', textTransform: 'capitalize' }}>
          {ward.healthScore >= 75 ? 'Healthy' : ward.healthScore >= 50 ? 'Moderate' : 'Critical'}
        </span>
      </div>
    </div>
    <div style={{ textAlign: 'right', flexShrink: 0 }}>
      <div style={{ fontSize: 12, color: 'var(--accent-green)', fontWeight: 600 }}>{ward.resolved}</div>
      <div style={{ fontSize: 10, color: 'var(--ink-light)' }}>resolved</div>
      <div style={{ fontSize: 12, color: ward.pending > 15 ? 'var(--accent-red)' : 'var(--accent-amber)', fontWeight: 600, marginTop: 2 }}>{ward.pending}</div>
      <div style={{ fontSize: 10, color: 'var(--ink-light)' }}>pending</div>
    </div>
  </div>
);

// SVG-based ward map (since leaflet needs DOM setup, we build a clean SVG grid)
const WardMapSVG = ({ wards, selectedWard, onSelect }) => {
  const cols = 4;
  const cellW = 120, cellH = 90, gap = 8, pad = 20;
  const rows = Math.ceil(wards.length / cols);
  const svgW = cols * (cellW + gap) - gap + pad * 2;
  const svgH = rows * (cellH + gap) - gap + pad * 2;

  return (
    <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="wardShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.08" />
        </filter>
      </defs>
      {wards.map((ward, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = pad + col * (cellW + gap);
        const y = pad + row * (cellH + gap);
        const color = getScoreColor(ward.healthScore);
        const isSelected = selectedWard?.id === ward.id;

        return (
          <g key={ward.id} onClick={() => onSelect(ward)} style={{ cursor: 'pointer' }}>
            <rect
              x={x} y={y} width={cellW} height={cellH}
              rx="10" ry="10"
              fill={isSelected ? '#E8EFFA' : 'white'}
              stroke={isSelected ? '#1A4B8C' : 'rgba(13,27,42,0.1)'}
              strokeWidth={isSelected ? 2 : 1}
              filter="url(#wardShadow)"
            />
            {/* Health bar at bottom */}
            <rect x={x + 10} y={y + cellH - 8} width={cellW - 20} height={4} rx="2" fill="rgba(13,27,42,0.06)" />
            <rect x={x + 10} y={y + cellH - 8} width={(cellW - 20) * (ward.healthScore / 100)} height={4} rx="2" fill={color} />

            {/* Score circle */}
            <circle cx={x + 24} cy={y + 28} r={18} fill="none" stroke="rgba(13,27,42,0.06)" strokeWidth="3" />
            <circle cx={x + 24} cy={y + 28} r={18} fill="none" stroke={color} strokeWidth="3"
              strokeDasharray={`${2 * Math.PI * 18 * ward.healthScore / 100} ${2 * Math.PI * 18}`}
              strokeLinecap="round"
              transform={`rotate(-90 ${x + 24} ${y + 28})`}
            />
            <text x={x + 24} y={y + 32} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700, fill: color, fontFamily: 'var(--font-body)' }}>{ward.healthScore}</text>

            {/* Ward name */}
            <text x={x + 50} y={y + 22} style={{ fontSize: 11, fontWeight: 700, fill: '#0D1B2A', fontFamily: 'var(--font-body)' }}>{ward.name}</text>
            <text x={x + 50} y={y + 35} style={{ fontSize: 10, fill: '#4A5568', fontFamily: 'var(--font-body)' }}>{ward.totalComplaints} complaints</text>
            <text x={x + 50} y={y + 48} style={{ fontSize: 10, fill: '#4A5568', fontFamily: 'var(--font-body)' }}>Top: {ward.topIssue}</text>

            {/* Pending badge if high */}
            {ward.pending > 15 && (
              <>
                <circle cx={x + cellW - 14} cy={y + 14} r={11} fill="#C0392B" />
                <text x={x + cellW - 14} y={y + 18} textAnchor="middle" style={{ fontSize: 10, fontWeight: 700, fill: 'white', fontFamily: 'var(--font-body)' }}>{ward.pending}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const WardPage = () => {
  const [selected, setSelected] = useState(null);
  const sorted = [...WARDS].sort((a, b) => a.healthScore - b.healthScore);
  const critical = WARDS.filter(w => w.healthScore < 50);
  const healthy = WARDS.filter(w => w.healthScore >= 75);

  return (
    <div style={{ display: 'flex', gap: 'var(--space-5)', height: 'calc(100vh - 64px - 48px)' }}>
      {/* Left: list */}
      <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', overflowY: 'auto', flexShrink: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-3)' }}>
          {[
            { label: 'Critical', count: critical.length, color: 'var(--accent-red)', bg: 'var(--accent-red-pale)' },
            { label: 'Moderate', count: WARDS.filter(w => w.healthScore >= 50 && w.healthScore < 75).length, color: 'var(--accent-amber)', bg: 'var(--accent-amber-pale)' },
            { label: 'Healthy', count: healthy.length, color: 'var(--accent-green)', bg: 'var(--accent-green-pale)' },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, borderRadius: 'var(--r-md)', padding: 'var(--space-3)', textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontFamily: 'var(--font-display)', color: s.color }}>{s.count}</div>
              <div style={{ fontSize: 10, color: s.color, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {sorted.map(w => <WardCard key={w.id} ward={w} selected={selected?.id === w.id} onClick={setSelected} />)}
      </div>

      {/* Right: map + detail */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', minWidth: 0 }}>
        {/* SVG Map */}
        <Card style={{ flex: 1, overflow: 'hidden' }} padding="var(--space-4)">
          <SectionHeader title="Ward Health Grid" subtitle="Click a ward to inspect" />
          <div style={{ height: 'calc(100% - 52px)', overflow: 'auto' }}>
            <WardMapSVG wards={WARDS} selectedWard={selected} onSelect={w => setSelected(selected?.id === w.id ? null : w)} />
          </div>
        </Card>

        {/* Detail */}
        {selected && (
          <Card padding="var(--space-5)">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              <ScoreRing score={selected.healthScore} size={64} strokeWidth={5} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 20 }}>{selected.name}</h3>
                  <Badge variant={selected.healthScore >= 75 ? 'resolved' : selected.healthScore >= 50 ? 'pending' : 'escalated'}>
                    {selected.healthScore >= 75 ? 'Healthy' : selected.healthScore >= 50 ? 'Moderate' : 'Critical'}
                  </Badge>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, auto)', gap: '0 24px' }}>
                  {[
                    { l: 'Population', v: selected.population.toLocaleString() },
                    { l: 'Total Complaints', v: selected.totalComplaints },
                    { l: 'Resolved', v: selected.resolved },
                    { l: 'Pending', v: selected.pending },
                    { l: 'Top Issue', v: selected.topIssue },
                  ].map(({ l, v }) => (
                    <div key={l}>
                      <div style={{ fontSize: 10, color: 'var(--ink-light)', marginBottom: 2, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{l}</div>
                      <div style={{ fontSize: 16, fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-light)' }}
              >✕</button>
            </div>

            {/* Resolution bar */}
            <div style={{ marginTop: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: 'var(--ink-light)' }}>Resolution Rate</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{Math.round(selected.resolved / selected.totalComplaints * 100)}%</span>
              </div>
              <div style={{ height: 8, background: 'var(--canvas-warm)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${selected.resolved / selected.totalComplaints * 100}%`,
                  background: getScoreColor(selected.healthScore), borderRadius: 4,
                  transition: 'width 0.6s ease',
                }} />
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};