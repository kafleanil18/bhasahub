import { useEffect, useRef, useState } from 'react';
import AdminNotifications from './AdminNotifications';
import BrandLogo from './BrandLogo';
import { liveClassInquiryHref } from './contactPhone';
import { practiceTools } from '../home/practiceTools';
import { practicePaths } from '../navigation/paths';

// Desktop only: a header item that opens a short list of pages (About HSK and the FAQ; every practice
// studio tool). It closes on Escape (focus goes back to the button), on a click outside, or when
// focus leaves. The mobile menu lists these pages its own way.
const HSK_ICON = <><path d="M22 10 12 5 2 10l10 5 10-5z"></path><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"></path></>;
const STUDIO_ICON = <><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"></path><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"></path></>;
const HSK_PAGES = [['/about-hsk', 'About HSK', 'Levels, the exam and how to book'], ['/faq', 'FAQ', 'Questions about learning with Xiao Ao']];
// The practice studio's tools, named and described as on the studio cards, then the whole studio.
const STUDIO_PAGES = [
  ...practiceTools.filter(([id]) => id !== 'tests' && practicePaths[id]).map(([id, title, text]) => [practicePaths[id], title, text]),
  ['/#practice-studio', 'See the whole studio', 'Every practice tool on the home page'],
];

function NavMenu({ id, label, icon, pages, wide = false, onNavigate }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const outside = event => { if (!wrapper.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  const go = path => { setOpen(false); onNavigate(path); };
  return <div className="nav-group nav-desktop-only" ref={wrapper}
    onKeyDown={event => { if (event.key === 'Escape' && open) { event.stopPropagation(); setOpen(false); trigger.current?.focus(); } }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={trigger} type="button" className="nav-link nav-group-trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>
      <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
      <span>{label}</span>
      <svg className="nav-group-caret" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    {open && <ul className={`nav-group-menu${wide ? ' is-wide' : ''}`} id={id}>
      {pages.map(([to, title, text]) => <li key={to}><button type="button" className="nav-group-item" onClick={() => go(to)}>
        <strong>{title}</strong><span>{text}</span>
      </button></li>)}
    </ul>}
  </div>;
}

export default function SiteHeader({ showAboutUs = false, hidePricing = false, studentAccess = { loaded: false, courses: false, practice: false, recorded: false }, newRecordings = 0, adminSidebarOpen, attention, darkMode, goHome, handleLogout, hideForAuth = false, isAdmin, isSuperAdmin, mobileMenuOpen, myAccessDays, openLogin, pendingAccessRequestsCount, pendingTestimonialsCount, setAdminSidebarOpen, setDarkMode, setMobileMenuOpen, onNavigate, setShowChangePassword, setShowUserMenu, showUserMenu, unreadFeedbackCount, user }) {
  // Students see My Courses with course access (a plan or course subscription) and My Progress with
  // practice access (that, or a free week). With course access, My Courses replaces HSK courses.
  const student = user?.role === 'student';
  const hasNewRecordings = !!student && studentAccess.recorded && newRecordings > 0;
  const showMyCourses = !student || studentAccess.courses;
  const showMyProgress = !student || studentAccess.practice;
  const showHskCourses = !(student && studentAccess.courses);
  // The practice studio menu is for people who can open every tool: students with practice access, and
  // staff. Guests and students without access get one link to the studio on the home page.
  const studioMenu = student ? studentAccess.practice : !!isAdmin;
  if (hideForAuth) return null;
  return (
    <header className={`site-header${!darkMode && (isSuperAdmin || !user) ? ' paper-header' : ''}`}>
        <div className="container header-row">
          <div className="header-left">
            <button className="logo brand-logo" aria-label="Xiao Ao Chinese Made Simple" onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); goHome(); }}>
              <BrandLogo tone={!darkMode && (isSuperAdmin || !user) ? 'light' : 'dark'} decorative />
            </button>
          </div>

          <nav id="site-navigation" aria-label="Main navigation" className={`main-nav ${mobileMenuOpen ? 'open' : ''}`}>
            <div className="nav-links">
              <button className="nav-link nav-mobile-only" onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); goHome(); }}>
                <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <span>Home</span>
              </button>
              {/* The home page holds both sections; a super admin's home is the admin dashboard instead. */}
              {!isSuperAdmin && <>
                {showHskCourses && <button className="nav-link" onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate('/#courses'); }}>
                  <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                  <span>HSK courses</span>
                </button>}
                {/* Desktop: a menu of every practice tool. The mobile menu keeps one link to the studio. */}
                {studioMenu && <NavMenu id="nav-studio-menu" label="Practice studio" icon={STUDIO_ICON} pages={STUDIO_PAGES} wide onNavigate={path => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate(path); }} />}
                <button className={`nav-link${studioMenu ? ' nav-mobile-only' : ''}`} onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate('/#practice-studio'); }}>
                  <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"></path>
                    <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"></path>
                  </svg>
                  <span>Practice studio</span>
                </button>
              </>}
              {/* Admins don't need About HSK; their staff tools sit on the right instead. Super admins get
                  the page alone. Guests and students get About HSK and the FAQ: grouped in one menu on
                  desktop, where the header is full, and listed separately in the mobile menu. */}
              {isSuperAdmin && <button className="nav-link" onClick={() => { setMobileMenuOpen(false); onNavigate('/about-hsk'); }}>
                <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 10 12 5 2 10l10 5 10-5z"></path>
                  <path d="M6 12v5c3 2.5 9 2.5 12 0v-5"></path>
                </svg>
                <span>About HSK</span>
              </button>}
              {!isAdmin && <>
                <NavMenu id="nav-hsk-menu" label="About HSK" icon={HSK_ICON} pages={HSK_PAGES} onNavigate={path => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate(path); }} />
                <button className="nav-link nav-mobile-only" onClick={() => { setMobileMenuOpen(false); onNavigate('/about-hsk'); }}>
                  <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 10 12 5 2 10l10 5 10-5z"></path>
                    <path d="M6 12v5c3 2.5 9 2.5 12 0v-5"></path>
                  </svg>
                  <span>About HSK</span>
                </button>
                <button className="nav-link nav-mobile-only" onClick={() => { setMobileMenuOpen(false); onNavigate('/faq'); }}>
                  <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                    <path d="M12 17h.01"></path>
                  </svg>
                  <span>FAQ</span>
                </button>
              </>}
              {/* The desktop header is full, so About Xiao Ao lives in the mobile menu and the footer,
                  once a super admin has made the page visible. */}
              {showAboutUs && <button className="nav-link nav-mobile-only" onClick={() => { setMobileMenuOpen(false); onNavigate('/about'); }}>
                <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <span>About Xiao Ao</span>
              </button>}
              {/* Students with lifetime access don't need Pricing in the header; it stays in the footer. */}
              {!isAdmin && !hidePricing && <button className="nav-link" onClick={() => { setMobileMenuOpen(false); onNavigate('/pricing'); }}>
                <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"></path>
                  <circle cx="7.5" cy="7.5" r="1.5"></circle>
                </svg>
                <span>Pricing</span>
              </button>}
              {isSuperAdmin ? null : user ? (
                <>
                  {showMyCourses && <button className="nav-link" onClick={() => { setMobileMenuOpen(false); onNavigate('/my-courses'); }}>
                    <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                      <polyline points="2 17 12 22 22 17"></polyline>
                      <polyline points="2 12 12 17 22 12"></polyline>
                    </svg>
                    <span>My Courses</span>
                  </button>}

                  {/* Only students in live classes (paid at checkout, or marked joined) see recordings. */}
                  {/* Lit up while there are recordings the student hasn't seen (cleared when they open the page). */}
                  {student && studentAccess.recorded && <button className={`nav-link${hasNewRecordings ? ' nav-link-new' : ''}`} aria-label={hasNewRecordings ? `Recorded sessions, ${newRecordings} new ${newRecordings === 1 ? 'recording' : 'recordings'}` : undefined} onClick={() => { setMobileMenuOpen(false); onNavigate('/recorded-sessions'); }}>
                    <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>
                    <span>Recorded sessions</span>
                    {hasNewRecordings && <span className="nav-new-badge" aria-hidden="true">{newRecordings === 1 ? 'New' : `${newRecordings > 9 ? '9+' : newRecordings} new`}</span>}
                  </button>}
                  {showMyProgress && <button className="nav-link" onClick={() => { setMobileMenuOpen(false); onNavigate('/progress'); }}>
                    <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                    <span>My Progress</span>
                  </button>}


                </>
              ) : <>
                <button className="nav-link nav-mobile-only" onClick={() => { setMobileMenuOpen(false); onNavigate('/practice/pinyin'); }}>
                  <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 5 6 9H2v6h4l5 4V5z"></path>
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
                  </svg>
                  <span>Pinyin practice</span>
                </button>
                {liveClassInquiryHref() && <a className="nav-link nav-mobile-only" href={liveClassInquiryHref()} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                  <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                  <span>Live class inquiry</span>
                </a>}
              </>}




            </div>

            {/* Mobile Drawer Actions (shown inside mobile drawer) */}
            <div className="mobile-drawer-actions">
              {user && user.role === 'student' && myAccessDays !== null && (
                <div className="mobile-drawer-badge">
                  <span className="access-badge" title="Time left on your course access">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 5 }}>
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    {myAccessDays} {myAccessDays === 1 ? 'day' : 'days'} left
                  </span>
                </div>
              )}
              {isSuperAdmin && (
                <button
                  className="admin-nav-toggle mobile-admin-btn"
                  onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); setAdminSidebarOpen(true); }}
                >
                  <span aria-hidden="true">☰</span> Admin Dashboard
                  {(unreadFeedbackCount + pendingTestimonialsCount + pendingAccessRequestsCount) > 0 && (
                    <span className="admin-nav-badge">
                      {unreadFeedbackCount + pendingTestimonialsCount + pendingAccessRequestsCount}
                    </span>
                  )}
                </button>
              )}
              {isAdmin && !isSuperAdmin && (
                <button className="nav-link mobile-admin-btn" onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate('/admin/tests'); }}>
                  <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="8" y="2" width="8" height="4" rx="1"></rect>
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                    <path d="m9 14 2 2 4-4"></path>
                  </svg>
                  Manage tests
                </button>
              )}
              {isAdmin && !isSuperAdmin && (
                <button className="nav-link mobile-admin-btn" onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate('/admin/subscriptions'); }}>
                  <svg className="nav-svg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="2" y1="10" x2="22" y2="10"></line>
                  </svg>
                  Student access
                  {pendingAccessRequestsCount > 0 && (
                    <span className="sidebar-badge">{pendingAccessRequestsCount}</span>
                  )}
                </button>
              )}
              <div className="mobile-drawer-theme-row">
                <span>Dark Mode</span>
                <button
                  className="theme-toggle-compact"
                  onClick={() => setDarkMode(!darkMode)}
                  aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {darkMode ? (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="5"></circle>
                      <line x1="12" y1="1" x2="12" y2="3"></line>
                      <line x1="12" y1="21" x2="12" y2="23"></line>
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                      <line x1="1" y1="12" x2="3" y2="12"></line>
                      <line x1="21" y1="12" x2="23" y2="12"></line>
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </nav>

          <div className="header-right nav-actions">
            {user && user.role === 'student' && myAccessDays !== null && (
              <span className="access-badge nav-desktop-only" title="Time left on your course access">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 5 }}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>{myAccessDays} {myAccessDays === 1 ? 'day' : 'days'} left</span>
              </span>
            )}

            {isSuperAdmin && <AdminNotifications attention={attention} onNavigate={path => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate(path); }} />}

            {isSuperAdmin && (
              <button
                className="admin-nav-toggle nav-desktop-only"
                onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); setAdminSidebarOpen(true); }}
                aria-expanded={adminSidebarOpen}
                aria-controls="super-admin-navigation"
                style={{ position: 'relative' }}
              >
                <span aria-hidden="true">☰</span> Admin
                {(unreadFeedbackCount + pendingTestimonialsCount + pendingAccessRequestsCount) > 0 && (
                  <span className="admin-nav-badge">
                    {unreadFeedbackCount + pendingTestimonialsCount + pendingAccessRequestsCount}
                  </span>
                )}
              </button>
            )}

            {/* Admin tools, together on the right: they're staff privileges, not learning pages. */}
            {isAdmin && !isSuperAdmin && (
              <button className="nav-link nav-desktop-only" onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate('/admin/tests'); }}>
                <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="8" y="2" width="8" height="4" rx="1"></rect>
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                  <path d="m9 14 2 2 4-4"></path>
                </svg>
                <span>Manage tests</span>
              </button>
            )}
            {isAdmin && !isSuperAdmin && (
              <button className="nav-link nav-desktop-only" onClick={() => { setMobileMenuOpen(false); setShowUserMenu(false); onNavigate('/admin/subscriptions'); }} style={{ position: 'relative' }}>
                <svg className="nav-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="2" y1="10" x2="22" y2="10"></line>
                </svg>
                <span>Student access</span>
                {pendingAccessRequestsCount > 0 && (
                  <span className="sidebar-badge">{pendingAccessRequestsCount}</span>
                )}
              </button>
            )}


            {user ? (
              <div className="user-menu">
                <button className="user-menu-trigger" aria-label={`Account menu for ${user.name}`} onClick={() => setShowUserMenu(!showUserMenu)} aria-expanded={showUserMenu}>
                  <span className="user-menu-avatar" aria-hidden="true">{user.name.charAt(0).toUpperCase()}</span>
                  <span className="user-menu-name">{user.name}</span>
                  {user.role === 'admin' && <span className="user-role-badge">admin</span>}
                  {user.role === 'superadmin' && <span className="user-role-badge super">super</span>}
                  <span className={`caret ${showUserMenu ? 'open' : ''}`}>▾</span>
                </button>
                {showUserMenu && (
                  <div className="user-menu-dropdown">
                    <div className="user-menu-header">
                      <span className="user-menu-header-name">{user.name}</span>
                      <span className="user-menu-header-role">{user.role}</span>
                    </div>
                    <div className="user-menu-divider"></div>
                    <button onClick={() => { setShowUserMenu(false); setMobileMenuOpen(false); setShowChangePassword(true); }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                      Change password
                    </button>
                    <button className="logout-item" onClick={() => { setShowUserMenu(false); setMobileMenuOpen(false); handleLogout(); }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                      </svg>
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="nav-btn-primary" onClick={openLogin}>Sign in</button>
            )}

            {/* Desktop: the theme toggle sits at the far right edge, after the account menu. */}
            <button
              className="theme-toggle-compact nav-desktop-only"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
            <button
              className={`hamburger ${mobileMenuOpen ? 'is-open' : ''}${hasNewRecordings && !mobileMenuOpen ? ' has-new' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={hasNewRecordings ? 'Toggle navigation menu, new recorded sessions' : 'Toggle navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="site-navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
  );
}
