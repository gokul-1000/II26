import React from 'react';
import {
  LayoutDashboard, FileText, MapPin, BarChart2, Brain,
  Users, Settings, ChevronLeft, ChevronRight, Bell, Zap
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Avatar, Badge } from '../ui';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'complaints', label: 'Grievances', icon: FileText, badge: '31' },
  { id: 'ward', label: 'Ward Map', icon: MapPin },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'ai-insights', label: 'AI Insights', icon: Brain, badge: '4', badgeColor: 'var(--accent-saffron)' },
  { id: 'departments', label: 'Departments', icon: Users },
];

export const Sidebar = () => {
  const { sidebarOpen, setSidebarOpen, activePage, setActivePage, user } = useApp();
  const w = sidebarOpen ? 240 : 64;

  return (
    <aside style={{
      width: w, minWidth: w, height: '100vh', position: 'sticky', top: 0,
      background: 'var(--ink)', color: 'white',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.25s cubic-bezier(0.4,0,0.2,1), min-width 0.25s cubic-bezier(0.4,0,0.2,1)',
      zIndex: 100, overflow: 'hidden',
      boxShadow: '2px 0 20px rgba(0,0,0,0.15)',
    }}>
      {/* Logo */}
      <div style={{ padding: sidebarOpen ? '24px 20px 20px' : '24px 16px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8, flexShrink: 0,
          background: 'linear-gradient(135deg, var(--accent-saffron), var(--accent-blue-light))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Zap size={18} color="white" />
        </div>
        {sidebarOpen && (
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'white', lineHeight: 1.1, whiteSpace: 'nowrap' }}>PS-CRM</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Governance Intelligence</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon, badge, badgeColor }) => {
          const active = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              title={!sidebarOpen ? label : undefined}
              style={{
                width: '100%', border: 'none', background: active ? 'rgba(255,255,255,0.12)' : 'transparent',
                borderRadius: 'var(--r-md)', padding: sidebarOpen ? '10px 12px' : '10px 0',
                display: 'flex', alignItems: 'center', gap: 10,
                color: active ? 'white' : 'rgba(255,255,255,0.55)',
                cursor: 'pointer', transition: 'var(--t-fast)',
                justifyContent: sidebarOpen ? 'flex-start' : 'center',
                position: 'relative',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              {active && <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 3, height: 20, background: 'var(--accent-saffron)', borderRadius: '0 2px 2px 0' }} />}
              <Icon size={18} style={{ flexShrink: 0 }} />
              {sidebarOpen && (
                <>
                  <span style={{ fontSize: 14, fontWeight: active ? 500 : 400, flex: 1, textAlign: 'left', whiteSpace: 'nowrap' }}>{label}</span>
                  {badge && (
                    <span style={{
                      background: badgeColor || 'rgba(255,255,255,0.15)',
                      color: badgeColor ? 'white' : 'rgba(255,255,255,0.9)',
                      fontSize: 10, fontWeight: 700, padding: '1px 6px',
                      borderRadius: 'var(--r-full)',
                    }}>{badge}</span>
                  )}
                </>
              )}
              {!sidebarOpen && badge && (
                <span style={{
                  position: 'absolute', top: 4, right: 6,
                  width: 8, height: 8, borderRadius: '50%',
                  background: badgeColor || 'var(--accent-saffron)',
                }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom: user + settings */}
      <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <button
          onClick={() => setActivePage('settings')}
          style={{
            width: '100%', border: 'none', background: 'transparent', borderRadius: 'var(--r-md)',
            padding: sidebarOpen ? '8px 12px' : '8px 0', display: 'flex', alignItems: 'center', gap: 10,
            color: 'rgba(255,255,255,0.45)', cursor: 'pointer', justifyContent: sidebarOpen ? 'flex-start' : 'center',
          }}
        >
          <Settings size={16} />
          {sidebarOpen && <span style={{ fontSize: 13 }}>Settings</span>}
        </button>

        {sidebarOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', marginTop: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 'var(--r-md)' }}>
            <Avatar initials={user.avatar} size={30} color="var(--accent-saffron)" />
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>{user.role}</div>
            </div>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{
          position: 'absolute', top: '50%', right: -12, transform: 'translateY(-50%)',
          width: 24, height: 24, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)',
          background: 'var(--ink)', color: 'rgba(255,255,255,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 10, transition: 'var(--t-fast)',
        }}
      >
        {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>
    </aside>
  );
};