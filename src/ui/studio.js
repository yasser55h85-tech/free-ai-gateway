/**
 * Free AI Gateway v7.0 — Spatial 3D Command Interface & Unified Studio
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 */

export function renderStudioHtml({ turnstileSiteKey = '', allowPublicSignup = true } = {}) {
  const safeSiteKey = String(turnstileSiteKey || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const signupFlag = allowPublicSignup ? 'true' : 'false';

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="dark" data-accent="emerald">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Free AI Gateway — Yasser Abbas Haroon</title>
  <meta name="author" content="Yasser Abbas Haroon" />
  <meta name="description" content="منصة الذكاء الاصطناعي الفضائية ثلاثية الأبعاد وائتلاف النماذج المتعددة." />
  <meta name="theme-color" content="#070d0c" id="metaThemeColor" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="Free AI" />
  <meta name="application-name" content="Free AI Gateway" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
  <link rel="icon" type="image/svg+xml" href="/icon-192.svg" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=IBM+Plex+Mono:wght@400;600&display=swap" rel="stylesheet" />
  ${safeSiteKey ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>' : ''}
  <style>
    :root {
      --bg-base: #070d0c;
      --bg-surface: #0c1513;
      --bg-elevated: #12201d;
      --bg-hover: #182b27;
      --bg-input: #09110f;
      --bg-topbar: rgba(12, 21, 19, 0.88);
      --bg-user-bubble: #102620;
      --border-subtle: rgba(148, 179, 168, 0.12);
      --border-strong: rgba(148, 179, 168, 0.24);
      --text-primary: #eef6f3;
      --text-secondary: #98b3aa;
      --text-muted: #658077;
      --accent: #10b981;
      --accent-hover: #059669;
      --accent-ink: #04130e;
      --accent-rgb: 16, 185, 129;
      --accent-2-rgb: 6, 182, 212;
      --accent-soft: rgba(16, 185, 129, 0.14);
      --accent-border: rgba(16, 185, 129, 0.42);
      --success: #10b981;
      --success-soft: rgba(16, 185, 129, 0.14);
      --warn: #f59e0b;
      --warn-soft: rgba(245, 158, 11, 0.14);
      --danger: #ef4444;
      --danger-soft: rgba(239, 68, 68, 0.14);
      --space-1: 4px;
      --space-2: 8px;
      --space-4: 16px;
      --space-6: 24px;
      --space-8: 32px;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --shadow-surface: 0 1px 2px rgba(0, 0, 0, 0.24);
      --shadow-overlay: 0 20px 48px -12px rgba(0, 0, 0, 0.62);
      --font-sans: 'Cairo', system-ui, -apple-system, sans-serif;
      --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;
      --font-size-base: 15px;
      --sidebar-w: 288px;
      --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
    }

    html[data-theme="light"] {
      --bg-base: #f6f9f8;
      --bg-surface: #ffffff;
      --bg-elevated: #eef4f1;
      --bg-hover: #e3ede8;
      --bg-input: #f2f6f4;
      --bg-topbar: rgba(255, 255, 255, 0.9);
      --bg-user-bubble: #e6f5ef;
      --border-subtle: rgba(15, 35, 28, 0.09);
      --border-strong: rgba(15, 35, 28, 0.18);
      --text-primary: #0d1f19;
      --text-secondary: #435e55;
      --text-muted: #6b857c;
      --accent-ink: #ffffff;
      --shadow-surface: 0 1px 2px rgba(15, 35, 28, 0.05);
      --shadow-overlay: 0 20px 44px -12px rgba(15, 35, 28, 0.16);
    }

    html[data-accent="cyan"] {
      --accent: #06b6d4;
      --accent-hover: #0891b2;
      --accent-rgb: 6, 182, 212;
      --accent-2-rgb: 16, 185, 129;
      --accent-soft: rgba(6, 182, 212, 0.14);
      --accent-border: rgba(6, 182, 212, 0.42);
      --bg-user-bubble: rgba(6, 182, 212, 0.12);
    }
    html[data-accent="amber"] {
      --accent: #d97706;
      --accent-hover: #b45309;
      --accent-ink: #ffffff;
      --accent-rgb: 217, 119, 6;
      --accent-2-rgb: 245, 158, 11;
      --accent-soft: rgba(217, 119, 6, 0.14);
      --accent-border: rgba(217, 119, 6, 0.42);
      --bg-user-bubble: rgba(217, 119, 6, 0.12);
    }
    html[data-accent="indigo"] {
      --accent: #6366f1;
      --accent-hover: #4f46e5;
      --accent-ink: #ffffff;
      --accent-rgb: 99, 102, 241;
      --accent-2-rgb: 6, 182, 212;
      --accent-soft: rgba(99, 102, 241, 0.14);
      --accent-border: rgba(99, 102, 241, 0.42);
      --bg-user-bubble: rgba(99, 102, 241, 0.12);
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      height: 100%;
      height: 100dvh;
      background: var(--bg-base);
      color: var(--text-primary);
      font-family: var(--font-sans);
      font-size: var(--font-size-base);
      line-height: 1.6;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
    }
    button, input, textarea, select { font-family: inherit; color: inherit; }
    button {
      cursor: pointer;
      border: none;
      background: transparent;
      touch-action: manipulation;
    }
    button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, a:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    .tabular { font-variant-numeric: tabular-nums; }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(148, 179, 168, 0.22); border-radius: 8px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(148, 179, 168, 0.38); }

    @media (display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui), (display-mode: window-controls-overlay) {
      .pwa-install-trigger { display: none !important; }
    }
    body.pwa-installed .pwa-install-trigger { display: none !important; }

    /* Spatial 3D App Shell & Innovative 3D Orbital Sidebar */
    .app-shell {
      display: flex;
      height: 100dvh;
      width: 100vw;
      overflow: hidden;
      perspective: 1400px;
      background: var(--bg-base);
    }

    .sidebar-scrim {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(4, 10, 8, 0.64);
      z-index: 75;
    }

    .sidebar {
      position: relative;
      width: var(--sidebar-w);
      min-width: var(--sidebar-w);
      height: 100%;
      background: var(--bg-surface);
      border-inline-end: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      z-index: 80;
      transform-style: preserve-3d;
      transform: perspective(1200px) rotateY(var(--sb-ry, 0deg));
      transition: width 0.22s var(--ease-out), min-width 0.22s var(--ease-out), transform 0.2s var(--ease-out);
      overflow: hidden;
    }
    #sidebar3dCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0.55;
      z-index: 0;
    }
    .sidebar > *:not(#sidebar3dCanvas) {
      position: relative;
      z-index: 1;
    }

    body.sidebar-collapsed .sidebar {
      --sidebar-w: 76px;
      width: 76px;
      min-width: 76px;
    }
    body.sidebar-collapsed .sb-hide-collapsed {
      display: none !important;
    }
    body.sidebar-collapsed .sidebar-top {
      padding: 16px 12px;
      align-items: center;
    }
    body.sidebar-collapsed .nav-3d-item {
      justify-content: center;
      padding: 0;
      width: 48px;
      margin-inline: auto;
    }
    body.sidebar-collapsed .sidebar-new-btn {
      width: 48px;
      padding: 0;
      margin-inline: auto;
    }
    body.sidebar-collapsed .sidebar-account-card {
      justify-content: center;
      padding: 8px;
    }

    .sidebar-top {
      padding: 16px 16px 12px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      border-bottom: 1px solid var(--border-subtle);
    }
    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .brand-ident {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .brand-cube-3d {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--bg-elevated);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      display: grid;
      place-items: center;
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 14px;
      flex-shrink: 0;
      transform: translateZ(10px);
      box-shadow: var(--shadow-surface);
    }
    .brand-name {
      font-size: 15px;
      font-weight: 700;
      line-height: 1.25;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .brand-ver {
      font-size: 11px;
      color: var(--text-muted);
      font-family: var(--font-mono);
    }

    .icon-btn-3d {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform 0.16s var(--ease-out), background-color 0.16s, color 0.16s, border-color 0.16s;
    }
    .icon-btn-3d:hover {
      background: var(--bg-hover);
      color: var(--text-primary);
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }
    .icon-btn-3d svg { width: 18px; height: 18px; }

    .sidebar-new-btn {
      width: 100%;
      height: 40px;
      border-radius: var(--radius-md);
      background: var(--accent);
      color: var(--accent-ink);
      font-weight: 700;
      font-size: 13.5px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: transform 0.16s var(--ease-out), background-color 0.16s;
    }
    .sidebar-new-btn:hover {
      background: var(--accent-hover);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .sidebar-new-btn svg { width: 17px; height: 17px; flex-shrink: 0; }

    /* 3D Spatial Navigation Sections inside Sidebar */
    .sidebar-nav {
      padding: 12px 12px 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border-bottom: 1px solid var(--border-subtle);
    }
    .nav-3d-item {
      height: 40px;
      padding: 0 12px;
      border-radius: var(--radius-md);
      border: 1px solid transparent;
      color: var(--text-secondary);
      font-size: 13.5px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: start;
      transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(0);
      transition: transform 0.16s var(--ease-out), background-color 0.16s, color 0.16s, border-color 0.16s;
    }
    .nav-3d-item svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      color: var(--text-muted);
      transition: color 0.16s, transform 0.16s var(--ease-out);
    }
    .nav-3d-item:hover {
      background: var(--bg-elevated);
      color: var(--text-primary);
      border-color: var(--border-subtle);
    }
    .nav-3d-item:hover svg {
      color: var(--accent);
      transform: scale(1.06);
    }
    .nav-3d-item.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--text-primary);
      font-weight: 700;
    }
    .nav-3d-item.active svg {
      color: var(--accent);
    }
    .nav-badge {
      margin-inline-start: auto;
      font-family: var(--font-mono);
      font-size: 10.5px;
      padding: 1px 6px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      color: var(--text-muted);
      border: 1px solid var(--border-subtle);
    }

    /* Isolated Task Sessions Stack inside Sidebar */
    .sidebar-sessions {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 12px 12px 8px;
      gap: 8px;
    }
    .section-micro-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 4px;
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-muted);
    }
    .session-filter-tabs {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 3px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
    }
    .session-filter-btn {
      height: 28px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-secondary);
      white-space: nowrap;
      transition: background-color 0.15s, color 0.15s;
    }
    .session-filter-btn.active {
      background: var(--bg-elevated);
      color: var(--text-primary);
      font-weight: 700;
    }
    .search-projects-input {
      width: 100%;
      height: 34px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12.5px;
    }
    .projects-list {
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .project-item {
      min-height: 36px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 10px;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.15s, color 0.15s;
    }
    .project-item:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .project-item.active { background: var(--bg-hover); color: var(--text-primary); font-weight: 600; }
    .project-title { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .project-actions { display: flex; gap: 2px; opacity: 0; transition: opacity 0.15s; }
    .project-item:hover .project-actions, .project-item.active .project-actions { opacity: 1; }
    .icon-mini-btn {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      display: grid;
      place-items: center;
      color: var(--text-muted);
      font-size: 12px;
    }
    .icon-mini-btn:hover { background: var(--bg-surface); color: var(--text-primary); }
    .icon-mini-btn.danger:hover { background: var(--danger-soft); color: var(--danger); }

    /* Sidebar Bottom: User Account Trigger + Single Exclusive Copyright */
    .sidebar-bottom {
      margin-top: auto;
      padding: 12px;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--bg-surface);
    }
    .sidebar-account-card {
      width: 100%;
      min-height: 44px;
      padding: 8px 10px;
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      text-align: start;
      transition: background-color 0.16s, border-color 0.16s, transform 0.16s var(--ease-out);
    }
    .sidebar-account-card:hover {
      background: var(--bg-hover);
      border-color: var(--border-strong);
      transform: translateY(-1px);
    }
    .account-avatar {
      width: 28px;
      height: 28px;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      font-weight: 700;
      font-size: 12.5px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .account-meta {
      flex: 1;
      min-width: 0;
    }
    .account-name {
      font-size: 12.5px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .account-role-line {
      font-size: 11px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sidebar-copyright-only {
      text-align: center;
      font-size: 11px;
      color: var(--text-muted);
      letter-spacing: 0.01em;
      padding-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Minimalist 3D Spatial Workspace */
    .workspace {
      flex: 1;
      min-width: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
      background: var(--bg-base);
      transform-style: preserve-3d;
    }
    .topbar {
      height: 56px;
      padding: 0 24px;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-topbar);
      backdrop-filter: blur(12px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-shrink: 0;
    }
    .topbar-start, .topbar-end {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .mobile-menu-btn { display: none; }
    .active-section-title {
      font-size: 15px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .engine-pill {
      height: 32px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--text-secondary);
      transition: border-color 0.15s, background-color 0.15s;
    }
    .engine-pill:hover {
      background: var(--bg-elevated);
      border-color: var(--border-strong);
      color: var(--text-primary);
    }
    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--success);
      flex-shrink: 0;
    }
    .status-dot.offline { background: var(--warn); }

    .new-chat-top-btn {
      height: 36px;
      padding: 0 14px;
      border-radius: var(--radius-sm);
      background: var(--accent);
      color: var(--accent-ink);
      font-size: 12.5px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      transition: background-color 0.16s, transform 0.16s var(--ease-out);
    }
    .new-chat-top-btn:hover {
      background: var(--accent-hover);
      color: #ffffff;
      transform: translateY(-1px);
    }

    .btn-ghost-sm {
      height: 32px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
      font-weight: 600;
      color: var(--text-primary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      white-space: nowrap;
      transition: background-color 0.15s, border-color 0.15s;
    }
    .btn-ghost-sm:hover { background: var(--bg-hover); border-color: var(--border-strong); }
    .btn-ghost-sm.accent {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }

    .workspace-view { flex: 1; display: none; min-height: 0; overflow: hidden; }
    .workspace-view.active { display: flex; }

    .split-area { flex: 1; display: flex; min-height: 0; width: 100%; overflow: hidden; }
    .chat-pane { position: relative; flex: 1; display: flex; flex-direction: column; min-width: 0; height: 100%; }

    .drop-overlay {
      display: none;
      position: absolute;
      inset: 16px;
      z-index: 60;
      border-radius: var(--radius-lg);
      border: 2px dashed var(--accent);
      background: rgba(7, 13, 12, 0.86);
      color: var(--text-primary);
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 12px;
      font-weight: 700;
    }
    .chat-pane.drag-over .drop-overlay { display: flex; }

    /* Compact Isolated Session Strip (auto-hidden when 0-1 sessions) */
    .session-tabs-bar {
      display: none;
      align-items: center;
      gap: 8px;
      padding: 8px 24px;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      overflow-x: auto;
      white-space: nowrap;
      scrollbar-width: none;
      flex-shrink: 0;
    }
    .session-tabs-bar.has-multiple { display: flex; }
    .session-tabs-bar::-webkit-scrollbar { display: none; }
    .session-tab-chip {
      height: 28px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      font-weight: 600;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 200px;
      flex-shrink: 0;
    }
    .session-tab-chip span.t-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .session-tab-chip.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--text-primary);
    }
    .session-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }
    .session-dot.done { background: var(--text-muted); }

    .messages-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 24px 24px 16px;
    }
    .messages-inner {
      max-width: 820px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* Full-Stage 3D Holographic Command Core & Minimalist 4-Tile Spatial Launchpad */
    .scifi-deck {
      max-width: 780px;
      margin: 8px auto 0;
      display: flex;
      flex-direction: column;
      gap: 24px;
      perspective: 1200px;
    }
    .holo-stage {
      position: relative;
      width: 100%;
      height: 224px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      cursor: grab;
      transform-style: preserve-3d;
      box-shadow: var(--shadow-surface);
    }
    .holo-stage:active { cursor: grabbing; }
    #neural3dCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    .holo-hud-top {
      position: absolute;
      top: 12px;
      inset-inline: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      pointer-events: none;
    }
    .holo-pill {
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-base);
      border: 1px solid var(--border-subtle);
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--text-secondary);
    }
    .holo-mode-bar {
      position: absolute;
      bottom: 12px;
      inset-inline-start: 16px;
      display: inline-flex;
      gap: 4px;
      padding: 3px;
      border-radius: var(--radius-sm);
      background: var(--bg-base);
      border: 1px solid var(--border-subtle);
    }
    .holo-mode-btn {
      height: 24px;
      padding: 0 10px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .holo-mode-btn.active {
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 700;
    }

    .deck-heading {
      text-align: center;
      max-width: 600px;
      margin: 0 auto;
    }
    .deck-heading h2 {
      font-size: 22px;
      font-weight: 700;
      line-height: 1.35;
      margin-bottom: 4px;
    }
    .deck-heading p {
      font-size: 13.5px;
      color: var(--text-secondary);
    }

    .deck-grid-3d {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      perspective: 1000px;
    }
    .deck-btn-3d {
      min-height: 88px;
      padding: 16px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      align-items: flex-start;
      gap: 14px;
      text-align: start;
      transform-style: preserve-3d;
      transform: perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
      transition: transform 0.16s var(--ease-out), border-color 0.16s, background-color 0.16s;
      box-shadow: var(--shadow-surface);
    }
    .deck-btn-3d:hover {
      background: var(--bg-elevated);
      border-color: var(--accent-border);
    }
    .deck-icon-wrap {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-md);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      display: grid;
      place-items: center;
      flex-shrink: 0;
      transform: translateZ(14px);
    }
    .deck-btn-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      transform: translateZ(8px);
    }
    .deck-btn-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-primary);
    }
    .deck-btn-desc {
      font-size: 12px;
      color: var(--text-secondary);
      line-height: 1.45;
    }

    /* Spatial 3D Messages */
    .msg {
      display: flex;
      flex-direction: column;
      gap: 6px;
      animation: msgEnter 0.18s var(--ease-out);
    }
    @keyframes msgEnter {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .msg.user { align-items: flex-start; }
    .msg.assistant { align-items: stretch; }
    .msg-bubble {
      border-radius: var(--radius-lg);
      padding: 16px 20px;
      max-width: 100%;
      word-wrap: break-word;
      box-shadow: var(--shadow-surface);
    }
    .msg.user .msg-bubble {
      background: var(--bg-user-bubble);
      border: 1px solid var(--accent-border);
      max-width: 85%;
      white-space: pre-wrap;
    }
    .msg.assistant .msg-bubble {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
    }
    .user-vision-thumb {
      display: block;
      max-width: 240px;
      max-height: 180px;
      border-radius: var(--radius-md);
      margin-bottom: 8px;
      border: 1px solid var(--border-subtle);
    }
    .stream-cursor {
      display: inline-block;
      width: 7px;
      height: 15px;
      background: var(--accent);
      margin-inline-start: 4px;
      vertical-align: middle;
      animation: blink 0.8s steps(2) infinite;
    }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

    .sources-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 12px;
    }
    .source-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-size: 11.5px;
      text-decoration: none;
    }
    .source-pill:hover { border-color: var(--accent); color: var(--text-primary); }
    .source-idx {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      background: var(--accent-soft);
      color: var(--accent);
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 700;
      display: grid;
      place-items: center;
    }

    .md-content { max-width: 74ch; }
    .md-content h1, .md-content h2, .md-content h3 { margin: 16px 0 8px; font-weight: 700; line-height: 1.35; }
    .md-content h1 { font-size: 19px; }
    .md-content h2 { font-size: 17px; }
    .md-content h3 { font-size: 15.5px; }
    .md-content p { margin-bottom: 10px; }
    .md-content p:last-child { margin-bottom: 0; }
    .md-content ul, .md-content ol { padding-inline-start: 22px; margin-bottom: 10px; }
    .md-content li { margin-bottom: 4px; }
    .md-content hr { border: none; border-top: 1px solid var(--border-subtle); margin: 16px 0; }
    .md-content a { color: var(--accent); text-decoration: underline; }
    .md-content blockquote {
      border-inline-start: 3px solid var(--accent);
      padding: 8px 14px;
      margin: 10px 0;
      background: var(--accent-soft);
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
    }
    .md-content code {
      font-family: var(--font-mono);
      font-size: 13px;
      background: var(--bg-elevated);
      padding: 2px 6px;
      border-radius: 5px;
      direction: ltr;
      unicode-bidi: embed;
    }
    .md-content table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13.5px; font-variant-numeric: tabular-nums; }
    .md-content th, .md-content td { border: 1px solid var(--border-subtle); padding: 8px 10px; text-align: start; }
    .md-content th { background: var(--bg-elevated); font-weight: 700; }

    .code-block-wrap {
      margin: 12px 0;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      background: #070d0c;
      direction: ltr;
      text-align: left;
    }
    .code-block-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      background: #0d1815;
      border-bottom: 1px solid rgba(148, 179, 168, 0.14);
      font-family: var(--font-mono);
      font-size: 12px;
      color: #98b3aa;
    }
    .code-block-wrap pre {
      padding: 14px;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 13px;
      line-height: 1.55;
      color: #e4f2ed;
    }
    .code-block-wrap pre code { background: transparent; padding: 0; }

    .think-box {
      margin-bottom: 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      padding: 8px 12px;
      font-size: 12.5px;
      color: var(--text-secondary);
    }
    .think-box summary { cursor: pointer; font-weight: 700; }
    .think-box pre { margin-top: 8px; white-space: pre-wrap; font-family: inherit; font-size: 12px; }

    .live-app-card {
      margin-top: 16px;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border-strong);
      background: var(--bg-surface);
      overflow: hidden;
    }
    .live-app-bar {
      padding: 10px 14px;
      background: var(--bg-elevated);
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .live-app-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 700;
    }
    .live-cloud-pill {
      padding: 2px 8px;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      font-size: 11px;
      font-weight: 700;
    }
    .live-app-frame {
      width: 100%;
      height: 296px;
      border: 0;
      background: #ffffff;
      display: block;
    }
    .live-app-actions {
      padding: 10px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      border-top: 1px solid var(--border-subtle);
    }
    .btn-open-artifact {
      height: 32px;
      padding: 0 14px;
      border-radius: var(--radius-sm);
      background: var(--accent);
      color: var(--accent-ink);
      font-weight: 700;
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
    }
    .btn-open-artifact:hover { background: var(--accent-hover); color: #ffffff; }

    .media-card {
      margin-top: 12px;
      border-radius: var(--radius-md);
      overflow: hidden;
      background: #070d0c;
      border: 1px solid var(--border-subtle);
    }
    .media-stage { width: 100%; max-height: 460px; display: flex; align-items: center; justify-content: center; background: #050a09; }
    .media-stage img, .media-stage canvas, .media-stage video { max-width: 100%; max-height: 460px; display: block; object-fit: contain; }
    .media-controls {
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-elevated);
    }
    .overlay-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      font-size: 12.5px;
    }
    .overlay-controls input, .overlay-controls select {
      height: 34px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-strong);
      font-size: 13px;
    }
    .overlay-controls input { flex: 1; min-width: 140px; }

    .msg-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      padding: 0 4px;
      font-size: 11.5px;
      color: var(--text-muted);
    }
    .meta-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 8px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-family: var(--font-mono);
      font-size: 11px;
      font-variant-numeric: tabular-nums;
    }
    .meta-pill.byok {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }
    .meta-pill.failover {
      background: var(--warn-soft);
      border-color: rgba(245, 158, 11, 0.35);
      color: var(--warn);
      cursor: pointer;
    }
    .meta-action-btn {
      height: 24px;
      padding: 0 8px;
      border-radius: 6px;
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 600;
    }
    .meta-action-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .failover-trace {
      margin-top: 4px;
      padding: 8px 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--text-secondary);
      direction: ltr;
      text-align: left;
      display: none;
    }
    .failover-trace.open { display: block; }

    /* Clean Spatial Floating Composer Capsule */
    .composer-wrap {
      padding: 12px 24px 16px;
      background: var(--bg-base);
      flex-shrink: 0;
    }
    .composer-inner {
      max-width: 820px;
      margin: 0 auto;
    }
    .attach-preview-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
    .attach-chip {
      display: none;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      font-size: 12px;
    }
    .attach-chip.visible { display: inline-flex; }
    .attach-chip img { width: 36px; height: 36px; border-radius: 6px; object-fit: cover; }

    .inline-img-opts {
      display: none;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      margin-bottom: 8px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
    }
    .inline-img-opts.visible { display: flex; }
    .inline-img-opts select {
      height: 30px;
      padding: 0 8px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
    }

    .composer-capsule-3d {
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: var(--shadow-surface);
      transition: border-color 0.16s, transform 0.16s var(--ease-out);
    }
    .composer-capsule-3d:focus-within {
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    .composer-row-main {
      display: flex;
      align-items: flex-end;
      gap: 8px;
    }
    .composer-row-main textarea {
      flex: 1;
      resize: none;
      border: none;
      background: transparent;
      min-height: 28px;
      max-height: 160px;
      font-size: 15px;
      line-height: 1.55;
      padding: 4px;
    }
    .composer-row-main textarea:focus { outline: none; }

    .composer-controls-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding-top: 6px;
      border-top: 1px solid var(--border-subtle);
    }
    .composer-controls-group {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .compact-select {
      height: 30px;
      padding: 0 8px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 11.5px;
      font-weight: 600;
      color: var(--text-secondary);
      cursor: pointer;
    }
    .compact-select:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .compact-select.intel-moa {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      font-weight: 700;
    }

    .toggle-pill {
      height: 30px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      font-size: 11.5px;
      font-weight: 600;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: background-color 0.15s, color 0.15s, border-color 0.15s;
    }
    .toggle-pill svg { width: 14px; height: 14px; }
    .toggle-pill:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .toggle-pill.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      font-weight: 700;
    }

    .btn-tool {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .btn-tool:hover { color: var(--text-primary); background: var(--bg-hover); }
    .btn-tool.recording { background: var(--danger); color: #ffffff; border-color: transparent; }
    .btn-send {
      width: 40px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: var(--accent);
      color: var(--accent-ink);
      display: grid;
      place-items: center;
      flex-shrink: 0;
      transition: background-color 0.15s, transform 0.15s var(--ease-out);
    }
    .btn-send:hover { background: var(--accent-hover); color: #ffffff; }
    .btn-send:disabled { opacity: 0.45; cursor: not-allowed; }

    /* Artifact Drawer */
    .artifact-drawer {
      width: 0;
      border-inline-start: 1px solid transparent;
      background: var(--bg-surface);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: width 0.22s var(--ease-out);
      flex-shrink: 0;
    }
    .artifact-drawer.open { width: 48%; min-width: 380px; border-inline-start-color: var(--border-subtle); }
    .artifact-drawer.fullscreen { position: fixed; inset: 0; width: 100% !important; min-width: 0 !important; z-index: 450; }
    .drawer-header {
      padding: 10px 16px;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: var(--bg-elevated);
    }
    .drawer-title { font-weight: 700; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .drawer-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .drawer-body { flex: 1; position: relative; background: #ffffff; overflow: hidden; }
    .drawer-body iframe { width: 100%; height: 100%; border: none; background: #ffffff; }
    .drawer-code {
      display: none;
      width: 100%;
      height: 100%;
      overflow: auto;
      padding: 16px;
      background: #070d0c;
      color: #e4f2ed;
      font-family: var(--font-mono);
      font-size: 12.5px;
      line-height: 1.55;
      direction: ltr;
      text-align: left;
      white-space: pre;
    }
    .drawer-body.show-code iframe { display: none; }
    .drawer-body.show-code .drawer-code { display: block; }

    /* Dedicated Secondary Views (Image Studio, Arena, Cloud Apps) */
    .studio-scroll { flex: 1; overflow-y: auto; padding: 24px; width: 100%; }
    .studio-grid { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: 360px 1fr; gap: 24px; }
    .panel-box {
      padding: 20px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-shadow: var(--shadow-surface);
    }
    .panel-box h3 { font-size: 16px; font-weight: 700; }
    .chip-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .ratio-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
    .opt-btn {
      height: 36px;
      padding: 0 10px;
      border-radius: var(--radius-sm);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .opt-btn.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      font-weight: 700;
    }
    .studio-stage {
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      min-height: 360px;
      display: flex;
      flex-direction: column;
    }
    .studio-canvas-wrap {
      flex: 1;
      min-height: 320px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-input);
    }
    .studio-canvas-wrap img, .studio-canvas-wrap canvas { max-width: 100%; max-height: 440px; object-fit: contain; }
    .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: 8px; }
    .gallery-thumb {
      aspect-ratio: 1;
      border-radius: var(--radius-sm);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      cursor: pointer;
    }
    .gallery-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

    .arena-wrap { max-width: 1120px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
    .arena-controls { display: grid; grid-template-columns: 1fr 1fr auto; gap: 12px; align-items: end; }
    .arena-columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .arena-card {
      padding: 16px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 240px;
    }
    .arena-card.winner { border-color: var(--accent); background: var(--accent-soft); }
    .arena-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 10px; border-bottom: 1px solid var(--border-subtle); }

    .apps-grid {
      max-width: 1120px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 16px;
    }
    .hosted-app-tile {
      padding: 16px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: var(--shadow-surface);
    }

    /* Forms & Buttons */
    .field-wrap { margin-bottom: 12px; text-align: start; }
    .field-wrap label { display: block; font-size: 12px; color: var(--text-secondary); margin-bottom: 4px; font-weight: 600; }
    .field-input {
      width: 100%;
      height: 42px;
      padding: 0 12px;
      background: var(--bg-input);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      font-size: 14px;
    }
    .field-input.ltr { direction: ltr; text-align: left; font-family: var(--font-mono); }
    .field-pass-wrap { position: relative; display: flex; align-items: center; }
    .field-pass-wrap .field-input { padding-right: 40px; }
    .pass-eye-btn {
      position: absolute;
      right: 6px;
      width: 32px;
      height: 32px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
    }
    .pass-eye-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }

    .btn-primary {
      width: 100%;
      height: 42px;
      border-radius: var(--radius-md);
      background: var(--accent);
      color: var(--accent-ink);
      font-weight: 700;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background-color 0.16s;
    }
    .btn-primary:hover { background: var(--accent-hover); color: #ffffff; }
    .btn-primary:disabled { opacity: 0.55; cursor: not-allowed; }

    /* Auth Overlay */
    .login-overlay {
      position: fixed;
      inset: 0;
      z-index: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: rgba(7, 13, 12, 0.88);
      backdrop-filter: blur(12px);
      overflow-y: auto;
    }
    .login-overlay.hidden { display: none; }
    .login-card {
      position: relative;
      width: 100%;
      max-width: 432px;
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      padding: 32px 24px 24px;
      box-shadow: var(--shadow-overlay);
      text-align: center;
    }
    .login-close-btn {
      position: absolute;
      top: 12px;
      inset-inline-end: 12px;
      display: none;
    }
    .brand-mark {
      width: 48px;
      height: 48px;
      margin: 0 auto 12px;
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--accent-border);
      display: grid;
      place-items: center;
      color: var(--accent);
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 18px;
    }
    .login-card h1 { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
    .login-card p.lead { color: var(--text-secondary); font-size: 12.5px; margin-bottom: 16px; }
    .auth-tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 4px;
      margin-bottom: 16px;
    }
    .auth-tab {
      height: 32px;
      border-radius: var(--radius-sm);
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .auth-tab.active { background: var(--accent); color: var(--accent-ink); font-weight: 700; }
    .remember-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin: 8px 0 14px;
      font-size: 12.5px;
      color: var(--text-secondary);
      text-align: start;
    }
    .remember-label { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; }
    .remember-label input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--accent); }
    .auth-hint { font-size: 11.5px; color: var(--text-muted); margin-top: 6px; line-height: 1.5; }
    .login-err { margin-top: 10px; font-size: 13px; color: var(--danger); min-height: 20px; }

    /* Unified Settings Hub & Clean Modals */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 700;
      background: rgba(4, 10, 8, 0.72);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      width: 100%;
      max-width: 820px;
      max-height: 88dvh;
      background: var(--bg-surface);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-overlay);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      animation: modalIn 0.16s var(--ease-out);
    }
    @keyframes modalIn {
      from { opacity: 0; transform: scale(0.97) translateY(4px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .modal-head {
      padding: 16px 20px;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .modal-head h3 { font-size: 16px; font-weight: 700; }
    .modal-body { padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; }

    /* 2-Column Unified Settings Layout */
    .settings-shell {
      display: flex;
      flex: 1;
      min-height: 460px;
      max-height: calc(88dvh - 60px);
      overflow: hidden;
    }
    .settings-rail {
      width: 216px;
      min-width: 216px;
      padding: 16px 12px;
      background: var(--bg-input);
      border-inline-end: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 4px;
      overflow-y: auto;
    }
    .settings-tab-btn {
      height: 40px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      font-size: 13px;
      font-weight: 600;
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 10px;
      text-align: start;
    }
    .settings-tab-btn svg { width: 17px; height: 17px; flex-shrink: 0; }
    .settings-tab-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .settings-tab-btn.active {
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 700;
    }
    .settings-pane-wrap {
      flex: 1;
      padding: 20px 24px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .settings-pane { display: none; flex-direction: column; gap: 16px; }
    .settings-pane.active { display: flex; }
    .settings-group {
      padding: 16px;
      border-radius: var(--radius-md);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .settings-group-title { font-size: 14px; font-weight: 700; }
    .settings-group-desc { font-size: 12px; color: var(--text-secondary); }

    .segmented-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 8px;
    }
    .seg-btn {
      height: 38px;
      padding: 0 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .seg-btn.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent);
      font-weight: 700;
    }
    .swatch-dot { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }

    .quota-summary-banner {
      padding: 16px;
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .quota-big { font-family: var(--font-mono); font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .analytics-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
    .analytics-kpi { padding: 12px; border-radius: var(--radius-sm); background: var(--bg-surface); border: 1px solid var(--border-subtle); text-align: center; }
    .analytics-kpi-val { font-family: var(--font-mono); font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
    .analytics-kpi-lbl { font-size: 11px; color: var(--text-muted); }

    .quota-card { padding: 12px 14px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 6px; }
    .quota-card.clickable { cursor: pointer; }
    .quota-card.clickable:hover { border-color: var(--border-strong); }
    .quota-card.active-manual { border-color: var(--accent); background: var(--accent-soft); }
    .quota-bar { height: 4px; background: rgba(148, 179, 168, 0.16); border-radius: 4px; overflow: hidden; }
    .quota-bar-fill { height: 100%; background: var(--success); border-radius: 4px; }
    .model-provider-tag { font-size: 10.5px; padding: 1px 6px; border-radius: 4px; background: var(--bg-elevated); color: var(--text-secondary); font-family: var(--font-mono); }

    .badge-status { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: var(--radius-sm); }
    .badge-status.ready { background: var(--success-soft); color: var(--success); }
    .badge-status.cooldown { background: var(--warn-soft); color: var(--warn); }
    .badge-status.exhausted, .badge-status.suspended { background: var(--danger-soft); color: var(--danger); }
    .badge-status.unconfigured { background: var(--bg-elevated); color: var(--text-muted); }

    .mode-switch { display: inline-flex; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 2px; gap: 2px; }
    .mode-switch button { height: 28px; padding: 0 10px; border-radius: 6px; font-size: 11.5px; font-weight: 600; color: var(--text-secondary); }
    .mode-switch button.active { background: var(--accent); color: var(--accent-ink); font-weight: 700; }

    .admin-table { width: 100%; border-collapse: collapse; font-size: 12.5px; font-variant-numeric: tabular-nums; }
    .admin-table th, .admin-table td { padding: 8px 10px; border-bottom: 1px solid var(--border-subtle); text-align: start; }
    .admin-table th { color: var(--text-muted); font-weight: 700; background: var(--bg-surface); }
    .admin-num-input { width: 68px; height: 30px; padding: 0 6px; border-radius: 6px; background: var(--bg-surface); border: 1px solid var(--border-strong); font-family: var(--font-mono); font-size: 12px; text-align: center; }

    .skills-cat-title { font-size: 12.5px; font-weight: 700; color: var(--accent); margin: 8px 0 6px; padding-bottom: 4px; border-bottom: 1px solid var(--border-subtle); }
    .skills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .skill-item-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: 12px;
      border-radius: var(--radius-md);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      text-align: start;
      transition: border-color 0.15s, transform 0.15s var(--ease-out);
    }
    .skill-item-btn:hover { border-color: var(--accent); transform: translateY(-1px); }
    .skill-cmd-tag { font-family: var(--font-mono); font-size: 11.5px; font-weight: 700; color: var(--accent); }

    .install-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 4px; }
    .install-tab { height: 34px; border-radius: 6px; font-size: 12.5px; font-weight: 600; color: var(--text-secondary); }
    .install-tab.active { background: var(--accent); color: var(--accent-ink); font-weight: 700; }
    .install-step-list { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
    .install-step { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--bg-surface); border: 1px solid var(--border-subtle); font-size: 12.5px; }
    .install-step-num { width: 22px; height: 22px; border-radius: 50%; background: var(--accent-soft); color: var(--accent); font-weight: 700; font-size: 11.5px; display: grid; place-items: center; flex-shrink: 0; }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }
    body.motion-off .deck-btn-3d, body.motion-off .nav-3d-item, body.motion-off .sidebar {
      transform: none !important;
    }

    @media (max-width: 960px) {
      .sidebar {
        position: fixed;
        top: 0;
        bottom: 0;
        inset-inline-start: 0;
        transform: translateX(100%);
      }
      html[dir="ltr"] .sidebar { transform: translateX(-100%); }
      .sidebar.open { transform: translateX(0) !important; }
      .sidebar-scrim.open { display: block; }
      .mobile-menu-btn { display: inline-flex; }
      .desktop-only { display: none !important; }
      .topbar { padding: 0 12px; height: 52px; }
      .messages-scroll { padding: 16px 12px 12px; }
      .holo-stage { height: 184px; }
      .deck-grid-3d { grid-template-columns: 1fr; gap: 10px; }
      .composer-wrap { padding: 8px 12px 12px; }
      .composer-row-main textarea { font-size: 16px; }
      .studio-scroll { padding: 16px 12px; }
      .studio-grid, .arena-controls, .arena-columns, .skills-grid { grid-template-columns: 1fr; }
      .analytics-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .artifact-drawer.open { position: fixed; inset: 0; width: 100%; min-width: 0; z-index: 220; }
      .settings-shell { flex-direction: column; }
      .settings-rail {
        width: 100%;
        min-width: 0;
        flex-direction: row;
        overflow-x: auto;
        border-inline-end: none;
        border-bottom: 1px solid var(--border-subtle);
        padding: 8px 12px;
      }
      .settings-tab-btn { white-space: nowrap; flex-shrink: 0; }
      .settings-pane-wrap { padding: 16px; }
    }
  </style>
</head>
<body>

  <!-- AUTH OVERLAY -->
  <div id="loginOverlay" class="login-overlay hidden">
    <div class="login-card">
      <button type="button" id="closeLoginOverlayBtn" class="icon-btn-3d login-close-btn" aria-label="إغلاق">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <div class="brand-mark">{I}</div>
      <h1>Free AI Gateway</h1>
      <p class="lead" data-i18n="authLead">الواجهة الفضائية ثلاثية الأبعاد وائتلاف النماذج · v7.0</p>

      <div class="auth-tabs" id="authTabs">
        <button type="button" class="auth-tab active" data-auth-tab="login" data-i18n="tabLogin">دخول حساب</button>
        <button type="button" class="auth-tab" data-auth-tab="register" id="registerTabBtn" data-i18n="tabRegister">حساب جديد</button>
        <button type="button" class="auth-tab" data-auth-tab="owner" data-i18n="tabOwner">دخول المالك</button>
      </div>

      <form id="authForm" novalidate>
        <div id="authFieldsLogin">
          <div class="field-wrap">
            <label for="loginEmail" data-i18n="lblEmail">البريد الإلكتروني</label>
            <input id="loginEmail" name="email" class="field-input ltr" type="email" placeholder="name@example.com" autocomplete="username email" />
          </div>
          <div class="field-wrap">
            <label for="loginPassword" data-i18n="lblPassOrOwner">كلمة المرور أو مفتاح المالك</label>
            <div class="field-pass-wrap">
              <input id="loginPassword" name="password" class="field-input ltr" type="password" placeholder="••••••••" autocomplete="current-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="loginPassword" aria-label="إظهار أو إخفاء كلمة المرور">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div id="authFieldsRegister" style="display:none;">
          <div class="field-wrap">
            <label for="regName" data-i18n="lblFullName">الاسم الكامل</label>
            <input id="regName" name="name" class="field-input" type="text" placeholder="الاسم" autocomplete="name" />
          </div>
          <div class="field-wrap">
            <label for="regEmail" data-i18n="lblEmail">البريد الإلكتروني</label>
            <input id="regEmail" name="reg_email" class="field-input ltr" type="email" placeholder="name@example.com" autocomplete="email" />
          </div>
          <div class="field-wrap">
            <label for="regPassword" data-i18n="lblPassMin">كلمة المرور (8 أحرف على الأقل)</label>
            <div class="field-pass-wrap">
              <input id="regPassword" name="new_password" class="field-input ltr" type="password" placeholder="••••••••" autocomplete="new-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="regPassword" aria-label="إظهار أو إخفاء كلمة المرور">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div id="authFieldsOwner" style="display:none;">
          <div class="field-wrap">
            <label for="ownerEmail" data-i18n="lblOwnerEmail">البريد الإلكتروني للمالك</label>
            <input id="ownerEmail" name="owner_email" class="field-input ltr" type="email" placeholder="yasser55h85@gmail.com" autocomplete="username email" />
          </div>
          <div class="field-wrap">
            <label for="ownerGatewayKey" data-i18n="lblOwnerKey">مفتاح المالك الرئيسي (GATEWAY_KEY)</label>
            <div class="field-pass-wrap">
              <input id="ownerGatewayKey" name="owner_key" class="field-input ltr" type="password" placeholder="fag_owner_..." autocomplete="current-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="ownerGatewayKey" aria-label="إظهار أو إخفاء المفتاح">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <div class="auth-hint" data-i18n="ownerHint">تسجيل دخول دائم محفوظ على جهازك حتى تطلب تسجيل الخروج.</div>
          </div>
        </div>

        <div class="remember-row">
          <label class="remember-label">
            <input id="rememberLoginCheck" type="checkbox" checked />
            <span data-i18n="rememberPerm">حفظ البريد وتسجيل دخول دائم</span>
          </label>
        </div>

        <div id="turnstileBox" style="margin: 8px 0;"></div>

        <button type="submit" id="authSubmitBtn" class="btn-primary" data-i18n="btnSignIn">دخول إلى المنصة</button>
        <div id="loginErr" class="login-err"></div>
      </form>

      <div style="margin-top:16px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
        <button id="loginInstallBtn" type="button" class="btn-ghost-sm accent pwa-install-trigger" data-i18n="btnInstallApp">تثبيت التطبيق</button>
        <a href="/presentation" target="_blank" rel="noopener" class="btn-ghost-sm" style="text-decoration:none;" data-i18n="btnPresentation">العرض التقديمي</a>
      </div>
    </div>
  </div>

  <!-- SPATIAL 3D SHELL -->
  <div class="app-shell">
    <div id="sidebarScrim" class="sidebar-scrim"></div>

    <!-- INNOVATIVE 3D ORBITAL SPINE SIDEBAR -->
    <aside id="sidebar" class="sidebar" aria-label="القائمة الرئيسية">
      <canvas id="sidebar3dCanvas"></canvas>

      <div class="sidebar-top">
        <div class="brand-row">
          <div class="brand-ident">
            <div class="brand-cube-3d">{I}</div>
            <div class="sb-hide-collapsed" style="min-width:0;">
              <div class="brand-name">Free AI Gateway</div>
              <div class="brand-ver">Spatial 3D · v7.0</div>
            </div>
          </div>
          <button id="collapseSidebarBtn" class="icon-btn-3d desktop-only" type="button" title="طي أو توسيع الشريط الجانبي ثلاثي الأبعاد" aria-label="طي الشريط الجانبي">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
          </button>
        </div>

        <button id="newProjectBtn" class="sidebar-new-btn" type="button" title="بدء محادثة جديدة معزولة (Alt+N)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span class="sb-hide-collapsed" data-i18n="newChat">محادثة جديدة</span>
        </button>
      </div>

      <!-- ALL PRIMARY SECTIONS IN SIDEBAR -->
      <nav class="sidebar-nav" id="sidebarNav" aria-label="أقسام المنصة">
        <button type="button" class="nav-3d-item active" data-view="chat" data-nav-idx="0" title="المحادثة الذكية">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navChat">المحادثة الذكية</span>
        </button>
        <button type="button" class="nav-3d-item" data-view="imageStudio" data-nav-idx="1" title="استوديو الصور">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navImages">استوديو الصور</span>
        </button>
        <button type="button" class="nav-3d-item" data-view="arena" data-nav-idx="2" title="ساحة المقارنة">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="8" height="16" rx="2"/><rect x="13" y="4" width="8" height="16" rx="2"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navArena">ساحة المقارنة</span>
        </button>
        <button type="button" class="nav-3d-item" data-view="apps" data-nav-idx="3" title="تطبيقاتي السحابية">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navApps">تطبيقاتي السحابية</span>
          <span id="hostedAppsCountBadge" class="nav-badge sb-hide-collapsed tabular">0</span>
        </button>
        <button type="button" class="nav-3d-item" data-open-skills="1" data-nav-idx="4" title="مركز المهارات">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <span class="sb-hide-collapsed" data-i18n="navSkills">مركز المهارات</span>
          <span class="nav-badge sb-hide-collapsed tabular">18</span>
        </button>
      </nav>

      <!-- ISOLATED SESSIONS STACK -->
      <div class="sidebar-sessions sb-hide-collapsed">
        <div class="section-micro-head">
          <span data-i18n="lblSessions">الجلسات المعزولة</span>
          <span id="projectCountLabel" class="tabular">0</span>
        </div>
        <div class="session-filter-tabs" id="sessionFilterTabs" role="tablist">
          <button type="button" class="session-filter-btn active" data-sess-filter="active" id="filterActiveBtn">الحالية (0)</button>
          <button type="button" class="session-filter-btn" data-sess-filter="done" id="filterDoneBtn">المنفّذة (0)</button>
          <button type="button" class="session-filter-btn" data-sess-filter="all" id="filterAllBtn">الكل</button>
        </div>
        <input id="projectSearchInput" class="search-projects-input" type="search" data-i18n-placeholder="phSearchSessions" placeholder="بحث في الجلسات..." />
        <div id="projectsList" class="projects-list"></div>
      </div>

      <!-- SIDEBAR BOTTOM: USER SETTINGS TRIGGER & SINGLE EXCLUSIVE COPYRIGHT -->
      <div class="sidebar-bottom">
        <button id="sidebarAccountBtn" class="sidebar-account-card" type="button" title="الحساب والإعدادات">
          <div style="display:flex; align-items:center; gap:10px; min-width:0; flex:1;">
            <div id="sidebarAvatar" class="account-avatar">Y</div>
            <div class="account-meta sb-hide-collapsed">
              <div id="sidebarUserName" class="account-name">جاري التحميل...</div>
              <div class="account-role-line">
                <span id="sidebarUserRole">USER</span>
                <span>·</span>
                <span data-i18n="lblSettingsShort">الإعدادات</span>
              </div>
            </div>
          </div>
          <svg class="sb-hide-collapsed" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </button>

        <div id="sidebarCopyright" class="sidebar-copyright-only sb-hide-collapsed">
          © 2026 Yasser Abbas Haroon
        </div>
      </div>
    </aside>

    <!-- MINIMALIST 3D WORKSPACE -->
    <main class="workspace">
      <header class="topbar">
        <div class="topbar-start">
          <button id="mobileMenuBtn" class="icon-btn-3d mobile-menu-btn" type="button" aria-label="القائمة">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <span id="activeViewTitle" class="active-section-title" data-i18n="navChat">المحادثة الذكية</span>
          <button id="openQuotaModalBtn" class="engine-pill desktop-only" type="button" title="إعدادات الذكاء والنماذج والحصص">
            <span id="netStatusDot" class="status-dot"></span>
            <span id="activeRoutingLabel" class="tabular">Auto</span>
          </button>
        </div>

        <div class="topbar-end">
          <button id="projectSysPromptBtn" class="btn-ghost-sm desktop-only" type="button" style="display:none;" data-i18n="btnSessionPersona">تعليمات الجلسة</button>
          <button id="exportProjectMdBtn" class="btn-ghost-sm desktop-only" type="button" style="display:none;" data-i18n="btnExportMd">تصدير</button>
          <button id="installPwaBtn" class="btn-ghost-sm accent pwa-install-trigger" type="button" data-i18n="btnInstallShort">تثبيت</button>
          <button id="topNewChatBtn" class="new-chat-top-btn" type="button">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span data-i18n="newChat">محادثة جديدة</span>
          </button>
          <button id="openSettingsBtn" class="icon-btn-3d" type="button" title="الإعدادات والحساب والمظهر واللغة" aria-label="الإعدادات">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
        </div>
      </header>

      <!-- VIEW 1: MINIMALIST 3D SPATIAL CHAT & MOA ENGINE -->
      <div id="viewChat" class="workspace-view active">
        <div class="split-area">
          <section class="chat-pane" id="chatDropZone">
            <div class="drop-overlay">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <div data-i18n="dropHint">أفلت الصورة أو الملف هنا للتحليل الفوري</div>
            </div>

            <div id="sessionTabsBar" class="session-tabs-bar"></div>

            <div id="messagesScroll" class="messages-scroll">
              <div id="messagesContainer" class="messages-inner"></div>
            </div>

            <div class="composer-wrap">
              <div class="composer-inner">
                <div id="inlineImageOpts" class="inline-img-opts">
                  <span style="color:var(--text-secondary); font-weight:700;" data-i18n="imgOptsLbl">خيارات الصورة:</span>
                  <select id="chatImgEngine">
                    <option value="auto">المحرك: تلقائي</option>
                    <option value="flux-1-schnell">FLUX.1 Schnell (12B)</option>
                    <option value="leonardo-lucid">Leonardo Lucid HD</option>
                    <option value="leonardo-phoenix">Leonardo Phoenix 1.0</option>
                  </select>
                  <select id="chatImgStyle">
                    <option value="auto">النمط: تلقائي</option>
                    <option value="photo">واقعي سينمائي</option>
                    <option value="logo">شعار وهوية</option>
                    <option value="render3d">ثلاثي الأبعاد 3D</option>
                    <option value="arch">تصميم معماري</option>
                    <option value="art">لوحة فنية</option>
                  </select>
                  <select id="chatImgRatio">
                    <option value="1:1">1:1</option>
                    <option value="16:9">16:9</option>
                    <option value="9:16">9:16</option>
                    <option value="4:3">4:3</option>
                  </select>
                </div>

                <div class="attach-preview-row">
                  <div id="visionPreviewBar" class="attach-chip">
                    <img id="visionPreviewImg" src="" alt="صورة" />
                    <span id="visionPreviewLabel">صورة جاهزة للتحليل</span>
                    <button id="clearVisionBtn" type="button" class="btn-ghost-sm">إزالة</button>
                  </div>
                  <div id="filePreviewBar" class="attach-chip">
                    <span>ملف: <strong id="filePreviewName">file.txt</strong></span>
                    <button id="clearFileBtn" type="button" class="btn-ghost-sm">إزالة</button>
                  </div>
                </div>

                <div class="composer-capsule-3d">
                  <div class="composer-row-main">
                    <input id="visionFileInput" type="file" accept="image/*" style="display:none;" />
                    <input id="docFileInput" type="file" accept=".txt,.md,.csv,.json,.js,.ts,.py,.html,.css,.sql,.xml,.pdf" style="display:none;" />
                    <button id="attachImageBtn" class="btn-tool" type="button" title="إرفاق صورة للتحليل البصري (Vision)">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                    </button>
                    <button id="attachDocBtn" class="btn-tool" type="button" title="إرفاق ملف أو مستند">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                    </button>
                    <textarea id="promptInput" rows="1" data-i18n-placeholder="phPrompt" placeholder="اكتب سؤالك، أو اطلب بناء تطبيق حي، أو فعّل ائتلاف النماذج MoA..."></textarea>
                    <button id="micBtn" class="btn-tool" type="button" title="إملاء صوتي">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
                    </button>
                    <button id="sendBtn" class="btn-send" type="button" title="إرسال">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                    </button>
                  </div>

                  <div class="composer-controls-bar">
                    <div class="composer-controls-group">
                      <select id="intelModeSelect" class="compact-select" aria-label="مستوى الذكاء">
                        <option value="auto" data-i18n="intelAuto">الذكاء: توجيه ذكي</option>
                        <option value="deep" data-i18n="intelDeep">الذكاء: استدلال وتدقيق عميق</option>
                        <option value="moa" data-i18n="intelMoa">الذكاء: ائتلاف النماذج MoA (3 نماذج)</option>
                      </select>

                      <select id="taskModeSelect" class="compact-select" aria-label="نوع المهمة">
                        <option value="auto" data-i18n="modeAuto">المهمة: تلقائي</option>
                        <option value="code" data-i18n="modeCode">بناء واستضافة تطبيق حي</option>
                        <option value="image" data-i18n="modeImage">توليد صورة HD</option>
                        <option value="document" data-i18n="modeDoc">وثيقة A4 / PDF</option>
                        <option value="video" data-i18n="modeVideo">فيديو قصير</option>
                      </select>

                      <select id="personaSelect" class="compact-select" aria-label="التخصص">
                        <option value="general">التخصص: شامل</option>
                        <option value="architect">مهندس برمجيات</option>
                        <option value="researcher">باحث علمي</option>
                        <option value="designer">مدير إبداعي</option>
                        <option value="security">أمن سيبراني</option>
                        <option value="translator">مترجم محترف</option>
                      </select>
                    </div>

                    <div class="composer-controls-group">
                      <button type="button" id="webSearchToggle" class="toggle-pill" title="بحث حي على الإنترنت بالمصادر">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                        <span data-i18n="btnLiveWeb">ويب حي</span>
                      </button>
                      <button type="button" id="openSkillsToolbarBtn" class="toggle-pill" title="مركز الـ 18 مهارة التخصصية">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <span data-i18n="btnSkillsShort">المهارات</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- LIVE ARTIFACT & CLOUD HOSTED APP DRAWER -->
          <aside id="artifactDrawer" class="artifact-drawer">
            <div class="drawer-header">
              <div id="drawerTitle" class="drawer-title">معاينة التطبيق الحي</div>
              <div class="drawer-actions">
                <button id="publishHostedBtn" class="btn-ghost-sm accent" type="button">رابط حي</button>
                <button id="tabPreviewBtn" class="btn-ghost-sm" type="button">معاينة</button>
                <button id="tabCodeBtn" class="btn-ghost-sm" type="button">الكود</button>
                <button id="copyArtifactBtn" class="btn-ghost-sm" type="button">نسخ</button>
                <button id="downloadHtmlBtn" class="btn-ghost-sm" type="button">HTML</button>
                <button id="exportPdfBtn" class="btn-open-artifact" type="button">PDF</button>
                <button id="fullscreenDrawerBtn" class="btn-ghost-sm" type="button" title="ملء الشاشة">ملء</button>
                <button id="closeDrawerBtn" class="btn-ghost-sm" type="button">إغلاق</button>
              </div>
            </div>
            <div id="drawerBody" class="drawer-body">
              <iframe id="artifactIframe" sandbox="allow-scripts allow-forms allow-modals"></iframe>
              <pre id="artifactCodePre" class="drawer-code"></pre>
            </div>
          </aside>
        </div>
      </div>

      <!-- VIEW 2: PRO IMAGE STUDIO -->
      <div id="viewImageStudio" class="workspace-view">
        <div class="studio-scroll">
          <div class="studio-grid">
            <div class="panel-box">
              <h3 data-i18n="navImages">استوديو الصور (FLUX &amp; Leonardo)</h3>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioImgPrompt">وصف الصورة (بالعربية أو الإنجليزية)</label>
                <textarea id="studioImgPrompt" rows="4" class="field-input" style="height:auto; padding:10px 12px; resize:vertical;" placeholder="وصف المشهد أو الشعار أو التصميم ثلاثي الأبعاد..."></textarea>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioImgEngine">محرك التوليد</label>
                <select id="studioImgEngine" class="field-input" style="height:38px;">
                  <option value="auto">تلقائي ذكي</option>
                  <option value="flux-1-schnell">FLUX.1 Schnell (12B)</option>
                  <option value="leonardo-lucid">Leonardo Lucid Origin HD</option>
                  <option value="leonardo-phoenix">Leonardo Phoenix 1.0</option>
                </select>
              </div>
              <div>
                <div style="font-size:12px; color:var(--text-secondary); font-weight:600; margin-bottom:6px;">النمط الفني</div>
                <div class="chip-grid" id="studioStyleGrid">
                  <button type="button" class="opt-btn active" data-img-style="auto">تلقائي</button>
                  <button type="button" class="opt-btn" data-img-style="photo">واقعي سينمائي</button>
                  <button type="button" class="opt-btn" data-img-style="logo">شعار وهوية</button>
                  <button type="button" class="opt-btn" data-img-style="render3d">ثلاثي الأبعاد 3D</button>
                  <button type="button" class="opt-btn" data-img-style="arch">معماري</button>
                  <button type="button" class="opt-btn" data-img-style="art">لوحة فنية</button>
                </div>
              </div>
              <div>
                <div style="font-size:12px; color:var(--text-secondary); font-weight:600; margin-bottom:6px;">الأبعاد</div>
                <div class="ratio-grid" id="studioRatioGrid">
                  <button type="button" class="opt-btn active" data-img-ratio="1:1">1:1</button>
                  <button type="button" class="opt-btn" data-img-ratio="16:9">16:9</button>
                  <button type="button" class="opt-btn" data-img-ratio="9:16">9:16</button>
                  <button type="button" class="opt-btn" data-img-ratio="4:3">4:3</button>
                </div>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioOverlayText">نص عربي فوق الصورة (اختياري)</label>
                <div style="display:flex; gap:8px;">
                  <input id="studioOverlayText" class="field-input" style="height:36px;" placeholder="العنوان العربي..." />
                  <select id="studioOverlayPos" class="field-input" style="height:36px; width:96px;">
                    <option value="bottom">أسفل</option>
                    <option value="center">وسط</option>
                    <option value="top">أعلى</option>
                  </select>
                </div>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioNegPrompt">عناصر مستبعدة (اختياري)</label>
                <input id="studioNegPrompt" class="field-input" style="height:36px;" placeholder="ضبابي، إضاءة ضعيفة..." />
              </div>
              <button type="button" id="studioGenerateImgBtn" class="btn-primary">توليد الصورة عالية الدقة</button>
              <div id="studioImgErr" style="font-size:12.5px; color:var(--danger); min-height:18px;"></div>
            </div>

            <div style="display:flex; flex-direction:column; gap:16px;">
              <div class="studio-stage">
                <div class="studio-canvas-wrap" id="studioStageArea">
                  <div style="text-align:center; color:var(--text-muted); padding:24px;">
                    <div style="font-size:15px; font-weight:700; color:var(--text-secondary); margin-bottom:4px;">منصة العرض الفوري</div>
                    <div style="font-size:12.5px;">اكتب وصف الصورة واختر المحرك والنمط لبدء التوليد.</div>
                  </div>
                </div>
                <div class="media-controls" id="studioStageControls" style="display:none;">
                  <span id="studioStageMeta" class="meta-pill">FLUX.1 Schnell</span>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="studioSendToVisionBtn" class="btn-ghost-sm">إرسال للتحليل البصري</button>
                    <button type="button" id="studioDownloadBtn" class="btn-open-artifact">تحميل PNG</button>
                  </div>
                </div>
              </div>

              <div class="panel-box">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <h3>معرض الجلسة</h3>
                  <span id="studioGalleryCount" class="meta-pill tabular">0</span>
                </div>
                <div id="studioGalleryGrid" class="gallery-grid">
                  <div style="font-size:12.5px; color:var(--text-muted);">تظهر الصور المولّدة هنا.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- VIEW 3: DUAL-MODEL ARENA -->
      <div id="viewArena" class="workspace-view">
        <div class="studio-scroll">
          <div class="arena-wrap">
            <div class="panel-box">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div>
                  <h3 data-i18n="navArena">ساحة المقارنة الحية بين النماذج</h3>
                  <p style="font-size:12.5px; color:var(--text-secondary);">اختبر نموذجين بالتوازي على نفس المهمة وقارن الدقة والسرعة.</p>
                </div>
                <button type="button" id="arenaDeepToggle" class="toggle-pill">استدلال عميق</button>
              </div>
              <div class="arena-controls">
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="arenaModelA">النموذج الأول (A)</label>
                  <select id="arenaModelA" class="field-input" style="height:38px;"></select>
                </div>
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="arenaModelB">النموذج الثاني (B)</label>
                  <select id="arenaModelB" class="field-input" style="height:38px;"></select>
                </div>
                <button type="button" id="arenaRunBtn" class="btn-primary" style="height:38px; padding:0 20px; width:auto;">بدء المقارنة</button>
              </div>
              <textarea id="arenaPromptInput" rows="3" class="field-input" style="height:auto; padding:10px 12px; resize:vertical;" placeholder="اكتب مسألة برمجية أو علمية أو هندسية للمقارنة..."></textarea>
            </div>

            <div class="arena-columns">
              <div class="arena-card" id="arenaCardA">
                <div class="arena-card-head">
                  <div><strong id="arenaTitleA">النموذج الأول</strong> <span id="arenaMetaA" class="meta-pill">--</span></div>
                  <button type="button" class="btn-ghost-sm accent" data-arena-vote="A">اختيار كأفضل</button>
                </div>
                <div id="arenaBodyA" class="md-content" style="color:var(--text-muted); font-size:13.5px;">بانتظار بدء المقارنة...</div>
              </div>
              <div class="arena-card" id="arenaCardB">
                <div class="arena-card-head">
                  <div><strong id="arenaTitleB">النموذج الثاني</strong> <span id="arenaMetaB" class="meta-pill">--</span></div>
                  <button type="button" class="btn-ghost-sm accent" data-arena-vote="B">اختيار كأفضل</button>
                </div>
                <div id="arenaBodyB" class="md-content" style="color:var(--text-muted); font-size:13.5px;">بانتظار بدء المقارنة...</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- VIEW 4: MY HOSTED CLOUD APPS -->
      <div id="viewApps" class="workspace-view">
        <div class="studio-scroll">
          <div style="max-width:1120px; margin:0 auto 16px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            <div>
              <h3 style="font-size:17px; font-weight:700;" data-i18n="navApps">تطبيقاتي السحابية المستضافة</h3>
              <p style="font-size:12.5px; color:var(--text-secondary);">كل تطبيق أو أداة تطلب بناءها في المحادثة تُستضاف تلقائياً برابط سحابي مستقل (/app/:id).</p>
            </div>
            <button type="button" id="buildNewAppCtaBtn" class="new-chat-top-btn">بناء تطبيق سحابي جديد</button>
          </div>
          <div id="hostedAppsGrid" class="apps-grid"></div>
        </div>
      </div>
    </main>
  </div>

  <!-- UNIFIED SETTINGS HUB MODAL (ACCOUNTS · APPEARANCE & 3D · LANGUAGE · INTELLIGENCE & MODELS · KEYS & INSTALL · ADMIN) -->
  <div id="settingsModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:880px;">
      <div class="modal-head">
        <h3 data-i18n="settingsTitle">الإعدادات وتفضيلات الحساب</h3>
        <button id="closeSettingsModalBtn" class="btn-ghost-sm" type="button" data-i18n="btnClose">إغلاق</button>
      </div>
      <div class="settings-shell">
        <nav class="settings-rail" id="settingsRail" role="tablist">
          <button type="button" class="settings-tab-btn active" data-set-tab="account">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span data-i18n="setAccount">الحساب والدخول</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="appearance">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
            <span data-i18n="setAppearance">المظهر و 3D</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="language">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span data-i18n="setLanguage">اللغة والمنطقة</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="intelligence">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            <span data-i18n="setIntel">الذكاء والنماذج</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="keys">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
            <span data-i18n="setKeys">المفاتيح والتثبيت</span>
          </button>
          <button type="button" class="settings-tab-btn" data-set-tab="admin" id="settingsAdminTabBtn" style="display:none;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span data-i18n="setAdmin">إدارة المنصة</span>
          </button>
        </nav>

        <div class="settings-pane-wrap">
          <!-- TAB 1: ACCOUNT & AUTH -->
          <div class="settings-pane active" id="setPane-account">
            <div class="settings-group">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div>
                  <div class="settings-group-title" id="setAccHeadline">الحساب النشط</div>
                  <div class="settings-group-desc" id="setAccSubline">--</div>
                </div>
                <span id="setAccRoleBadge" class="badge-status ready">USER</span>
              </div>
              <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:10px;">
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="profNameInput" data-i18n="lblFullName">الاسم المعروض</label>
                  <input id="profNameInput" class="field-input" type="text" />
                </div>
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="profEmailInput" data-i18n="lblEmail">البريد الإلكتروني</label>
                  <input id="profEmailInput" class="field-input ltr" type="email" />
                </div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span id="profSaveMsg" style="font-size:12px; color:var(--success);"></span>
                <button type="button" id="saveProfileBtn" class="btn-open-artifact" data-i18n="btnSaveChanges">حفظ التعديلات</button>
              </div>
            </div>

            <div class="settings-group" id="passwordChangeGroup">
              <div class="settings-group-title" data-i18n="lblChangePass">تحديث كلمة المرور</div>
              <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:10px;">
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="curPassInput">كلمة المرور الحالية</label>
                  <input id="curPassInput" class="field-input ltr" type="password" placeholder="••••••••" />
                </div>
                <div class="field-wrap" style="margin-bottom:0;">
                  <label for="newPassInput">كلمة المرور الجديدة (8+ أحرف)</label>
                  <input id="newPassInput" class="field-input ltr" type="password" placeholder="••••••••" />
                </div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span id="passSaveMsg" style="font-size:12px; color:var(--text-secondary);"></span>
                <button type="button" id="savePasswordBtn" class="btn-ghost-sm accent">تحديث كلمة المرور</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title" data-i18n="lblSessionActions">الحسابات والجلسة</div>
              <div class="settings-group-desc">تسجيل الدخول مفعل بشكل دائم على هذا الجهاز ولا ينتهي إلا عند اختيار تسجيل الخروج.</div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" id="switchAccountBtn" class="btn-ghost-sm" data-i18n="btnSwitchAccount">تبديل الحساب أو إنشاء حساب</button>
                <button type="button" id="logoutBtn" class="btn-ghost-sm" style="color:var(--danger); border-color:rgba(239,68,68,0.3);" data-i18n="btnSignOut">تسجيل الخروج</button>
              </div>
            </div>
          </div>

          <!-- TAB 2: APPEARANCE & 3D ENGINE -->
          <div class="settings-pane" id="setPane-appearance">
            <div class="settings-group">
              <div class="settings-group-title" data-i18n="lblThemeMode">وضع المظهر</div>
              <div class="segmented-row" id="themeModePicker">
                <button type="button" class="seg-btn active" data-theme-pick="dark">داكن (Dark)</button>
                <button type="button" class="seg-btn" data-theme-pick="light">نهاري (Light)</button>
                <button type="button" class="seg-btn" data-theme-pick="system">تلقائي حسب الجهاز</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title" data-i18n="lblAccentColor">لون الهوية الأساسي (Solid Accent)</div>
              <div class="segmented-row" id="accentColorPicker">
                <button type="button" class="seg-btn active" data-accent-pick="emerald"><span class="swatch-dot" style="background:#10b981;"></span><span>زمردي</span></button>
                <button type="button" class="seg-btn" data-accent-pick="cyan"><span class="swatch-dot" style="background:#06b6d4;"></span><span>سيان</span></button>
                <button type="button" class="seg-btn" data-accent-pick="amber"><span class="swatch-dot" style="background:#d97706;"></span><span>ذهبي</span></button>
                <button type="button" class="seg-btn" data-accent-pick="indigo"><span class="swatch-dot" style="background:#6366f1;"></span><span>نيلي</span></button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">محرك الأبعاد الثلاثية (3D Spatial Simulation)</div>
              <div class="settings-group-desc">اختر شكل النواة ثلاثية الأبعاد ومستوى الحركة الفضائية للواجهة والشريط الجانبي.</div>
              <div class="segmented-row" id="settingsHoloPicker">
                <button type="button" class="seg-btn active" data-holo-mode="neural">نواة عصبية 3D</button>
                <button type="button" class="seg-btn" data-holo-mode="orbit">مدار ذكي 3D</button>
                <button type="button" class="seg-btn" data-holo-mode="matrix">مصفوفة توروس 3D</button>
              </div>
              <div class="segmented-row" id="motionLevelPicker">
                <button type="button" class="seg-btn active" data-motion-pick="full">تفاعل 3D كامل</button>
                <button type="button" class="seg-btn" data-motion-pick="off">تقليل الحركة</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">حجم الخط</div>
              <div class="segmented-row" id="fontScalePicker">
                <button type="button" class="seg-btn" data-font-pick="14px">صغير (14px)</button>
                <button type="button" class="seg-btn active" data-font-pick="15px">قياسي (15px)</button>
                <button type="button" class="seg-btn" data-font-pick="16.5px">كبير (16.5px)</button>
              </div>
            </div>
          </div>

          <!-- TAB 3: LANGUAGE & REGION -->
          <div class="settings-pane" id="setPane-language">
            <div class="settings-group">
              <div class="settings-group-title">لغة الواجهة والاتجاه (UI Language &amp; Direction)</div>
              <div class="settings-group-desc">تبديل فوري لاتجاه ونصوص الواجهة بين العربية (RTL) والإنجليزية (LTR).</div>
              <div class="segmented-row" id="uiLangPicker">
                <button type="button" class="seg-btn active" data-lang-pick="ar">العربية (RTL)</button>
                <button type="button" class="seg-btn" data-lang-pick="en">English (LTR)</button>
              </div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">لغة إجابات الذكاء الاصطناعي</div>
              <div class="segmented-row" id="respLangPicker">
                <button type="button" class="seg-btn active" data-resplang-pick="auto">تلقائي حسب لغة سؤالي</button>
                <button type="button" class="seg-btn" data-resplang-pick="ar">العربية دائماً</button>
                <button type="button" class="seg-btn" data-resplang-pick="en">English Always</button>
              </div>
            </div>
          </div>

          <!-- TAB 4: INTELLIGENCE, MOA, MODELS & MEMORY -->
          <div class="settings-pane" id="setPane-intelligence">
            <div class="settings-group">
              <div class="settings-group-title">مستوى الكفاءة والذكاء التوليدي</div>
              <div class="settings-group-desc">وضع «ائتلاف النماذج MoA» يشغّل حتى 3 نماذج رائدة بالتوازي ثم يدقّق ويدمج أفضل إجابة موحّدة للتفوق في المهام الهندسية والعلمية.</div>
              <div class="segmented-row" id="settingsIntelPicker">
                <button type="button" class="seg-btn active" data-intel-pick="auto">توجيه ذكي سريع</button>
                <button type="button" class="seg-btn" data-intel-pick="deep">استدلال وتدقيق ذاتي</button>
                <button type="button" class="seg-btn" data-intel-pick="moa">ائتلاف النماذج MoA</button>
              </div>
            </div>

            <div class="settings-group">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <div class="settings-group-title">النماذج والحصص الحية</div>
                <button id="resetCooldownsBtn" class="btn-ghost-sm" type="button" style="display:none;">إعادة ضبط التهدئة</button>
              </div>
              <div id="quotaModalBody" style="display:flex; flex-direction:column; gap:10px;"></div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">الذاكرة الذاتية وحزمة العمل بدون إنترنت</div>
              <div id="brainModalBody" style="display:flex; flex-direction:column; gap:10px;"></div>
            </div>
          </div>

          <!-- TAB 5: API KEYS, BYOK VAULT, SDK & INSTALL -->
          <div class="settings-pane" id="setPane-keys">
            <div id="vaultModalBody" style="display:flex; flex-direction:column; gap:12px;"></div>

            <div class="settings-group pwa-install-trigger" id="settingsInstallGroup">
              <div class="settings-group-title">تثبيت التطبيق المستقل (Windows · Android · iPhone)</div>
              <div id="installOsBadge" style="font-size:12px; color:var(--accent); font-weight:700;"></div>
              <div class="install-tabs" id="installTabs">
                <button type="button" class="install-tab active" data-install-os="windows">Windows</button>
                <button type="button" class="install-tab" data-install-os="android">Android</button>
                <button type="button" class="install-tab" data-install-os="ios">iPhone / iPad</button>
              </div>
              <div id="installPanelBody"></div>
            </div>

            <div class="settings-group">
              <div class="settings-group-title">الربط البرمجي والعرض التقديمي</div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" id="openApiDocsSubBtn" class="btn-ghost-sm accent">عرض أمثلة OpenAI SDK &amp; cURL</button>
                <a href="/presentation" target="_blank" rel="noopener" class="btn-ghost-sm" style="text-decoration:none;">فتح العرض التقديمي التفاعلي</a>
              </div>
              <div id="apiModalBody" style="display:none; flex-direction:column; gap:10px; margin-top:8px;"></div>
            </div>
          </div>

          <!-- TAB 6: ADMIN -->
          <div class="settings-pane" id="setPane-admin">
            <div id="adminModalBody" style="display:flex; flex-direction:column; gap:12px;"></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 18-SKILL COMMAND MATRIX MODAL -->
  <div id="skillsModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:780px;">
      <div class="modal-head">
        <h3 data-i18n="navSkills">مركز المهارات التخصصية (18 مهارة)</h3>
        <button id="closeSkillsModalBtn" class="btn-ghost-sm" type="button" data-i18n="btnClose">إغلاق</button>
      </div>
      <div id="skillsModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- PROJECT SYSTEM PROMPT MODAL -->
  <div id="sysPromptModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:520px;">
      <div class="modal-head">
        <h3>تعليمات الجلسة الخاصة</h3>
        <button id="closeSysPromptBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div class="modal-body">
        <p style="font-size:13px; color:var(--text-secondary);">خصّص سلوك المحرك داخل هذه الجلسة المعزولة فقط.</p>
        <textarea id="sysPromptTextarea" rows="5" class="field-input" style="height:auto; padding:12px;"></textarea>
        <button id="saveSysPromptBtn" type="button" class="btn-primary">حفظ التعليمات</button>
      </div>
    </div>
  </div>

  <script>
    (function () {
      const TURNSTILE_SITE_KEY = '${safeSiteKey}';
      const ALLOW_PUBLIC_SIGNUP = ${signupFlag};

      const I18N = {
        ar: {
          authLead: 'الواجهة الفضائية ثلاثية الأبعاد وائتلاف النماذج · v7.0',
          tabLogin: 'دخول حساب',
          tabRegister: 'حساب جديد',
          tabOwner: 'دخول المالك',
          lblEmail: 'البريد الإلكتروني',
          lblPassOrOwner: 'كلمة المرور أو مفتاح المالك',
          lblFullName: 'الاسم الكامل',
          lblPassMin: 'كلمة المرور (8 أحرف على الأقل)',
          lblOwnerEmail: 'البريد الإلكتروني للمالك',
          lblOwnerKey: 'مفتاح المالك الرئيسي (GATEWAY_KEY)',
          ownerHint: 'تسجيل دخول دائم محفوظ على جهازك حتى تطلب تسجيل الخروج.',
          rememberPerm: 'حفظ البريد وتسجيل دخول دائم',
          btnSignIn: 'دخول إلى المنصة',
          btnInstallApp: 'تثبيت التطبيق',
          btnInstallShort: 'تثبيت',
          btnPresentation: 'العرض التقديمي',
          newChat: 'محادثة جديدة',
          navChat: 'المحادثة الذكية',
          navImages: 'استوديو الصور',
          navArena: 'ساحة المقارنة',
          navApps: 'تطبيقاتي السحابية',
          navSkills: 'مركز المهارات',
          lblSessions: 'الجلسات المعزولة',
          phSearchSessions: 'بحث في الجلسات...',
          lblSettingsShort: 'الإعدادات',
          btnSessionPersona: 'تعليمات الجلسة',
          btnExportMd: 'تصدير',
          dropHint: 'أفلت الصورة أو الملف هنا للتحليل الفوري',
          imgOptsLbl: 'خيارات الصورة:',
          phPrompt: 'اكتب سؤالك، أو اطلب بناء تطبيق حي، أو فعّل ائتلاف النماذج MoA...',
          intelAuto: 'الذكاء: توجيه ذكي',
          intelDeep: 'الذكاء: استدلال وتدقيق عميق',
          intelMoa: 'الذكاء: ائتلاف النماذج MoA (3 نماذج)',
          modeAuto: 'المهمة: تلقائي',
          modeCode: 'بناء واستضافة تطبيق حي',
          modeImage: 'توليد صورة HD',
          modeDoc: 'وثيقة A4 / PDF',
          modeVideo: 'فيديو قصير',
          btnLiveWeb: 'ويب حي',
          btnSkillsShort: 'المهارات',
          settingsTitle: 'الإعدادات وتفضيلات الحساب',
          btnClose: 'إغلاق',
          setAccount: 'الحساب والدخول',
          setAppearance: 'المظهر و 3D',
          setLanguage: 'اللغة والمنطقة',
          setIntel: 'الذكاء والنماذج',
          setKeys: 'المفاتيح والتثبيت',
          setAdmin: 'إدارة المنصة',
          btnSaveChanges: 'حفظ التعديلات',
          lblChangePass: 'تحديث كلمة المرور',
          lblSessionActions: 'الحسابات والجلسة',
          btnSwitchAccount: 'تبديل الحساب أو إنشاء حساب',
          btnSignOut: 'تسجيل الخروج',
          lblThemeMode: 'وضع المظهر',
          lblAccentColor: 'لون الهوية الأساسي',
          filterActive: 'الحالية',
          filterDone: 'المنفّذة',
          filterAll: 'الكل',
          deckHeadline: 'نواة الذكاء الفضائية ثلاثية الأبعاد وائتلاف النماذج',
          deckSub: 'تعاون متزامن بين النماذج الرائدة (MoA)، استضافة تطبيقات سحابية فورية برابط حي، توليد صور 3D/HD، وعزل كامل للجلسات.',
          cardMoaTitle: 'ائتلاف النماذج الخارق (MoA)',
          cardMoaDesc: 'تشغيل 3 نماذج بالتوازي مع تدقيق وتحكيم علمي في إجابة واحدة',
          cardAppTitle: 'بناء واستضافة تطبيق سحابي حي',
          cardAppDesc: 'تصميم وتشغيل موقع أو أداة كاملة برابط سحابي مباشر فوراً',
          cardImgTitle: 'استوديو الصور ثلاثي الأبعاد HD',
          cardImgDesc: 'توليد شعارات وخرائط ومشاهد عبر FLUX.1 و Leonardo',
          cardSkillTitle: 'مصفوفة 18 مهارة هندسية واستراتيجية',
          cardSkillDesc: '/MOA · /ARCHITECTURE · /BLUEPRINT · /SECURITY · /SWOT',
        },
        en: {
          authLead: '3D Spatial Interface & Mixture-of-Agents Engine · v7.0',
          tabLogin: 'Sign In',
          tabRegister: 'Create Account',
          tabOwner: 'Owner Access',
          lblEmail: 'Email Address',
          lblPassOrOwner: 'Password or Owner Key',
          lblFullName: 'Display Name',
          lblPassMin: 'Password (8+ characters)',
          lblOwnerEmail: 'Owner Email',
          lblOwnerKey: 'Master Owner Key (GATEWAY_KEY)',
          ownerHint: 'Persistent sign-in saved on your device until you sign out.',
          rememberPerm: 'Remember email & stay signed in',
          btnSignIn: 'Enter Workspace',
          btnInstallApp: 'Install App',
          btnInstallShort: 'Install',
          btnPresentation: 'Presentation',
          newChat: 'New Chat',
          navChat: 'Smart Chat',
          navImages: 'Image Studio',
          navArena: 'Model Arena',
          navApps: 'Hosted Cloud Apps',
          navSkills: 'Skills Center',
          lblSessions: 'Isolated Sessions',
          phSearchSessions: 'Search sessions...',
          lblSettingsShort: 'Settings',
          btnSessionPersona: 'Session Rules',
          btnExportMd: 'Export',
          dropHint: 'Drop image or file here for instant analysis',
          imgOptsLbl: 'Image Options:',
          phPrompt: 'Ask anything, build a live cloud app, or run MoA multi-model synthesis...',
          intelAuto: 'Intel: Smart Router',
          intelDeep: 'Intel: Deep Verification',
          intelMoa: 'Intel: MoA Council (3 Models)',
          modeAuto: 'Task: Auto',
          modeCode: 'Build & Host Live App',
          modeImage: 'Generate HD Image',
          modeDoc: 'A4 / PDF Document',
          modeVideo: 'Short Video',
          btnLiveWeb: 'Live Web',
          btnSkillsShort: 'Skills',
          settingsTitle: 'Settings & Account Preferences',
          btnClose: 'Close',
          setAccount: 'Account & Sign-In',
          setAppearance: 'Appearance & 3D',
          setLanguage: 'Language & Region',
          setIntel: 'Intelligence & Models',
          setKeys: 'API Keys & Install',
          setAdmin: 'Platform Admin',
          btnSaveChanges: 'Save Changes',
          lblChangePass: 'Update Password',
          lblSessionActions: 'Accounts & Session',
          btnSwitchAccount: 'Switch or Create Account',
          btnSignOut: 'Sign Out',
          lblThemeMode: 'Theme Mode',
          lblAccentColor: 'Solid Brand Accent',
          filterActive: 'Active',
          filterDone: 'Done',
          filterAll: 'All',
          deckHeadline: '3D Spatial Intelligence & Mixture-of-Agents',
          deckSub: 'Parallel multi-model verification (MoA), instant live cloud app hosting (/app/:id), FLUX HD studio, and isolated sessions.',
          cardMoaTitle: 'Mixture-of-Agents Council (MoA)',
          cardMoaDesc: 'Run 3 frontier models in parallel with cross-verified synthesis',
          cardAppTitle: 'Build & Host Live Cloud App',
          cardAppDesc: 'Generate and deploy a full interactive web app at a live URL',
          cardImgTitle: '3D & HD Image Studio',
          cardImgDesc: 'Create renders, maps, and brand logos via FLUX.1 & Leonardo',
          cardSkillTitle: '18 Engineering & Strategy Skills',
          cardSkillDesc: '/MOA · /ARCHITECTURE · /BLUEPRINT · /SECURITY · /SWOT',
        },
      };

      const state = {
        user: null,
        todayUsage: null,
        hasByok: false,
        authTab: 'login',
        turnstileToken: '',
        turnstileWidgetId: null,
        workspaceView: 'chat',
        settingsTab: 'account',
        uiLang: 'ar',
        responseLang: 'auto',
        themePref: 'dark',
        accentPref: 'emerald',
        motionPref: 'full',
        fontScale: '15px',
        sidebarCollapsed: false,
        sidebarFocusIdx: 0,
        intelligenceMode: 'auto',
        personaId: 'general',
        webSearch: false,
        studioStyle: 'auto',
        studioRatio: '1:1',
        studioGallery: [],
        studioActiveImage: null,
        arenaDeep: false,
        projects: [],
        hostedApps: [],
        activeProjectId: null,
        sessionFilter: 'active',
        projectSearchQuery: '',
        pendingImageDataUrl: null,
        pendingFile: null,
        messages: [],
        status: null,
        routingMode: 'auto',
        selectedModel: 'auto',
        taskMode: 'auto',
        holoMode: 'neural',
        sending: false,
        currentArtifact: null,
        recognition: null,
        isRecording: false,
        deferredPwaPrompt: null,
        installOsTab: 'windows',
      };

      const $ = (id) => document.getElementById(id);
      const loginOverlay = $('loginOverlay');
      const authForm = $('authForm');
      const loginErr = $('loginErr');
      const authSubmitBtn = $('authSubmitBtn');
      const projectsList = $('projectsList');
      const messagesContainer = $('messagesContainer');
      const messagesScroll = $('messagesScroll');
      const promptInput = $('promptInput');
      const sendBtn = $('sendBtn');
      const micBtn = $('micBtn');
      const artifactDrawer = $('artifactDrawer');
      const drawerBody = $('drawerBody');
      const artifactIframe = $('artifactIframe');
      const artifactCodePre = $('artifactCodePre');
      const drawerTitle = $('drawerTitle');

      function readPref(k) {
        try { return window.localStorage.getItem(k) || ''; } catch { return ''; }
      }
      function writePref(k, v) {
        try {
          if (v !== '' && v !== null && v !== undefined) window.localStorage.setItem(k, String(v));
          else window.localStorage.removeItem(k);
        } catch {}
      }
      function tStr(key) {
        const pack = I18N[state.uiLang] || I18N.ar;
        return pack[key] || I18N.ar[key] || key;
      }

      // Theme, Accent, Font, Motion & Language Preferences
      function resolveEffectiveTheme(pref) {
        if (pref === 'system') {
          return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        }
        return pref === 'light' ? 'light' : 'dark';
      }

      function applyAppearancePrefs() {
        const effTheme = resolveEffectiveTheme(state.themePref);
        document.documentElement.setAttribute('data-theme', effTheme);
        document.documentElement.setAttribute('data-accent', state.accentPref);
        document.documentElement.style.setProperty('--font-size-base', state.fontScale);
        document.body.classList.toggle('motion-off', state.motionPref === 'off');
        document.body.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
        const meta = $('metaThemeColor');
        if (meta) meta.setAttribute('content', effTheme === 'light' ? '#f6f9f8' : '#070d0c');

        document.querySelectorAll('[data-theme-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-theme-pick') === state.themePref);
        });
        document.querySelectorAll('[data-accent-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-accent-pick') === state.accentPref);
        });
        document.querySelectorAll('[data-motion-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-motion-pick') === state.motionPref);
        });
        document.querySelectorAll('[data-font-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-font-pick') === state.fontScale);
        });
      }

      function applyLanguage(lang) {
        state.uiLang = lang === 'en' ? 'en' : 'ar';
        writePref('fag_ui_lang', state.uiLang);
        document.documentElement.lang = state.uiLang;
        document.documentElement.dir = state.uiLang === 'en' ? 'ltr' : 'rtl';
        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const k = el.getAttribute('data-i18n');
          if (k) el.textContent = tStr(k);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
          const k = el.getAttribute('data-i18n-placeholder');
          if (k) el.setAttribute('placeholder', tStr(k));
        });
        document.querySelectorAll('[data-lang-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-lang-pick') === state.uiLang);
        });
        document.querySelectorAll('[data-resplang-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-resplang-pick') === state.responseLang);
        });
        updateActiveViewHeader();
        syncSessionFilterButtons();
        if (!state.messages.length) renderMessages();
      }

      function setIntelligenceMode(mode) {
        state.intelligenceMode = ['auto', 'deep', 'moa'].includes(mode) ? mode : 'auto';
        writePref('fag_intel_mode', state.intelligenceMode);
        const sel = $('intelModeSelect');
        if (sel) {
          sel.value = state.intelligenceMode;
          sel.classList.toggle('intel-moa', state.intelligenceMode === 'moa');
        }
        document.querySelectorAll('[data-intel-pick]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-intel-pick') === state.intelligenceMode);
        });
        renderStatusUI();
      }

      // Hydrate saved UI preferences
      state.themePref = readPref('fag_theme_pref') || 'dark';
      state.accentPref = readPref('fag_accent_pref') || 'emerald';
      state.motionPref = readPref('fag_motion_pref') || 'full';
      state.fontScale = readPref('fag_font_scale') || '15px';
      state.uiLang = readPref('fag_ui_lang') === 'en' ? 'en' : 'ar';
      state.responseLang = readPref('fag_resp_lang') || 'auto';
      state.sidebarCollapsed = readPref('fag_sb_collapsed') === '1';
      state.holoMode = readPref('fag_holo_mode') || 'neural';
      applyAppearancePrefs();
      setIntelligenceMode(readPref('fag_intel_mode') || 'auto');

      $('collapseSidebarBtn')?.addEventListener('click', () => {
        state.sidebarCollapsed = !state.sidebarCollapsed;
        writePref('fag_sb_collapsed', state.sidebarCollapsed ? '1' : '');
        applyAppearancePrefs();
      });

      // PWA Registration & Auto-Hide Install Trigger When Installed
      const PWA_INSTALLED_KEY = 'fag_pwa_installed';
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      }

      function detectPlatformOs() {
        const ua = navigator.userAgent || '';
        if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
        if (/Android/i.test(ua)) return 'android';
        return 'windows';
      }

      function isStandaloneInstalled() {
        const qs = new URLSearchParams(window.location.search);
        if (qs.get('source') === 'pwa') {
          writePref(PWA_INSTALLED_KEY, '1');
          return true;
        }
        const mediaInstalled =
          window.matchMedia('(display-mode: standalone)').matches ||
          window.matchMedia('(display-mode: fullscreen)').matches ||
          window.matchMedia('(display-mode: window-controls-overlay)').matches ||
          window.navigator.standalone === true ||
          (document.referrer || '').startsWith('android-app://');
        if (mediaInstalled) {
          writePref(PWA_INSTALLED_KEY, '1');
          return true;
        }
        return readPref(PWA_INSTALLED_KEY) === '1';
      }

      function syncInstallButtonsVisibility() {
        const installed = isStandaloneInstalled();
        document.body.classList.toggle('pwa-installed', installed);
        document.querySelectorAll('.pwa-install-trigger').forEach((el) => {
          el.style.display = installed ? 'none' : '';
        });
      }
      syncInstallButtonsVisibility();
      try {
        window.matchMedia('(display-mode: standalone)').addEventListener('change', syncInstallButtonsVisibility);
      } catch {}
      window.addEventListener('appinstalled', () => {
        writePref(PWA_INSTALLED_KEY, '1');
        state.deferredPwaPrompt = null;
        syncInstallButtonsVisibility();
      });

      function renderInstallPanel(os) {
        state.installOsTab = os;
        document.querySelectorAll('#installTabs .install-tab').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-install-os') === os);
        });
        const detected = detectPlatformOs();
        const osLabel = detected === 'ios' ? 'iPhone / iPad' : detected === 'android' ? 'Android' : 'Windows / Desktop';
        const badge = $('installOsBadge');
        if (badge) badge.textContent = isStandaloneInstalled() ? 'التطبيق مثبّت ويعمل بنافذة مستقلة' : 'النظام المكتشف: ' + osLabel;

        const body = $('installPanelBody');
        if (!body) return;
        const hasNativePrompt = Boolean(state.deferredPwaPrompt);

        if (os === 'windows') {
          body.innerHTML =
            (hasNativePrompt ? '<button type="button" id="triggerNativeInstallBtn" class="btn-primary" style="margin-top:8px;">تثبيت فوري كتطبيق Windows</button>' : '') +
            '<a href="/install/windows.bat" download="Install-FreeAI-Gateway-Windows.bat" class="btn-ghost-sm accent" style="margin-top:8px; width:100%; height:38px; text-decoration:none;">تحميل مثبّت سطح المكتب لويندوز 10/11 (.bat)</a>' +
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>حمّل ملف <code>Install-FreeAI-Gateway-Windows.bat</code> وشغّله لإنشاء اختصار سطح المكتب وقائمة ابدأ تلقائياً.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>أو اضغط أيقونة التثبيت في شريط عنوان Edge أو Chrome.</div></div>' +
            '</div>';
        } else if (os === 'android') {
          body.innerHTML =
            (hasNativePrompt ? '<button type="button" id="triggerNativeInstallBtn" class="btn-primary" style="margin-top:8px;">تثبيت فوري كتطبيق Android</button>' : '') +
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>افتح الرابط في متصفح <strong>Google Chrome</strong>.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>من قائمة المتصفح العلوية اختر <strong>تثبيت التطبيق (Install app)</strong>.</div></div>' +
            '</div>';
        } else {
          body.innerHTML =
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>افتح الرابط في متصفح <strong>Safari</strong> على iPhone أو iPad.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>اضغط زر <strong>المشاركة (Share)</strong> ثم اختر <strong>إضافة إلى الشاشة الرئيسية</strong>.</div></div>' +
            '</div>';
        }

        $('triggerNativeInstallBtn')?.addEventListener('click', async () => {
          if (!state.deferredPwaPrompt) return;
          state.deferredPwaPrompt.prompt();
          const choice = await state.deferredPwaPrompt.userChoice;
          state.deferredPwaPrompt = null;
          if (choice && choice.outcome === 'accepted') {
            writePref(PWA_INSTALLED_KEY, '1');
            syncInstallButtonsVisibility();
          } else {
            renderInstallPanel(state.installOsTab);
          }
        });
      }

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        state.deferredPwaPrompt = e;
        if (readPref(PWA_INSTALLED_KEY) === '1' && !window.matchMedia('(display-mode: standalone)').matches) {
          writePref(PWA_INSTALLED_KEY, '');
          syncInstallButtonsVisibility();
        }
      });

      $('installPwaBtn')?.addEventListener('click', () => openSettingsModal('keys'));
      $('loginInstallBtn')?.addEventListener('click', () => {
        openSettingsModal('keys');
      });
      $('installTabs')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-install-os]');
        if (btn) renderInstallPanel(btn.getAttribute('data-install-os'));
      });

      // Turnstile
      function initTurnstileWidget() {
        if (!TURNSTILE_SITE_KEY || state.turnstileWidgetId !== null) return;
        const box = $('turnstileBox');
        if (!box) return;
        if (window.turnstile && typeof window.turnstile.render === 'function') {
          state.turnstileWidgetId = window.turnstile.render(box, {
            sitekey: TURNSTILE_SITE_KEY,
            theme: 'dark',
            callback: (token) => { state.turnstileToken = token || ''; },
            'expired-callback': () => { state.turnstileToken = ''; },
          });
        } else {
          setTimeout(initTurnstileWidget, 400);
        }
      }
      function resetTurnstileWidget() {
        state.turnstileToken = '';
        if (state.turnstileWidgetId !== null && window.turnstile && typeof window.turnstile.reset === 'function') {
          try { window.turnstile.reset(state.turnstileWidgetId); } catch {}
        }
      }
      if (TURNSTILE_SITE_KEY) initTurnstileWidget();

      // Permanent Session & Authenticated API Client
      const SAVED_EMAIL_KEY = 'fag_saved_email';
      const SAVED_TAB_KEY = 'fag_saved_auth_tab';
      const SESSION_RECOVERY_KEY = 'fag_session_recovery_v6';
      const CACHED_USER_KEY = 'fag_auth_profile_v6';

      function getAuthHeaders(extra = {}) {
        const headers = { ...extra };
        const recTok = readPref(SESSION_RECOVERY_KEY);
        if (recTok && recTok.startsWith('fag_s1.') && !headers['X-Session-Token']) {
          headers['X-Session-Token'] = recTok;
        }
        return headers;
      }

      async function apiFetch(path, options = {}) {
        const headers = getAuthHeaders(options.headers || {});
        if (options.body && typeof options.body === 'string' && !headers['Content-Type']) {
          headers['Content-Type'] = 'application/json';
        }
        const res = await fetch(path, { ...options, headers, credentials: 'same-origin' });
        const contentType = res.headers.get('Content-Type') || '';
        const data = contentType.includes('application/json') ? await res.json() : await res.text();
        if (!res.ok) {
          const msg = data?.error?.message || (typeof data === 'string' ? data : 'Request failed');
          const err = new Error(msg);
          err.status = res.status;
          throw err;
        }
        return data;
      }

      if (!ALLOW_PUBLIC_SIGNUP && $('registerTabBtn')) {
        $('registerTabBtn').style.display = 'none';
      }

      function hydrateSavedLoginPrefs() {
        const savedEmail = readPref(SAVED_EMAIL_KEY);
        if (savedEmail) {
          if ($('loginEmail') && !$('loginEmail').value) $('loginEmail').value = savedEmail;
          if ($('ownerEmail') && !$('ownerEmail').value) $('ownerEmail').value = savedEmail;
        }
        const savedTab = readPref(SAVED_TAB_KEY);
        if (savedTab === 'owner' || savedTab === 'login') setAuthTab(savedTab);
      }

      function setAuthTab(tab) {
        state.authTab = tab;
        loginErr.textContent = '';
        document.querySelectorAll('#authTabs .auth-tab').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-auth-tab') === tab);
        });
        $('authFieldsLogin').style.display = tab === 'login' ? 'block' : 'none';
        $('authFieldsRegister').style.display = tab === 'register' ? 'block' : 'none';
        $('authFieldsOwner').style.display = tab === 'owner' ? 'block' : 'none';
        authSubmitBtn.textContent = tab === 'register'
          ? (state.uiLang === 'en' ? 'Create Account & Enter' : 'إنشاء حساب جديد والدخول')
          : tab === 'owner'
          ? (state.uiLang === 'en' ? 'Owner Sign In' : 'دخول المالك (Admin)')
          : tStr('btnSignIn');
      }

      $('authTabs').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-auth-tab]');
        if (btn) setAuthTab(btn.getAttribute('data-auth-tab'));
      });

      authForm.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('[data-toggle-vis]');
        if (!toggleBtn) return;
        const input = $(toggleBtn.getAttribute('data-toggle-vis'));
        if (input) input.type = input.type === 'password' ? 'text' : 'password';
      });

      $('closeLoginOverlayBtn')?.addEventListener('click', () => {
        if (state.user) loginOverlay.classList.add('hidden');
      });

      function cleanInputSecret(val) {
        return String(val || '').replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069\\uFEFF\\r\\n]/g, '').trim();
      }

      function persistVerifiedSession(authData, rememberMe = true) {
        if (rememberMe && authData?.user) {
          writePref(CACHED_USER_KEY, JSON.stringify(authData.user));
          if (authData.sessionRecoveryToken && authData.sessionRecoveryToken.startsWith('fag_s1.')) {
            writePref(SESSION_RECOVERY_KEY, authData.sessionRecoveryToken);
          }
        } else if (!rememberMe) {
          writePref(CACHED_USER_KEY, '');
          writePref(SESSION_RECOVERY_KEY, '');
        }
      }

      function clearPersistedSession() {
        writePref(CACHED_USER_KEY, '');
        writePref(SESSION_RECOVERY_KEY, '');
      }

      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        loginErr.textContent = '';
        const rememberMe = Boolean($('rememberLoginCheck')?.checked);
        let payload = {};
        let endpoint = '/api/auth/login';
        let emailToRemember = '';

        if (state.authTab === 'register') {
          endpoint = '/api/auth/register';
          const regEmail = cleanInputSecret($('regEmail').value).toLowerCase();
          const regPassword = $('regPassword').value || '';
          if (!regEmail || !regEmail.includes('@')) {
            loginErr.textContent = 'يرجى إدخال بريد إلكتروني صحيح.';
            return;
          }
          if (regPassword.length < 8) {
            loginErr.textContent = 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.';
            return;
          }
          emailToRemember = regEmail;
          payload = {
            displayName: $('regName').value.trim(),
            email: regEmail,
            password: regPassword,
            rememberMe,
            turnstileToken: state.turnstileToken || undefined,
          };
        } else if (state.authTab === 'owner') {
          const ownerKey = cleanInputSecret($('ownerGatewayKey').value);
          const ownerEmail = cleanInputSecret($('ownerEmail')?.value || '').toLowerCase();
          if (!ownerKey) {
            loginErr.textContent = 'يرجى إدخال مفتاح المالك الرئيسي.';
            return;
          }
          emailToRemember = ownerEmail;
          payload = { gatewayKey: ownerKey, email: ownerEmail || undefined, rememberMe };
        } else {
          const loginEmail = cleanInputSecret($('loginEmail').value).toLowerCase();
          const loginPassword = $('loginPassword').value || '';
          if (!loginPassword) {
            loginErr.textContent = 'يرجى إدخال كلمة المرور أو مفتاح المالك.';
            return;
          }
          if (!loginEmail && !cleanInputSecret(loginPassword).startsWith('fag_')) {
            loginErr.textContent = 'يرجى إدخال البريد الإلكتروني.';
            return;
          }
          emailToRemember = loginEmail;
          payload = {
            email: loginEmail,
            password: loginPassword,
            rememberMe,
            turnstileToken: state.turnstileToken || undefined,
          };
        }

        authSubmitBtn.disabled = true;
        try {
          const authData = await apiFetch(endpoint, { method: 'POST', body: JSON.stringify(payload) });
          if (rememberMe) {
            if (emailToRemember) writePref(SAVED_EMAIL_KEY, emailToRemember);
            else if (authData?.user?.email && !authData.user.email.endsWith('.local')) writePref(SAVED_EMAIL_KEY, authData.user.email);
            writePref(SAVED_TAB_KEY, state.authTab === 'register' ? 'login' : state.authTab);
          } else {
            writePref(SAVED_EMAIL_KEY, '');
          }
          persistVerifiedSession(authData, rememberMe);
          await bootStudio(authData);
          loginOverlay.classList.add('hidden');
          $('settingsModal')?.classList.remove('open');
        } catch (err) {
          loginErr.textContent = err.message || 'تعذر تسجيل الدخول.';
          resetTurnstileWidget();
        } finally {
          authSubmitBtn.disabled = false;
        }
      });

      $('logoutBtn').addEventListener('click', async () => {
        await apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
        clearPersistedSession();
        state.user = null;
        state.projects = [];
        state.messages = [];
        state.activeProjectId = null;
        $('settingsModal').classList.remove('open');
        $('closeLoginOverlayBtn').style.display = 'none';
        resetTurnstileWidget();
        hydrateSavedLoginPrefs();
        loginOverlay.classList.remove('hidden');
      });

      $('switchAccountBtn')?.addEventListener('click', () => {
        $('settingsModal').classList.remove('open');
        if ($('closeLoginOverlayBtn')) $('closeLoginOverlayBtn').style.display = state.user ? 'inline-flex' : 'none';
        loginOverlay.classList.remove('hidden');
      });

      function localCacheKey() {
        return 'fag_local_cache_v6:' + (state.user?.id || 'anon');
      }
      function saveLocalHistoryBackup() {
        if (!state.user) return;
        try {
          const raw = window.localStorage.getItem(localCacheKey());
          const store = raw ? JSON.parse(raw) : { projects: [], messagesByProject: {} };
          if (state.projects.length) store.projects = state.projects.slice(0, 50);
          if (state.activeProjectId && state.messages.length) {
            store.messagesByProject[state.activeProjectId] = state.messages.slice(-60).map((m) => ({
              ...m,
              mediaMeta: m.mediaMeta?.imageDataUrl && m.mediaMeta.imageDataUrl.length > 180000
                ? { ...m.mediaMeta, imageDataUrl: '' }
                : m.mediaMeta,
            }));
          }
          window.localStorage.setItem(localCacheKey(), JSON.stringify(store));
        } catch {}
      }
      function readLocalHistoryBackup() {
        if (!state.user) return { projects: [], messagesByProject: {} };
        try {
          const raw =
            window.localStorage.getItem(localCacheKey()) ||
            window.localStorage.getItem('fag_local_cache_v3:' + (state.user?.id || 'anon'));
          return raw ? JSON.parse(raw) : { projects: [], messagesByProject: {} };
        } catch {
          return { projects: [], messagesByProject: {} };
        }
      }

      function applyUserToHeaderUI(user) {
        if (!user) return;
        state.user = user;
        const disp = user.displayName || user.email || 'User';
        $('sidebarUserName').textContent = disp;
        $('sidebarUserName').title = user.email || disp;
        $('sidebarAvatar').textContent = String(disp).trim().charAt(0).toUpperCase() || 'U';
        const roleTxt = user.role === 'admin' ? 'ADMIN' : state.hasByok ? 'BYOK' : 'USER';
        $('sidebarUserRole').textContent = roleTxt;
        const isAdmin = user.role === 'admin';
        if ($('settingsAdminTabBtn')) $('settingsAdminTabBtn').style.display = isAdmin ? 'flex' : 'none';
        if ($('resetCooldownsBtn')) $('resetCooldownsBtn').style.display = isAdmin ? 'inline-flex' : 'none';
        if ($('setAccHeadline')) $('setAccHeadline').textContent = disp;
        if ($('setAccSubline')) $('setAccSubline').textContent = user.email || '';
        if ($('setAccRoleBadge')) $('setAccRoleBadge').textContent = roleTxt;
        if ($('profNameInput')) $('profNameInput').value = user.displayName || '';
        if ($('profEmailInput')) $('profEmailInput').value = user.email && !user.email.endsWith('.local') ? user.email : '';
        if ($('passwordChangeGroup')) $('passwordChangeGroup').style.display = user.id === 'owner-admin' ? 'none' : 'flex';
      }

      // Unified Settings Hub Controller
      function openSettingsModal(tab = 'account') {
        closeMobileSidebar();
        setSettingsTab(tab);
        $('settingsModal').classList.add('open');
        if (tab === 'intelligence') {
          loadStatus();
          renderBrainModal();
        } else if (tab === 'keys') {
          loadVaultIntoSettings();
          renderInstallPanel(detectPlatformOs());
        } else if (tab === 'admin' && state.user?.role === 'admin') {
          loadAdminIntoSettings();
        }
      }

      function setSettingsTab(tab) {
        state.settingsTab = tab;
        document.querySelectorAll('#settingsRail .settings-tab-btn').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-set-tab') === tab);
        });
        document.querySelectorAll('.settings-pane').forEach((p) => {
          p.classList.toggle('active', p.id === 'setPane-' + tab);
        });
        if (tab === 'intelligence') {
          renderQuotaModal();
          renderBrainModal();
        } else if (tab === 'keys') {
          loadVaultIntoSettings();
          renderInstallPanel(detectPlatformOs());
        } else if (tab === 'admin' && state.user?.role === 'admin') {
          loadAdminIntoSettings();
        }
      }

      $('openSettingsBtn')?.addEventListener('click', () => openSettingsModal('account'));
      $('sidebarAccountBtn')?.addEventListener('click', () => openSettingsModal('account'));
      $('openQuotaModalBtn')?.addEventListener('click', () => openSettingsModal('intelligence'));
      $('closeSettingsModalBtn')?.addEventListener('click', () => $('settingsModal').classList.remove('open'));
      $('settingsModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'settingsModal') $('settingsModal').classList.remove('open');
      });
      $('settingsRail')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-set-tab]');
        if (btn) setSettingsTab(btn.getAttribute('data-set-tab'));
      });

      // Account Profile & Password Updates inside Settings
      $('saveProfileBtn')?.addEventListener('click', async () => {
        const msg = $('profSaveMsg');
        msg.style.color = 'var(--text-secondary)';
        msg.textContent = 'جاري الحفظ...';
        try {
          const res = await apiFetch('/api/user/profile', {
            method: 'PATCH',
            body: JSON.stringify({
              displayName: $('profNameInput').value.trim(),
              email: $('profEmailInput').value.trim() || undefined,
            }),
          });
          if (res?.user) {
            persistVerifiedSession(res, true);
            applyUserToHeaderUI(res.user);
            if (res.user.email && !res.user.email.endsWith('.local')) {
              writePref(SAVED_EMAIL_KEY, res.user.email);
            }
          }
          msg.style.color = 'var(--success)';
          msg.textContent = 'تم تحديث بيانات الحساب بنجاح.';
        } catch (err) {
          msg.style.color = 'var(--danger)';
          msg.textContent = err.message || 'تعذر تحديث البيانات.';
        }
      });

      $('savePasswordBtn')?.addEventListener('click', async () => {
        const msg = $('passSaveMsg');
        msg.style.color = 'var(--text-secondary)';
        msg.textContent = 'جاري التحديث...';
        try {
          await apiFetch('/api/user/password', {
            method: 'POST',
            body: JSON.stringify({
              currentPassword: $('curPassInput').value,
              newPassword: $('newPassInput').value,
            }),
          });
          $('curPassInput').value = '';
          $('newPassInput').value = '';
          msg.style.color = 'var(--success)';
          msg.textContent = 'تم تغيير كلمة المرور بنجاح.';
        } catch (err) {
          msg.style.color = 'var(--danger)';
          msg.textContent = err.message || 'تعذر تغيير كلمة المرور.';
        }
      });

      // Appearance, 3D, and Language Controls inside Settings
      $('themeModePicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-theme-pick]')?.getAttribute('data-theme-pick');
        if (!v) return;
        state.themePref = v;
        writePref('fag_theme_pref', v);
        applyAppearancePrefs();
      });
      $('accentColorPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-accent-pick]')?.getAttribute('data-accent-pick');
        if (!v) return;
        state.accentPref = v;
        writePref('fag_accent_pref', v);
        applyAppearancePrefs();
      });
      $('motionLevelPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-motion-pick]')?.getAttribute('data-motion-pick');
        if (!v) return;
        state.motionPref = v;
        writePref('fag_motion_pref', v);
        applyAppearancePrefs();
      });
      $('fontScalePicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-font-pick]')?.getAttribute('data-font-pick');
        if (!v) return;
        state.fontScale = v;
        writePref('fag_font_scale', v);
        applyAppearancePrefs();
      });
      $('uiLangPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-lang-pick]')?.getAttribute('data-lang-pick');
        if (v) applyLanguage(v);
      });
      $('respLangPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-resplang-pick]')?.getAttribute('data-resplang-pick');
        if (!v) return;
        state.responseLang = v;
        writePref('fag_resp_lang', v);
        applyLanguage(state.uiLang);
      });
      $('settingsIntelPicker')?.addEventListener('click', (e) => {
        const v = e.target.closest('[data-intel-pick]')?.getAttribute('data-intel-pick');
        if (v) setIntelligenceMode(v);
      });

      // Boot & Data Loading
      async function init() {
        applyLanguage(state.uiLang);
        syncInstallButtonsVisibility();
        hydrateSavedLoginPrefs();
        mountSidebar3DSpine();

        const qs = new URLSearchParams(window.location.search);
        const qsMode = qs.get('mode');
        if (qsMode && ['auto', 'code', 'document', 'image', 'video'].includes(qsMode)) setTaskMode(qsMode);
        const qsView = qs.get('view');
        if (qsView && ['chat', 'imageStudio', 'arena', 'apps'].includes(qsView)) switchWorkspace(qsView);

        let cachedUser = null;
        try {
          const rawUser = readPref(CACHED_USER_KEY);
          if (rawUser) cachedUser = JSON.parse(rawUser);
        } catch {}

        if (cachedUser && cachedUser.id) {
          applyUserToHeaderUI(cachedUser);
          const local = readLocalHistoryBackup();
          if (Array.isArray(local.projects) && local.projects.length) state.projects = local.projects;
          renderProjectsList();
          renderSessionTabsBar();
          renderMessages();
          loginOverlay.classList.add('hidden');
        }

        try {
          const me = await apiFetch('/api/auth/me');
          if (me?.sessionRecoveryToken) persistVerifiedSession(me, true);
          else if (me?.user && cachedUser) writePref(CACHED_USER_KEY, JSON.stringify(me.user));
          await bootStudio(me);
          loginOverlay.classList.add('hidden');
        } catch (err) {
          if (err && (err.status === 401 || err.status === 403)) {
            clearPersistedSession();
            state.user = null;
            loginOverlay.classList.remove('hidden');
          } else if (!cachedUser) {
            loginOverlay.classList.remove('hidden');
          }
        }
      }

      async function bootStudio(initialData = null) {
        const me = initialData && initialData.user ? initialData : await apiFetch('/api/auth/me');
        state.todayUsage = me.todayUsage || state.todayUsage;
        state.hasByok = Boolean(me.hasByok);
        applyUserToHeaderUI(me.user);
        await Promise.all([loadStatus(), loadProjects(), loadHostedApps()]);
        renderSessionTabsBar();
        renderMessages();
      }

      async function loadStatus() {
        try {
          state.status = await apiFetch('/api/status');
          state.hasByok = Boolean(state.status.hasByok);
          state.todayUsage = state.status.userUsage || state.todayUsage;
          renderStatusUI();
        } catch {}
      }

      async function loadHostedApps() {
        try {
          const data = await apiFetch('/api/apps');
          state.hostedApps = data.apps || [];
          if ($('hostedAppsCountBadge')) $('hostedAppsCountBadge').textContent = String(state.hostedApps.length);
          renderHostedAppsView();
        } catch {}
      }

      function renderHostedAppsView() {
        const grid = $('hostedAppsGrid');
        if (!grid) return;
        if (!state.hostedApps.length) {
          grid.innerHTML =
            '<div class="panel-box" style="grid-column: 1 / -1; text-align:center; padding:32px;">' +
              '<div style="font-size:15px; font-weight:700; margin-bottom:4px;">لا توجد تطبيقات سحابية منشورة بعد</div>' +
              '<div style="font-size:13px; color:var(--text-secondary);">اطلب في المحادثة تصميم أي موقع أو لوحة تحكم أو حاسبة ليتم استضافته هنا تلقائياً برابط حي.</div>' +
            '</div>';
          return;
        }
        grid.innerHTML = state.hostedApps.map((app) => {
          const liveHref = window.location.origin + '/app/' + encodeURIComponent(app.id);
          return '<div class="hosted-app-tile">' +
            '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">' +
              '<strong style="font-size:14px;">' + escapeHtml(app.title || 'تطبيق سحابي') + '</strong>' +
              '<span class="live-cloud-pill">LIVE</span>' +
            '</div>' +
            '<div style="font-family:var(--font-mono); font-size:11.5px; color:var(--text-muted); direction:ltr; text-align:left; overflow:hidden; text-overflow:ellipsis;">/app/' + escapeHtml(app.id) + '</div>' +
            '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">' +
              '<a class="btn-open-artifact" href="' + escapeAttr(liveHref) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">فتح التطبيق</a>' +
              '<button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(liveHref) + '">نسخ الرابط</button>' +
              '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-hosted-app="' + escapeAttr(app.id) + '">حذف</button>' +
            '</div>' +
          '</div>';
        }).join('');
      }

      $('hostedAppsGrid')?.addEventListener('click', async (e) => {
        const delId = e.target.closest('[data-del-hosted-app]')?.getAttribute('data-del-hosted-app');
        if (!delId) return;
        if (!confirm('حذف هذا التطبيق المستضاف؟')) return;
        await apiFetch('/api/apps/' + encodeURIComponent(delId), { method: 'DELETE' }).catch(() => {});
        await loadHostedApps();
      });
      $('buildNewAppCtaBtn')?.addEventListener('click', () => {
        startNewIsolatedChat();
        setTaskMode('code');
        promptInput.focus();
      });

      // Isolated Sessions & Projects
      async function loadProjects() {
        try {
          const data = await apiFetch('/api/projects');
          const serverProjects = (data.projects || []).map((p) => ({
            ...p,
            session_status: p.session_status === 'done' ? 'done' : 'active',
          }));
          const local = readLocalHistoryBackup();
          const map = new Map();
          if (!state.status?.bindings?.db) {
            for (const p of local.projects || []) {
              map.set(p.id, { ...p, session_status: p.session_status === 'done' ? 'done' : 'active' });
            }
          }
          for (const p of serverProjects) {
            const localCopy = (local.projects || []).find((lp) => lp.id === p.id);
            map.set(p.id, {
              ...p,
              session_status: p.session_status || localCopy?.session_status || 'active',
            });
          }
          state.projects = Array.from(map.values()).sort((a, b) => (b.updated_at || 0) - (a.updated_at || 0));
          renderProjectsList();
          renderSessionTabsBar();
          updateProjectToolbar();
          saveLocalHistoryBackup();
        } catch {
          const local = readLocalHistoryBackup();
          if (local.projects?.length) {
            state.projects = local.projects;
            renderProjectsList();
            renderSessionTabsBar();
          }
        }
      }

      function updateProjectToolbar() {
        const hasActive = Boolean(state.activeProjectId) && state.workspaceView === 'chat';
        $('projectSysPromptBtn').style.display = hasActive ? 'inline-flex' : 'none';
        $('exportProjectMdBtn').style.display = hasActive ? 'inline-flex' : 'none';
        updateActiveViewHeader();
      }

      function updateActiveViewHeader() {
        const titleEl = $('activeViewTitle');
        if (!titleEl) return;
        if (state.workspaceView === 'imageStudio') {
          titleEl.textContent = tStr('navImages');
        } else if (state.workspaceView === 'arena') {
          titleEl.textContent = tStr('navArena');
        } else if (state.workspaceView === 'apps') {
          titleEl.textContent = tStr('navApps');
        } else {
          const proj = state.activeProjectId ? state.projects.find((p) => p.id === state.activeProjectId) : null;
          titleEl.textContent = proj?.title || tStr('navChat');
        }
      }

      async function selectProject(projectId) {
        switchWorkspace('chat');
        state.activeProjectId = projectId;
        closeMobileSidebar();
        closeArtifactDrawer();
        renderProjectsList();
        renderSessionTabsBar();
        updateProjectToolbar();
        const local = readLocalHistoryBackup();
        try {
          const data = await apiFetch('/api/projects/' + encodeURIComponent(projectId) + '/messages');
          state.messages = data.messages || [];
          renderMessages();
          saveLocalHistoryBackup();
        } catch (err) {
          const localProj = state.projects.find((p) => p.id === projectId);
          const localMsgs = local.messagesByProject?.[projectId] || [];
          state.messages = localMsgs;
          renderMessages();
          if (err?.status === 404 && localProj) {
            apiFetch('/api/projects/restore', {
              method: 'POST',
              body: JSON.stringify({
                id: projectId,
                title: localProj.title,
                systemPrompt: localProj.system_prompt || '',
                sessionStatus: localProj.session_status || 'active',
                messages: localMsgs,
              }),
            }).catch(() => {});
          }
        }
      }

      function startNewIsolatedChat() {
        switchWorkspace('chat');
        state.activeProjectId = null;
        state.messages = [];
        closeArtifactDrawer();
        closeMobileSidebar();
        if (state.sessionFilter === 'done') {
          state.sessionFilter = 'active';
          syncSessionFilterButtons();
        }
        renderProjectsList();
        renderSessionTabsBar();
        updateProjectToolbar();
        renderMessages();
        promptInput.focus();
      }

      function syncSessionFilterButtons() {
        const activeCount = state.projects.filter((p) => p.session_status !== 'done').length;
        const doneCount = state.projects.filter((p) => p.session_status === 'done').length;
        if ($('filterActiveBtn')) $('filterActiveBtn').textContent = tStr('filterActive') + ' (' + activeCount + ')';
        if ($('filterDoneBtn')) $('filterDoneBtn').textContent = tStr('filterDone') + ' (' + doneCount + ')';
        if ($('filterAllBtn')) $('filterAllBtn').textContent = tStr('filterAll');
        document.querySelectorAll('#sessionFilterTabs .session-filter-btn').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-sess-filter') === state.sessionFilter);
        });
      }

      $('sessionFilterTabs')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-sess-filter]');
        if (!btn) return;
        state.sessionFilter = btn.getAttribute('data-sess-filter') || 'active';
        syncSessionFilterButtons();
        renderProjectsList();
      });

      async function toggleSessionDoneStatus(projectId) {
        const proj = state.projects.find((p) => p.id === projectId);
        if (!proj) return;
        const nextStatus = proj.session_status === 'done' ? 'active' : 'done';
        proj.session_status = nextStatus;
        proj.updated_at = Date.now();
        saveLocalHistoryBackup();
        renderProjectsList();
        renderSessionTabsBar();
        try {
          await apiFetch('/api/projects/' + encodeURIComponent(projectId), {
            method: 'PATCH',
            body: JSON.stringify({ sessionStatus: nextStatus }),
          });
        } catch (err) {
          if (err?.status === 404) {
            const local = readLocalHistoryBackup();
            await apiFetch('/api/projects/restore', {
              method: 'POST',
              body: JSON.stringify({
                id: projectId,
                title: proj.title,
                systemPrompt: proj.system_prompt || '',
                sessionStatus: nextStatus,
                messages: local.messagesByProject?.[projectId] || [],
              }),
            }).catch(() => {});
          }
        }
      }

      function renderSessionTabsBar() {
        const bar = $('sessionTabsBar');
        if (!bar) return;
        const activeSessions = state.projects.filter((p) => p.session_status !== 'done').slice(0, 7);
        const currentProj = state.activeProjectId ? state.projects.find((p) => p.id === state.activeProjectId) : null;
        if (currentProj && !activeSessions.some((p) => p.id === currentProj.id)) activeSessions.unshift(currentProj);

        const showStrip = activeSessions.length >= 2 || Boolean(currentProj);
        bar.classList.toggle('has-multiple', showStrip);
        if (!showStrip) {
          bar.innerHTML = '';
          return;
        }

        let html = '';
        if (currentProj) {
          const isDone = currentProj.session_status === 'done';
          html +=
            '<button type="button" class="session-tab-chip" data-toggle-done="' + escapeAttr(currentProj.id) + '">' +
              '<span>' + (isDone ? 'إعادة للحالية' : 'تمييز كمنفّذة ✓') + '</span>' +
            '</button>';
        }
        for (const p of activeSessions) {
          const isCur = p.id === state.activeProjectId;
          const isDone = p.session_status === 'done';
          html +=
            '<button type="button" class="session-tab-chip' + (isCur ? ' active' : '') + '" data-select-session="' + escapeAttr(p.id) + '">' +
              '<span class="session-dot' + (isDone ? ' done' : '') + '"></span>' +
              '<span class="t-label">' + escapeHtml(p.title) + '</span>' +
            '</button>';
        }
        bar.innerHTML = html;
      }

      $('sessionTabsBar')?.addEventListener('click', async (e) => {
        const doneId = e.target.closest('[data-toggle-done]')?.getAttribute('data-toggle-done');
        if (doneId) { await toggleSessionDoneStatus(doneId); return; }
        const selId = e.target.closest('[data-select-session]')?.getAttribute('data-select-session');
        if (selId) await selectProject(selId);
      });

      $('projectSearchInput').addEventListener('input', (e) => {
        state.projectSearchQuery = e.target.value.trim().toLowerCase();
        renderProjectsList();
      });

      function renderProjectsList() {
        syncSessionFilterButtons();
        const q = state.projectSearchQuery;
        let filtered = state.projects;
        if (state.sessionFilter === 'active') filtered = filtered.filter((p) => p.session_status !== 'done');
        else if (state.sessionFilter === 'done') filtered = filtered.filter((p) => p.session_status === 'done');
        if (q) filtered = filtered.filter((p) => String(p.title || '').toLowerCase().includes(q));

        $('projectCountLabel').textContent = String(filtered.length);
        if (!filtered.length) {
          projectsList.innerHTML = '<div style="padding:16px 8px; font-size:12px; color:var(--text-muted); text-align:center;">لا توجد جلسات في هذا القسم</div>';
          return;
        }
        projectsList.innerHTML = filtered.map((p) => {
          const active = p.id === state.activeProjectId ? ' active' : '';
          const isDone = p.session_status === 'done';
          return '<div class="project-item' + active + '" data-pid="' + escapeAttr(p.id) + '">' +
            '<span class="project-title" title="' + escapeAttr(p.title) + '">' + (isDone ? '✓ ' : '') + escapeHtml(p.title) + '</span>' +
            '<div class="project-actions">' +
              '<button type="button" class="icon-mini-btn" data-mark-status="' + escapeAttr(p.id) + '" title="' + (isDone ? 'إعادة للحالية' : 'نقل للمنفّذة') + '">' + (isDone ? '↺' : '✓') + '</button>' +
              '<button type="button" class="icon-mini-btn" data-rename="' + escapeAttr(p.id) + '" title="تسمية">✎</button>' +
              '<button type="button" class="icon-mini-btn danger" data-delete="' + escapeAttr(p.id) + '" title="حذف">✕</button>' +
            '</div>' +
          '</div>';
        }).join('');
      }

      projectsList.addEventListener('click', async (e) => {
        const statusId = e.target.closest('[data-mark-status]')?.getAttribute('data-mark-status');
        if (statusId) { e.stopPropagation(); await toggleSessionDoneStatus(statusId); return; }
        const renameId = e.target.closest('[data-rename]')?.getAttribute('data-rename');
        if (renameId) {
          e.stopPropagation();
          const proj = state.projects.find((p) => p.id === renameId);
          const nextTitle = prompt('اسم الجلسة:', proj?.title || '');
          if (nextTitle && nextTitle.trim()) {
            if (proj) { proj.title = nextTitle.trim(); saveLocalHistoryBackup(); }
            await apiFetch('/api/projects/' + encodeURIComponent(renameId), { method: 'PATCH', body: JSON.stringify({ title: nextTitle.trim() }) }).catch(() => {});
            await loadProjects();
          }
          return;
        }
        const deleteId = e.target.closest('[data-delete]')?.getAttribute('data-delete');
        if (deleteId) {
          e.stopPropagation();
          if (!confirm('حذف هذه الجلسة؟')) return;
          state.projects = state.projects.filter((p) => p.id !== deleteId);
          try {
            const raw = window.localStorage.getItem(localCacheKey());
            if (raw) {
              const store = JSON.parse(raw);
              store.projects = (store.projects || []).filter((p) => p.id !== deleteId);
              if (store.messagesByProject) delete store.messagesByProject[deleteId];
              window.localStorage.setItem(localCacheKey(), JSON.stringify(store));
            }
          } catch {}
          await apiFetch('/api/projects/' + encodeURIComponent(deleteId), { method: 'DELETE' }).catch(() => {});
          if (state.activeProjectId === deleteId) {
            state.activeProjectId = null;
            state.messages = [];
            closeArtifactDrawer();
            updateProjectToolbar();
            renderMessages();
          }
          await loadProjects();
          return;
        }
        const item = e.target.closest('[data-pid]');
        if (item) await selectProject(item.getAttribute('data-pid'));
      });

      $('newProjectBtn').addEventListener('click', startNewIsolatedChat);
      $('topNewChatBtn')?.addEventListener('click', startNewIsolatedChat);

      $('projectSysPromptBtn').addEventListener('click', () => {
        const proj = state.projects.find((p) => p.id === state.activeProjectId);
        $('sysPromptTextarea').value = proj?.system_prompt || '';
        $('sysPromptModal').classList.add('open');
      });
      $('closeSysPromptBtn').addEventListener('click', () => $('sysPromptModal').classList.remove('open'));
      $('saveSysPromptBtn').addEventListener('click', async () => {
        if (!state.activeProjectId) return;
        await apiFetch('/api/projects/' + encodeURIComponent(state.activeProjectId), {
          method: 'PATCH',
          body: JSON.stringify({ systemPrompt: $('sysPromptTextarea').value.trim() }),
        });
        $('sysPromptModal').classList.remove('open');
        await loadProjects();
      });

      $('exportProjectMdBtn').addEventListener('click', async () => {
        if (!state.activeProjectId) return;
        const res = await fetch('/api/projects/' + encodeURIComponent(state.activeProjectId) + '/export?format=md', {
          headers: getAuthHeaders(),
          credentials: 'same-origin',
        });
        if (!res.ok) return;
        const url = URL.createObjectURL(new Blob([await res.text()], { type: 'text/markdown;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'session-' + state.activeProjectId.slice(0, 8) + '.md';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      });

      // Sidebar Section Navigation
      function switchWorkspace(view) {
        state.workspaceView = view;
        document.querySelectorAll('#sidebarNav .nav-3d-item[data-view]').forEach((b) => {
          const isMatch = b.getAttribute('data-view') === view;
          b.classList.toggle('active', isMatch);
          if (isMatch) state.sidebarFocusIdx = Number(b.getAttribute('data-nav-idx') || 0);
        });
        $('viewChat').classList.toggle('active', view === 'chat');
        $('viewImageStudio').classList.toggle('active', view === 'imageStudio');
        $('viewArena').classList.toggle('active', view === 'arena');
        $('viewApps').classList.toggle('active', view === 'apps');
        if (view === 'apps') loadHostedApps();
        updateProjectToolbar();
        closeMobileSidebar();
      }

      $('sidebarNav').addEventListener('click', (e) => {
        const skillsBtn = e.target.closest('[data-open-skills]');
        if (skillsBtn) {
          state.sidebarFocusIdx = 4;
          closeMobileSidebar();
          openSkillsModal();
          return;
        }
        const navBtn = e.target.closest('[data-view]');
        if (navBtn) switchWorkspace(navBtn.getAttribute('data-view'));
      });

      $('sidebarNav').addEventListener('pointerover', (e) => {
        const item = e.target.closest('[data-nav-idx]');
        if (item) state.sidebarFocusIdx = Number(item.getAttribute('data-nav-idx') || 0);
      });

      // Composer Selectors & Toggles
      $('intelModeSelect').addEventListener('change', (e) => setIntelligenceMode(e.target.value));
      function setTaskMode(mode) {
        state.taskMode = mode;
        if ($('taskModeSelect')) $('taskModeSelect').value = mode;
        const inlineOpts = $('inlineImageOpts');
        if (inlineOpts) inlineOpts.classList.toggle('visible', mode === 'image');
      }
      $('taskModeSelect').addEventListener('change', (e) => setTaskMode(e.target.value));
      $('personaSelect').addEventListener('change', (e) => { state.personaId = e.target.value || 'general'; });
      $('webSearchToggle').addEventListener('click', () => {
        state.webSearch = !state.webSearch;
        $('webSearchToggle').classList.toggle('active', state.webSearch);
      });

      // Vision & Document Attachments
      function setPendingVisionDataUrl(dataUrl, label) {
        state.pendingImageDataUrl = dataUrl;
        $('visionPreviewImg').src = dataUrl;
        $('visionPreviewLabel').textContent = label || 'صورة جاهزة للتحليل';
        $('visionPreviewBar').classList.add('visible');
      }

      function attachVisionImageFile(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const rawUrl = String(reader.result || '');
          const img = new Image();
          img.onload = () => {
            try {
              const maxDim = 1280;
              let w = img.width, h = img.height;
              if (w > maxDim || h > maxDim) {
                const r = Math.min(maxDim / w, maxDim / h);
                w = Math.round(w * r);
                h = Math.round(h * r);
              }
              const c = document.createElement('canvas');
              c.width = w; c.height = h;
              c.getContext('2d').drawImage(img, 0, 0, w, h);
              setPendingVisionDataUrl(c.toDataURL('image/jpeg', 0.85), 'صورة (' + w + '×' + h + ')');
            } catch {
              if (/^data:image\\/(jpeg|jpg|png|webp);base64,/i.test(rawUrl)) setPendingVisionDataUrl(rawUrl, 'صورة جاهزة للتحليل');
            }
          };
          img.src = rawUrl;
        };
        reader.readAsDataURL(file);
      }

      async function attachDocumentFile(file) {
        if (!file) return;
        try {
          let content = '';
          if (file.name.toLowerCase().endsWith('.pdf')) {
            const buf = new Uint8Array(await file.arrayBuffer());
            const raw = new TextDecoder('latin1').decode(buf);
            const chunks = raw.match(/\\(([^()]{3,200})\\)/g) || [];
            content = chunks.map((c) => c.slice(1, -1)).join(' ').replace(/\\s+/g, ' ').trim();
            if (!content) content = '[ملف PDF ممسوح ضوئياً — أرفق لقطة شاشة كصورة لتحليله بصرياً]';
          } else {
            content = await file.text();
          }
          state.pendingFile = { name: file.name, content: content.slice(0, 22000) };
          $('filePreviewName').textContent = file.name + ' (' + Math.ceil(content.length / 1024) + ' KB)';
          $('filePreviewBar').classList.add('visible');
        } catch {}
      }

      $('attachImageBtn').addEventListener('click', () => $('visionFileInput').click());
      $('clearVisionBtn').addEventListener('click', () => {
        state.pendingImageDataUrl = null;
        $('visionFileInput').value = '';
        $('visionPreviewBar').classList.remove('visible');
      });
      $('visionFileInput').addEventListener('change', (e) => { if (e.target.files?.[0]) attachVisionImageFile(e.target.files[0]); });

      $('attachDocBtn').addEventListener('click', () => $('docFileInput').click());
      $('clearFileBtn').addEventListener('click', () => {
        state.pendingFile = null;
        $('docFileInput').value = '';
        $('filePreviewBar').classList.remove('visible');
      });
      $('docFileInput').addEventListener('change', (e) => { if (e.target.files?.[0]) attachDocumentFile(e.target.files[0]); });

      const dropZone = $('chatDropZone');
      if (dropZone) {
        dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
        dropZone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropZone.classList.remove('drag-over');
          const file = e.dataTransfer?.files?.[0];
          if (!file) return;
          if ((file.type || '').startsWith('image/')) attachVisionImageFile(file);
          else attachDocumentFile(file);
        });
      }
      promptInput.addEventListener('paste', (e) => {
        const items = e.clipboardData?.items || [];
        for (let i = 0; i < items.length; i++) {
          if (items[i].type && items[i].type.startsWith('image/')) {
            const blob = items[i].getAsFile();
            if (blob) { attachVisionImageFile(blob); e.preventDefault(); break; }
          }
        }
      });

      // Dedicated Image Studio
      $('studioStyleGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-img-style]');
        if (!btn) return;
        state.studioStyle = btn.getAttribute('data-img-style');
        document.querySelectorAll('#studioStyleGrid .opt-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
      $('studioRatioGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-img-ratio]');
        if (!btn) return;
        state.studioRatio = btn.getAttribute('data-img-ratio');
        document.querySelectorAll('#studioRatioGrid .opt-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });

      function renderStudioStage(item) {
        state.studioActiveImage = item;
        $('studioStageArea').innerHTML =
          '<canvas id="studioOverlayCanvas" style="display:none;"></canvas>' +
          '<img id="studioRawImg" src="' + escapeAttr(item.imageUrl) + '" alt="Generated image" crossorigin="anonymous" />';
        $('studioStageControls').style.display = 'flex';
        $('studioStageMeta').textContent = (item.modelLabel || 'Image AI') + ' · ' + (item.aspectRatio || '1:1');

        const rawImg = $('studioRawImg');
        const redrawStudio = () => {
          const txt = ($('studioOverlayText')?.value || '').trim();
          const pos = $('studioOverlayPos')?.value || 'bottom';
          const canvas = $('studioOverlayCanvas');
          if (!rawImg || !canvas || !rawImg.naturalWidth) return;
          if (!txt) { canvas.style.display = 'none'; rawImg.style.display = 'block'; return; }
          const w = rawImg.naturalWidth, h = rawImg.naturalHeight;
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(rawImg, 0, 0, w, h);
          const bandH = Math.round(h * 0.22);
          let yBand = h - bandH, yText = h - Math.round(bandH * 0.44);
          if (pos === 'top') { yBand = 0; yText = Math.round(bandH * 0.56); }
          else if (pos === 'center') { yBand = Math.round((h - bandH) / 2); yText = Math.round(h / 2); }
          ctx.fillStyle = 'rgba(7, 13, 12, 0.72)';
          ctx.fillRect(0, yBand, w, bandH);
          ctx.font = '700 ' + Math.max(28, Math.round(w * 0.07)) + 'px Cairo, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
          ctx.fillStyle = '#ffffff';
          ctx.fillText(txt, w / 2, yText, w * 0.88);
          rawImg.style.display = 'none'; canvas.style.display = 'block';
        };
        if (rawImg.complete && rawImg.naturalWidth > 0) redrawStudio();
        else rawImg.addEventListener('load', redrawStudio, { once: true });
        $('studioOverlayText').oninput = redrawStudio;
        $('studioOverlayPos').onchange = redrawStudio;
      }

      function renderStudioGallery() {
        $('studioGalleryCount').textContent = String(state.studioGallery.length);
        if (!state.studioGallery.length) return;
        $('studioGalleryGrid').innerHTML = state.studioGallery.map((g, i) =>
          '<div class="gallery-thumb" data-gal-idx="' + i + '"><img src="' + escapeAttr(g.imageUrl) + '" alt="Gallery" /></div>'
        ).join('');
      }
      $('studioGalleryGrid').addEventListener('click', (e) => {
        const el = e.target.closest('[data-gal-idx]');
        if (el && state.studioGallery[Number(el.getAttribute('data-gal-idx'))]) {
          renderStudioStage(state.studioGallery[Number(el.getAttribute('data-gal-idx'))]);
        }
      });

      $('studioGenerateImgBtn').addEventListener('click', async () => {
        const prompt = $('studioImgPrompt').value.trim();
        if (!prompt) { $('studioImgErr').textContent = 'اكتب وصفاً للصورة أولاً.'; return; }
        $('studioImgErr').textContent = '';
        const btn = $('studioGenerateImgBtn');
        btn.disabled = true;
        btn.textContent = 'جاري التوليد...';
        try {
          const res = await apiFetch('/api/media/image', {
            method: 'POST',
            body: JSON.stringify({
              prompt,
              engine: $('studioImgEngine').value,
              style: state.studioStyle,
              aspectRatio: state.studioRatio,
              negativePrompt: $('studioNegPrompt').value.trim(),
            }),
          });
          if (res.overlayText && !$('studioOverlayText').value.trim()) $('studioOverlayText').value = res.overlayText;
          state.studioGallery.unshift(res);
          renderStudioStage(res);
          renderStudioGallery();
          loadStatus();
        } catch (err) {
          $('studioImgErr').textContent = err.message || 'تعذر توليد الصورة.';
        } finally {
          btn.disabled = false;
          btn.textContent = 'توليد الصورة عالية الدقة';
        }
      });

      $('studioDownloadBtn').addEventListener('click', () => {
        const canvas = $('studioOverlayCanvas');
        const img = $('studioRawImg');
        const txt = ($('studioOverlayText')?.value || '').trim();
        const a = document.createElement('a');
        a.download = 'studio-' + Date.now() + '.png';
        a.href = (txt && canvas && canvas.width > 0) ? canvas.toDataURL('image/png') : (img?.src || '');
        a.click();
      });

      $('studioSendToVisionBtn').addEventListener('click', () => {
        const img = $('studioRawImg');
        if (!img?.src) return;
        if (img.src.startsWith('data:image/')) {
          setPendingVisionDataUrl(img.src, 'صورة من الاستوديو للتحليل');
        } else {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth || 512; c.height = img.naturalHeight || 512;
          c.getContext('2d').drawImage(img, 0, 0);
          setPendingVisionDataUrl(c.toDataURL('image/jpeg', 0.88), 'صورة من الاستوديو للتحليل');
        }
        switchWorkspace('chat');
        promptInput.focus();
      });

      // Dual-Model Arena
      $('arenaDeepToggle').addEventListener('click', () => {
        state.arenaDeep = !state.arenaDeep;
        $('arenaDeepToggle').classList.toggle('active', state.arenaDeep);
      });
      $('viewArena').addEventListener('click', (e) => {
        const vote = e.target.closest('[data-arena-vote]')?.getAttribute('data-arena-vote');
        if (!vote) return;
        $('arenaCardA').classList.toggle('winner', vote === 'A');
        $('arenaCardB').classList.toggle('winner', vote === 'B');
      });
      $('arenaRunBtn').addEventListener('click', async () => {
        const prompt = $('arenaPromptInput').value.trim();
        if (!prompt) return;
        const btn = $('arenaRunBtn');
        btn.disabled = true;
        btn.textContent = 'جاري المقارنة...';
        $('arenaCardA').classList.remove('winner');
        $('arenaCardB').classList.remove('winner');
        $('arenaBodyA').innerHTML = '<span style="color:var(--text-secondary);">جاري تشغيل النموذج الأول...</span>';
        $('arenaBodyB').innerHTML = '<span style="color:var(--text-secondary);">جاري تشغيل النموذج الثاني...</span>';
        try {
          const res = await apiFetch('/api/arena', {
            method: 'POST',
            body: JSON.stringify({
              prompt,
              modelA: $('arenaModelA').value,
              modelB: $('arenaModelB').value,
              personaId: state.personaId,
              deepThinking: state.arenaDeep,
              imageDataUrl: state.pendingImageDataUrl || undefined,
            }),
          });
          const renderSide = (side, titleEl, metaEl, bodyEl) => {
            titleEl.textContent = side.modelLabel || side.model;
            if (!side.ok) {
              metaEl.textContent = 'خطأ';
              bodyEl.innerHTML = '<span style="color:var(--danger);">' + escapeHtml(side.error || 'تعذر التشغيل') + '</span>';
              return;
            }
            metaEl.textContent = (side.latencyMs ? (side.latencyMs / 1000).toFixed(1) + 's' : '') + (side.tokens ? ' · ' + side.tokens + ' tok' : '');
            const think = side.reasoning ? '<details class="think-box"><summary>مسار الاستدلال</summary><pre>' + escapeHtml(side.reasoning) + '</pre></details>' : '';
            bodyEl.innerHTML = think + renderMarkdown(side.content);
          };
          renderSide(res.left, $('arenaTitleA'), $('arenaMetaA'), $('arenaBodyA'));
          renderSide(res.right, $('arenaTitleB'), $('arenaMetaB'), $('arenaBodyB'));
          loadStatus();
        } catch (err) {
          $('arenaBodyA').textContent = err.message || 'تعذر تشغيل المقارنة.';
        } finally {
          btn.disabled = false;
          btn.textContent = 'بدء المقارنة';
        }
      });

      // Status, Models & Quotas inside Settings
      function renderStatusUI() {
        const st = state.status;
        const intelTag = state.intelligenceMode === 'moa' ? 'MoA · 3 نماذج' : state.intelligenceMode === 'deep' ? 'استدلال عميق' : '';
        if (!st) {
          if ($('activeRoutingLabel')) $('activeRoutingLabel').textContent = intelTag || 'Auto';
          return;
        }
        const baseText = state.routingMode === 'auto'
          ? 'Auto · ' + st.readyCount + ' نماذج'
          : (st.models.find((m) => m.id === state.selectedModel)?.label || state.selectedModel);
        if ($('activeRoutingLabel')) {
          $('activeRoutingLabel').textContent = intelTag ? intelTag + ' · ' + baseText : baseText;
        }

        const selA = $('arenaModelA'), selB = $('arenaModelB');
        if (selA && selB && selA.options.length === 0) {
          const ready = st.models.filter((m) => m.configured);
          const list = ready.length >= 2 ? ready : st.models;
          const optsHtml = list.map((m) => '<option value="' + escapeAttr(m.id) + '">' + escapeHtml(m.label + ' (' + m.providerLabel + ')') + '</option>').join('');
          selA.innerHTML = optsHtml;
          selB.innerHTML = optsHtml;
          if (list.length >= 2) { selA.value = list[0].id; selB.value = list[1].id; }
        }

        if ($('settingsModal').classList.contains('open') && state.settingsTab === 'intelligence') {
          renderQuotaModal();
        }
      }

      function renderQuotaModal() {
        const st = state.status;
        const container = $('quotaModalBody');
        if (!container) return;
        if (!st) {
          container.innerHTML = '<div style="font-size:12.5px; color:var(--text-muted);">جاري تحميل حالة النماذج...</div>';
          return;
        }
        const an = st.analytics || {};
        const textCards = st.models.map((m) => {
          const isManualSel = state.routingMode === 'manual' && state.selectedModel === m.id;
          const badgeLabel = m.status === 'ready' ? 'جاهز' : m.status === 'cooldown' ? 'تهدئة' : m.status === 'exhausted' ? 'استُنفد' : 'غير مربوط';
          const visBadge = m.supportsVision ? ' <span class="model-provider-tag">Vision</span>' : '';
          return '<div class="quota-card clickable' + (isManualSel ? ' active-manual' : '') + '" data-pick-model="' + escapeAttr(m.id) + '">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
              '<div><strong>' + escapeHtml(m.label) + '</strong> <span class="model-provider-tag">' + escapeHtml(m.providerLabel) + '</span>' + visBadge + '</div>' +
              '<span class="badge-status ' + m.status + '">' + badgeLabel + '</span>' +
            '</div>' +
            '<div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary);" class="tabular">' +
              '<span>' + escapeHtml(m.notes || '') + '</span>' +
              '<span style="font-family:var(--font-mono);">' + m.remaining.toLocaleString('en-US') + ' / ' + m.dailyLimit.toLocaleString('en-US') + '</span>' +
            '</div>' +
            '<div class="quota-bar"><div class="quota-bar-fill" style="width:' + (m.configured ? m.percentLeft : 0) + '%"></div></div>' +
          '</div>';
        }).join('');

        container.innerHTML =
          '<div class="quota-summary-banner">' +
            '<div><div class="quota-big">' + st.totalRemaining.toLocaleString('en-US') + '</div><div style="font-size:12px; color:var(--text-secondary);">طلب متبقٍ اليوم من أصل ' + st.configuredDailyLimit.toLocaleString('en-US') + '</div></div>' +
            '<div class="mode-switch"><button type="button" id="modalAutoBtn" class="' + (state.routingMode === 'auto' ? 'active' : '') + '">تلقائي Auto</button><button type="button" id="modalManualBtn" class="' + (state.routingMode === 'manual' ? 'active' : '') + '">يدوي Manual</button></div>' +
          '</div>' +
          '<div class="analytics-grid">' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalTokens || 0).toLocaleString('en-US') + '</div><div class="analytics-kpi-lbl">توكن اليوم</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + st.readyCount + '</div><div class="analytics-kpi-lbl">نماذج نشطة</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.cacheHits || 0) + '</div><div class="analytics-kpi-lbl">ذاكرة فورية</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + (an.avgLatencyMs ? an.avgLatencyMs + 'ms' : '—') + '</div><div class="analytics-kpi-lbl">متوسط السرعة</div></div>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:8px;">' + textCards + '</div>';

        $('modalAutoBtn')?.addEventListener('click', () => { state.routingMode = 'auto'; state.selectedModel = 'auto'; renderStatusUI(); renderQuotaModal(); });
        $('modalManualBtn')?.addEventListener('click', () => {
          state.routingMode = 'manual';
          if (state.selectedModel === 'auto' && st.models.length) {
            state.selectedModel = (st.models.find((m) => m.configured) || st.models[0]).id;
          }
          renderStatusUI();
          renderQuotaModal();
        });
      }

      $('quotaModalBody')?.addEventListener('click', (e) => {
        const card = e.target.closest('[data-pick-model]');
        if (!card) return;
        state.routingMode = 'manual';
        state.selectedModel = card.getAttribute('data-pick-model');
        renderStatusUI();
        renderQuotaModal();
      });
      $('resetCooldownsBtn')?.addEventListener('click', async () => {
        await apiFetch('/api/cooldown/reset', { method: 'POST', body: '{}' });
        await loadStatus();
      });

      // Personal API Keys & AES-256-GCM BYOK Vault inside Settings
      async function loadVaultIntoSettings() {
        const box = $('vaultModalBody');
        if (!box) return;
        box.innerHTML = '<div style="font-size:12.5px; color:var(--text-secondary);">جاري تحميل المفاتيح...</div>';
        try {
          const [keysRes, byokRes] = await Promise.all([apiFetch('/api/user/keys'), apiFetch('/api/user/byok')]);
          const keys = keysRes.keys || [];
          const configuredMap = new Map((byokRes.configured || []).map((b) => [b.provider, b]));
          const providerMeta = [
            { id: 'google', label: 'Google AI Studio (GEMINI_KEY)', hint: '14,400 طلب/يوم + Gemini TTS' },
            { id: 'groq', label: 'Groq LPU (GROQ_KEY)', hint: 'GPT-OSS 120B + Llama 3.3' },
            { id: 'nvidia', label: 'NVIDIA NIM (NVIDIA_KEY)', hint: 'Nemotron 3 Ultra 550B' },
            { id: 'openrouter', label: 'OpenRouter (OPENROUTER_KEY)', hint: 'نماذج :free الإضافية' },
            { id: 'kilo', label: 'Kilo AI (KILO_KEY)', hint: 'بوابة برمجة إضافية' },
            { id: 'huggingface', label: 'Hugging Face (HF_TOKEN)', hint: 'توليد فيديو LTX' },
          ];

          const byokHtml = providerMeta.map((p) => {
            const cur = configuredMap.get(p.id);
            return '<div class="quota-card">' +
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
                '<div><strong>' + escapeHtml(p.label) + '</strong><div style="font-size:11.5px; color:var(--text-muted);">' + escapeHtml(p.hint) + '</div></div>' +
                (cur ? '<span class="badge-status ready">' + escapeHtml(cur.keyHint) + '</span>' : '<span class="badge-status unconfigured">مشترك</span>') +
              '</div>' +
              '<div style="display:flex; gap:6px; margin-top:4px;">' +
                '<input type="password" class="field-input ltr" style="height:34px; font-size:12.5px;" id="byokIn-' + p.id + '" placeholder="مفتاح خاص للتشفير بـ AES-256-GCM..." />' +
                '<button type="button" class="btn-ghost-sm accent" data-save-byok="' + p.id + '">حفظ</button>' +
                (cur ? '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-byok="' + p.id + '">حذف</button>' : '') +
              '</div>' +
            '</div>';
          }).join('');

          const apiKeysHtml = keys.length
            ? keys.map((k) =>
                '<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 10px; border-radius:8px; background:var(--bg-surface); border:1px solid var(--border-subtle); font-size:12.5px;">' +
                  '<div><strong>' + escapeHtml(k.name) + '</strong> <span style="font-family:var(--font-mono); color:var(--text-muted);">' + escapeHtml(k.keyPrefix) + '</span></div>' +
                  '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-revoke-key="' + escapeAttr(k.id) + '">إلغاء</button>' +
                '</div>'
              ).join('')
            : '<div style="font-size:12px; color:var(--text-muted);">لا توجد مفاتيح OpenAI شخصية بعد.</div>';

          box.innerHTML =
            '<div class="settings-group">' +
              '<div class="settings-group-title">مفاتيح OpenAI الشخصية (fag_sk_...)</div>' +
              '<div class="settings-group-desc">اربط حسابك بأي أداة برمجية تدعم بروتوكول OpenAI مع عزل كامل لبياناتك.</div>' +
              '<div style="display:flex; gap:8px;">' +
                '<input id="newApiKeyName" class="field-input" style="height:36px;" placeholder="اسم المفتاح (مثال: Cursor)" />' +
                '<button type="button" id="createPersonalKeyBtn" class="btn-open-artifact">توليد مفتاح</button>' +
              '</div>' +
              '<div id="newKeyRevealBox"></div>' +
              '<div style="display:flex; flex-direction:column; gap:6px;">' + apiKeysHtml + '</div>' +
            '</div>' +
            '<div class="settings-group">' +
              '<div class="settings-group-title">خزنة المزودين المشفّرة (BYOK · AES-256-GCM)</div>' +
              '<div style="display:flex; flex-direction:column; gap:8px;">' + byokHtml + '</div>' +
            '</div>';
        } catch {
          box.innerHTML = '<div style="font-size:12.5px; color:var(--danger);">تعذر تحميل الخزنة.</div>';
        }
      }

      $('vaultModalBody')?.addEventListener('click', async (e) => {
        if (e.target.id === 'createPersonalKeyBtn') {
          const name = $('newApiKeyName').value.trim() || 'مفتاح شخصي';
          const res = await apiFetch('/api/user/keys', { method: 'POST', body: JSON.stringify({ name }) });
          await loadVaultIntoSettings();
          $('newKeyRevealBox').innerHTML =
            '<div style="padding:10px 12px; border-radius:8px; background:var(--success-soft); border:1px solid var(--accent-border); direction:ltr; text-align:left; font-family:var(--font-mono); font-size:12px;">' +
              '<div style="color:var(--success); font-weight:700; margin-bottom:4px;">انسخ المفتاح الآن (يظهر مرة واحدة):</div>' +
              '<div style="word-break:break-all;">' + escapeHtml(res.key.rawKey) + '</div>' +
              '<button type="button" class="btn-ghost-sm" style="margin-top:6px;" data-copy-text="' + escapeAttr(res.key.rawKey) + '">نسخ</button>' +
            '</div>';
          return;
        }
        const revokeId = e.target.closest('[data-revoke-key]')?.getAttribute('data-revoke-key');
        if (revokeId) {
          await apiFetch('/api/user/keys/' + encodeURIComponent(revokeId), { method: 'DELETE' });
          await loadVaultIntoSettings();
          return;
        }
        const saveProv = e.target.closest('[data-save-byok]')?.getAttribute('data-save-byok');
        if (saveProv) {
          const val = ($('byokIn-' + saveProv)?.value || '').trim();
          if (!val) return;
          await apiFetch('/api/user/byok', { method: 'PUT', body: JSON.stringify({ provider: saveProv, apiKey: val }) });
          await Promise.all([loadVaultIntoSettings(), loadStatus()]);
          return;
        }
        const delProv = e.target.closest('[data-del-byok]')?.getAttribute('data-del-byok');
        if (delProv) {
          await apiFetch('/api/user/byok/' + encodeURIComponent(delProv), { method: 'DELETE' });
          await Promise.all([loadVaultIntoSettings(), loadStatus()]);
        }
      });

      $('openApiDocsSubBtn')?.addEventListener('click', () => {
        const box = $('apiModalBody');
        if (!box) return;
        const isHidden = box.style.display === 'none';
        box.style.display = isHidden ? 'flex' : 'none';
        if (!isHidden) return;
        const baseUrl = window.location.origin + '/v1';
        const nl = String.fromCharCode(10);
        const pySnippet = [
          'from openai import OpenAI',
          'client = OpenAI(base_url="' + baseUrl + '", api_key="fag_sk_YOUR_KEY")',
          'res = client.chat.completions.create(model="auto", messages=[{"role":"user","content":"مرحباً"}])',
          'print(res.choices[0].message.content)',
        ].join(nl);
        box.innerHTML =
          '<div class="code-block-wrap"><div class="code-block-head"><span>Python OpenAI SDK</span><button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(pySnippet) + '">نسخ</button></div><pre><code>' + escapeHtml(pySnippet) + '</code></pre></div>';
      });

      // Admin Panel inside Settings
      async function loadAdminIntoSettings() {
        const box = $('adminModalBody');
        if (!box) return;
        box.innerHTML = '<div style="font-size:12.5px; color:var(--text-secondary);">جاري تحميل بيانات الإدارة...</div>';
        try {
          const data = await apiFetch('/api/admin/overview');
          const an = data.analytics || {};
          const users = data.users || [];
          const rows = users.map((u) => {
            const isOwner = u.id === 'owner-admin';
            return '<tr>' +
              '<td><strong>' + escapeHtml(u.displayName) + '</strong><div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">' + escapeHtml(u.email) + '</div></td>' +
              '<td><span class="badge-status ' + (u.status === 'active' ? 'ready' : 'suspended') + '">' + (u.status === 'active' ? 'نشط' : 'معلّق') + '</span> · ' + escapeHtml(u.role) + '</td>' +
              '<td style="font-family:var(--font-mono);">' + (u.todayUsage?.textCount || 0) + ' نص · ' + (u.todayUsage?.imageCount || 0) + ' صورة</td>' +
              '<td><input type="number" class="admin-num-input" id="admText-' + escapeAttr(u.id) + '" value="' + u.dailyTextLimit + '" /></td>' +
              '<td>' +
                '<button type="button" class="btn-ghost-sm" data-adm-save="' + escapeAttr(u.id) + '">حفظ</button> ' +
                (!isOwner ? '<button type="button" class="btn-ghost-sm" style="color:' + (u.status === 'active' ? 'var(--danger)' : 'var(--success)') + ';" data-adm-toggle="' + escapeAttr(u.id) + '" data-next-status="' + (u.status === 'active' ? 'suspended' : 'active') + '">' + (u.status === 'active' ? 'تعليق' : 'تفعيل') + '</button>' : '') +
              '</td>' +
            '</tr>';
          }).join('');
          box.innerHTML =
            '<div class="analytics-grid">' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalUsers || users.length) + '</div><div class="analytics-kpi-lbl">المستخدمون</div></div>' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalRequests || 0) + '</div><div class="analytics-kpi-lbl">طلبات اليوم</div></div>' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.cacheHits || 0) + '</div><div class="analytics-kpi-lbl">الكاش</div></div>' +
              '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalTokens || 0).toLocaleString('en-US') + '</div><div class="analytics-kpi-lbl">التوكن</div></div>' +
            '</div>' +
            '<div style="overflow-x:auto;"><table class="admin-table"><thead><tr><th>المستخدم</th><th>الحالة</th><th>استهلاك اليوم</th><th>حد الرسائل</th><th>إجراءات</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
        } catch {
          box.innerHTML = '<div style="font-size:12.5px; color:var(--danger);">تعذر تحميل لوحة الإدارة.</div>';
        }
      }

      $('adminModalBody')?.addEventListener('click', async (e) => {
        const saveUid = e.target.closest('[data-adm-save]')?.getAttribute('data-adm-save');
        if (saveUid) {
          const lim = Number($('admText-' + saveUid)?.value || 60);
          await apiFetch('/api/admin/users/' + encodeURIComponent(saveUid), { method: 'PATCH', body: JSON.stringify({ dailyTextLimit: lim }) });
          await loadAdminIntoSettings();
          return;
        }
        const toggleBtn = e.target.closest('[data-adm-toggle]');
        if (toggleBtn) {
          await apiFetch('/api/admin/users/' + encodeURIComponent(toggleBtn.getAttribute('data-adm-toggle')), {
            method: 'PATCH',
            body: JSON.stringify({ status: toggleBtn.getAttribute('data-next-status') }),
          });
          await loadAdminIntoSettings();
        }
      });

      // Keyboard Shortcuts
      document.addEventListener('keydown', (e) => {
        if (e.altKey && (e.key === 'n' || e.key === 'N')) {
          e.preventDefault();
          startNewIsolatedChat();
        }
        if (e.key === 'Escape') {
          $('settingsModal')?.classList.remove('open');
          $('skillsModal')?.classList.remove('open');
          $('sysPromptModal')?.classList.remove('open');
          if (state.user) loginOverlay.classList.add('hidden');
        }
      });

      // Self-Learning Memory & Offline Engine
      const MEMORY_STORAGE_KEY = 'fag_self_memory_v4';
      const OFFLINE_PACK_KEY = 'fag_offline_pack_v4';

      function getUserMemoryList() {
        try {
          const arr = JSON.parse(window.localStorage.getItem(MEMORY_STORAGE_KEY) || '[]');
          return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string' && x.trim()) : [];
        } catch { return []; }
      }
      function saveUserMemoryList(list) {
        try { window.localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(list.slice(0, 20))); } catch {}
      }
      function addUserMemoryRule(rule) {
        const clean = String(rule || '').trim().slice(0, 200);
        if (!clean) return;
        const cur = getUserMemoryList();
        if (!cur.includes(clean)) { cur.unshift(clean); saveUserMemoryList(cur); }
      }
      function getStoredOfflinePack() {
        try {
          const raw = window.localStorage.getItem(OFFLINE_PACK_KEY);
          return raw ? JSON.parse(raw) : null;
        } catch { return null; }
      }
      async function syncOfflinePack(silent = false) {
        try {
          const res = await fetch('/api/offline-pack', { credentials: 'same-origin' });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const pack = await res.json();
          window.localStorage.setItem(OFFLINE_PACK_KEY, JSON.stringify({ ...pack, cachedAt: Date.now() }));
          if (!silent) renderBrainModal();
          return pack;
        } catch {
          return getStoredOfflinePack();
        }
      }

      function updateNetworkBadge() {
        const dot = $('netStatusDot');
        if (dot) dot.classList.toggle('offline', navigator.onLine === false);
      }
      window.addEventListener('online', () => { updateNetworkBadge(); syncOfflinePack(true); });
      window.addEventListener('offline', updateNetworkBadge);
      updateNetworkBadge();

      function tryOfflineMath(input) {
        const clean = String(input || '').replace(/[×x]/gi, '*').replace(/[÷]/g, '/').replace(/[^0-9+\\-*/().%\\s]/g, ' ').trim();
        if (!clean || !/[0-9]/.test(clean) || !/[+\\-*/%]/.test(clean)) return null;
        const expr = clean.replace(/\\s+/g, '');
        if (!/^[0-9+\\-*/().%]+$/.test(expr) || expr.length > 80) return null;
        let pos = 0;
        const parseExpr = () => {
          let val = parseTerm();
          while (pos < expr.length && (expr[pos] === '+' || expr[pos] === '-')) {
            const op = expr[pos++];
            val = op === '+' ? val + parseTerm() : val - parseTerm();
          }
          return val;
        };
        const parseTerm = () => {
          let val = parseFactor();
          while (pos < expr.length && (expr[pos] === '*' || expr[pos] === '/' || expr[pos] === '%')) {
            const op = expr[pos++];
            const r = parseFactor();
            val = op === '*' ? val * r : op === '/' ? val / r : val % r;
          }
          return val;
        };
        const parseFactor = () => {
          if (expr[pos] === '+') { pos++; return parseFactor(); }
          if (expr[pos] === '-') { pos++; return -parseFactor(); }
          if (expr[pos] === '(') { pos++; const v = parseExpr(); if (expr[pos] === ')') pos++; return v; }
          const start = pos;
          while (pos < expr.length && /[0-9.]/.test(expr[pos])) pos++;
          const num = Number(expr.slice(start, pos));
          if (!Number.isFinite(num)) throw new Error('NaN');
          return num;
        };
        try {
          const result = parseExpr();
          if (pos !== expr.length || !Number.isFinite(result)) return null;
          return { expr, result: Number(result.toFixed(6)) };
        } catch { return null; }
      }

      function normalizeSearchTokens(text) {
        return String(text || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
          .replace(/[^a-z0-9\\u0600-\\u06FF\\s]/g, ' ').split(/\\s+/).filter((t) => t.length >= 2);
      }

      function answerOfflineLocally(query) {
        const mathHit = tryOfflineMath(query);
        if (mathHit) return '### النتيجة المحلية (بدون إنترنت)\\n\\n**المعادلة:** \`' + mathHit.expr + '\`\\n\\n**الناتج:** \`' + mathHit.result + '\`';
        const qTokens = normalizeSearchTokens(query);
        const pack = getStoredOfflinePack();
        const entries = (pack && Array.isArray(pack.entries)) ? pack.entries : [];
        const scored = [];
        for (const e of entries) {
          const hay = normalizeSearchTokens(e.title + ' ' + (e.tags || []).join(' ') + ' ' + e.content);
          let score = 0;
          for (const t of qTokens) {
            if (hay.includes(t)) score += 3;
            else if (hay.some((h) => h.startsWith(t) || t.startsWith(h))) score += 1;
          }
          if (score > 0) scored.push({ score, title: e.title, category: e.category, content: e.content });
        }
        scored.sort((a, b) => b.score - a.score);
        const top = scored.slice(0, 2);
        if (top.length > 0) {
          return '### إجابة المحرك المحلي (بدون إنترنت)\\n\\n' + top.map((item) => '#### ' + item.title + ' (' + item.category + ')\\n' + item.content).join('\\n\\n---\\n\\n');
        }
        return '### وضع العمل بدون إنترنت\\n\\nالاتصال منقطع حالياً؛ يمكنك استخدام الحاسبة الرياضية والبحث في المراجع المحفوظة (' + entries.length + ') أو تصفح جلساتك السابقة.';
      }

      function renderBrainModal() {
        const box = $('brainModalBody');
        if (!box) return;
        const memList = getUserMemoryList();
        const pack = getStoredOfflinePack();
        const packCount = pack?.entries?.length || 0;
        const memHtml = memList.length
          ? memList.map((rule, idx) =>
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; background:var(--bg-surface); border:1px solid var(--border-subtle); font-size:12.5px;">' +
                '<span>' + escapeHtml(rule) + '</span>' +
                '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-mem="' + idx + '">حذف</button>' +
              '</div>'
            ).join('')
          : '<div style="font-size:12px; color:var(--text-muted);">لا توجد قواعد مخصصة محفوظة بعد.</div>';

        box.innerHTML =
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">' +
            '<span style="font-size:12.5px; color:var(--text-secondary);">حزمة المعرفة المحلية: <strong>' + packCount + ' مرجعاً</strong></span>' +
            '<button type="button" id="downloadOfflinePackBtn" class="btn-ghost-sm accent">تحديث حزمة الأوفلاين</button>' +
          '</div>' +
          '<div style="display:flex; gap:8px;">' +
            '<input id="newMemoryInput" class="field-input" style="height:36px; font-size:13px;" placeholder="أضف تفضيلاً دائماً يتذكره المحرك في كل جلسة..." />' +
            '<button type="button" id="addMemoryRuleBtn" class="btn-open-artifact">حفظ</button>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:6px;">' + memHtml + '</div>';
      }

      $('brainModalBody')?.addEventListener('click', async (e) => {
        if (e.target.id === 'downloadOfflinePackBtn') {
          e.target.disabled = true;
          await syncOfflinePack(false);
          return;
        }
        if (e.target.id === 'addMemoryRuleBtn') {
          const val = ($('newMemoryInput')?.value || '').trim();
          if (val) { addUserMemoryRule(val); renderBrainModal(); }
          return;
        }
        const delIdx = e.target.closest('[data-del-mem]')?.getAttribute('data-del-mem');
        if (delIdx !== null && delIdx !== undefined) {
          const cur = getUserMemoryList();
          cur.splice(Number(delIdx), 1);
          saveUserMemoryList(cur);
          renderBrainModal();
        }
      });
      if (navigator.onLine !== false && !getStoredOfflinePack()) syncOfflinePack(true);

      // 18-Skill Command Matrix
      let cachedSkillsList = null;
      async function openSkillsModal() {
        $('skillsModal').classList.add('open');
        if (!cachedSkillsList) {
          $('skillsModalBody').innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-secondary);">جاري تحميل المهارات...</div>';
          try {
            const res = await fetch('/api/skills', { credentials: 'same-origin' });
            const data = await res.json();
            cachedSkillsList = data.skills || [];
          } catch { cachedSkillsList = []; }
        }
        const groups = {};
        for (const s of cachedSkillsList) {
          if (!groups[s.category]) groups[s.category] = [];
          groups[s.category].push(s);
        }
        const html = Object.keys(groups).map((cat) =>
          '<div>' +
            '<div class="skills-cat-title">' + escapeHtml(cat) + '</div>' +
            '<div class="skills-grid">' +
              groups[cat].map((s) =>
                '<button type="button" class="skill-item-btn" data-run-skill="' + escapeAttr(s.placeholder) + '" data-skill-cmd="' + escapeAttr(s.cmd) + '">' +
                  '<span class="skill-cmd-tag">' + escapeHtml(s.cmd) + '</span>' +
                  '<strong style="font-size:13px;">' + escapeHtml(s.title) + '</strong>' +
                  '<span style="font-size:11.5px; color:var(--text-secondary);">' + escapeHtml(s.placeholder) + '</span>' +
                '</button>'
              ).join('') +
            '</div>' +
          '</div>'
        ).join('');
        $('skillsModalBody').innerHTML = html;
      }

      $('openSkillsToolbarBtn')?.addEventListener('click', openSkillsModal);
      $('closeSkillsModalBtn')?.addEventListener('click', () => $('skillsModal').classList.remove('open'));
      $('skillsModal')?.addEventListener('click', (e) => {
        if (e.target.id === 'skillsModal') $('skillsModal').classList.remove('open');
      });
      $('skillsModalBody')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-run-skill]');
        if (!btn) return;
        const sample = btn.getAttribute('data-run-skill') || '';
        const cmd = btn.getAttribute('data-skill-cmd') || '';
        $('skillsModal').classList.remove('open');
        switchWorkspace('chat');
        if (cmd === '/MOA') setIntelligenceMode('moa');
        promptInput.value = sample;
        autoResizeTextarea();
        promptInput.focus();
      });

      // Innovative 3D Orbital Spine Canvas inside Sidebar
      function mountSidebar3DSpine() {
        const canvas = $('sidebar3dCanvas');
        const sidebar = $('sidebar');
        if (!canvas || !sidebar) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let phase = 0;
        let focusY = 148;
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        sidebar.addEventListener('pointermove', (ev) => {
          if (state.motionPref === 'off' || ev.pointerType === 'touch' || window.innerWidth <= 960) return;
          const r = sidebar.getBoundingClientRect();
          const nx = ((ev.clientX - r.left) / Math.max(1, r.width)) - 0.5;
          sidebar.style.setProperty('--sb-ry', (nx * 2.4).toFixed(2) + 'deg');
        });
        sidebar.addEventListener('pointerleave', () => {
          sidebar.style.setProperty('--sb-ry', '0deg');
        });

        function renderSpine() {
          if (!document.body.contains(canvas)) return;
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const w = sidebar.clientWidth || 288;
          const h = sidebar.clientHeight || 720;
          if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          if (state.motionPref !== 'off') phase += state.sending ? 0.045 : 0.018;
          const targetY = 136 + (state.sidebarFocusIdx || 0) * 44;
          focusY += (targetY - focusY) * 0.12;

          const rgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '16, 185, 129';
          const rgb2 = getComputedStyle(document.documentElement).getPropertyValue('--accent-2-rgb').trim() || '6, 182, 212';
          const spineX = document.documentElement.dir === 'ltr' ? w - 18 : 18;
          const amp = state.sidebarCollapsed ? 8 : 11;

          // 3D Double-Helix Orbital Spine
          const rungs = 24;
          for (let i = 0; i < rungs; i++) {
            const y = (i / (rungs - 1)) * h;
            const ang = phase + i * 0.42;
            const xA = spineX + Math.sin(ang) * amp;
            const zA = Math.cos(ang);
            const xB = spineX + Math.sin(ang + Math.PI) * amp;
            const distFocus = Math.abs(y - focusY);
            const glow = Math.max(0.06, 0.34 - distFocus / 220);

            ctx.strokeStyle = 'rgba(' + rgb + ', ' + (glow * 0.65).toFixed(3) + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(xA, y);
            ctx.lineTo(xB, y);
            ctx.stroke();

            const rA = 1.3 + (zA + 1) * 0.65;
            ctx.fillStyle = 'rgba(' + (i % 2 === 0 ? rgb : rgb2) + ', ' + Math.min(0.75, glow + 0.12).toFixed(3) + ')';
            ctx.beginPath();
            ctx.arc(xA, y, rA, 0, Math.PI * 2);
            ctx.fill();
          }

          // Active 3D Orbital Focus Beacon tracking hovered/selected sidebar section
          const beaconGrad = ctx.createRadialGradient(spineX, focusY, 1, spineX, focusY, 34);
          beaconGrad.addColorStop(0, 'rgba(' + rgb + ', 0.34)');
          beaconGrad.addColorStop(1, 'rgba(' + rgb + ', 0)');
          ctx.fillStyle = beaconGrad;
          ctx.beginPath();
          ctx.arc(spineX, focusY, 34, 0, Math.PI * 2);
          ctx.fill();

          if (!reduced) requestAnimationFrame(renderSpine);
        }
        renderSpine();
      }

      // Main 3D Holographic Command Core
      let holoAnimId = null;
      let holoPulses = [];

      function trigger3dEnergyBurst(count = 6) {
        for (let i = 0; i < count; i++) {
          holoPulses.push({ idx: Math.floor(Math.random() * 240), p: 0, speed: 0.032 + Math.random() * 0.025 });
        }
      }

      function mountNeural3DCore() {
        if (holoAnimId) { cancelAnimationFrame(holoAnimId); holoAnimId = null; }
        const canvas = $('neural3dCanvas');
        const stage = $('holoStage');
        if (!canvas || !stage) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let rotY = 0.42, rotX = 0.24, velY = 0.0065, velX = 0.0015;
        let dragging = false, lastX = 0, lastY = 0;

        const pts = [];
        const N = 64;
        const golden = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < N; i++) {
          const y = 1 - (i / (N - 1)) * 2;
          const r = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = golden * i;
          pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
        }

        const edges = [];
        for (let i = 0; i < N; i++) {
          for (let j = i + 1; j < N; j++) {
            const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, dz = pts[i].z - pts[j].z;
            if (dx * dx + dy * dy + dz * dz < 0.34) edges.push([i, j]);
          }
        }

        const onDown = (cx, cy, target) => {
          if (target && target.closest && target.closest('[data-holo-mode]')) return;
          dragging = true; lastX = cx; lastY = cy;
          trigger3dEnergyBurst(7);
        };
        const onMove = (cx, cy) => {
          if (!dragging) return;
          const dx = cx - lastX, dy = cy - lastY;
          lastX = cx; lastY = cy;
          rotY += dx * 0.011;
          rotX = Math.max(-1.25, Math.min(1.25, rotX + dy * 0.011));
          velY = dx * 0.002; velX = dy * 0.002;
        };
        const onUp = () => { dragging = false; };

        stage.onmousedown = (e) => onDown(e.clientX, e.clientY, e.target);
        window.addEventListener('mousemove', (e) => { if (dragging) onMove(e.clientX, e.clientY); });
        window.addEventListener('mouseup', onUp);
        stage.ontouchstart = (e) => { if (e.touches[0]) onDown(e.touches[0].clientX, e.touches[0].clientY, e.target); };
        stage.ontouchmove = (e) => { if (dragging && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY); };
        stage.ontouchend = onUp;

        let t = 0;
        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function project3D(x, y, z, cosY, sinY, cosX, sinX, cx, cy, radius, fov) {
          const x1 = x * cosY - z * sinY;
          const z1 = x * sinY + z * cosY;
          const y2 = y * cosX - z1 * sinX;
          const z2 = y * sinX + z1 * cosX;
          const sc = fov / (fov + z2);
          return { px: cx + x1 * radius * sc, py: cy + y2 * radius * sc, z: z2, sc };
        }

        function drawFrame() {
          if (!document.body.contains(canvas)) { holoAnimId = null; return; }
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const cw = stage.clientWidth || 360;
          const ch = stage.clientHeight || 200;
          if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
            canvas.width = Math.round(cw * dpr);
            canvas.height = Math.round(ch * dpr);
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, cw, ch);

          const paused = state.motionPref === 'off';
          const speedBoost = paused ? 0 : (state.sending ? 2.1 : 1);
          t += 0.017 * speedBoost;
          if (!dragging && !paused) {
            rotY += velY * speedBoost;
            rotX += velX;
            velY += (0.0064 - velY) * 0.03;
            velX += (0.0013 - velX) * 0.03;
          }
          if (!paused && Math.random() < (state.sending ? 0.34 : 0.12) && edges.length) {
            holoPulses.push({ idx: Math.floor(Math.random() * edges.length), p: 0, speed: 0.036 * Math.max(1, speedBoost) });
          }

          const cx = cw / 2, cy = ch / 2;
          const radius = Math.min(cw, ch) * 0.33;
          const fov = 3.25;
          const rootStyle = getComputedStyle(document.documentElement);
          const primaryRgb = navigator.onLine === false ? '245, 158, 11' : (rootStyle.getPropertyValue('--accent-rgb').trim() || '16, 185, 129');
          const secondaryRgb = rootStyle.getPropertyValue('--accent-2-rgb').trim() || '6, 182, 212';

          // Perspective spatial floor grid
          ctx.strokeStyle = 'rgba(' + primaryRgb + ', 0.08)';
          ctx.lineWidth = 0.75;
          const floorY = ch * 0.84;
          for (let g = -4; g <= 4; g++) {
            ctx.beginPath();
            ctx.moveTo(cx + g * 26, floorY - 16);
            ctx.lineTo(cx + g * 68, ch);
            ctx.stroke();
          }

          // Subtle ambient radial halo inside 3D canvas
          const aura = ctx.createRadialGradient(cx, cy, 3, cx, cy, radius * 1.48);
          aura.addColorStop(0, 'rgba(' + primaryRgb + ', 0.24)');
          aura.addColorStop(0.55, 'rgba(' + secondaryRgb + ', 0.07)');
          aura.addColorStop(1, 'rgba(' + primaryRgb + ', 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
          ctx.fill();

          const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
          const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

          // 3 gyroscopic orbital rings + orbiting AI model nodes
          for (let ring = 0; ring < 3; ring++) {
            ctx.beginPath();
            const rMul = ring === 0 ? 1.2 : ring === 1 ? 1.4 : 1.56;
            const tilt = ring === 0 ? 0.65 : ring === 1 ? -0.76 : 0.14;
            const spin = ring === 0 ? t * 0.6 : ring === 1 ? -t * 0.45 : t * 0.3;
            for (let s = 0; s <= 64; s++) {
              const a = (s / 64) * Math.PI * 2 + spin;
              const pr = project3D(
                Math.cos(a) * rMul,
                Math.sin(a) * rMul * Math.sin(tilt),
                Math.sin(a) * rMul * Math.cos(tilt),
                cosY, sinY, cosX, sinX, cx, cy, radius, fov
              );
              if (s === 0) ctx.moveTo(pr.px, pr.py); else ctx.lineTo(pr.px, pr.py);
            }
            ctx.strokeStyle = 'rgba(' + (ring === 1 ? secondaryRgb : primaryRgb) + ', ' + (ring === 2 ? '0.2' : '0.32') + ')';
            ctx.lineWidth = 1;
            ctx.stroke();

            const satA = spin * 1.7 + ring * 2.1;
            const satP = project3D(
              Math.cos(satA) * rMul,
              Math.sin(satA) * rMul * Math.sin(tilt),
              Math.sin(satA) * rMul * Math.cos(tilt),
              cosY, sinY, cosX, sinX, cx, cy, radius, fov
            );
            ctx.fillStyle = 'rgba(' + secondaryRgb + ', 0.92)';
            ctx.beginPath();
            ctx.arc(satP.px, satP.py, 3.1 * satP.sc, 0, Math.PI * 2);
            ctx.fill();
          }

          const mode = state.holoMode || 'neural';
          const activePts = pts.map((p, i) => {
            if (mode === 'matrix') {
              const u = (i / N) * Math.PI * 4 + t * 0.9;
              const tube = 0.34, R = 0.88;
              const v = (i % 8) * (Math.PI / 4) + t;
              return {
                x: (R + tube * Math.cos(v)) * Math.cos(u * 0.5),
                y: tube * Math.sin(v) * 1.3,
                z: (R + tube * Math.cos(v)) * Math.sin(u * 0.5),
              };
            }
            if (mode === 'orbit') {
              const band = (i % 4) * 0.28 + 0.42;
              const ang = i * 0.65 + t * (0.4 + (i % 3) * 0.2);
              return { x: Math.cos(ang) * band, y: ((i / N) - 0.5) * 1.15, z: Math.sin(ang) * band };
            }
            const pulseScale = 1 + Math.sin(t * 2.2 + i * 0.3) * 0.032;
            return { x: p.x * pulseScale, y: p.y * pulseScale, z: p.z * pulseScale };
          });

          const proj = activePts.map((p) => project3D(p.x, p.y, p.z, cosY, sinY, cosX, sinX, cx, cy, radius, fov));

          ctx.lineWidth = 0.85;
          for (let k = 0; k < edges.length; k++) {
            const a = proj[edges[k][0]], b = proj[edges[k][1]];
            const depth = Math.max(0.08, Math.min(0.62, (1.45 - (a.z + b.z) * 0.5) * 0.32));
            ctx.strokeStyle = 'rgba(' + primaryRgb + ', ' + depth.toFixed(2) + ')';
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }

          for (let pi = holoPulses.length - 1; pi >= 0; pi--) {
            const pl = holoPulses[pi];
            pl.p += pl.speed || 0.04;
            if (pl.p >= 1 || !edges.length) { holoPulses.splice(pi, 1); continue; }
            const ed = edges[pl.idx % edges.length];
            const a = proj[ed[0]], b = proj[ed[1]];
            ctx.fillStyle = 'rgba(' + primaryRgb + ', 0.95)';
            ctx.beginPath();
            ctx.arc(a.px + (b.px - a.px) * pl.p, a.py + (b.py - a.py) * pl.p, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }

          for (let i = 0; i < proj.length; i++) {
            const p = proj[i];
            const alpha = Math.max(0.22, Math.min(1, (1.55 - p.z) * 0.54));
            ctx.fillStyle = i % 5 === 0 ? 'rgba(' + secondaryRgb + ', ' + alpha.toFixed(2) + ')' : 'rgba(' + primaryRgb + ', ' + alpha.toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(p.px, p.py, Math.max(1.4, 2.8 * p.sc), 0, Math.PI * 2);
            ctx.fill();
          }

          if (!reducedMotion) holoAnimId = requestAnimationFrame(drawFrame);
        }
        drawFrame();

        // Bind pointer-tracked 3D tilt on spatial launch cards & sidebar items
        document.querySelectorAll('.deck-btn-3d, .nav-3d-item').forEach((card) => {
          card.addEventListener('pointermove', (ev) => {
            if (state.motionPref === 'off' || ev.pointerType === 'touch') return;
            const r = card.getBoundingClientRect();
            const nx = ((ev.clientX - r.left) / Math.max(1, r.width)) - 0.5;
            const ny = ((ev.clientY - r.top) / Math.max(1, r.height)) - 0.5;
            const deg = card.classList.contains('nav-3d-item') ? 4.5 : 6.5;
            card.style.setProperty('--rx', (-ny * deg).toFixed(2) + 'deg');
            card.style.setProperty('--ry', (nx * deg).toFixed(2) + 'deg');
          });
          const reset = () => {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
          };
          card.addEventListener('pointerleave', reset);
          card.addEventListener('pointerdown', reset);
        });
      }

      document.addEventListener('click', (e) => {
        const modeBtn = e.target.closest('[data-holo-mode]');
        if (modeBtn) {
          state.holoMode = modeBtn.getAttribute('data-holo-mode') || 'neural';
          writePref('fag_holo_mode', state.holoMode);
          document.querySelectorAll('[data-holo-mode]').forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-holo-mode') === state.holoMode);
          });
          trigger3dEnergyBurst(8);
          return;
        }
        const copyBtn = e.target.closest('[data-copy-text]');
        if (copyBtn) {
          navigator.clipboard.writeText(copyBtn.getAttribute('data-copy-text'));
          const old = copyBtn.textContent;
          copyBtn.textContent = 'تم ✓';
          setTimeout(() => { copyBtn.textContent = old; }, 1200);
        }
      });

      // Messages, Embedded Live Cloud Apps & Streaming
      function renderSourcesStrip(sources) {
        if (!Array.isArray(sources) || !sources.length) return '';
        return '<div class="sources-strip">' + sources.map((s, i) =>
          '<a class="source-pill" href="' + escapeAttr(s.url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeAttr(s.snippet || s.title) + '">' +
            '<span class="source-idx">' + (s.index || (i + 1)) + '</span>' +
            '<span>' + escapeHtml(s.domain || s.title || 'مصدر') + '</span>' +
          '</a>'
        ).join('') + '</div>';
      }

      function hydrateLiveAppFrames() {
        document.querySelectorAll('iframe[data-live-app-idx]').forEach((frame) => {
          const idx = Number(frame.getAttribute('data-live-app-idx'));
          const art = state.messages[idx]?.failover?.artifact;
          if (art?.code && frame.getAttribute('data-hydrated') !== '1') {
            frame.srcdoc = art.code;
            frame.setAttribute('data-hydrated', '1');
          }
        });
      }

      function renderMessages() {
        if (!state.messages.length) {
          const onlineLabel = navigator.onLine === false ? 'OFFLINE' : 'SPATIAL 3D · v7.0';
          const curMode = state.holoMode || 'neural';
          const modeLabels = state.uiLang === 'en'
            ? { neural: '3D Core', orbit: 'Orbital', matrix: 'Matrix' }
            : { neural: 'نواة 3D', orbit: 'مدار ذكي', matrix: 'مصفوفة' };

          messagesContainer.innerHTML =
            '<div class="scifi-deck">' +
              '<div class="holo-stage" id="holoStage" title="اسحب لتدوير النواة الفضائية ثلاثية الأبعاد">' +
                '<canvas id="neural3dCanvas"></canvas>' +
                '<div class="holo-hud-top">' +
                  '<span class="holo-pill">' + onlineLabel + '</span>' +
                  '<span class="holo-pill">' + (state.intelligenceMode === 'moa' ? 'MOA COUNCIL ACTIVE' : 'MULTI-MODEL · LIVE HOST') + '</span>' +
                '</div>' +
                '<div class="holo-mode-bar">' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'neural' ? ' active' : '') + '" data-holo-mode="neural">' + modeLabels.neural + '</button>' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'orbit' ? ' active' : '') + '" data-holo-mode="orbit">' + modeLabels.orbit + '</button>' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'matrix' ? ' active' : '') + '" data-holo-mode="matrix">' + modeLabels.matrix + '</button>' +
                '</div>' +
              '</div>' +

              '<div class="deck-heading">' +
                '<h2>' + escapeHtml(tStr('deckHeadline')) + '</h2>' +
                '<p>' + escapeHtml(tStr('deckSub')) + '</p>' +
              '</div>' +

              '<div class="deck-grid-3d">' +
                '<button type="button" class="deck-btn-3d" data-activate-moa="1" data-starter-mode="auto" data-starter="/MOA صمّم خطة هندسية واقتصادية متكاملة لإطلاق منصة رقمية عالية التوسع مع تحليل المخاطر والحلول">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardMoaTitle')) + '</span>' +
                    '<span class="deck-btn-desc">' + escapeHtml(tStr('cardMoaDesc')) + '</span>' +
                  '</div>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-starter-mode="code" data-starter="ابنِ لي تطبيق إدارة مشاريع ومهام متكاملاً بواجهة عربية نظيفة وإحصائيات وحفظ محلي واستضفه برابط حي مباشر">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardAppTitle')) + '</span>' +
                    '<span class="deck-btn-desc">' + escapeHtml(tStr('cardAppDesc')) + '</span>' +
                  '</div>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-jump-view="imageStudio">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardImgTitle')) + '</span>' +
                    '<span class="deck-btn-desc">' + escapeHtml(tStr('cardImgDesc')) + '</span>' +
                  '</div>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-open-modal="skills">' +
                  '<span class="deck-icon-wrap"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>' +
                  '<div class="deck-btn-copy">' +
                    '<span class="deck-btn-title">' + escapeHtml(tStr('cardSkillTitle')) + '</span>' +
                    '<span class="deck-btn-desc" dir="ltr">' + escapeHtml(tStr('cardSkillDesc')) + '</span>' +
                  '</div>' +
                '</button>' +
              '</div>' +
            '</div>';
          mountNeural3DCore();
          return;
        }
        if (holoAnimId) { cancelAnimationFrame(holoAnimId); holoAnimId = null; }
        messagesContainer.innerHTML = state.messages.map((m, idx) => renderSingleMessage(m, idx)).join('');
        hydrateMediaWidgets();
        hydrateLiveAppFrames();
        scrollToBottom();
      }

      function renderSingleMessage(m, idx) {
        if (m.role === 'user') {
          const thumbUrl = m.mediaMeta?.imageUrl || m.mediaMeta?.imageDataUrl || '';
          const thumbHtml = thumbUrl ? '<img class="user-vision-thumb" src="' + escapeAttr(thumbUrl) + '" alt="صورة مرفقة" />' : '';
          const fileTag = m.mediaMeta?.fileName ? '<div class="meta-pill" style="margin-bottom:6px;">ملف: ' + escapeHtml(m.mediaMeta.fileName) + '</div>' : '';
          const displayContent = m.mediaMeta?.fileName ? String(m.content || '').split('[محتوى الملف المرفق:')[0].trim() : m.content;
          return '<div class="msg user"><div class="msg-bubble">' + thumbHtml + fileTag + escapeHtml(displayContent) + '</div></div>';
        }

        const fo = m.failover || {};
        const sourcesHtml = renderSourcesStrip(fo.webSources);
        const reasoningTitle = fo.moaCouncil ? 'تفاصيل ائتلاف النماذج والاستدلال (MoA)' : 'مسار الاستدلال والتدقيق';
        const reasoningHtml = fo.reasoning
          ? '<details class="think-box"><summary>' + reasoningTitle + '</summary><pre>' + escapeHtml(fo.reasoning) + '</pre></details>'
          : '';

        const artifact = fo.artifact || null;
        let artifactHtml = '';
        if (artifact) {
          const hostedUrl = artifact.liveUrl || artifact.shortUrl || '';
          artifactHtml =
            '<div class="live-app-card">' +
              '<div class="live-app-bar">' +
                '<div class="live-app-title">' +
                  '<span class="live-cloud-pill">' + (hostedUrl ? 'مستضاف سحابياً · مباشر' : 'معاينة حية') + '</span>' +
                  '<span>' + escapeHtml(artifact.title || 'تطبيق سحابي حي') + '</span>' +
                '</div>' +
                '<span style="font-size:11px; color:var(--text-muted);">' + (artifact.printable ? 'وثيقة A4 / PDF' : 'تطبيق كامل تفاعلي') + '</span>' +
              '</div>' +
              '<iframe class="live-app-frame" data-live-app-idx="' + idx + '" sandbox="allow-scripts allow-forms allow-modals" referrerpolicy="no-referrer" title="' + escapeAttr(artifact.title || 'App') + '"></iframe>' +
              '<div class="live-app-actions">' +
                (hostedUrl
                  ? '<a class="btn-open-artifact" href="' + escapeAttr(hostedUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">فتح الرابط الحي المستقل</a>' +
                    '<button type="button" class="btn-ghost-sm accent" data-copy-text="' + escapeAttr(hostedUrl) + '">نسخ الرابط</button>'
                  : '') +
                '<button type="button" class="btn-ghost-sm" data-open-artifact="' + idx + '">ملء الشاشة والكود</button>' +
                '<button type="button" class="btn-ghost-sm" data-dl-artifact="' + idx + '">تحميل HTML</button>' +
              '</div>' +
            '</div>';
        }

        let mediaHtml = '';
        if (m.mediaType === 'image' && m.mediaMeta?.imageUrl) {
          const imgUrl = m.mediaMeta.imageUrl;
          const overlayText = m.mediaMeta.overlayText || '';
          const imgBadge = (m.mediaMeta.modelLabel || 'FLUX & Leonardo HD') + (m.mediaMeta.aspectRatio ? ' · ' + m.mediaMeta.aspectRatio : '');
          mediaHtml =
            '<div class="media-card" data-image-widget="' + idx + '" data-src="' + escapeAttr(imgUrl) + '">' +
              '<div class="media-stage"><canvas id="imgCanvas-' + idx + '" style="display:none;"></canvas><img id="imgRaw-' + idx + '" src="' + escapeAttr(imgUrl) + '" alt="Generated image" crossorigin="anonymous" /></div>' +
              '<div class="overlay-controls"><span style="color:var(--text-secondary); font-weight:600;">نص عربي:</span><input type="text" id="overlayInput-' + idx + '" value="' + escapeAttr(overlayText) + '" placeholder="أضف نصاً عربياً..." /><select id="overlayPos-' + idx + '"><option value="bottom">أسفل</option><option value="center">وسط</option><option value="top">أعلى</option></select></div>' +
              '<div class="media-controls"><span class="meta-pill">' + escapeHtml(imgBadge) + '</span><button type="button" class="btn-open-artifact" data-dl-image="' + idx + '">تحميل PNG</button></div>' +
            '</div>';
        } else if (m.mediaType === 'video' && m.mediaMeta?.videoUrl) {
          const vidUrl = m.mediaMeta.videoUrl;
          const audUrl = m.mediaMeta.audioUrl || '';
          mediaHtml =
            '<div class="media-card" data-video-widget="' + idx + '">' +
              '<div class="media-stage"><video id="vidEl-' + idx + '" src="' + escapeAttr(vidUrl) + '" controls playsinline crossorigin="anonymous"></video></div>' +
              (audUrl ? '<audio id="audEl-' + idx + '" src="' + escapeAttr(audUrl) + '" crossorigin="anonymous" preload="auto"></audio>' : '') +
              '<div class="media-controls">' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;"><span class="meta-pill">LTX-Video</span>' + (audUrl ? '<span class="meta-pill byok">Gemini TTS</span>' : '') + '</div>' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;">' + (audUrl ? '<button type="button" class="btn-open-artifact" data-mux-video="' + idx + '">دمج وتحميل</button>' : '') + '<a class="btn-ghost-sm" href="' + escapeAttr(vidUrl) + '" download="ltx-video.mp4" style="text-decoration:none;">MP4</a></div>' +
              '</div>' +
            '</div>';
        }

        const modelLabel = fo.modelLabel || m.model || 'AI';
        const latencyLabel = m.latencyMs ? (m.latencyMs < 1000 ? m.latencyMs + 'ms' : (m.latencyMs / 1000).toFixed(1) + 's') : '';
        const skipped = Number(fo.skippedCount || 0);
        const traceText = Array.isArray(fo.attempts) ? fo.attempts.map((a) => a.label + (a.ok ? ' ✓ (' + a.ms + 'ms)' : ' ✕ (' + (a.reason || 'Error') + ')')).join(' -> ') : '';
        const isLastAssistant = idx === state.messages.length - 1;

        const metaHtml =
          '<div class="msg-meta">' +
            '<span class="meta-pill' + (fo.moaCouncil ? ' byok' : '') + '">' + escapeHtml(modelLabel) + '</span>' +
            (fo.usedByok ? '<span class="meta-pill byok">BYOK</span>' : '') +
            (fo.cacheHit ? '<span class="meta-pill byok">ذاكرة فورية</span>' : '') +
            (Array.isArray(fo.webSources) && fo.webSources.length ? '<span class="meta-pill byok">ويب · ' + fo.webSources.length + '</span>' : '') +
            (latencyLabel ? '<span class="meta-pill">' + latencyLabel + '</span>' : '') +
            (skipped > 0 ? '<button type="button" class="meta-pill failover" data-toggle-trace="trace-' + idx + '">مسار التبديل ' + skipped + '</button>' : '') +
            '<button type="button" class="meta-action-btn" data-copy-text="' + escapeAttr(m.content) + '">نسخ</button>' +
            '<button type="button" class="meta-action-btn" data-fb-improve="' + idx + '">تحسين وتعلّم</button>' +
            (m.mediaType !== 'video' ? '<button type="button" class="meta-action-btn" data-tts-msg="' + idx + '">استماع</button>' : '') +
            (isLastAssistant && state.activeProjectId ? '<button type="button" class="meta-action-btn" data-regenerate="1">إعادة التوليد</button>' : '') +
          '</div>' +
          (skipped > 0 ? '<div id="trace-' + idx + '" class="failover-trace">' + escapeHtml(traceText) + '</div>' : '');

        return '<div class="msg assistant"><div class="msg-bubble">' + sourcesHtml + reasoningHtml + '<div class="md-content">' + renderMarkdown(m.content) + '</div>' + artifactHtml + mediaHtml + '</div>' + metaHtml + '</div>';
      }

      messagesContainer.addEventListener('click', async (e) => {
        const fbImproveBtn = e.target.closest('[data-fb-improve]');
        if (fbImproveBtn) {
          const rule = prompt('أضف قاعدة يتذكرها المحرك لتحسين ردوده دائماً:', 'قدّم إجابات دقيقة ومنظمة مع أمثلة عملية مباشرة');
          if (rule && rule.trim()) {
            addUserMemoryRule(rule.trim());
            if (state.activeProjectId) await sendMessage({ regenerate: true });
          }
          return;
        }
        const openModalKey = e.target.closest('[data-open-modal]')?.getAttribute('data-open-modal');
        if (openModalKey === 'skills') { openSkillsModal(); return; }
        const jumpView = e.target.closest('[data-jump-view]')?.getAttribute('data-jump-view');
        if (jumpView) { switchWorkspace(jumpView); return; }
        const previewBtn = e.target.closest('[data-preview-code]');
        if (previewBtn) {
          const code = previewBtn.getAttribute('data-preview-code') || '';
          if (code) openArtifactDrawer({ title: 'تطبيق تفاعلي حي', code, printable: false });
          return;
        }
        const starter = e.target.closest('[data-starter]');
        if (starter) {
          if (starter.getAttribute('data-activate-moa') === '1') setIntelligenceMode('moa');
          setTaskMode(starter.getAttribute('data-starter-mode') || 'auto');
          promptInput.value = starter.getAttribute('data-starter');
          autoResizeTextarea();
          await sendMessage();
          return;
        }
        if (e.target.closest('[data-regenerate]')) { await sendMessage({ regenerate: true }); return; }
        const ttsIdx = e.target.closest('[data-tts-msg]')?.getAttribute('data-tts-msg');
        if (ttsIdx !== null && ttsIdx !== undefined) {
          const btn = e.target.closest('[data-tts-msg]');
          const msg = state.messages[Number(ttsIdx)];
          if (!msg?.content) return;
          const old = btn.textContent;
          btn.disabled = true; btn.textContent = 'جاري النطق...';
          try {
            const plain = String(msg.content).replace(/[#*\`>_]/g, '').slice(0, 700);
            const res = await apiFetch('/api/media/tts', { method: 'POST', body: JSON.stringify({ text: plain }) });
            await new Audio(res.audioUrl).play();
          } catch (err) {
            alert(err.message || 'تعذر تشغيل الصوت.');
          } finally { btn.disabled = false; btn.textContent = old; }
          return;
        }
        const artIdx = e.target.closest('[data-open-artifact]')?.getAttribute('data-open-artifact');
        if (artIdx !== null && artIdx !== undefined) {
          const msg = state.messages[Number(artIdx)];
          if (msg?.failover?.artifact) openArtifactDrawer(msg.failover.artifact);
          return;
        }
        const dlArtIdx = e.target.closest('[data-dl-artifact]')?.getAttribute('data-dl-artifact');
        if (dlArtIdx !== null && dlArtIdx !== undefined) {
          const art = state.messages[Number(dlArtIdx)]?.failover?.artifact;
          if (art?.code) {
            const url = URL.createObjectURL(new Blob([art.code], { type: 'text/html;charset=utf-8' }));
            const a = document.createElement('a');
            a.href = url;
            a.download = (art.title || 'cloud-app').replace(/[^\\w\\u0600-\\u06FF-]+/g, '-') + '.html';
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 3000);
          }
          return;
        }
        const traceId = e.target.closest('[data-toggle-trace]')?.getAttribute('data-toggle-trace');
        if (traceId) { $(traceId)?.classList.toggle('open'); return; }
        const dlImgIdx = e.target.closest('[data-dl-image]')?.getAttribute('data-dl-image');
        if (dlImgIdx !== null && dlImgIdx !== undefined) { downloadCompositedImage(Number(dlImgIdx)); return; }
        const muxIdx = e.target.closest('[data-mux-video]')?.getAttribute('data-mux-video');
        if (muxIdx !== null && muxIdx !== undefined) { await muxAndDownloadVideoWithAudio(Number(muxIdx), e.target.closest('[data-mux-video]')); }
      });

      function hydrateMediaWidgets() {
        document.querySelectorAll('[data-image-widget]').forEach((wrap) => {
          const idx = Number(wrap.getAttribute('data-image-widget'));
          const img = $('imgRaw-' + idx);
          const input = $('overlayInput-' + idx);
          const posSel = $('overlayPos-' + idx);
          if (!img || !input) return;
          const redraw = () => renderImageWithArabicText(idx);
          if (img.complete && img.naturalWidth > 0) redraw();
          else img.addEventListener('load', redraw, { once: true });
          input.addEventListener('input', redraw);
          posSel.addEventListener('change', redraw);
        });
        document.querySelectorAll('[data-video-widget]').forEach((wrap) => {
          const idx = Number(wrap.getAttribute('data-video-widget'));
          const vid = $('vidEl-' + idx), aud = $('audEl-' + idx);
          if (!vid || !aud) return;
          vid.addEventListener('play', () => { aud.currentTime = Math.min(vid.currentTime, aud.duration || 0); aud.play().catch(() => {}); });
          vid.addEventListener('pause', () => aud.pause());
          vid.addEventListener('seeked', () => { aud.currentTime = Math.min(vid.currentTime, aud.duration || 0); });
        });
      }

      function renderImageWithArabicText(idx) {
        const img = $('imgRaw-' + idx), canvas = $('imgCanvas-' + idx);
        const text = ($('overlayInput-' + idx)?.value || '').trim();
        const pos = $('overlayPos-' + idx)?.value || 'bottom';
        if (!img || !canvas || !img.naturalWidth) return;
        if (!text) { canvas.style.display = 'none'; img.style.display = 'block'; return; }
        const w = img.naturalWidth, h = img.naturalHeight;
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const bandH = Math.round(h * 0.22);
        let yBand = h - bandH, yText = h - Math.round(bandH * 0.44);
        if (pos === 'top') { yBand = 0; yText = Math.round(bandH * 0.56); }
        else if (pos === 'center') { yBand = Math.round((h - bandH) / 2); yText = Math.round(h / 2); }
        ctx.fillStyle = 'rgba(7, 13, 12, 0.72)';
        ctx.fillRect(0, yBand, w, bandH);
        ctx.font = '700 ' + Math.max(28, Math.round(w * 0.072)) + 'px Cairo, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(text, w / 2, yText, w * 0.88);
        img.style.display = 'none'; canvas.style.display = 'block';
      }

      function downloadCompositedImage(idx) {
        const canvas = $('imgCanvas-' + idx), img = $('imgRaw-' + idx);
        const text = ($('overlayInput-' + idx)?.value || '').trim();
        const a = document.createElement('a');
        a.download = 'image-' + Date.now() + '.png';
        a.href = (text && canvas && canvas.width > 0) ? canvas.toDataURL('image/png') : (img?.src || '');
        a.click();
      }

      async function muxAndDownloadVideoWithAudio(idx, btn) {
        const vid = $('vidEl-' + idx), aud = $('audEl-' + idx);
        if (!vid || !aud) return;
        const old = btn.textContent;
        btn.disabled = true; btn.textContent = 'جاري الدمج...';
        try {
          const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const dest = audioCtx.createMediaStreamDestination();
          const audBuf = await audioCtx.decodeAudioData(await (await fetch(aud.src)).arrayBuffer());
          const srcNode = audioCtx.createBufferSource();
          srcNode.buffer = audBuf; srcNode.connect(dest);
          vid.currentTime = 0; vid.muted = true;
          const combined = new MediaStream([...vid.captureStream().getVideoTracks(), ...dest.stream.getAudioTracks()]);
          const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus') ? 'video/webm;codecs=vp9,opus' : 'video/webm';
          const recorder = new MediaRecorder(combined, { mimeType: mime });
          const chunks = [];
          recorder.ondataavailable = (ev) => { if (ev.data.size > 0) chunks.push(ev.data); };
          const done = new Promise((r) => { recorder.onstop = () => r(new Blob(chunks, { type: mime })); });
          recorder.start(); srcNode.start(0); await vid.play();
          await new Promise((r) => { vid.onended = r; setTimeout(r, Math.max(6000, (vid.duration || 5) * 1000 + 800)); });
          recorder.stop(); try { srcNode.stop(); } catch {} await audioCtx.close(); vid.muted = false;
          const url = URL.createObjectURL(await done);
          const a = document.createElement('a'); a.href = url; a.download = 'video-' + Date.now() + '.webm'; a.click();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
        } catch (err) { alert(err.message || 'تعذر الدمج.'); }
        finally { btn.disabled = false; btn.textContent = old; }
      }

      // Artifact & Live Cloud Hosting Drawer
      function openArtifactDrawer(artifact) {
        state.currentArtifact = artifact;
        drawerTitle.textContent = artifact.title || 'معاينة التطبيق الحي';
        drawerBody.classList.remove('show-code');
        artifactIframe.srcdoc = artifact.code;
        artifactCodePre.textContent = artifact.code;
        const pubBtn = $('publishHostedBtn');
        if (pubBtn) pubBtn.textContent = artifact.liveUrl ? 'فتح الرابط الحي' : 'نشر رابط حي';
        artifactDrawer.classList.add('open');
      }
      function closeArtifactDrawer() {
        artifactDrawer.classList.remove('open', 'fullscreen');
        artifactIframe.srcdoc = '';
      }
      $('closeDrawerBtn').addEventListener('click', closeArtifactDrawer);
      $('fullscreenDrawerBtn').addEventListener('click', () => artifactDrawer.classList.toggle('fullscreen'));
      $('tabPreviewBtn').addEventListener('click', () => drawerBody.classList.remove('show-code'));
      $('tabCodeBtn').addEventListener('click', () => drawerBody.classList.add('show-code'));
      $('publishHostedBtn').addEventListener('click', async () => {
        if (!state.currentArtifact) return;
        const btn = $('publishHostedBtn');
        if (state.currentArtifact.liveUrl) {
          window.open(state.currentArtifact.liveUrl, '_blank', 'noopener');
          return;
        }
        btn.disabled = true;
        btn.textContent = 'جاري النشر...';
        try {
          const res = await apiFetch('/api/apps/publish', {
            method: 'POST',
            body: JSON.stringify({
              projectId: state.activeProjectId || null,
              title: state.currentArtifact.title || 'تطبيق سحابي حي',
              htmlCode: state.currentArtifact.code,
            }),
          });
          if (res?.app?.liveUrl) {
            state.currentArtifact.liveUrl = res.app.liveUrl;
            state.currentArtifact.shortUrl = res.app.shortUrl;
            btn.textContent = 'فتح الرابط الحي';
            loadHostedApps();
            window.open(res.app.liveUrl, '_blank', 'noopener');
          }
        } catch (err) {
          alert(err.message || 'تعذر النشر.');
          btn.textContent = 'رابط حي';
        } finally { btn.disabled = false; }
      });
      $('copyArtifactBtn').addEventListener('click', () => {
        if (!state.currentArtifact) return;
        navigator.clipboard.writeText(state.currentArtifact.code);
        $('copyArtifactBtn').textContent = 'تم ✓';
        setTimeout(() => { $('copyArtifactBtn').textContent = 'نسخ'; }, 1200);
      });
      $('downloadHtmlBtn').addEventListener('click', () => {
        if (!state.currentArtifact) return;
        const url = URL.createObjectURL(new Blob([state.currentArtifact.code], { type: 'text/html;charset=utf-8' }));
        const a = document.createElement('a'); a.href = url;
        a.download = (state.currentArtifact.title || 'artifact').replace(/[^\\w\\u0600-\\u06FF-]+/g, '-') + '.html';
        a.click(); setTimeout(() => URL.revokeObjectURL(url), 3000);
      });
      function sanitizePrintableHtml(rawHtml) {
        try {
          const parser = new DOMParser();
          const doc = parser.parseFromString(String(rawHtml || ''), 'text/html');
          doc.querySelectorAll('script, iframe, object, embed, form, base, meta[http-equiv="refresh"]').forEach((el) => el.remove());
          doc.querySelectorAll('*').forEach((el) => {
            for (const attr of [...el.attributes]) {
              const name = attr.name.toLowerCase();
              const val = String(attr.value || '').trim().toLowerCase();
              if (name.startsWith('on') || ((name === 'href' || name === 'src' || name === 'xlink:href') && /^(javascript|vbscript|data:text\\/html):/.test(val))) {
                el.removeAttribute(attr.name);
              }
            }
          });
          return '<!DOCTYPE html>' + doc.documentElement.outerHTML;
        } catch {
          return String(rawHtml || '').replace(/<script\\b[\\s\\S]*?<\\/script>/gi, '');
        }
      }
      $('exportPdfBtn').addEventListener('click', () => {
        if (!state.currentArtifact) return;
        const safeHtml = sanitizePrintableHtml(state.currentArtifact.code);
        const printHead = '<meta http-equiv="Content-Security-Policy" content="default-src \\'none\\'; style-src \\'unsafe-inline\\' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src data: blob: https:;"><style>@page{size:A4;margin:12mm;}body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}</style>';
        const finalHtml = /<\\/head>/i.test(safeHtml) ? safeHtml.replace(/<\\/head>/i, printHead + '</head>') : printHead + safeHtml;
        const win = window.open('', '_blank', 'width=900,height=1100');
        if (!win) { alert('يرجى السماح بالنوافذ المنبثقة.'); return; }
        win.document.open(); win.document.write(finalHtml); win.document.close(); win.focus();
        setTimeout(() => { win.print(); }, 500);
      });

      // Composer Input, Live 3D Typing Coupling, Voice & SSE Streaming
      function autoResizeTextarea() {
        promptInput.style.height = 'auto';
        promptInput.style.height = Math.min(160, promptInput.scrollHeight) + 'px';
      }
      promptInput.addEventListener('input', () => {
        autoResizeTextarea();
        if (!state.messages.length && state.motionPref !== 'off') trigger3dEnergyBurst(2);
      });
      promptInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
      });
      sendBtn.addEventListener('click', () => sendMessage());

      micBtn.addEventListener('click', () => {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) { alert('المتصفح لا يدعم الإملاء الصوتي.'); return; }
        if (state.isRecording && state.recognition) { state.recognition.stop(); return; }
        const rec = new SpeechRec();
        rec.lang = state.uiLang === 'en' ? 'en-US' : 'ar-SA';
        rec.interimResults = true;
        const baseText = promptInput.value ? promptInput.value + ' ' : '';
        rec.onstart = () => { state.isRecording = true; micBtn.classList.add('recording'); };
        rec.onresult = (ev) => {
          let t = ''; for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript;
          promptInput.value = baseText + t; autoResizeTextarea();
        };
        rec.onend = rec.onerror = () => { state.isRecording = false; micBtn.classList.remove('recording'); };
        state.recognition = rec; rec.start();
      });

      async function sendMessage(opts = {}) {
        const isRegenerate = Boolean(opts && opts.regenerate);
        const text = promptInput.value.trim();
        const attachedImage = isRegenerate ? null : state.pendingImageDataUrl;
        const attachedFile = isRegenerate ? null : state.pendingFile;
        if ((!isRegenerate && !text && !attachedImage && !attachedFile) || state.sending) return;

        const priorHistoryForSnapshot = state.activeProjectId
          ? state.messages.slice(-16).map((m) => ({
              role: m.role,
              content: String(m.content || '').slice(0, 12000),
              model: m.model || null,
            }))
          : [];

        state.sending = true;
        sendBtn.disabled = true;

        if (!isRegenerate) {
          promptInput.value = '';
          autoResizeTextarea();
          state.pendingImageDataUrl = null;
          state.pendingFile = null;
          $('visionFileInput').value = '';
          $('docFileInput').value = '';
          $('visionPreviewBar').classList.remove('visible');
          $('filePreviewBar').classList.remove('visible');
          state.messages.push({
            role: 'user',
            content: text || (attachedFile ? 'تحليل الملف المرفق' : 'تحليل الصورة المرفقة'),
            mediaMeta: attachedImage ? { imageDataUrl: attachedImage } : attachedFile ? { fileName: attachedFile.name } : null,
          });
        } else if (state.messages.length && state.messages[state.messages.length - 1].role === 'assistant') {
          state.messages.pop();
        }
        renderMessages();

        const isMoaRun = state.intelligenceMode === 'moa' || /^\\/moa\\b/i.test(text);
        const initStatusText = state.taskMode === 'image'
          ? 'جاري توليد الصورة عبر FLUX / Leonardo...'
          : isMoaRun
            ? 'جاري تشغيل مجلس ائتلاف النماذج المتعددة (MoA) بالتوازي والتحكيم العلمي...'
            : state.taskMode === 'code'
              ? 'جاري بناء التطبيق وتجهيز الاستضافة السحابية الحية...'
              : state.webSearch
                ? 'جاري البحث الحي في الويب وجمع المصادر...'
                : state.intelligenceMode === 'deep'
                  ? 'جاري الاستدلال والتدقيق الذاتي...'
                  : 'جاري المعالجة...';

        const liveWrap = document.createElement('div');
        liveWrap.id = 'liveStreamMsg';
        liveWrap.className = 'msg assistant';
        liveWrap.innerHTML =
          '<div class="msg-bubble">' +
            '<div id="liveStreamSources"></div>' +
            '<div id="liveStreamThinkWrap"></div>' +
            '<div id="liveStreamContent" class="md-content"><span style="color:var(--text-secondary);">' + escapeHtml(initStatusText) + '</span><span class="stream-cursor"></span></div>' +
          '</div>' +
          '<div id="liveStreamMeta" class="msg-meta"></div>';
        messagesContainer.appendChild(liveWrap);
        scrollToBottom();

        try {
          if (navigator.onLine === false && text) {
            $('liveStreamMsg')?.remove();
            state.messages.push({
              role: 'assistant',
              content: answerOfflineLocally(text),
              model: 'offline-local',
              failover: { modelLabel: 'محرك أوفلاين محلي' },
            });
            renderMessages();
            saveLocalHistoryBackup();
            return;
          }

          const activeProjObj = state.activeProjectId ? state.projects.find((p) => p.id === state.activeProjectId) : null;
          const payload = {
            projectId: state.activeProjectId,
            sessionSnapshot: activeProjObj
              ? {
                  title: activeProjObj.title,
                  systemPrompt: activeProjObj.system_prompt || '',
                  sessionStatus: activeProjObj.session_status || 'active',
                  messages: priorHistoryForSnapshot,
                }
              : undefined,
            message: text,
            imageDataUrl: attachedImage,
            fileAttachment: attachedFile,
            regenerate: isRegenerate,
            mode: state.taskMode,
            model: state.routingMode === 'manual' ? state.selectedModel : 'auto',
            intelligenceMode: state.intelligenceMode,
            deepThinking: state.intelligenceMode === 'deep' || state.intelligenceMode === 'moa',
            responseLang: state.responseLang,
            personaId: state.personaId,
            webSearch: state.webSearch,
            userMemory: getUserMemoryList(),
            imageEngine: $('chatImgEngine')?.value || 'auto',
            imageStyle: $('chatImgStyle')?.value || 'auto',
            imageAspect: $('chatImgRatio')?.value || '1:1',
            withVoiceover: state.taskMode === 'video' ? true : null,
          };

          const res = await fetch('/api/chat/stream', {
            method: 'POST',
            headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
            credentials: 'same-origin',
            body: JSON.stringify(payload),
          });

          if (!res.ok) {
            const errJson = await res.json().catch(() => ({}));
            throw new Error(errJson?.error?.message || 'HTTP ' + res.status);
          }

          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buf = '';
          let streamedText = '';
          let streamedReasoning = '';
          let currentEvent = '';
          let finalData = null;

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });

            let idx;
            while ((idx = buf.indexOf('\\n')) >= 0) {
              const line = buf.slice(0, idx).trim();
              buf = buf.slice(idx + 1);
              if (line.startsWith('event:')) {
                currentEvent = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                const rawJson = line.slice(5).trim();
                if (!rawJson) continue;
                const evData = JSON.parse(rawJson);
                if (currentEvent === 'sources') {
                  $('liveStreamSources').innerHTML = renderSourcesStrip(evData.sources || []);
                  scrollToBottom();
                } else if (currentEvent === 'meta') {
                  $('liveStreamMeta').innerHTML = '<span class="meta-pill' + (evData.moaCouncil ? ' byok' : '') + '">' + escapeHtml(evData.modelLabel || evData.model) + '</span>';
                } else if (currentEvent === 'reasoning') {
                  streamedReasoning += evData.delta || '';
                  let thinkPre = $('liveStreamThink');
                  if (!thinkPre) {
                    $('liveStreamThinkWrap').innerHTML = '<details class="think-box"><summary>جاري الاستدلال والتدقيق الداخلي...</summary><pre id="liveStreamThink"></pre></details>';
                    thinkPre = $('liveStreamThink');
                  }
                  thinkPre.textContent = streamedReasoning;
                } else if (currentEvent === 'token') {
                  streamedText += evData.delta || '';
                  $('liveStreamContent').innerHTML = renderMarkdown(streamedText) + '<span class="stream-cursor"></span>';
                  scrollToBottom();
                } else if (currentEvent === 'done') {
                  finalData = evData;
                } else if (currentEvent === 'error') {
                  throw new Error(evData.message || 'خطأ أثناء البث');
                }
              }
            }
          }

          if (finalData) {
            state.activeProjectId = finalData.project.id;
            const existingIdx = state.projects.findIndex((p) => p.id === finalData.project.id);
            const projEntry = {
              ...finalData.project,
              session_status: finalData.project.session_status || (existingIdx >= 0 ? state.projects[existingIdx].session_status : 'active') || 'active',
              updated_at: Date.now(),
            };
            if (existingIdx >= 0) state.projects[existingIdx] = projEntry;
            else state.projects.unshift(projEntry);

            if (!isRegenerate) {
              state.messages.pop();
              state.messages.push(finalData.userMessage, finalData.assistantMessage);
            } else {
              state.messages.push(finalData.assistantMessage);
            }
            renderMessages();
            renderProjectsList();
            renderSessionTabsBar();
            updateProjectToolbar();
            saveLocalHistoryBackup();
            if (finalData.artifact) loadHostedApps();
            await Promise.all([loadProjects(), loadStatus()]);
          }
        } catch (err) {
          $('liveStreamMsg')?.remove();
          if (text && (navigator.onLine === false || /Failed to fetch|NetworkError|load failed/i.test(String(err?.message || '')))) {
            state.messages.push({
              role: 'assistant',
              content: answerOfflineLocally(text),
              model: 'offline-local',
              failover: { modelLabel: 'محرك أوفلاين محلي' },
            });
          } else {
            state.messages.push({ role: 'assistant', content: 'تعذر إتمام الطلب: ' + (err.message || 'خطأ غير متوقع'), model: 'gateway' });
          }
          renderMessages();
          saveLocalHistoryBackup();
        } finally {
          state.sending = false;
          sendBtn.disabled = false;
          promptInput.focus();
        }
      }

      // Mobile Sidebar & Safe Markdown Renderer
      function closeMobileSidebar() { $('sidebar').classList.remove('open'); $('sidebarScrim').classList.remove('open'); }
      $('mobileMenuBtn').addEventListener('click', () => { $('sidebar').classList.toggle('open'); $('sidebarScrim').classList.toggle('open'); });
      $('sidebarScrim').addEventListener('click', closeMobileSidebar);

      function escapeHtml(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
      function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

      function parseMarkdownTables(text) {
        const lines = text.split('\\n');
        const out = [];
        let i = 0;
        while (i < lines.length) {
          const line = lines[i], next = lines[i + 1] || '';
          if (line.includes('|') && /^\\s*\\|?[\\s:-]+\\|[\\s|:-]+$/.test(next)) {
            const splitRow = (r) => r.trim().replace(/^\\|/, '').replace(/\\|$/, '').split('|').map((c) => c.trim());
            const headers = splitRow(line), rows = [];
            i += 2;
            while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') { rows.push(splitRow(lines[i])); i++; }
            out.push('<table><thead><tr>' + headers.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>');
          } else { out.push(line); i++; }
        }
        return out.join('\\n');
      }

      function renderMarkdown(md) {
        const blocks = [];
        let src = String(md || '').replace(/\\r\\n/g, '\\n');
        src = src.replace(/\`\`\`([a-zA-Z0-9_-]*)\\n([\\s\\S]*?)\`\`\`/g, (_, lang, code) => {
          const idx = blocks.length;
          const isHtml = /^(html|htm)$/i.test(lang || '') && code.trim().length > 40;
          const previewBtn = isHtml ? '<button type="button" class="btn-ghost-sm accent" data-preview-code="' + escapeAttr(code) + '">معاينة حية</button>' : '';
          blocks.push('<div class="code-block-wrap"><div class="code-block-head"><span>' + escapeHtml(lang || 'code') + '</span><div style="display:flex; gap:6px;">' + previewBtn + '<button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(code) + '">نسخ</button></div></div><pre><code>' + escapeHtml(code) + '</code></pre></div>');
          return '@@CODEBLOCK_' + idx + '@@';
        });
        let html = escapeHtml(src);
        html = parseMarkdownTables(html);
        html = html.replace(/^---+$|^\\*\\*\\*+$/gm, '<hr>');
        html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>');
        html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');
        html = html.replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)"']+)\\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
        html = html.replace(/\`([^\`\\n]+)\`/g, '<code>$1</code>').replace(/\\*\\*([^\\*]+)\\*\\*/g, '<strong>$1</strong>').replace(/\\*([^\\*\\n]+)\\*/g, '<em>$1</em>');
        html = html.replace(/(?:^\\d+\\. .+\\n?)+/gm, (b) => '<ol>' + b.trim().split('\\n').map((l) => '<li>' + l.replace(/^\\d+\\. /, '') + '</li>').join('') + '</ol>');
        html = html.replace(/(?:^[-*] .+\\n?)+/gm, (b) => '<ul>' + b.trim().split('\\n').map((l) => '<li>' + l.replace(/^[-*] /, '') + '</li>').join('') + '</ul>');
        html = html.split(/\\n{2,}/).map((c) => {
          const t = c.trim();
          if (!t) return '';
          if (/^<(h[1-3]|ul|ol|blockquote|div|table|hr)/.test(t) || /^@@CODEBLOCK_\\d+@@$/.test(t)) return t;
          return '<p>' + t.replace(/\\n/g, '<br>') + '</p>';
        }).join('');
        return html.replace(/@@CODEBLOCK_(\\d+)@@/g, (_, i) => blocks[Number(i)] || '');
      }

      function scrollToBottom() { messagesScroll.scrollTop = messagesScroll.scrollHeight; }

      init();
    })();
  </script>
</body>
</html>`;
}
