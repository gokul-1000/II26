import React from 'react';
import { FileText, CheckCircle, Clock, AlertTriangle, TrendingUp, Brain, Zap } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, Legend,
} from 'recharts';
import { KPI_STATS, TREND_DATA, CATEGORY_DATA, COMPLAINTS, AI_INSIGHTS, SENTIMENT_TREND } from '../data/mockData';
import { KPICard, Card, SectionHeader, Badge, SentimentDot, ScoreRing } from '../components/ui';
import { useApp } from '../context/AppContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--surface)', border: 'var(--border)', borderRadius: 'var(--r-md)', padding: '10px 14px', boxShadow: 'var(--shadow-md)', fontSize: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 6, color: 'var(--ink)' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
          <span style={{ color: 'var(--ink-light)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const InsightCard = ({ insight }) => {
  const severityColor = { critical: 'var(--accent-red)', warning: 'var(--accent-amber)', info: 'var(--accent-blue)' };
  const typeIcon = { pattern: '⬡', prediction: '◈', sentiment: '◉', rootcause: '◎' };
  return (
    <div style={{
      padding: 'var(--space-5)', borderRadius: 'var(--r-md)',
      background: 'var(--canvas)', border: 'var(--border-strong)',
      borderLeft: `3px solid ${severityColor[insight.severity]}`,
      transition: 'var(--t-base)',
    }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--canvas)'}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16, color: severityColor[insight.severity] }}>{typeIcon[insight.type]}</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{insight.title}</span>
        </div>
        <span style={{ fontSize: 11, color: 'var(--ink-light)', whiteSpace: 'nowrap', marginLeft: 8 }}>{Math.round((Date.now() - new Date(insight.timestamp)) / 3600000)}h ago</span>
      </div>
      <p style={{ fontSize: 12, color: 'var(--ink-light)', lineHeight: 1.6, marginBottom: 10 }}>{insight.body}</p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ height: 4, width: 60, background: 'var(--canvas-warm)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${insight.confidence}%`, background: severityColor[insight.severity], borderRadius: 2 }} />
          </div>
          <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>{insight.confidence}% confidence</span>
        </div>
        {insight.actionable && (
          <button style={{ fontSize: 11, color: 'var(--accent-blue-light)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
            Take Action →
          </button>
        )}
      </div>
    </div>
  );
};

export const DashboardPage = () => {
  const { setActivePage } = useApp();
  const recent = COMPLAINTS.slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: 1400 }}>
      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
        <KPICard label="Total Grievances" value={KPI_STATS.totalComplaints.toLocaleString()} sub="All time" icon={FileText} color="var(--accent-blue)" trend="12%" trendPositive={false} />
        <KPICard label="Resolved This Month" value={KPI_STATS.resolvedThisMonth} sub="Mar 2024" icon={CheckCircle} color="var(--accent-green)" trend="8%" trendPositive={true} />
        <KPICard label="Avg Resolution" value={`${KPI_STATS.avgResolutionDays}d`} sub="Days per complaint" icon={Clock} color="var(--accent-amber)" trend="0.3d" trendPositive={true} />
        <KPICard label="Pending Escalations" value={KPI_STATS.pendingEscalations} sub="Require attention" icon={AlertTriangle} color="var(--accent-red)" trend="4" trendPositive={false} />
        <KPICard label="Ward Health Avg" value={`${KPI_STATS.wardHealthAvg}%`} sub="Across 32 wards" icon={TrendingUp} color="var(--accent-blue)" trend="3pts" trendPositive={true} />
        <KPICard label="AI Classified" value={`${KPI_STATS.aiClassified}%`} sub="Auto-routed" icon={Brain} color="var(--accent-saffron)" />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-5)' }}>
        {/* Trend chart */}
        <Card>
          <SectionHeader title="Complaint Trends" subtitle="6-month overview" />
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={TREND_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gradComplaints" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A4B8C" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1A4B8C" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2A7A4B" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2A7A4B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,27,42,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="complaints" name="Submitted" stroke="#1A4B8C" strokeWidth={2} fill="url(#gradComplaints)" />
              <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#2A7A4B" strokeWidth={2} fill="url(#gradResolved)" />
              <Area type="monotone" dataKey="escalated" name="Escalated" stroke="#C0392B" strokeWidth={1.5} fill="none" strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Category donut */}
        <Card>
          <SectionHeader title="By Category" />
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {CATEGORY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ fontSize: 12, borderRadius: 8, border: 'var(--border)', boxShadow: 'var(--shadow-sm)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px' }}>
            {CATEGORY_DATA.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: c.color, flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>{c.name}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink)' }}>{c.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        {/* Recent complaints */}
        <Card>
          <SectionHeader
            title="Recent Grievances"
            subtitle="Latest submissions"
            action={<button onClick={() => setActivePage('complaints')} style={{ fontSize: 12, color: 'var(--accent-blue-light)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>View all →</button>}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {recent.map(c => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', padding: '10px 0', borderBottom: 'var(--border)' }}>
                <SentimentDot sentiment={c.sentiment} style={{ marginTop: 4 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>{c.ward}</span>
                    <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>·</span>
                    <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--ink-light)' }}>{c.id}</span>
                  </div>
                </div>
                <Badge variant={c.status}>{c.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Insights preview */}
        <Card>
          <SectionHeader
            title="AI Insights"
            subtitle="Machine-detected patterns"
            action={
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Zap size={13} color="var(--accent-saffron)" />
                <button onClick={() => setActivePage('ai-insights')} style={{ fontSize: 12, color: 'var(--accent-blue-light)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>All insights →</button>
              </div>
            }
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {AI_INSIGHTS.slice(0, 3).map(insight => <InsightCard key={insight.id} insight={insight} />)}
          </div>
        </Card>
      </div>

      {/* Sentiment chart */}
      <Card>
        <SectionHeader title="Citizen Sentiment — This Week" subtitle="Emotional tone of submitted grievances" />
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={SENTIMENT_TREND} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,27,42,0.06)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            <Bar dataKey="angry" name="Angry" stackId="a" fill="#C0392B" radius={[0, 0, 0, 0]} />
            <Bar dataKey="frustrated" name="Frustrated" stackId="a" fill="#E8813A" />
            <Bar dataKey="neutral" name="Neutral" stackId="a" fill="#94A3B8" />
            <Bar dataKey="satisfied" name="Satisfied" stackId="a" fill="#2A7A4B" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};