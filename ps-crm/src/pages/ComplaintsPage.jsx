import React, { useState, useMemo } from 'react';
import { Filter, Plus, MessageSquare, Smartphone, Monitor, Globe, ChevronRight, X, Brain, User, Calendar, Tag } from 'lucide-react';
import { COMPLAINTS } from '../data/mockData';
import { Card, Badge, SentimentDot, Button, Avatar, Divider } from '../components/ui';
import { useApp } from '../context/AppContext';

const CHANNELS = { web: Globe, whatsapp: Smartphone, kiosk: Monitor, mobile: Smartphone };
const STATUS_OPTS = ['all', 'open', 'progress', 'pending', 'resolved', 'escalated'];
const PRIORITY_OPTS = ['all', 'critical', 'high', 'medium', 'low'];

const ComplaintRow = ({ complaint, selected, onClick }) => {
  const ChIcon = CHANNELS[complaint.channel] || Globe;
  return (
    <div
      onClick={() => onClick(complaint)}
      style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
        padding: 'var(--space-4) var(--space-5)',
        borderBottom: 'var(--border)',
        background: selected ? 'var(--accent-blue-pale)' : 'transparent',
        cursor: 'pointer', transition: 'var(--t-fast)',
      }}
      onMouseEnter={e => { if (!selected) e.currentTarget.style.background = 'var(--canvas)'; }}
      onMouseLeave={e => { if (!selected) e.currentTarget.style.background = 'transparent'; }}
    >
      <SentimentDot sentiment={complaint.sentiment} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 280 }}>
            {complaint.title}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-light)' }}>{complaint.id}</span>
          <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>·</span>
          <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>{complaint.ward}</span>
          <span style={{ fontSize: 11, color: 'var(--ink-light)' }}>·</span>
          <ChIcon size={11} color="var(--ink-light)" />
          <span style={{ fontSize: 11, color: 'var(--ink-light)', textTransform: 'capitalize' }}>{complaint.channel}</span>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <Badge variant={complaint.priority}>{complaint.priority}</Badge>
        <Badge variant={complaint.status}>{complaint.status}</Badge>
        <ChevronRight size={14} color="var(--ink-light)" />
      </div>
    </div>
  );
};

const DetailPanel = ({ complaint, onClose }) => {
  if (!complaint) return (
    <div style={{ flex: '0 0 360px', background: 'var(--surface)', borderLeft: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', color: 'var(--ink-light)', padding: 40 }}>
        <MessageSquare size={32} style={{ opacity: 0.2, marginBottom: 12 }} />
        <div style={{ fontSize: 14, fontFamily: 'var(--font-display)' }}>Select a grievance</div>
        <div style={{ fontSize: 12, marginTop: 4 }}>Click any row to view details</div>
      </div>
    </div>
  );

  return (
    <div style={{ flex: '0 0 380px', background: 'var(--surface)', borderLeft: 'var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: 'var(--space-5)', borderBottom: 'var(--border)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-light)', marginBottom: 4 }}>{complaint.id}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: 1.3, maxWidth: 280 }}>{complaint.title}</div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-light)', padding: 4 }}>
          <X size={16} />
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 'var(--space-5)' }}>
        {/* Status row */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 'var(--space-5)' }}>
          <Badge variant={complaint.status}>{complaint.status}</Badge>
          <Badge variant={complaint.priority}>{complaint.priority}</Badge>
        </div>

        {/* AI Summary */}
        <div style={{ background: 'var(--accent-blue-pale)', borderRadius: 'var(--r-md)', padding: 'var(--space-4)', marginBottom: 'var(--space-5)', borderLeft: '3px solid var(--accent-blue)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <Brain size={13} color="var(--accent-blue-light)" />
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent-blue-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Analysis</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--ink)', lineHeight: 1.6 }}>{complaint.aiSummary}</p>
        </div>

        {/* Meta */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
          {[
            { icon: User, label: 'Citizen', value: complaint.citizen },
            { icon: Calendar, label: 'Filed', value: complaint.date },
            { icon: Tag, label: 'Department', value: complaint.department },
            { icon: Tag, label: 'Category', value: complaint.category },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon size={14} color="var(--ink-light)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: 'var(--ink-light)', width: 80, flexShrink: 0 }}>{label}</span>
              <span style={{ fontSize: 12, color: 'var(--ink)', fontWeight: 500 }}>{value}</span>
            </div>
          ))}
        </div>

        <Divider style={{ marginBottom: 'var(--space-4)' }} />

        {/* Sentiment */}
        <div style={{ marginBottom: 'var(--space-5)' }}>
          <div style={{ fontSize: 12, color: 'var(--ink-light)', marginBottom: 8, fontWeight: 500 }}>Sentiment Analysis</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <SentimentDot sentiment={complaint.sentiment} />
            <span style={{ fontSize: 13, color: 'var(--ink)', textTransform: 'capitalize' }}>{complaint.sentiment}</span>
            <div style={{ flex: 1, height: 4, background: 'var(--canvas-warm)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 2, width: `${complaint.sentimentScore * 100}%`,
                background: complaint.sentimentScore > 0.7 ? 'var(--accent-red)' : complaint.sentimentScore > 0.4 ? 'var(--accent-amber)' : 'var(--accent-green)',
              }} />
            </div>
            <span style={{ fontSize: 11, color: 'var(--ink-light)', fontFamily: 'var(--font-mono)' }}>{Math.round(complaint.sentimentScore * 100)}%</span>
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 'var(--space-5)' }}>
          {complaint.tags.map(tag => (
            <span key={tag} style={{ fontSize: 11, padding: '3px 8px', background: 'var(--canvas-warm)', borderRadius: 'var(--r-full)', color: 'var(--ink-light)' }}>
              #{tag}
            </span>
          ))}
        </div>

        {/* Timeline */}
        <div style={{ fontSize: 12, color: 'var(--ink-light)', marginBottom: 8, fontWeight: 500 }}>Timeline</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { label: 'Submitted', time: complaint.date, done: true },
            { label: 'AI Classified & Routed', time: complaint.date, done: true },
            { label: `Assigned to ${complaint.department}`, time: complaint.date, done: ['progress', 'resolved', 'escalated'].includes(complaint.status) },
            { label: 'Under Review', time: '—', done: complaint.status === 'progress' || complaint.status === 'resolved' },
            { label: 'Resolved', time: '—', done: complaint.status === 'resolved' },
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', paddingBottom: i < 4 ? 12 : 0 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 16, flexShrink: 0 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: step.done ? 'var(--accent-green)' : 'var(--canvas-warm)', border: `2px solid ${step.done ? 'var(--accent-green)' : 'rgba(13,27,42,0.15)'}`, flexShrink: 0 }} />
                {i < 4 && <div style={{ width: 2, flex: 1, background: step.done ? 'var(--accent-green-pale)' : 'var(--canvas-warm)', marginTop: 2 }} />}
              </div>
              <div>
                <div style={{ fontSize: 12, color: step.done ? 'var(--ink)' : 'var(--ink-light)', fontWeight: step.done ? 500 : 400 }}>{step.label}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-light)' }}>{step.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ padding: 'var(--space-4)', borderTop: 'var(--border)', display: 'flex', gap: 8 }}>
        <Button variant="primary" size="sm" style={{ flex: 1, justifyContent: 'center' }}>Update Status</Button>
        <Button variant="ghost" size="sm">Escalate</Button>
        <Button variant="ghost" size="sm">Assign</Button>
      </div>
    </div>
  );
};

