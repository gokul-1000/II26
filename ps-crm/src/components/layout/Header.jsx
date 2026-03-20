import React, { useState } from 'react';
import { Bell, Search, Globe, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NOTIFICATIONS } from '../../data/mockData';
import { Avatar, Badge } from '../ui';

const PAGE_TITLES = {
  dashboard: { title: 'Overview', sub: 'District intelligence at a glance' },
  complaints: { title: 'Grievance Management', sub: 'All incoming complaints & resolutions' },
  ward: { title: 'Ward Health Map', sub: 'Geographic issue distribution & scores' },
  analytics: { title: 'Analytics & Trends', sub: 'Data-driven governance insights' },
  'ai-insights': { title: 'AI Intelligence', sub: 'Machine-generated patterns, predictions & root causes' },
  departments: { title: 'Department Performance', sub: 'Response rates, SLAs & accountability' },
  settings: { title: 'Settings', sub: 'Configure system preferences' },
};

export const Header = () => {
  const { activePage, searchQuery, setSearchQuery, user } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { title, sub } = PAGE_TITLES[activePage] || PAGE_TITLES.dashboard;
  const unread = NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <header style={{
      height: 64, background: 'var(--surface)', borderBottom: 'var(--border)',
      display: 'flex', alignItems: 'center', padding: '0 var(--space-6)',
      gap: 'var(--space-4)', position: 'sticky', top: 0, zIndex: 50,
    }}>
      {/* Page title */}
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-light)', marginTop: 1 }}>{sub}</div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', width: 280 }}>
        <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-light)' }} />
        <input
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search complaints, wards…"
          style={{
            width: '100%', height: 36,
            padding: '0 36px 0 36px',
            border: 'var(--border)', borderRadius: 'var(--r-full)',
            background: 'var(--canvas)', fontSize: 13,
            fontFamily: 'var(--font-body)', color: 'var(--ink)',
            outline: 'none', transition: 'var(--t-fast)',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--accent-blue-light)'}
          onBlur={e => e.target.style.borderColor = 'rgba(13,27,42,0.08)'}
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-light)' }}>
            <X size={13} />
          </button>
        )}
      </div>

      {/* Language */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setLangOpen(!langOpen)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px',
            border: 'var(--border)', borderRadius: 'var(--r-full)',
            background: langOpen ? 'var(--canvas-warm)' : 'transparent',
            cursor: 'pointer', fontSize: 12, color: 'var(--ink-light)',
            fontFamily: 'var(--font-body)',
          }}
        >
          <Globe size={14} /> EN
        </button>
        {langOpen && (
          <div style={{
            position: 'absolute', top: '110%', right: 0, background: 'var(--surface)',
            border: 'var(--border)', borderRadius: 'var(--r-md)', boxShadow: 'var(--shadow-md)',
            padding: 8, minWidth: 120, zIndex: 200,
          }}>
            {['English', 'हिंदी', 'ਪੰਜਾਬੀ', 'தமிழ்', 'తెలుగు'].map(lang => (
              <button key={lang} onClick={() => setLangOpen(false)} style={{
                display: 'block', width: '100%', padding: '7px 12px', textAlign: 'left',
                border: 'none', background: 'none', cursor: 'pointer', borderRadius: 6,
                fontSize: 13, color: 'var(--ink)', fontFamily: 'var(--font-body)',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--canvas)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >{lang}</button>
            ))}
          </div>
        )}
      </div>

      {/* Notifications */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          style={{
            width: 36, height: 36, borderRadius: 'var(--r-full)',
            background: notifOpen ? 'var(--canvas-warm)' : 'transparent',
            border: 'var(--border)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', color: 'var(--ink-light)',
          }}
        >
          <Bell size={17} />
          {unread > 0 && (
            <span style={{
              position: 'absolute', top: 4, right: 4,
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--accent-saffron)',
              border: '2px solid var(--surface)',
            }} />
          )}
        </button>

        {notifOpen && (
          <div style={{
            position: 'absolute', top: '110%', right: 0,
            background: 'var(--surface)', border: 'var(--border)',
            borderRadius: 'var(--r-lg)', boxShadow: 'var(--shadow-lg)',
            width: 320, zIndex: 200, overflow: 'hidden',
          }}>
            <div style={{ padding: '14px 16px 12px', borderBottom: 'var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>Notifications</span>
              <Badge variant="open">{unread} new</Badge>
            </div>
            {NOTIFICATIONS.map(n => (
              <div key={n.id} style={{
                padding: '12px 16px', borderBottom: 'var(--border)',
                background: n.read ? 'transparent' : 'var(--accent-blue-pale)',
                display: 'flex', gap: 10, alignItems: 'flex-start',
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%', marginTop: 5, flexShrink: 0,
                  background: n.read ? 'var(--canvas-warm)' : 'var(--accent-saffron)',
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.4 }}>{n.message}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-light)', marginTop: 2 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 8, borderLeft: 'var(--border)' }}>
        <Avatar initials={user.avatar} size={34} color="var(--accent-blue)" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{user.name}</div>
          <div style={{ fontSize: 10, color: 'var(--ink-light)' }}>{user.role}</div>
        </div>
      </div>
    </header>
  );
};