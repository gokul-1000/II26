import React, { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts';
import { TREND_DATA, DEPARTMENT_PERFORMANCE, SENTIMENT_TREND, CATEGORY_DATA } from '../data/mockData';
import { Card, SectionHeader } from '../components/ui';

const CT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--surface)', border: 'var(--border)', borderRadius: 'var(--r-md)', padding: '10px 14px', boxShadow: 'var(--shadow-md)', fontSize: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 2, alignItems: 'center' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <span style={{ color: 'var(--ink-light)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const DeptRow = ({ dept }) => (
  <div style={{ padding: 'var(--space-4) 0', borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
    <div style={{ width: 120, fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{dept.dept}</div>
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>{dept.resolved}/{dept.assigned} resolved</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: dept.score >= 75 ? 'var(--accent-green)' : dept.score >= 60 ? 'var(--accent-amber)' : 'var(--accent-red)' }}>{dept.score}%</span>
      </div>
      <div style={{ height: 6, background: 'var(--canvas-warm)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 3,
          width: `${(dept.resolved / dept.assigned) * 100}%`,
          background: dept.score >= 75 ? 'var(--accent-green)' : dept.score >= 60 ? 'var(--accent-amber)' : 'var(--accent-red)',
          transition: 'width 0.8s ease',
        }} />
      </div>
    </div>
    <div style={{ textAlign: 'right', flexShrink: 0, width: 80 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: dept.avgDays > 7 ? 'var(--accent-red)' : 'var(--ink)' }}>{dept.avgDays}d</div>
      <div style={{ fontSize: 10, color: 'var(--ink-light)' }}>avg resolve</div>
    </div>
  </div>
);

const radarData = DEPARTMENT_PERFORMANCE.map(d => ({ dept: d.dept.split(' ')[0], score: d.score }));

export const AnalyticsPage = () => {
  const [period, setPeriod] = useState('6m');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', maxWidth: 1400 }}>
      {/* Period toggle */}
      <div style={{ display: 'flex', gap: 6 }}>
        {['1m', '3m', '6m', '1y'].map(p => (
          <button key={p} onClick={() => setPeriod(p)} style={{
            padding: '5px 14px', borderRadius: 'var(--r-full)', fontSize: 12, fontWeight: period === p ? 600 : 400,
            background: period === p ? 'var(--ink)' : 'var(--surface)',
            color: period === p ? 'white' : 'var(--ink-light)',
            border: 'var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}>{p}</button>
        ))}
      </div>

      {/* Main trend */}
      <Card>
        <SectionHeader title="Complaint Volume & Resolution" subtitle="Trend over selected period" />
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={TREND_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1A4B8C" stopOpacity={0.12} />
                <stop offset="95%" stopColor="#1A4B8C" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2A7A4B" stopOpacity={0.12} />
                <stop offset="95%" stopColor="#2A7A4B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,27,42,0.06)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CT />} />
            <Area type="monotone" dataKey="complaints" name="Submitted" stroke="#1A4B8C" strokeWidth={2} fill="url(#gC)" />
            <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#2A7A4B" strokeWidth={2} fill="url(#gR)" />
            <Area type="monotone" dataKey="escalated" name="Escalated" stroke="#C0392B" strokeWidth={1.5} fill="none" strokeDasharray="4 2" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* 2 col */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        {/* Sentiment weekly */}
        <Card>
          <SectionHeader title="Weekly Sentiment" subtitle="Citizen emotional distribution" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={SENTIMENT_TREND} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,27,42,0.06)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CT />} />
              <Bar dataKey="angry" name="Angry" stackId="a" fill="#C0392B" />
              <Bar dataKey="frustrated" name="Frustrated" stackId="a" fill="#E8813A" />
              <Bar dataKey="neutral" name="Neutral" stackId="a" fill="#94A3B8" />
              <Bar dataKey="satisfied" name="Satisfied" stackId="a" fill="#2A7A4B" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Dept radar */}
        <Card>
          <SectionHeader title="Department Performance" subtitle="Score comparison" />
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(13,27,42,0.08)" />
              <PolarAngleAxis dataKey="dept" tick={{ fontSize: 11, fill: 'var(--ink-light)' }} />
              <Radar name="Score" dataKey="score" stroke="#1A4B8C" fill="#1A4B8C" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Department table */}
      <Card>
        <SectionHeader title="Department Accountability" subtitle="Resolution rates, average days, SLA performance" />
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: '8px 0', borderBottom: 'var(--border)' }}>
            <span style={{ width: 120, fontSize: 11, fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Department</span>
            <span style={{ flex: 1, fontSize: 11, fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Resolution Progress</span>
            <span style={{ width: 80, textAlign: 'right', fontSize: 11, fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Avg Days</span>
          </div>
          {DEPARTMENT_PERFORMANCE.map(d => <DeptRow key={d.dept} dept={d} />)}
        </div>
      </Card>

      {/* Category breakdown */}
      <Card>
        <SectionHeader title="Category Distribution" subtitle="Complaint types across all wards" />
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={CATEGORY_DATA} layout="vertical" margin={{ top: 4, right: 20, bottom: 0, left: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,27,42,0.06)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: 'var(--ink)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CT />} />
            <Bar dataKey="value" name="Share %" radius={[0, 4, 4, 0]}>
              {CATEGORY_DATA.map((entry, i) => (
                <rect key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};