export const ComplaintsPage = () => {
  const { searchQuery } = useApp();
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => COMPLAINTS.filter(c => {
    const matchStatus = status === 'all' || c.status === status;
    const matchPriority = priority === 'all' || c.priority === priority;
    const matchSearch = !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.id.toLowerCase().includes(searchQuery.toLowerCase()) || c.ward.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchPriority && matchSearch;
  }), [status, priority, searchQuery]);

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px - 48px)', gap: 'var(--space-5)' }}>
      {/* List panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Filters */}
        <Card padding="var(--space-4)" style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-light)' }}>
            <Filter size={14} />
            <span style={{ fontSize: 12, fontWeight: 500 }}>Filter</span>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {STATUS_OPTS.map(s => (
              <button key={s} onClick={() => setStatus(s)} style={{
                padding: '4px 12px', borderRadius: 'var(--r-full)', fontSize: 12, fontWeight: status === s ? 600 : 400,
                background: status === s ? 'var(--accent-blue)' : 'var(--canvas)',
                color: status === s ? 'white' : 'var(--ink-light)',
                border: 'var(--border)', cursor: 'pointer', textTransform: 'capitalize',
                fontFamily: 'var(--font-body)',
              }}>{s}</button>
            ))}
          </div>
          <div style={{ width: 1, height: 20, background: 'var(--canvas-warm)' }} />
          <div style={{ display: 'flex', gap: 6 }}>
            {PRIORITY_OPTS.map(p => (
              <button key={p} onClick={() => setPriority(p)} style={{
                padding: '4px 12px', borderRadius: 'var(--r-full)', fontSize: 12, fontWeight: priority === p ? 600 : 400,
                background: priority === p ? 'var(--ink)' : 'var(--canvas)',
                color: priority === p ? 'white' : 'var(--ink-light)',
                border: 'var(--border)', cursor: 'pointer', textTransform: 'capitalize',
                fontFamily: 'var(--font-body)',
              }}>{p}</button>
            ))}
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <Button variant="primary" size="sm" icon={Plus}>New Grievance</Button>
          </div>
        </Card>

        {/* Table */}
        <Card padding="0" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: '12px var(--space-5)', borderBottom: 'var(--border)', background: 'var(--canvas)' }}>
            <span style={{ width: 8 }} />
            <span style={{ flex: 1, fontSize: 11, fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Grievance</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-light)', textTransform: 'uppercase', letterSpacing: '0.06em', minWidth: 160, textAlign: 'right' }}>Priority / Status</span>
          </div>
          <div style={{ flex: 1, overflow: 'auto' }}>
            {filtered.length === 0 ? (
              <div style={{ padding: 48, textAlign: 'center', color: 'var(--ink-light)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, marginBottom: 6 }}>No results</div>
                <div style={{ fontSize: 13 }}>Try adjusting your filters</div>
              </div>
            ) : (
              filtered.map(c => (
                <ComplaintRow
                  key={c.id}
                  complaint={c}
                  selected={selected?.id === c.id}
                  onClick={setSelected}
                />
              ))
            )}
          </div>
          <div style={{ padding: '10px var(--space-5)', borderTop: 'var(--border)', fontSize: 12, color: 'var(--ink-light)', background: 'var(--canvas)' }}>
            Showing {filtered.length} of {COMPLAINTS.length} grievances
          </div>
        </Card>
      </div>

      {/* Detail panel */}
      <DetailPanel complaint={selected} onClose={() => setSelected(null)} />
    </div>
  );
};