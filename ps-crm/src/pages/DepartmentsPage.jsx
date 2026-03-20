import React from 'react';
import { DEPARTMENT_PERFORMANCE } from '../data/mockData';
import { Card, SectionHeader, ScoreRing, Badge } from '../components/ui';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const CT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--surface)', border: 'var(--border)', borderRadius: 8, padding: '10px 14px', boxShadow: 'var(--shadow-md)', fontSize: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => <div key={i} style={{ display: 'flex', gap: 8 }}><span style={{ color: 'var(--ink-light)' }}>{p.name}:</span><b>{p.value}</b></div>)}
    </div>
  );
};

export const DepartmentsPage = () => {
  const radarData = DEPARTMENT_PERFORMANCE.map(d => ({ dept: d.dept.split(' ')[0], score: d.score, resolved: Math.round(d.resolved / d.assigned * 100) }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', maxWidth: 1200 }}>
      {/* Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
        {DEPARTMENT_PERFORMANCE.map(dept => (
          <Card key={dept.dept} hover>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
              <ScoreRing score={dept.score} size={52} strokeWidth={5} />
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>{dept.dept}</div>
                <Badge variant={dept.score >= 75 ? 'resolved' : dept.score >= 60 ? 'pending' : 'escalated'}>
                  {dept.score >= 75 ? 'On Track' : dept.score >= 60 ? 'Moderate' : 'Needs Attention'}
                </Badge>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-3)' }}>
              {[
                { l: 'Assigned', v: dept.assigned },
                { l: 'Resolved', v: dept.resolved },
                { l: 'Avg Days', v: `${dept.avgDays}d` },
              ].map(({ l, v }) => (
                <div key={l} style={{ textAlign: 'center', padding: 'var(--space-3)', background: 'var(--canvas)', borderRadius: 'var(--r-sm)' }}>
                  <div style={{ fontSize: 18, fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>{v}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-light)', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'var(--space-3)' }}>
              <div style={{ height: 6, background: 'var(--canvas-warm)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(dept.resolved / dept.assigned) * 100}%`, background: dept.score >= 75 ? 'var(--accent-green)' : dept.score >= 60 ? 'var(--accent-amber)' : 'var(--accent-red)', borderRadius: 3 }} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        <Card>
          <SectionHeader title="Resolution Rate Comparison" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DEPARTMENT_PERFORMANCE} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(13,27,42,0.06)" vertical={false} />
              <XAxis dataKey="dept" tick={{ fontSize: 10, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} tickFormatter={v => v.split(' ')[0]} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--ink-light)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CT />} />
              <Bar dataKey="assigned" name="Assigned" fill="var(--accent-blue-pale)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="resolved" name="Resolved" fill="var(--accent-blue)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionHeader title="Performance Radar" />
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(13,27,42,0.08)" />
              <PolarAngleAxis dataKey="dept" tick={{ fontSize: 11, fill: 'var(--ink-light)' }} />
              <Radar name="Score" dataKey="score" stroke="var(--accent-blue)" fill="var(--accent-blue)" fillOpacity={0.12} strokeWidth={2} />
              <Radar name="Resolution %" dataKey="resolved" stroke="var(--accent-green)" fill="var(--accent-green)" fillOpacity={0.1} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};