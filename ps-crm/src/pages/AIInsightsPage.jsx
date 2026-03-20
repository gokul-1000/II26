import React, { useState } from 'react';
import { Brain, Zap, TrendingUp, AlertTriangle, Heart, Search } from 'lucide-react';
import { AI_INSIGHTS } from '../data/mockData';
import { Card, SectionHeader, Badge, Button } from '../components/ui';

const TYPE_META = {
  pattern: { icon: Search, label: 'Pattern Detected', color: 'var(--accent-blue)', bg: 'var(--accent-blue-pale)' },
  prediction: { icon: TrendingUp, label: 'Prediction', color: 'var(--accent-amber)', bg: 'var(--accent-amber-pale)' },
  sentiment: { icon: Heart, label: 'Sentiment Shift', color: 'var(--accent-green)', bg: 'var(--accent-green-pale)' },
  rootcause: { icon: AlertTriangle, label: 'Root Cause', color: 'var(--accent-red)', bg: 'var(--accent-red-pale)' },
};

const InsightFull = ({ insight }) => {
  const meta = TYPE_META[insight.type];
  const Icon = meta.icon;
  const severityColor = { critical: 'var(--accent-red)', warning: 'var(--accent-amber)', info: 'var(--accent-green)' };

  return (
    <Card hover style={{ borderLeft: `4px solid ${severityColor[insight.severity]}` }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
        <div style={{ width: 40, height: 40, borderRadius: 'var(--r-md)', background: meta.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon size={18} color={meta.color} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: meta.color, textTransform: 'uppercase', letterSpacing: '0.08em', background: meta.bg, padding: '2px 8px', borderRadius: 'var(--r-full)' }}>{meta.label}</span>
            <Badge variant={insight.severity === 'critical' ? 'escalated' : insight.severity === 'warning' ? 'pending' : 'progress'}>
              {insight.severity}
            </Badge>
            {insight.actionable && <Badge variant="open">Actionable</Badge>}
          </div>
          <h3 style={{ fontSize: 16 }}>{insight.title}</h3>
        </div>
        <span style={{ fontSize: 11, color: 'var(--ink-light)', flexShrink: 0 }}>{new Date(insight.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
      </div>

      <p style={{ fontSize: 13, color: 'var(--ink-light)', lineHeight: 1.7, marginBottom: 'var(--space-4)' }}>{insight.body}</p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div>
            <div style={{ fontSize: 10, color: 'var(--ink-light)', marginBottom: 4, fontWeight: 500 }}>AI Confidence</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ height: 6, width: 120, background: 'var(--canvas-warm)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${insight.confidence}%`, background: meta.color, borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: meta.color }}>{insight.confidence}%</span>
            </div>
          </div>
        </div>
        {insight.actionable && (
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" size="sm">Dismiss</Button>
            <Button variant="primary" size="sm" icon={Zap}>Take Action</Button>
          </div>
        )}
      </div>
    </Card>
  );
};

// Mock extra insights for the page
const EXTRA_INSIGHTS = [
  { id: 5, type: 'pattern', severity: 'info', title: 'WhatsApp Submissions Surging', body: 'WhatsApp channel now accounts for 38% of all submissions, up from 21% last quarter. Mobile-first approach gaining traction. Consider deploying WhatsApp-native acknowledgment responses.', confidence: 97, timestamp: '2024-03-12T10:00:00', actionable: false },
  { id: 6, type: 'prediction', severity: 'warning', title: 'Sanitation Complaints Likely to Peak Next Week', body: 'Historical data + weather forecast correlation suggests sanitation complaints spike 40-60% during heat waves. Temperature forecast for next 7 days exceeds 38°C. Pre-deployment of additional sanitation vehicles recommended.', confidence: 73, timestamp: '2024-03-12T08:00:00', actionable: true },
];

const ALL_INSIGHTS = [...AI_INSIGHTS, ...EXTRA_INSIGHTS];

export const AIInsightsPage = () => {
  const [filter, setFilter] = useState('all');
  const types = ['all', 'pattern', 'prediction', 'sentiment', 'rootcause'];
  const filtered = ALL_INSIGHTS.filter(i => filter === 'all' || i.type === filter);

  return (
    <div style={{ maxWidth: 900 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)', padding: 'var(--space-5)', background: 'linear-gradient(135deg, var(--ink), var(--ink-muted))', borderRadius: 'var(--r-xl)', color: 'white' }}>
        <div style={{ width: 48, height: 48, borderRadius: 'var(--r-md)', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Brain size={24} color="white" />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 2 }}>AI Intelligence Engine</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>Continuously scanning for patterns, anomalies, and predictive signals across all grievance data</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-4)' }}>
          {[
            { label: 'Insights Today', val: ALL_INSIGHTS.length },
            { label: 'Actionable', val: ALL_INSIGHTS.filter(i => i.actionable).length },
            { label: 'Avg Confidence', val: `${Math.round(ALL_INSIGHTS.reduce((s, i) => s + i.confidence, 0) / ALL_INSIGHTS.length)}%` },
          ].map(({ label, val }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontFamily: 'var(--font-display)', color: 'white' }}>{val}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
        {types.map(t => {
          const meta = t === 'all' ? { label: 'All Insights', color: 'var(--ink)' } : { ...TYPE_META[t], label: TYPE_META[t].label };
          return (
            <button key={t} onClick={() => setFilter(t)} style={{
              padding: '6px 16px', borderRadius: 'var(--r-full)', fontSize: 12, fontWeight: filter === t ? 600 : 400,
              background: filter === t ? (t === 'all' ? 'var(--ink)' : meta.bg) : 'var(--surface)',
              color: filter === t ? (t === 'all' ? 'white' : meta.color) : 'var(--ink-light)',
              border: 'var(--border)', cursor: 'pointer', fontFamily: 'var(--font-body)',
              textTransform: 'capitalize',
            }}>{t === 'all' ? `All (${ALL_INSIGHTS.length})` : t}</button>
          );
        })}
      </div>

      {/* Insights */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {filtered.map(insight => <InsightFull key={insight.id} insight={insight} />)}
      </div>

      {/* Footer note */}
      <div style={{ marginTop: 'var(--space-6)', padding: 'var(--space-4)', background: 'var(--canvas-cool)', borderRadius: 'var(--r-md)', fontSize: 12, color: 'var(--ink-light)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Brain size={14} />
        <span>AI insights are generated automatically from complaint data using pattern detection, sentiment analysis, and predictive modeling. Always validate critical insights before taking action.</span>
      </div>
    </div>
  );
};