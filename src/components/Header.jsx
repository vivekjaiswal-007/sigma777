import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useStore } from '../store/useStore'

export default function Header({ isMobile, onLoginClick, onSignupClick }) {
  const { user, balance, logout } = useStore()
  const navigate = useNavigate()
  const location = useLocation()

  const navTabs = [
    { label: 'Home', path: '/' },
    { label: 'Inplay', action: 'cricket' },
    { label: 'Sportsbook', action: 'cricket' },
    { label: 'Casino', path: '/live-casino' },
    { label: 'Multi Markets', path: '/lobby' },
  ]

  const handleTab = (tab) => {
    if (tab.action === 'cricket') window.dispatchEvent(new CustomEvent('launch-cricket'))
    else if (tab.path) navigate(tab.path)
  }

  return (
    <header style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      height: 'var(--header-height)',
      background: '#0078d4',
      display: 'flex',
      alignItems: 'center',
      padding: '0 12px',
      zIndex: 1100,
      gap: '10px',
    }}>

      {/* Logo */}
      <Link to="/" style={{ textDecoration:'none', flexShrink:0, display:'flex', alignItems:'center', gap:'4px' }}>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-start', lineHeight:1.1 }}>
          <div style={{ display:'flex', alignItems:'center', gap:'3px' }}>
            <span style={{ color:'#fff', fontWeight:'900', fontSize: isMobile?'15px':'20px', fontFamily:'Arial Black,sans-serif', letterSpacing:'1px', textTransform:'uppercase' }}>DIAMOND</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'3px' }}>
            <span style={{ color:'#fff', fontWeight:'900', fontSize: isMobile?'15px':'20px', fontFamily:'Arial Black,sans-serif', letterSpacing:'1px', textTransform:'uppercase' }}>EXCH</span>
            {/* Diamond icons */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white" opacity="0.9">
              <path d="M12 2L2 9l10 13L22 9z"/>
            </svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white" opacity="0.7">
              <path d="M12 2L2 9l10 13L22 9z"/>
            </svg>
            <span style={{ color:'#fff', fontWeight:'900', fontSize: isMobile?'18px':'24px', fontFamily:'Arial Black,sans-serif' }}>99</span>
          </div>
        </div>
      </Link>

      {/* Spacer */}
      <div style={{ flex:1 }} />

      {/* Right side */}
      <div style={{ display:'flex', alignItems:'center', gap: isMobile?'6px':'12px', flexShrink:0 }}>

        {/* Rules */}
        {!isMobile && (
          <button onClick={() => navigate('/terms')}
            style={{ background:'none', border:'none', color:'#fff', fontSize:'12px', fontWeight:'600', cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:'1px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <span>Rules</span>
          </button>
        )}

        {/* Download APK */}
        {!isMobile && (
          <button style={{ background:'none', border:'none', color:'#fff', fontSize:'12px', fontWeight:'600', cursor:'pointer', display:'flex', alignItems:'center', gap:'4px' }}>
            <span>Download Apk</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 2L2 9l10 13L22 9z"/></svg>
          </button>
        )}

        {user ? (
          <>
            {/* Balance */}
            <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'1px' }}>
              <span style={{ color:'#fff', fontSize:'12px', fontWeight:'700' }}>Balance:{Number(balance||0).toFixed(0)}</span>
              <span style={{ color:'rgba(255,255,255,0.8)', fontSize:'11px' }}>Exp:0</span>
            </div>
            <button onClick={() => navigate('/account')}
              style={{ background:'rgba(255,255,255,0.2)', border:'1px solid rgba(255,255,255,0.4)', color:'#fff', padding:'4px 10px', borderRadius:'4px', fontSize:'12px', fontWeight:'600', cursor:'pointer' }}>
              {user.username}
            </button>
            <button onClick={logout}
              style={{ background:'rgba(255,255,255,0.15)', border:'1px solid rgba(255,255,255,0.3)', color:'#fff', padding:'4px 8px', borderRadius:'4px', fontSize:'11px', cursor:'pointer' }}>
              ⬅
            </button>
          </>
        ) : (
          <button onClick={onLoginClick}
            style={{ background:'rgba(255,255,255,0.2)', border:'1px solid rgba(255,255,255,0.5)', color:'#fff', padding:'5px 16px', borderRadius:'4px', fontSize:'13px', fontWeight:'700', cursor:'pointer', whiteSpace:'nowrap' }}>
            Login
          </button>
        )}
      </div>
    </header>
  )
}
