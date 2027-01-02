/**
 * FREE AI GATEWAY v2.0 — ENTERPRISE ARABIC RTL WEB STUDIO & ADMIN CONSOLE
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 * Zero localStorage secrets (HttpOnly Secure Cookies), HMAC Signed Media URLs,
 * True Token-by-Token SSE Streaming, Vision + Document Attachments, AES-GCM
 * BYOK Vault, Personal OpenAI Keys (fag_sk_*), Admin Control Panel, and PWA.
 */

export function renderStudioHtml({ turnstileSiteKey = '', allowPublicSignup = true } = {}) {
  const safeSiteKey = String(turnstileSiteKey || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const signupFlag = allowPublicSignup ? 'true' : 'false';

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Free AI Gateway — Yasser Abbas Haroon</title>
  <meta name="author" content="Yasser Abbas Haroon" />
  <meta name="copyright" content="© 2026 Yasser Abbas Haroon. All Rights Reserved." />
  <meta name="description" content="منصة وبوابة الذكاء الاصطناعي الموحّدة متعددة المستخدمين — تطوير وحقوق Yasser Abbas Haroon." />
  <meta name="theme-color" content="#07100e" id="metaThemeColor" />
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
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  ${safeSiteKey ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>' : ''}
  <style>
    :root {
      /* Emerald Precision — Dark Scientific Theme (Yasser Abbas Haroon) */
      --bg-base: #07100e;
      --bg-surface: #0c1714;
      --bg-elevated: #11221d;
      --bg-hover: #172e27;
      --bg-input: #091310;
      --bg-topbar: rgba(12, 23, 20, 0.84);
      --bg-user-bubble: #0e2820;
      --border-user-bubble: rgba(16, 185, 129, 0.28);
      --bg-login-glow: #0f2922;
      --bg-brand-grad: linear-gradient(145deg, #132c24, #0a1814);
      --bg-code-inline: rgba(16, 185, 129, 0.12);
      --border-subtle: rgba(148, 179, 168, 0.14);
      --border-strong: rgba(148, 179, 168, 0.28);
      --text-primary: #eef6f3;
      --text-secondary: #98b5ab;
      --text-muted: #648278;
      --accent: #10b981;
      --accent-hover: #34d399;
      --accent-soft: rgba(16, 185, 129, 0.15);
      --accent-border: rgba(16, 185, 129, 0.48);
      --success: #10b981;
      --success-soft: rgba(16, 185, 129, 0.14);
      --warn: #f59e0b;
      --warn-soft: rgba(245, 158, 11, 0.14);
      --danger: #ef4444;
      --danger-soft: rgba(239, 68, 68, 0.14);
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --shadow-card: 0 14px 40px rgba(0, 0, 0, 0.46);
      --font-sans: 'Cairo', system-ui, -apple-system, sans-serif;
      --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace;
      --sidebar-w: 296px;
    }

    html[data-theme="light"] {
      /* Emerald Precision — Daylight Editorial Light Theme */
      --bg-base: #f5f9f7;
      --bg-surface: #ffffff;
      --bg-elevated: #ecf4f0;
      --bg-hover: #e0eee7;
      --bg-input: #f2f7f5;
      --bg-topbar: rgba(255, 255, 255, 0.88);
      --bg-user-bubble: #e3f6ee;
      --border-user-bubble: rgba(5, 150, 105, 0.28);
      --bg-login-glow: #dff2ea;
      --bg-brand-grad: linear-gradient(145deg, #e7f6ef, #d5eee2);
      --bg-code-inline: rgba(5, 150, 105, 0.1);
      --border-subtle: rgba(15, 45, 35, 0.11);
      --border-strong: rgba(15, 45, 35, 0.22);
      --text-primary: #0b1f19;
      --text-secondary: #3b5950;
      --text-muted: #628077;
      --accent: #059669;
      --accent-hover: #047857;
      --accent-soft: rgba(5, 150, 105, 0.11);
      --accent-border: rgba(5, 150, 105, 0.42);
      --success: #059669;
      --success-soft: rgba(5, 150, 105, 0.12);
      --warn: #d97706;
      --warn-soft: rgba(217, 119, 6, 0.12);
      --danger: #dc2626;
      --danger-soft: rgba(220, 38, 38, 0.12);
      --shadow-card: 0 14px 36px rgba(11, 31, 25, 0.1);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      height: 100%;
      background: var(--bg-base);
      color: var(--text-primary);
      font-family: var(--font-sans);
      font-size: 15px;
      line-height: 1.65;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    button, input, textarea, select { font-family: inherit; color: inherit; }
    button { cursor: pointer; border: none; background: transparent; }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(148, 179, 168, 0.26); border-radius: 999px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(148, 179, 168, 0.45); }

    /* ---------------- AUTH OVERLAY ---------------- */
    .login-overlay {
      position: fixed;
      inset: 0;
      z-index: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: radial-gradient(circle at 50% 20%, var(--bg-login-glow) 0%, var(--bg-base) 72%);
      overflow-y: auto;
    }
    .login-overlay.hidden { display: none; }

    .login-card {
      width: 100%;
      max-width: 440px;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 32px 28px 24px;
      box-shadow: var(--shadow-card);
      text-align: center;
    }
    .brand-mark {
      width: 54px;
      height: 54px;
      margin: 0 auto 14px;
      border-radius: 14px;
      background: var(--bg-brand-grad);
      border: 1px solid var(--accent-border);
      display: grid;
      place-items: center;
      color: var(--accent);
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 20px;
    }
    .login-card h1 { font-size: 22px; font-weight: 800; margin-bottom: 4px; }
    .login-card p.lead { color: var(--text-secondary); font-size: 13px; margin-bottom: 18px; }

    .auth-tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      padding: 4px;
      margin-bottom: 18px;
    }
    .auth-tab {
      padding: 7px 6px;
      border-radius: 7px;
      font-size: 12.5px;
      font-weight: 700;
      color: var(--text-secondary);
      transition: all 0.15s;
    }
    .auth-tab.active { background: var(--accent); color: #fff; }

    .field-wrap { margin-bottom: 12px; text-align: right; }
    .field-wrap label { display: block; font-size: 12px; color: var(--text-secondary); margin-bottom: 4px; font-weight: 600; }
    .field-input {
      width: 100%;
      height: 44px;
      padding: 0 13px;
      background: var(--bg-input);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      font-size: 14px;
      transition: border-color 0.2s;
    }
    .field-input.ltr { direction: ltr; text-align: left; font-family: var(--font-mono); }
    .field-input:focus { outline: none; border-color: var(--accent); }
    .field-pass-wrap { position: relative; display: flex; align-items: center; }
    .field-pass-wrap .field-input { padding-right: 42px; }
    .pass-eye-btn {
      position: absolute;
      right: 6px;
      width: 32px;
      height: 32px;
      border-radius: 7px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      transition: background 0.15s, color 0.15s;
    }
    .pass-eye-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .remember-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin: 6px 0 12px;
      font-size: 12.5px;
      color: var(--text-secondary);
      text-align: right;
    }
    .remember-label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      user-select: none;
    }
    .remember-label input[type="checkbox"] {
      width: 16px;
      height: 16px;
      accent-color: var(--accent);
      cursor: pointer;
    }
    .auth-hint {
      font-size: 11.5px;
      color: var(--text-muted);
      margin-top: 6px;
      line-height: 1.5;
    }

    .btn-primary {
      width: 100%;
      height: 44px;
      border-radius: var(--radius-md);
      background: var(--accent);
      color: #fff;
      font-weight: 700;
      font-size: 14.5px;
      transition: background 0.18s, transform 0.12s;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-primary:active { transform: scale(0.99); }
    .btn-primary:disabled { opacity: 0.55; cursor: not-allowed; }

    .login-err { margin-top: 10px; font-size: 13px; color: var(--danger); min-height: 20px; }

    /* ---------------- APP SHELL ---------------- */
    .app-shell { display: flex; height: 100vh; width: 100vw; overflow: hidden; }

    .sidebar {
      width: var(--sidebar-w);
      min-width: var(--sidebar-w);
      background: var(--bg-surface);
      border-left: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      height: 100%;
      z-index: 50;
      transition: transform 0.22s ease;
    }
    .sidebar-header {
      padding: 14px 14px 12px;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .sidebar-brand { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .sidebar-brand-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .brand-mini {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-strong);
      display: grid;
      place-items: center;
      color: var(--accent);
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 14px;
      flex-shrink: 0;
    }
    .brand-title { font-weight: 800; font-size: 15px; line-height: 1.2; }
    .brand-sub { font-size: 11px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .user-pill {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 6px 10px;
      border-radius: 9px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
    }
    .user-pill-name { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .role-tag {
      font-size: 10px;
      font-weight: 700;
      padding: 1px 7px;
      border-radius: 999px;
      background: var(--accent-soft);
      color: var(--accent-hover);
      flex-shrink: 0;
    }

    .sidebar-section-label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 14px 5px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: var(--text-muted);
      text-transform: uppercase;
    }

    .search-projects-wrap { padding: 0 12px 6px; }
    .search-projects-input {
      width: 100%;
      height: 32px;
      padding: 0 10px;
      border-radius: 8px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12.5px;
    }
    .search-projects-input:focus { outline: none; border-color: var(--accent); }

    .projects-list { flex: 1 1 34%; overflow-y: auto; padding: 2px 10px 8px; min-height: 96px; }
    .project-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 7px 10px;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      font-size: 13.5px;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
      margin-bottom: 2px;
    }
    .project-item:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .project-item.active { background: var(--bg-hover); color: var(--text-primary); font-weight: 600; }
    .project-title { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .project-actions { display: flex; gap: 2px; opacity: 0; transition: opacity 0.15s; }
    .project-item:hover .project-actions, .project-item.active .project-actions { opacity: 1; }
    .icon-mini-btn { width: 24px; height: 24px; border-radius: 6px; display: grid; place-items: center; color: var(--text-muted); font-size: 12px; }
    .icon-mini-btn:hover { background: rgba(255,255,255,0.08); color: var(--text-primary); }
    .icon-mini-btn.danger:hover { background: var(--danger-soft); color: var(--danger); }

    .models-panel { flex: 1 1 48%; display: flex; flex-direction: column; border-top: 1px solid var(--border-subtle); min-height: 160px; overflow: hidden; }
    .mode-switch { display: inline-flex; background: var(--bg-input); border: 1px solid var(--border-subtle); border-radius: 7px; padding: 2px; gap: 2px; }
    .mode-switch button { padding: 2px 9px; border-radius: 5px; font-size: 11px; font-weight: 700; color: var(--text-secondary); }
    .mode-switch button.active { background: var(--accent); color: #fff; }

    .models-list { flex: 1; overflow-y: auto; padding: 4px 10px 8px; }
    .model-row { padding: 7px 10px; border-radius: var(--radius-sm); border: 1px solid transparent; margin-bottom: 4px; cursor: pointer; }
    .model-row:hover { background: var(--bg-elevated); }
    .model-row.selected { background: var(--accent-soft); border-color: var(--accent-border); }
    .model-row.dimmed { opacity: 0.48; }
    .model-row-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 12.5px; }
    .model-name { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .model-provider-tag { font-size: 10px; padding: 1px 6px; border-radius: 4px; background: rgba(148,179,168,0.14); color: var(--text-secondary); font-family: var(--font-mono); }
    .model-quota-num { font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary); white-space: nowrap; }
    .quota-bar { height: 3px; background: rgba(148,179,168,0.16); border-radius: 999px; margin-top: 5px; overflow: hidden; }
    .quota-bar-fill { height: 100%; background: var(--success); border-radius: 999px; transition: width 0.3s ease; }
    .quota-bar-fill.warn { background: var(--warn); }
    .quota-bar-fill.danger { background: var(--danger); }

    .sidebar-footer {
      padding: 9px 12px;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 11.5px;
      color: var(--text-secondary);
    }
    .footer-actions { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }

    .btn-ghost-sm {
      padding: 5px 10px;
      border-radius: 7px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
      font-weight: 600;
      color: var(--text-primary);
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: background 0.15s;
    }
    .btn-ghost-sm:hover { background: var(--bg-hover); }
    .btn-ghost-sm.accent { background: var(--accent-soft); border-color: var(--accent-border); color: var(--accent-hover); }

    /* ---------------- WORKSPACE ---------------- */
    .workspace { flex: 1; display: flex; flex-direction: column; min-width: 0; height: 100%; background: var(--bg-base); }
    .topbar {
      height: 58px;
      padding: 0 18px;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-topbar);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }
    .topbar-right, .topbar-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .mobile-menu-btn { display: none; width: 36px; height: 36px; border-radius: 9px; background: var(--bg-elevated); align-items: center; justify-content: center; font-size: 18px; }

    .quota-trigger {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 13px;
      border-radius: 10px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 13px;
      max-width: 100%;
    }
    .quota-trigger:hover { background: var(--bg-hover); border-color: var(--border-strong); }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--success); flex-shrink: 0; }
    .quota-total-chip { font-family: var(--font-mono); font-size: 12px; color: var(--accent-hover); font-weight: 600; padding-right: 10px; border-right: 1px solid var(--border-subtle); white-space: nowrap; }

    .split-area { flex: 1; display: flex; min-height: 0; overflow: hidden; }
    .chat-pane { flex: 1; display: flex; flex-direction: column; min-width: 0; height: 100%; }
    .messages-scroll { flex: 1; overflow-y: auto; padding: 22px 18px 16px; }
    .messages-inner { max-width: 840px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }

    /* Welcome */
    .welcome-box { max-width: 740px; margin: 40px auto 16px; text-align: center; }
    .welcome-box h2 { font-size: 25px; font-weight: 800; margin-bottom: 8px; }
    .welcome-box p { color: var(--text-secondary); font-size: 14px; margin-bottom: 24px; }
    .starter-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; text-align: right; }
    .starter-card {
      padding: 14px 16px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 4px;
      transition: all 0.16s;
    }
    .starter-card:hover { background: var(--bg-elevated); border-color: var(--border-strong); transform: translateY(-1px); }
    .starter-tag { font-size: 11px; font-weight: 700; color: var(--accent-hover); }
    .starter-text { font-size: 13.5px; color: var(--text-primary); }

    /* Messages */
    .msg { display: flex; flex-direction: column; gap: 6px; animation: fadeUp 0.18s ease; }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
    .msg.user { align-items: flex-start; }
    .msg.assistant { align-items: stretch; }
    .msg-bubble { border-radius: var(--radius-md); padding: 14px 18px; max-width: 100%; word-wrap: break-word; }
    .msg.user .msg-bubble { background: var(--bg-user-bubble); border: 1px solid var(--border-user-bubble); max-width: 84%; white-space: pre-wrap; }
    .msg.assistant .msg-bubble { background: var(--bg-surface); border: 1px solid var(--border-subtle); }

    .user-vision-thumb { display: block; max-width: 240px; max-height: 180px; border-radius: 9px; margin-bottom: 8px; border: 1px solid var(--border-subtle); }
    .stream-cursor { display: inline-block; width: 7px; height: 15px; background: var(--accent); margin-right: 4px; vertical-align: middle; animation: blink 0.8s steps(2) infinite; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

    .md-content h1, .md-content h2, .md-content h3 { margin: 14px 0 8px; font-weight: 800; line-height: 1.35; }
    .md-content h1 { font-size: 20px; } .md-content h2 { font-size: 17.5px; } .md-content h3 { font-size: 15.5px; }
    .md-content p { margin-bottom: 10px; } .md-content p:last-child { margin-bottom: 0; }
    .md-content ul, .md-content ol { padding-right: 22px; margin-bottom: 10px; }
    .md-content li { margin-bottom: 4px; }
    .md-content hr { border: none; border-top: 1px solid var(--border-subtle); margin: 14px 0; }
    .md-content a { color: var(--accent-hover); text-decoration: underline; }
    .md-content blockquote { border-right: 3px solid var(--accent); padding: 6px 14px; margin: 10px 0; background: var(--accent-soft); border-radius: 6px; color: var(--text-secondary); }
    .md-content code { font-family: var(--font-mono); font-size: 13px; background: var(--bg-code-inline); padding: 2px 6px; border-radius: 5px; direction: ltr; unicode-bidi: embed; }
    .md-content table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13.5px; }
    .md-content th, .md-content td { border: 1px solid var(--border-subtle); padding: 8px 10px; text-align: right; }
    .md-content th { background: var(--bg-elevated); font-weight: 700; }

    .code-block-wrap { margin: 12px 0; border-radius: 10px; overflow: hidden; border: 1px solid var(--border-subtle); background: #070f0d; direction: ltr; text-align: left; }
    .code-block-head { display: flex; align-items: center; justify-content: space-between; padding: 6px 12px; background: #0e1d18; border-bottom: 1px solid rgba(148, 179, 168, 0.16); font-family: var(--font-mono); font-size: 12px; color: #98b5ab; }
    .code-block-wrap pre { padding: 12px 14px; overflow-x: auto; font-family: var(--font-mono); font-size: 13px; line-height: 1.55; color: #e2f2ec; }
    .code-block-wrap pre code { background: transparent; padding: 0; }

    .think-box { margin-bottom: 12px; border-radius: 9px; background: rgba(148,179,168,0.08); border: 1px solid var(--border-subtle); padding: 8px 12px; font-size: 13px; color: var(--text-secondary); }
    .think-box summary { cursor: pointer; font-weight: 700; }
    .think-box pre { margin-top: 8px; white-space: pre-wrap; font-family: inherit; font-size: 12.5px; }

    .artifact-card { margin-top: 12px; padding: 12px 16px; border-radius: var(--radius-md); background: var(--bg-elevated); border: 1px solid var(--border-strong); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .artifact-card-info { display: flex; flex-direction: column; gap: 2px; }
    .artifact-card-title { font-weight: 700; font-size: 14px; }
    .artifact-card-sub { font-size: 12px; color: var(--text-secondary); }
    .btn-open-artifact { padding: 7px 15px; border-radius: 8px; background: var(--accent); color: #fff; font-weight: 700; font-size: 13px; white-space: nowrap; }
    .btn-open-artifact:hover { background: var(--accent-hover); }

    .media-card { margin-top: 12px; border-radius: var(--radius-md); overflow: hidden; background: #070f0d; border: 1px solid var(--border-subtle); }
    .media-stage { width: 100%; max-height: 460px; display: flex; align-items: center; justify-content: center; background: #050b09; }
    .media-stage img, .media-stage canvas, .media-stage video { max-width: 100%; max-height: 460px; display: block; object-fit: contain; }
    .media-controls { padding: 12px 14px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; border-top: 1px solid var(--border-subtle); background: var(--bg-elevated); }
    .overlay-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 14px; border-top: 1px solid var(--border-subtle); background: var(--bg-surface); font-size: 12.5px; }
    .overlay-controls input, .overlay-controls select { height: 34px; padding: 0 10px; border-radius: 7px; background: var(--bg-input); border: 1px solid var(--border-strong); font-size: 13px; }
    .overlay-controls input { flex: 1; min-width: 140px; }

    .msg-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; padding: 0 4px; font-size: 11.5px; color: var(--text-muted); }
    .meta-pill { display: inline-flex; align-items: center; gap: 5px; padding: 2px 9px; border-radius: 999px; background: var(--bg-elevated); border: 1px solid var(--border-subtle); color: var(--text-secondary); font-family: var(--font-mono); font-size: 11px; }
    .meta-pill.failover { background: var(--warn-soft); border-color: rgba(245, 158, 11, 0.35); color: var(--warn); cursor: pointer; }
    .meta-pill.byok { background: var(--success-soft); border-color: rgba(16, 185, 129, 0.35); color: var(--success); }
    .meta-action-btn { padding: 2px 8px; border-radius: 999px; border: 1px solid var(--border-subtle); color: var(--text-secondary); font-size: 11px; font-weight: 600; }
    .meta-action-btn:hover { background: var(--bg-elevated); color: var(--text-primary); }
    .failover-trace { margin-top: 4px; padding: 8px 12px; border-radius: 8px; background: var(--bg-surface); border: 1px solid var(--border-subtle); font-family: var(--font-mono); font-size: 11.5px; color: var(--text-secondary); direction: ltr; text-align: left; display: none; }
    .failover-trace.open { display: block; }

    /* Artifact Drawer */
    .artifact-drawer { width: 0; border-right: 1px solid transparent; background: var(--bg-surface); display: flex; flex-direction: column; overflow: hidden; transition: width 0.24s ease; flex-shrink: 0; }
    .artifact-drawer.open { width: 48%; min-width: 380px; border-right-color: var(--border-subtle); }
    .artifact-drawer.fullscreen { position: fixed; inset: 0; width: 100% !important; min-width: 0 !important; z-index: 450; }
    .drawer-header { padding: 10px 14px; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; gap: 8px; background: var(--bg-elevated); }
    .drawer-title { font-weight: 700; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .drawer-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .drawer-body { flex: 1; position: relative; background: #fff; overflow: hidden; }
    .drawer-body iframe { width: 100%; height: 100%; border: none; background: #fff; }
    .drawer-code { display: none; width: 100%; height: 100%; overflow: auto; padding: 16px; background: #070f0d; color: #e2f2ec; font-family: var(--font-mono); font-size: 12.5px; line-height: 1.55; direction: ltr; text-align: left; white-space: pre; }
    .drawer-body.show-code iframe { display: none; }
    .drawer-body.show-code .drawer-code { display: block; }

    /* Composer */
    .composer-wrap { padding: 10px 18px 14px; border-top: 1px solid var(--border-subtle); background: var(--bg-base); flex-shrink: 0; }
    .composer-inner { max-width: 840px; margin: 0 auto; }
    .mode-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    .mode-chip { padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; background: var(--bg-surface); border: 1px solid var(--border-subtle); color: var(--text-secondary); }
    .mode-chip:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .mode-chip.active { background: var(--accent-soft); border-color: var(--accent-border); color: var(--accent-hover); }

    .attach-preview-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
    .attach-chip { display: none; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 10px; background: var(--bg-surface); border: 1px solid var(--border-strong); font-size: 12px; }
    .attach-chip.visible { display: inline-flex; }
    .attach-chip img { width: 38px; height: 38px; border-radius: 6px; object-fit: cover; }

    .composer-box { display: flex; align-items: flex-end; gap: 7px; background: var(--bg-surface); border: 1px solid var(--border-strong); border-radius: var(--radius-lg); padding: 9px 11px; }
    .composer-box:focus-within { border-color: var(--accent); }
    .composer-box textarea { flex: 1; resize: none; border: none; background: transparent; min-height: 28px; max-height: 160px; font-size: 15px; line-height: 1.55; padding: 4px; }
    .composer-box textarea:focus { outline: none; }
    .btn-tool { width: 38px; height: 38px; border-radius: 10px; background: var(--bg-elevated); color: var(--text-secondary); display: grid; place-items: center; font-size: 16px; flex-shrink: 0; }
    .btn-tool:hover { color: var(--text-primary); background: var(--bg-hover); }
    .btn-tool.recording { background: var(--danger); color: #fff; animation: pulseRec 1.1s infinite; }
    @keyframes pulseRec { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
    .btn-send { width: 40px; height: 38px; border-radius: 10px; background: var(--accent); color: #fff; display: grid; place-items: center; font-size: 17px; flex-shrink: 0; }
    .btn-send:hover { background: var(--accent-hover); }
    .btn-send:disabled { opacity: 0.45; cursor: not-allowed; }
    .composer-footer { margin-top: 6px; display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--text-muted); gap: 8px; flex-wrap: wrap; }

    /* Modals */
    .modal-backdrop { position: fixed; inset: 0; z-index: 600; background: rgba(4, 10, 8, 0.72); backdrop-filter: blur(6px); display: none; align-items: center; justify-content: center; padding: 16px; }
    .modal-backdrop.open { display: flex; }
    .modal-card { width: 100%; max-width: 760px; max-height: 88vh; background: var(--bg-surface); border: 1px solid var(--border-strong); border-radius: var(--radius-lg); box-shadow: var(--shadow-card); display: flex; flex-direction: column; overflow: hidden; }
    .modal-head { padding: 15px 18px; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .modal-head h3 { font-size: 16.5px; font-weight: 800; }
    .modal-body { padding: 16px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }

    .quota-summary-banner { padding: 14px 16px; border-radius: var(--radius-md); background: var(--bg-elevated); border: 1px solid var(--border-subtle); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .quota-big { font-family: var(--font-mono); font-size: 26px; font-weight: 700; line-height: 1.1; }
    .analytics-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
    .analytics-kpi { padding: 10px; border-radius: 10px; background: var(--bg-input); border: 1px solid var(--border-subtle); text-align: center; }
    .analytics-kpi-val { font-family: var(--font-mono); font-size: 15.5px; font-weight: 700; }
    .analytics-kpi-lbl { font-size: 11px; color: var(--text-muted); }

    .quota-card { padding: 12px 14px; border-radius: var(--radius-md); background: var(--bg-input); border: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 6px; }
    .quota-card.clickable { cursor: pointer; }
    .quota-card.clickable:hover { border-color: var(--border-strong); }
    .quota-card.active-manual { border-color: var(--accent); background: var(--accent-soft); }

    .badge-status { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
    .badge-status.ready { background: var(--success-soft); color: var(--success); }
    .badge-status.cooldown { background: var(--warn-soft); color: var(--warn); }
    .badge-status.exhausted, .badge-status.suspended { background: var(--danger-soft); color: var(--danger); }
    .badge-status.unconfigured { background: rgba(148,163,184,0.12); color: var(--text-muted); }

    .admin-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    .admin-table th, .admin-table td { padding: 8px 10px; border-bottom: 1px solid var(--border-subtle); text-align: right; }
    .admin-table th { color: var(--text-muted); font-weight: 700; background: var(--bg-input); }
    .admin-num-input { width: 64px; height: 28px; padding: 0 6px; border-radius: 6px; background: var(--bg-input); border: 1px solid var(--border-strong); font-family: var(--font-mono); font-size: 12px; text-align: center; }

    .install-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: var(--bg-input); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 4px; }
    .install-tab { padding: 8px 6px; border-radius: 7px; font-size: 13px; font-weight: 700; color: var(--text-secondary); transition: all 0.15s; }
    .install-tab.active { background: var(--accent); color: #fff; }
    .install-panel { display: flex; flex-direction: column; gap: 12px; }
    .install-step-list { display: flex; flex-direction: column; gap: 8px; }
    .install-step { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; border-radius: 10px; background: var(--bg-input); border: 1px solid var(--border-subtle); font-size: 13px; }
    .install-step-num { width: 24px; height: 24px; border-radius: 50%; background: var(--accent-soft); color: var(--accent-hover); font-weight: 800; font-size: 12px; display: grid; place-items: center; flex-shrink: 0; }
    .install-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: var(--success-soft); color: var(--success); font-size: 12px; font-weight: 700; align-self: flex-start; }

    /* ---------------- v3.0 WORKSPACE SWITCHER, PERSONAS, SOURCES, IMAGE STUDIO & ARENA ---------------- */
    .view-switcher {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 3px;
      border-radius: 11px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
    }
    .view-tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 700;
      color: var(--text-secondary);
      transition: all 0.16s ease;
      white-space: nowrap;
    }
    .view-tab:hover { color: var(--text-primary); }
    .view-tab.active {
      background: var(--accent);
      color: #fff;
      box-shadow: 0 2px 10px rgba(16, 185, 129, 0.25);
    }
    .view-tab svg { width: 15px; height: 15px; flex-shrink: 0; }

    .workspace-view { flex: 1; display: none; min-height: 0; overflow: hidden; }
    .workspace-view.active { display: flex; }

    .persona-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 18px;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      overflow-x: auto;
      flex-shrink: 0;
    }
    .persona-chip {
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      white-space: nowrap;
      transition: all 0.15s;
    }
    .persona-chip:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .persona-chip.active {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent-hover);
    }

    .composer-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .composer-toggles { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .toggle-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      transition: all 0.15s;
    }
    .toggle-pill:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .toggle-pill.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent-hover);
    }
    .toggle-pill svg { width: 14px; height: 14px; }

    .inline-img-opts {
      display: none;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      margin-bottom: 8px;
      border-radius: 11px;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
    }
    .inline-img-opts.visible { display: flex; }
    .inline-img-opts select {
      height: 30px;
      padding: 0 8px;
      border-radius: 7px;
      background: var(--bg-input);
      border: 1px solid var(--border-strong);
      font-size: 12px;
    }

    .sources-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-bottom: 12px;
    }
    .source-card {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 9px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      text-decoration: none;
      color: var(--text-primary);
      font-size: 12px;
      max-width: 240px;
      transition: border-color 0.15s;
    }
    .source-card:hover { border-color: var(--accent); }
    .source-num {
      width: 18px; height: 18px; border-radius: 50%;
      background: var(--accent-soft); color: var(--accent-hover);
      font-family: var(--font-mono); font-size: 10.5px; font-weight: 700;
      display: grid; place-items: center; flex-shrink: 0;
    }
    .source-title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .chat-pane { position: relative; }
    .drop-overlay {
      position: absolute; inset: 12px; z-index: 80;
      border-radius: 18px;
      border: 2px dashed var(--accent);
      background: rgba(7, 16, 14, 0.86);
      display: none; align-items: center; justify-content: center;
      flex-direction: column; gap: 8px;
      color: var(--accent-hover); font-weight: 800; font-size: 16px;
      pointer-events: none;
    }
    .chat-pane.drag-over .drop-overlay { display: flex; }

    /* Dedicated Pro Image Studio */
    .studio-scroll { flex: 1; overflow-y: auto; padding: 20px; width: 100%; }
    .studio-grid { max-width: 1160px; margin: 0 auto; display: grid; grid-template-columns: 380px minmax(0, 1fr); gap: 18px; align-items: start; }
    .panel-box {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 13px;
    }
    .panel-box h3 { font-size: 15.5px; font-weight: 800; }
    .chip-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
    .ratio-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
    .opt-btn {
      padding: 7px 8px;
      border-radius: 9px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      font-size: 12px;
      font-weight: 700;
      color: var(--text-secondary);
      text-align: center;
      transition: all 0.15s;
    }
    .opt-btn:hover { color: var(--text-primary); border-color: var(--border-strong); }
    .opt-btn.active { background: var(--accent-soft); border-color: var(--accent); color: var(--accent-hover); }

    .studio-stage {
      min-height: 420px;
      border-radius: var(--radius-lg);
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .studio-canvas-wrap {
      flex: 1;
      min-height: 360px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: #050b09;
    }
    .studio-canvas-wrap img, .studio-canvas-wrap canvas {
      max-width: 100%; max-height: 520px; border-radius: 10px; object-fit: contain; display: block;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
      gap: 10px;
    }
    .gallery-thumb {
      border-radius: 10px; overflow: hidden; border: 1px solid var(--border-subtle);
      cursor: pointer; background: #050b09; aspect-ratio: 1 / 1; position: relative;
    }
    .gallery-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .gallery-thumb:hover { border-color: var(--accent); }

    /* Dual-Model Battle Arena */
    .arena-wrap { max-width: 1160px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; width: 100%; }
    .arena-controls { display: grid; grid-template-columns: 1fr 1fr auto; gap: 10px; align-items: end; }
    .arena-columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .arena-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 260px;
    }
    .arena-card.winner { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
    .arena-card-head {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding-bottom: 10px; border-bottom: 1px solid var(--border-subtle);
    }

    .sidebar-scrim { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 45; }
    .net-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 999px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-secondary);
      white-space: nowrap;
      flex-shrink: 0;
    }
    .net-badge.offline { border-color: rgba(245, 158, 11, 0.5); color: var(--warn); background: rgba(245, 158, 11, 0.12); }
    .net-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--success); }
    .net-badge.offline .net-dot { background: var(--warn); }
    .mobile-only { display: none; }

    .composer-toolbar {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      padding-bottom: 2px;
    }
    .composer-toolbar::-webkit-scrollbar { display: none; }
    .composer-toolbar .mode-chips,
    .composer-toolbar .composer-toggles {
      display: inline-flex;
      flex-wrap: nowrap;
      flex-shrink: 0;
      gap: 5px;
    }
    .composer-toolbar .mode-chip,
    .composer-toolbar .toggle-pill {
      white-space: nowrap;
      flex-shrink: 0;
      padding: 5px 10px;
      font-size: 11.5px;
    }
    .persona-bar {
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
    }
    .persona-bar::-webkit-scrollbar { display: none; }

    /* v5.0 Interactive Sci-Fi 3D Neural Command Deck */
    .scifi-deck {
      width: 100%;
      max-width: 920px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 8px 0 18px;
      perspective: 1100px;
    }
    .holo-stage {
      position: relative;
      width: 100%;
      max-width: 560px;
      height: 220px;
      border-radius: 22px;
      background:
        radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.22), rgba(6, 182, 212, 0.08) 46%, transparent 74%),
        linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-input) 100%);
      border: 1px solid var(--border-strong);
      box-shadow: 0 20px 50px -24px rgba(16, 185, 129, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: grab;
      touch-action: pan-y;
    }
    .holo-stage:active { cursor: grabbing; }
    .holo-stage canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    .holo-hud-top {
      position: absolute;
      top: 10px;
      left: 14px;
      right: 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--accent-hover);
      letter-spacing: 0.06em;
      pointer-events: none;
    }
    .holo-hud-bottom {
      position: absolute;
      bottom: 10px;
      left: 14px;
      right: 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: var(--text-secondary);
      pointer-events: none;
    }
    .holo-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(7, 16, 14, 0.72);
      border: 1px solid rgba(16, 185, 129, 0.35);
      color: var(--accent-hover);
      font-weight: 700;
      font-size: 10px;
      direction: ltr;
      unicode-bidi: isolate;
      white-space: nowrap;
      backdrop-filter: blur(8px);
    }
    .quota-trigger { white-space: nowrap; flex-shrink: 0; }
    [data-theme="light"] .holo-pill {
      background: rgba(255, 255, 255, 0.85);
      color: var(--accent);
    }
    .deck-heading {
      text-align: center;
      max-width: 680px;
    }
    .deck-heading h2 {
      font-size: 22px;
      font-weight: 800;
      margin-bottom: 6px;
      letter-spacing: -0.01em;
    }
    .deck-heading p {
      font-size: 13.5px;
      color: var(--text-secondary);
      line-height: 1.65;
    }
    .deck-grid-3d {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }
    .deck-btn-3d {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
      min-height: 92px;
      padding: 13px 13px;
      border-radius: 15px;
      text-align: right;
      background: linear-gradient(155deg, var(--bg-surface) 0%, var(--bg-elevated) 100%);
      border: 1px solid var(--border-subtle);
      box-shadow: 0 10px 22px -14px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.05);
      transition: border-color 0.2s, box-shadow 0.22s, transform 0.16s ease;
      transform: perspective(760px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
    }
    .deck-btn-3d:hover {
      border-color: var(--accent);
      box-shadow: 0 16px 32px -14px rgba(16, 185, 129, 0.45), inset 0 0 18px rgba(16, 185, 129, 0.08);
    }
    .deck-btn-3d:active { transform: scale(0.985); }
    .deck-btn-head {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .deck-icon-wrap {
      width: 32px;
      height: 32px;
      border-radius: 9px;
      background: var(--accent-soft);
      color: var(--accent-hover);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .deck-btn-badge {
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--bg-input);
      color: var(--text-muted);
      border: 1px solid var(--border-subtle);
      direction: ltr;
      unicode-bidi: isolate;
      white-space: nowrap;
    }
    .deck-btn-title {
      font-size: 13.5px;
      font-weight: 800;
      color: var(--text-primary);
    }
    .deck-btn-desc {
      font-size: 11.5px;
      color: var(--text-secondary);
      line-height: 1.45;
    }
    .holo-mode-bar {
      position: absolute;
      bottom: 8px;
      left: 12px;
      display: inline-flex;
      gap: 4px;
      z-index: 4;
      pointer-events: auto;
    }
    .holo-mode-btn {
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 700;
      background: rgba(7, 16, 14, 0.78);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      backdrop-filter: blur(6px);
    }
    .holo-mode-btn.active {
      border-color: var(--accent);
      color: var(--accent-hover);
      background: rgba(16, 185, 129, 0.18);
    }
    [data-theme="light"] .holo-mode-btn { background: rgba(255, 255, 255, 0.88); }

    /* Auto-hide Install App buttons once installed as PWA / Standalone */
    @media (display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui), (display-mode: window-controls-overlay) {
      .pwa-install-trigger { display: none !important; }
    }
    body.pwa-installed .pwa-install-trigger { display: none !important; }

    /* Prominent New Chat button & Multi-Session Task Isolation UI */
    .new-chat-top-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 11px;
      border-radius: 9px;
      background: var(--accent);
      color: #03120e;
      font-size: 12px;
      font-weight: 800;
      border: 1px solid transparent;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .new-chat-top-btn:hover { opacity: 0.92; }
    .session-filter-tabs {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
      padding: 0 12px 8px;
    }
    .session-filter-btn {
      padding: 5px 6px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 700;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      text-align: center;
      white-space: nowrap;
    }
    .session-filter-btn.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent-hover);
    }
    .session-tabs-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 14px;
      border-bottom: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      overflow-x: auto;
      white-space: nowrap;
      scrollbar-width: none;
      flex-shrink: 0;
    }
    .session-tabs-bar::-webkit-scrollbar { display: none; }
    .session-tab-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 700;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      color: var(--text-secondary);
      max-width: 195px;
      flex-shrink: 0;
    }
    .session-tab-chip span.t-label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .session-tab-chip.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--text-primary);
    }
    .session-tab-chip.is-done {
      border-style: dashed;
      opacity: 0.85;
    }
    .session-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
      flex-shrink: 0;
    }
    .session-dot.done { background: #06b6d4; }
    .session-isolate-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      border: 1px solid rgba(16, 185, 129, 0.36);
      background: rgba(16, 185, 129, 0.12);
      color: var(--accent-hover);
      flex-shrink: 0;
    }

    /* Embedded Live Cloud Hosted App Card */
    .live-app-card {
      margin-top: 12px;
      border-radius: 14px;
      border: 1px solid var(--border-strong);
      background: var(--bg-surface);
      overflow: hidden;
      box-shadow: 0 12px 28px -16px rgba(0, 0, 0, 0.6);
    }
    .live-app-bar {
      padding: 9px 12px;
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
      gap: 7px;
      font-size: 12.5px;
      font-weight: 800;
      color: var(--text-primary);
    }
    .live-cloud-pill {
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.18);
      border: 1px solid var(--accent);
      color: var(--accent-hover);
      font-size: 10.5px;
      font-weight: 800;
      white-space: nowrap;
    }
    .live-app-frame {
      width: 100%;
      height: 280px;
      border: 0;
      background: #ffffff;
      display: block;
    }
    .live-app-actions {
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      background: var(--bg-surface);
      border-top: 1px solid var(--border-subtle);
    }

    .skills-cat-title {
      font-size: 12px;
      font-weight: 800;
      color: var(--accent-hover);
      margin: 8px 0 6px;
      padding-bottom: 4px;
      border-bottom: 1px solid var(--border-subtle);
    }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .skill-item-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: 10px 12px;
      border-radius: 11px;
      background: var(--bg-input);
      border: 1px solid var(--border-subtle);
      text-align: right;
      transition: border-color 0.16s, transform 0.14s;
    }
    .skill-item-btn:hover { border-color: var(--accent); transform: translateY(-2px); }
    .skill-cmd-tag {
      font-family: var(--font-mono);
      font-size: 11.5px;
      font-weight: 800;
      color: var(--accent-hover);
    }

    @media (max-width: 960px) {
      .holo-stage { height: 172px; border-radius: 18px; }
      .deck-heading h2 { font-size: 17.5px; }
      .deck-heading p { font-size: 12px; }
      .deck-grid-3d { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
      .deck-btn-3d { min-height: 82px; padding: 10px; border-radius: 13px; }
      .deck-btn-title { font-size: 12.5px; }
      .deck-btn-desc { font-size: 11px; }
      .skills-grid { grid-template-columns: 1fr; }
      .sidebar { position: fixed; top: 0; right: 0; bottom: 0; transform: translateX(100%); }
      .sidebar.open { transform: translateX(0); }
      .sidebar-scrim.open { display: block; }
      .mobile-menu-btn { display: inline-flex; }
      .desktop-only { display: none !important; }
      .mobile-only { display: inline-flex; }
      .topbar {
        padding: 0 10px;
        height: 52px;
        min-height: 52px;
        flex-wrap: nowrap;
        gap: 6px;
      }
      .topbar-right { gap: 6px; min-width: 0; }
      .topbar-left { gap: 5px; flex-shrink: 0; }
      .new-chat-top-btn { padding: 5px 9px; font-size: 11.5px; }
      .new-chat-top-btn .nc-label-full { display: none; }
      .view-switcher { padding: 2px; gap: 2px; }
      .view-tab { padding: 6px 10px; }
      .view-tab span { display: none; }
      .session-tabs-bar { padding: 4px 10px; }
      .persona-bar { padding: 6px 10px; gap: 5px; }
      .persona-chip { padding: 4px 10px; font-size: 11.5px; }
      .messages-scroll { padding: 12px 10px 8px; }
      .live-app-frame { height: 220px; }
      .welcome-box { padding: 14px 4px; }
      .welcome-box h2 { font-size: 19px; }
      .welcome-box p { font-size: 12.5px; margin-bottom: 14px; }
      .starter-grid { grid-template-columns: 1fr; gap: 8px; }
      .starter-card { padding: 11px 12px; }
      .composer-wrap { padding: 6px 10px 10px; }
      .composer-box { padding: 6px 8px; border-radius: 16px; }
      .composer-box textarea { font-size: 14px; max-height: 110px; }
      .composer-footer { display: none; }
      .analytics-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .artifact-drawer.open { position: fixed; inset: 0; width: 100%; min-width: 0; z-index: 200; }
      .studio-scroll { padding: 12px; }
      .studio-grid { grid-template-columns: 1fr; }
      .studio-stage { min-height: 280px; }
      .studio-canvas-wrap { min-height: 240px; }
      .arena-controls, .arena-columns { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

  <!-- MULTI-TENANT AUTH OVERLAY -->
  <div id="loginOverlay" class="login-overlay hidden">
    <div class="login-card">
      <div class="brand-mark">{I}</div>
      <h1>Free AI Gateway</h1>
      <p class="lead">نظام القيادة ثلاثي الأبعاد · v6.0 · استضافة تطبيقات حية · 14 مهارة · FLUX HD · أوفلاين</p>

      <div class="auth-tabs" id="authTabs">
        <button type="button" class="auth-tab active" data-auth-tab="login">دخول حساب</button>
        <button type="button" class="auth-tab" data-auth-tab="register" id="registerTabBtn">حساب جديد</button>
        <button type="button" class="auth-tab" data-auth-tab="owner">دخول المالك</button>
      </div>

      <form id="authForm" novalidate>
        <div id="authFieldsLogin">
          <div class="field-wrap">
            <label for="loginEmail">البريد الإلكتروني</label>
            <input id="loginEmail" name="email" class="field-input ltr" type="email" placeholder="name@example.com" autocomplete="username email" />
          </div>
          <div class="field-wrap">
            <label for="loginPassword">كلمة المرور أو مفتاح المالك</label>
            <div class="field-pass-wrap">
              <input id="loginPassword" name="password" class="field-input ltr" type="password" placeholder="••••••••" autocomplete="current-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="loginPassword" title="إظهار / إخفاء" aria-label="إظهار أو إخفاء كلمة المرور">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div id="authFieldsRegister" style="display:none;">
          <div class="field-wrap">
            <label for="regName">الاسم الكامل</label>
            <input id="regName" name="name" class="field-input" type="text" placeholder="مثال: ياسر عباس هارون" autocomplete="name" />
          </div>
          <div class="field-wrap">
            <label for="regEmail">البريد الإلكتروني</label>
            <input id="regEmail" name="reg_email" class="field-input ltr" type="email" placeholder="name@example.com" autocomplete="email" />
          </div>
          <div class="field-wrap">
            <label for="regPassword">كلمة المرور (8 أحرف على الأقل)</label>
            <div class="field-pass-wrap">
              <input id="regPassword" name="new_password" class="field-input ltr" type="password" placeholder="••••••••" autocomplete="new-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="regPassword" title="إظهار / إخفاء" aria-label="إظهار أو إخفاء كلمة المرور">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div id="authFieldsOwner" style="display:none;">
          <div class="field-wrap">
            <label for="ownerEmail">البريد الإلكتروني للمالك (يُحفظ تلقائياً)</label>
            <input id="ownerEmail" name="owner_email" class="field-input ltr" type="email" placeholder="yasser55h85@gmail.com" autocomplete="username email" />
          </div>
          <div class="field-wrap">
            <label for="ownerGatewayKey">مفتاح المالك الرئيسي (GATEWAY_KEY)</label>
            <div class="field-pass-wrap">
              <input id="ownerGatewayKey" name="owner_key" class="field-input ltr" type="password" placeholder="fag_owner_..." autocomplete="current-password" />
              <button type="button" class="pass-eye-btn" data-toggle-vis="ownerGatewayKey" title="إظهار / إخفاء المفتاح" aria-label="إظهار أو إخفاء المفتاح">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <div class="auth-hint">تسجيل دخول واحد ثابت يُحفظ على جهازك ويتجدد تلقائياً دون طلب الباسورد مجدداً حتى تضغط «خروج».</div>
          </div>
        </div>

        <div class="remember-row">
          <label class="remember-label">
            <input id="rememberLoginCheck" type="checkbox" checked />
            <span>حفظ البريد وتسجيل دخول دائم (حتى أطلب تسجيل الخروج)</span>
          </label>
        </div>

        <div id="turnstileBox" style="margin: 10px 0;"></div>

        <button type="submit" id="authSubmitBtn" class="btn-primary">دخول إلى الاستوديو</button>
        <div id="loginErr" class="login-err"></div>
      </form>

      <div style="margin-top:14px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
        <button id="loginInstallBtn" type="button" class="btn-ghost-sm accent pwa-install-trigger">تثبيت التطبيق</button>
        <a href="/presentation" target="_blank" rel="noopener" class="btn-ghost-sm" style="text-decoration:none;">العرض التقديمي</a>
        <button id="loginThemeBtn" type="button" class="btn-ghost-sm" title="تبديل الوضع الليلي / النهاري">نهاري</button>
      </div>

      <div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border-subtle); font-size:11.5px; color:var(--text-muted);">
        © 2026 Yasser Abbas Haroon — جميع الحقوق محفوظة
      </div>
    </div>
  </div>

  <!-- MAIN SHELL -->
  <div class="app-shell">
    <div id="sidebarScrim" class="sidebar-scrim"></div>

    <!-- SIDEBAR -->
    <aside id="sidebar" class="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-brand">
          <div class="sidebar-brand-left">
            <div class="brand-mini">{I}</div>
            <div style="min-width:0;">
              <div class="brand-title">Free AI Gateway</div>
              <div class="brand-sub">Yasser Abbas Haroon</div>
            </div>
          </div>
          <button id="installPwaBtn" class="btn-ghost-sm accent pwa-install-trigger" type="button" style="font-size:11px;" title="تثبيت على Windows / Android / iPhone">تثبيت</button>
        </div>

        <div class="user-pill">
          <span id="sidebarUserName" class="user-pill-name">جاري التحميل...</span>
          <span id="sidebarUserRole" class="role-tag">USER</span>
        </div>

        <button id="newProjectBtn" class="btn-primary" style="height:38px; font-size:13.5px;" type="button">+ محادثة / مهمة جديدة</button>
      </div>

      <div class="sidebar-section-label">
        <span>جلسات المهام المعزولة</span>
        <span id="projectCountLabel">0</span>
      </div>
      <div class="session-filter-tabs" id="sessionFilterTabs" role="tablist">
        <button type="button" class="session-filter-btn active" data-sess-filter="active" id="filterActiveBtn">الحالية (0)</button>
        <button type="button" class="session-filter-btn" data-sess-filter="done" id="filterDoneBtn">المنفّذة ✓ (0)</button>
        <button type="button" class="session-filter-btn" data-sess-filter="all" id="filterAllBtn">الكل</button>
      </div>
      <div class="search-projects-wrap">
        <input id="projectSearchInput" class="search-projects-input" type="search" placeholder="🔍 بحث في الجلسات والمهام..." />
      </div>
      <div id="projectsList" class="projects-list"></div>

      <div class="models-panel">
        <div class="sidebar-section-label">
          <span>MODELS · Live</span>
          <div class="mode-switch" role="group">
            <button id="modeAutoBtn" class="active" type="button">Auto</button>
            <button id="modeManualBtn" type="button">Manual</button>
          </div>
        </div>
        <div id="sidebarModelsList" class="models-list"></div>
      </div>

      <div class="sidebar-footer">
        <span id="utcDayLabel" style="font-family:var(--font-mono);">----</span>
        <div class="footer-actions">
          <a href="/presentation" target="_blank" rel="noopener" class="btn-ghost-sm" style="text-decoration:none;" title="فتح العرض التقديمي التفاعلي v6.0">العرض</a>
          <button id="sidebarBrainBtn" class="btn-ghost-sm" type="button" title="الذاكرة الذاتية وحزمة الأوفلاين">أوفلاين</button>
          <button id="openVaultBtn" class="btn-ghost-sm accent" type="button" title="مفاتيحي و BYOK">مفاتيحي</button>
          <button id="openAdminBtn" class="btn-ghost-sm" type="button" style="display:none;" title="لوحة المدير">المدير</button>
          <button id="logoutBtn" class="btn-ghost-sm" type="button">خروج</button>
        </div>
      </div>
    </aside>

    <!-- WORKSPACE -->
    <main class="workspace">
      <header class="topbar">
        <div class="topbar-right">
          <button id="mobileMenuBtn" class="mobile-menu-btn" type="button" aria-label="القائمة">☰</button>
          <div class="view-switcher" id="workspaceSwitcher" role="tablist">
            <button type="button" class="view-tab active" data-view="chat" title="المحادثة والوكلاء">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>المحادثة</span>
            </button>
            <button type="button" class="view-tab" data-view="imageStudio" title="استوديو الصور الاحترافي">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
              <span>استوديو الصور</span>
            </button>
            <button type="button" class="view-tab" data-view="arena" title="مقارنة نموذجين جنباً إلى جنب">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M3 12h18M5 5l14 14M19 5L5 19"/></svg>
              <span>ساحة المقارنة</span>
            </button>
          </div>
          <button id="openQuotaModalBtn" class="quota-trigger desktop-only" type="button">
            <span class="status-dot"></span>
            <span id="activeRoutingLabel">Auto · جاري التحميل...</span>
            <span id="topRemainingChip" class="quota-total-chip">--</span>
          </button>
        </div>
        <div class="topbar-left">
          <button id="topNewChatBtn" class="new-chat-top-btn" type="button" title="بدء محادثة وجلسة عمل جديدة معزولة">+ <span class="nc-label-full">محادثة </span>جديدة</button>
          <button id="openBrainBtn" class="net-badge" type="button" title="الذاكرة الذاتية وحزمة الأوفلاين">
            <span class="net-dot"></span>
            <span id="netStatusText">متصل · ذاكرة</span>
          </button>
          <button id="projectSysPromptBtn" class="btn-ghost-sm desktop-only" type="button" style="display:none;">شخصية الجلسة</button>
          <button id="exportProjectMdBtn" class="btn-ghost-sm desktop-only" type="button" style="display:none;">تصدير MD</button>
          <button id="topVaultBtn" class="btn-ghost-sm desktop-only" type="button">مفاتيحي</button>
          <button id="topApiBtn" class="btn-ghost-sm desktop-only" type="button">API</button>
          <button id="themeToggleBtn" class="btn-ghost-sm" type="button" title="تبديل الوضع الليلي / النهاري">☀️</button>
        </div>
      </header>

      <!-- VIEW 1: UNIFIED CHAT, VISION, WEB SEARCH, AGENTS & LIVE CLOUD HOST -->
      <div id="viewChat" class="workspace-view active">
        <div class="split-area" style="width:100%;">
          <section class="chat-pane" id="chatDropZone">
            <div class="drop-overlay">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <div>أفلت الصورة أو الملف هنا للتحليل الفوري (Vision / Document)</div>
            </div>

            <div id="sessionTabsBar" class="session-tabs-bar"></div>

            <div class="persona-bar" id="personaBar">
              <button type="button" class="persona-chip active" data-persona="general">المساعد الشامل</button>
              <button type="button" class="persona-chip" data-persona="architect">مهندس برمجيات</button>
              <button type="button" class="persona-chip" data-persona="researcher">باحث علمي</button>
              <button type="button" class="persona-chip" data-persona="designer">مدير إبداعي</button>
              <button type="button" class="persona-chip" data-persona="security">أمن سيبراني</button>
              <button type="button" class="persona-chip" data-persona="translator">مترجم محترف</button>
            </div>

            <div id="messagesScroll" class="messages-scroll">
              <div id="messagesContainer" class="messages-inner"></div>
            </div>

            <!-- COMPOSER -->
            <div class="composer-wrap">
              <div class="composer-inner">
                <div class="composer-toolbar">
                  <div class="mode-chips" id="taskModeChips" style="margin-bottom:0;">
                    <button type="button" class="mode-chip active" data-mode="auto">تلقائي</button>
                    <button type="button" class="mode-chip" data-mode="image">صورة HD</button>
                    <button type="button" class="mode-chip" data-mode="code">برمجة واستضافة</button>
                    <button type="button" class="mode-chip" data-mode="document">PDF</button>
                    <button type="button" class="mode-chip" data-mode="video">فيديو</button>
                  </div>
                  <div class="composer-toggles">
                    <button type="button" id="openSkillsToolbarBtn" class="toggle-pill" title="مركز الـ 14 مهارة الاحترافية (/SWOT /PLAN /DIAGRAM /SECURITY...)">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      <span>مهارات 14</span>
                    </button>
                    <button type="button" id="webSearchToggle" class="toggle-pill" title="بحث حي على الإنترنت مع استشهاد بالمصادر">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                      <span>ويب حي</span>
                    </button>
                    <button type="button" id="deepThinkingToggle" class="toggle-pill" title="تفعيل التحليل والاستدلال العميق (Deep Thinking)">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.54z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.54z"/></svg>
                      <span>تفكير</span>
                    </button>
                  </div>
                </div>

                <div id="inlineImageOpts" class="inline-img-opts">
                  <span style="color:var(--text-secondary); font-weight:700;">إعدادات الصورة:</span>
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
                    <option value="1:1">1:1 مربع</option>
                    <option value="16:9">16:9 عريض</option>
                    <option value="9:16">9:16 طولي</option>
                    <option value="4:3">4:3 قياسي</option>
                  </select>
                </div>

                <div class="attach-preview-row">
                  <div id="visionPreviewBar" class="attach-chip">
                    <img id="visionPreviewImg" src="" alt="صورة" />
                    <span id="visionPreviewLabel">صورة جاهزة للتحليل البصري (Vision)</span>
                    <button id="clearVisionBtn" type="button" class="btn-ghost-sm">✕</button>
                  </div>
                  <div id="filePreviewBar" class="attach-chip">
                    <span>ملف: <strong id="filePreviewName">file.txt</strong></span>
                    <button id="clearFileBtn" type="button" class="btn-ghost-sm">✕</button>
                  </div>
                </div>

                <div class="composer-box">
                  <input id="visionFileInput" type="file" accept="image/*" style="display:none;" />
                  <input id="docFileInput" type="file" accept=".txt,.md,.csv,.json,.js,.ts,.py,.html,.css,.sql,.xml,.pdf" style="display:none;" />
                  <button id="attachImageBtn" class="btn-tool" type="button" title="رفع أو التقاط صورة للتحليل البصري (Vision) — يدعم السحب واللصق Ctrl+V">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                  </button>
                  <button id="attachDocBtn" class="btn-tool" type="button" title="إرفاق ملف كود أو نص أو CSV أو PDF">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                  </button>
                  <textarea id="promptInput" rows="1" placeholder="اكتب طلبك، أو اطلب بناء تطبيق/موقع مستضاف حي، أو أرفق صورة..."></textarea>
                  <button id="micBtn" class="btn-tool" type="button" title="إملاء صوتي بالمايك">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                  </button>
                  <button id="sendBtn" class="btn-send" type="button" title="إرسال">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                  </button>
                </div>

                <div class="composer-footer">
                  <span>© 2026 Yasser Abbas Haroon · استضافة تطبيقات سحابية حية · Gemma 4 · Qwen 3.8 · GPT-OSS 120B · FLUX HD</span>
                  <span id="bindingStatusFoot">D1 · AI · R2</span>
                </div>
              </div>
            </div>
          </section>

          <!-- LIVE ARTIFACT & CLOUD HOSTED APP DRAWER -->
          <aside id="artifactDrawer" class="artifact-drawer">
            <div class="drawer-header">
              <div id="drawerTitle" class="drawer-title">معاينة التطبيق الحي</div>
              <div class="drawer-actions">
                <button id="publishHostedBtn" class="btn-ghost-sm accent" type="button" title="فتح أو توليد رابط استضافة سحابي حي مباشر">رابط حي</button>
                <button id="tabPreviewBtn" class="btn-ghost-sm" type="button">معاينة</button>
                <button id="tabCodeBtn" class="btn-ghost-sm" type="button">الكود</button>
                <button id="copyArtifactBtn" class="btn-ghost-sm" type="button">نسخ</button>
                <button id="downloadHtmlBtn" class="btn-ghost-sm" type="button">HTML</button>
                <button id="exportPdfBtn" class="btn-ghost-sm" type="button" style="background:var(--accent); color:#fff; border-color:transparent;">PDF</button>
                <button id="fullscreenDrawerBtn" class="btn-ghost-sm" type="button" title="ملء الشاشة">⛶</button>
                <button id="closeDrawerBtn" class="btn-ghost-sm" type="button">✕</button>
              </div>
            </div>
            <div id="drawerBody" class="drawer-body">
              <iframe id="artifactIframe" sandbox="allow-scripts allow-forms allow-modals"></iframe>
              <pre id="artifactCodePre" class="drawer-code"></pre>
            </div>
          </aside>
        </div>
      </div>

      <!-- VIEW 2: DEDICATED PRO IMAGE STUDIO -->
      <div id="viewImageStudio" class="workspace-view">
        <div class="studio-scroll">
          <div class="studio-grid">
            <div class="panel-box">
              <h3>استوديو الصور الاحترافي (FLUX &amp; Leonardo)</h3>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioImgPrompt">وصف الصورة (بالعربية أو الإنجليزية)</label>
                <textarea id="studioImgPrompt" rows="4" class="field-input" style="height:auto; padding:10px 12px; resize:vertical;" placeholder="مثال: أسد ذهبي ملكي وسط صحراء مضيئة وقت الغروب بتفاصيل سينمائية دقيقة..."></textarea>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioImgEngine">محرك التوليد</label>
                <select id="studioImgEngine" class="field-input" style="height:38px;">
                  <option value="auto">تلقائي ذكي (أفضل محرك للأبعاد)</option>
                  <option value="flux-1-schnell">FLUX.1 Schnell (12B — سريع وواقعي)</option>
                  <option value="leonardo-lucid">Leonardo Lucid Origin HD (جرافيك Full-HD)</option>
                  <option value="leonardo-phoenix">Leonardo Phoenix 1.0 (تفاصيل دقيقة)</option>
                </select>
              </div>
              <div>
                <div style="font-size:12px; color:var(--text-secondary); font-weight:600; margin-bottom:6px;">النمط الفني</div>
                <div class="chip-grid" id="studioStyleGrid">
                  <button type="button" class="opt-btn active" data-img-style="auto">تلقائي ذكي</button>
                  <button type="button" class="opt-btn" data-img-style="photo">واقعي سينمائي</button>
                  <button type="button" class="opt-btn" data-img-style="logo">شعار وهوية</button>
                  <button type="button" class="opt-btn" data-img-style="render3d">ثلاثي الأبعاد 3D</button>
                  <button type="button" class="opt-btn" data-img-style="arch">تصميم معماري</button>
                  <button type="button" class="opt-btn" data-img-style="art">لوحة فنية</button>
                </div>
              </div>
              <div>
                <div style="font-size:12px; color:var(--text-secondary); font-weight:600; margin-bottom:6px;">الأبعاد (Aspect Ratio)</div>
                <div class="ratio-grid" id="studioRatioGrid">
                  <button type="button" class="opt-btn active" data-img-ratio="1:1">1:1</button>
                  <button type="button" class="opt-btn" data-img-ratio="16:9">16:9</button>
                  <button type="button" class="opt-btn" data-img-ratio="9:16">9:16</button>
                  <button type="button" class="opt-btn" data-img-ratio="4:3">4:3</button>
                </div>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioOverlayText">نص عربي نقي فوق الصورة (اختياري — خط Cairo)</label>
                <div style="display:flex; gap:6px;">
                  <input id="studioOverlayText" class="field-input" style="height:36px;" placeholder="مثال: ياسر للذكاء الاصطناعي" />
                  <select id="studioOverlayPos" class="field-input" style="height:36px; width:100px;">
                    <option value="bottom">أسفل</option>
                    <option value="center">وسط</option>
                    <option value="top">أعلى</option>
                  </select>
                </div>
              </div>
              <div class="field-wrap" style="margin-bottom:0;">
                <label for="studioNegPrompt">عناصر مستبعدة (Negative Prompt — اختياري)</label>
                <input id="studioNegPrompt" class="field-input" style="height:36px;" placeholder="مثال: ضبابي، نص مشوّه، إضاءة ضعيفة" />
              </div>
              <button type="button" id="studioGenerateImgBtn" class="btn-primary">توليد الصورة عالية الدقة</button>
              <div id="studioImgErr" style="font-size:12.5px; color:var(--danger); min-height:18px;"></div>
            </div>

            <div style="display:flex; flex-direction:column; gap:16px;">
              <div class="studio-stage">
                <div class="studio-canvas-wrap" id="studioStageArea">
                  <div style="text-align:center; color:var(--text-muted); padding:24px;">
                    <div style="font-size:15px; font-weight:700; color:var(--text-secondary); margin-bottom:6px;">منصة العرض الفوري للصور</div>
                    <div style="font-size:12.5px;">اكتب وصفاً بالعربية أو الإنجليزية واختر المحرك والنمط لتوليد صورتك خلال ثوانٍ.</div>
                  </div>
                </div>
                <div class="media-controls" id="studioStageControls" style="display:none;">
                  <span id="studioStageMeta" class="meta-pill">FLUX.1 Schnell</span>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="studioSendToVisionBtn" class="btn-ghost-sm">إرسال للتحليل (Vision)</button>
                    <button type="button" id="studioDownloadBtn" class="btn-open-artifact">تحميل PNG</button>
                  </div>
                </div>
              </div>

              <div class="panel-box">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <h3>معرض صور الجلسة</h3>
                  <span id="studioGalleryCount" class="meta-pill">0 صورة</span>
                </div>
                <div id="studioGalleryGrid" class="gallery-grid">
                  <div style="font-size:12.5px; color:var(--text-muted);">ستظهر الصور المولّدة هنا للوصول السريع.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- VIEW 3: DUAL-MODEL BATTLE ARENA -->
      <div id="viewArena" class="workspace-view">
        <div class="studio-scroll">
          <div class="arena-wrap">
            <div class="panel-box">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div>
                  <h3>ساحة المقارنة الحية (Dual-Model Arena)</h3>
                  <p style="font-size:12.5px; color:var(--text-secondary);">اختبر نموذجين عالميين في نفس اللحظة على نفس السؤال أو الصورة وقارن الدقة والسرعة.</p>
                </div>
                <button type="button" id="arenaDeepToggle" class="toggle-pill">تفكير عميق</button>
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
              <textarea id="arenaPromptInput" rows="3" class="field-input" style="height:auto; padding:10px 12px; resize:vertical;" placeholder="اكتب تحدياً برمجياً أو علمياً أو تحليلياً لمقارنة النموذجين جنباً إلى جنب..."></textarea>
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
    </main>
  </div>

  <!-- LIVE QUOTA & MODELS MODAL -->
  <div id="quotaModal" class="modal-backdrop">
    <div class="modal-card">
      <div class="modal-head">
        <h3>النماذج والحصص والتحليلات · مباشر</h3>
        <div style="display:flex; gap:8px;">
          <button id="resetCooldownsBtn" class="btn-ghost-sm" type="button" style="display:none;">إعادة ضبط التهدئة</button>
          <button id="closeQuotaModalBtn" class="btn-ghost-sm" type="button">إغلاق</button>
        </div>
      </div>
      <div id="quotaModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- PERSONAL API KEYS & BYOK VAULT MODAL -->
  <div id="vaultModal" class="modal-backdrop">
    <div class="modal-card">
      <div class="modal-head">
        <h3>مفاتيحي الشخصية وخزنة BYOK المشفّرة (AES-256-GCM)</h3>
        <button id="closeVaultModalBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div id="vaultModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- ADMIN CONTROL PANEL MODAL -->
  <div id="adminModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:860px;">
      <div class="modal-head">
        <h3>لوحة تحكم المدير العام — Yasser Abbas Haroon</h3>
        <button id="closeAdminModalBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div id="adminModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- OPENAI API INTEGRATION MODAL -->
  <div id="apiModal" class="modal-backdrop">
    <div class="modal-card">
      <div class="modal-head">
        <h3>الربط عبر OpenAI-Compatible API</h3>
        <button id="closeApiModalBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div id="apiModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- SELF-LEARNING MEMORY & OFFLINE KNOWLEDGE HUB MODAL -->
  <div id="brainModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:720px;">
      <div class="modal-head">
        <h3>الذاكرة الذاتية وحزمة العمل أوفلاين (v5.0)</h3>
        <button id="closeBrainModalBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div id="brainModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- 14-SKILL COMMAND MATRIX MODAL -->
  <div id="skillsModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:780px;">
      <div class="modal-head">
        <h3>مركز المهارات الاحترافية (14 مهارة متخصصة)</h3>
        <button id="closeSkillsModalBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div id="skillsModalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- PROJECT SYSTEM PROMPT MODAL -->
  <div id="sysPromptModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:540px;">
      <div class="modal-head">
        <h3>تعليمات وشخصية المشروع (System Prompt)</h3>
        <button id="closeSysPromptBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div class="modal-body">
        <p style="font-size:13px; color:var(--text-secondary);">خصّص شخصية وتعليمات النموذج داخل هذا المشروع فقط.</p>
        <textarea id="sysPromptTextarea" rows="5" style="width:100%; padding:12px; border-radius:10px; background:var(--bg-input); border:1px solid var(--border-strong); font-size:14px;"></textarea>
        <button id="saveSysPromptBtn" type="button" class="btn-primary">حفظ في D1</button>
      </div>
    </div>
  </div>

  <!-- CROSS-PLATFORM INSTALL CENTER MODAL (Windows · Android · iPhone) -->
  <div id="installModal" class="modal-backdrop" style="z-index:960;">
    <div class="modal-card" style="max-width:600px;">
      <div class="modal-head">
        <h3>📲 تثبيت تطبيق Free AI Gateway على أجهزتك</h3>
        <button id="closeInstallModalBtn" class="btn-ghost-sm" type="button">إغلاق</button>
      </div>
      <div class="modal-body">
        <div id="installOsBadge" class="install-badge">تم التعرّف على جهازك تلقائياً</div>
        <div class="install-tabs" id="installTabs">
          <button type="button" class="install-tab active" data-install-os="windows">🖥️ Windows</button>
          <button type="button" class="install-tab" data-install-os="android">🤖 Android</button>
          <button type="button" class="install-tab" data-install-os="ios">🍎 iPhone / iPad</button>
        </div>
        <div id="installPanelBody" class="install-panel"></div>
        <div style="font-size:11.5px; color:var(--text-muted); border-top:1px solid var(--border-subtle); padding-top:10px; text-align:center;">
          يعمل كتطبيق مستقل بملء الشاشة بدون شريط متصفح · © 2026 Yasser Abbas Haroon
        </div>
      </div>
    </div>
  </div>

  <script>
    (function () {
      const TURNSTILE_SITE_KEY = '${safeSiteKey}';
      const ALLOW_PUBLIC_SIGNUP = ${signupFlag};

      const state = {
        user: null,
        todayUsage: null,
        hasByok: false,
        authTab: 'login',
        turnstileToken: '',
        turnstileWidgetId: null,
        workspaceView: 'chat',
        personaId: 'general',
        webSearch: false,
        deepThinking: false,
        studioStyle: 'auto',
        studioRatio: '1:1',
        studioGallery: [],
        studioActiveImage: null,
        arenaDeep: false,
        projects: [],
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
      const sidebarModelsList = $('sidebarModelsList');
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
          if (v) window.localStorage.setItem(k, v);
          else window.localStorage.removeItem(k);
        } catch {}
      }

      // ---------------- EMERALD PRECISION DARK / LIGHT THEME TOGGLE ----------------
      function readThemeCookie() {
        const m = document.cookie.match(/(?:^|; )fag_theme=(light|dark)/);
        return m ? m[1] : 'dark';
      }
      function applyTheme(theme) {
        const mode = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', mode);
        const meta = $('metaThemeColor');
        if (meta) meta.setAttribute('content', mode === 'light' ? '#f5f9f7' : '#07100e');
        const topBtn = $('themeToggleBtn');
        if (topBtn) topBtn.textContent = mode === 'light' ? '🌙' : '☀️';
        const loginBtn = $('loginThemeBtn');
        if (loginBtn) loginBtn.textContent = mode === 'light' ? '🌙 ليلي' : '☀️ نهاري';
        document.cookie = 'fag_theme=' + mode + '; Path=/; Max-Age=31536000; SameSite=Lax';
      }
      function toggleTheme() {
        const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(cur === 'light' ? 'dark' : 'light');
      }
      applyTheme(readThemeCookie());
      $('themeToggleBtn')?.addEventListener('click', toggleTheme);
      $('loginThemeBtn')?.addEventListener('click', toggleTheme);

      // ---------------- PWA REGISTRATION & AUTO-HIDE INSTALL WHEN INSTALLED ----------------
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
        if (installed) {
          $('installModal')?.classList.remove('open');
        }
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
        const osLabel = detected === 'ios' ? 'iPhone / iPad (iOS)' : detected === 'android' ? 'Android' : 'Windows / Desktop';
        $('installOsBadge').textContent = isStandaloneInstalled()
          ? '✅ التطبيق مثبّت ويعمل بوضع النافذة المستقلة'
          : 'جهازك الحالي: ' + osLabel;

        const body = $('installPanelBody');
        const hasNativePrompt = Boolean(state.deferredPwaPrompt);

        if (os === 'windows') {
          body.innerHTML =
            (hasNativePrompt
              ? '<button type="button" id="triggerNativeInstallBtn" class="btn-primary">⚡ تثبيت فوري كتطبيق Windows (بنقرة واحدة)</button>'
              : '') +
            '<a href="/install/windows.bat" download="Install-FreeAI-Gateway-Windows.bat" class="btn-primary" style="text-decoration:none; background:var(--bg-elevated); border:1px solid var(--accent); color:var(--accent-hover);">⬇️ تحميل مثبّت سطح المكتب لويندوز 10/11 (.bat)</a>' +
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div><strong>الطريقة الأسرع (مثبّت ويندوز المباشر):</strong> حمّل ملف <code>Install-FreeAI-Gateway-Windows.bat</code> وشغّله ليُنشئ تلقائياً أيقونة على سطح المكتب وفي قائمة ابدأ (Start Menu) ويفتح التطبيق بنافذة مستقلة تماماً.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div><strong>التثبيت من Edge أو Chrome:</strong> اضغط أيقونة التثبيت <strong>(⊕)</strong> في شريط العنوان أعلى المتصفح، ثم اختر <strong>تثبيت (Install)</strong>.</div></div>' +
              '<div class="install-step"><span class="install-step-num">3</span><div>يختفي زر التثبيت تلقائياً بمجرد تشغيل التطبيق المثبّت.</div></div>' +
            '</div>';
        } else if (os === 'android') {
          body.innerHTML =
            (hasNativePrompt
              ? '<button type="button" id="triggerNativeInstallBtn" class="btn-primary">⚡ تثبيت فوري كتطبيق Android (WebAPK)</button>'
              : '') +
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>افتح رابط التطبيق باستخدام متصفح <strong>Google Chrome</strong> أو <strong>Samsung Internet</strong>.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>اضغط على قائمة المتصفح <strong>(⋮)</strong> أعلى الشاشة، ثم اختر <strong>«تثبيت التطبيق» (Install app)</strong> أو <strong>«إضافة إلى الشاشة الرئيسية»</strong>.</div></div>' +
              '<div class="install-step"><span class="install-step-num">3</span><div>سيظهر التطبيق بأيقونته عالية الدقة ضمن التطبيقات ويختفي زر التثبيت داخل الواجهة تلقائياً.</div></div>' +
            '</div>';
        } else {
          body.innerHTML =
            '<div class="install-step-list">' +
              '<div class="install-step"><span class="install-step-num">1</span><div>افتح رابط التطبيق في متصفح <strong>Safari</strong> على iPhone أو iPad.</div></div>' +
              '<div class="install-step"><span class="install-step-num">2</span><div>اضغط على زر <strong>المشاركة (⬆️ Share)</strong> في الشريط السفلي لمتصفح Safari.</div></div>' +
              '<div class="install-step"><span class="install-step-num">3</span><div>مرّر للأسفل واختر <strong>«إضافة إلى الشاشة الرئيسية» (Add to Home Screen)</strong> ثم اضغط <strong>«إضافة» (Add)</strong>.</div></div>' +
              '<div class="install-step"><span class="install-step-num">✓</span><div>مجهّز بأيقونة <strong>Apple Touch Icon 180×180 PNG</strong> ووضع ملء الشاشة الأصلي.</div></div>' +
            '</div>';
        }

        const nativeBtn = $('triggerNativeInstallBtn');
        if (nativeBtn) {
          nativeBtn.addEventListener('click', async () => {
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
      }

      function openInstallModal() {
        if (isStandaloneInstalled()) {
          syncInstallButtonsVisibility();
          return;
        }
        renderInstallPanel(detectPlatformOs());
        $('installModal').classList.add('open');
      }

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        state.deferredPwaPrompt = e;
        if (readPref(PWA_INSTALLED_KEY) === '1' && !window.matchMedia('(display-mode: standalone)').matches) {
          writePref(PWA_INSTALLED_KEY, '');
          syncInstallButtonsVisibility();
        }
      });
      $('installPwaBtn')?.addEventListener('click', openInstallModal);
      $('loginInstallBtn')?.addEventListener('click', openInstallModal);
      $('closeInstallModalBtn').addEventListener('click', () => $('installModal').classList.remove('open'));
      $('installModal').addEventListener('click', (e) => { if (e.target.id === 'installModal') $('installModal').classList.remove('open'); });
      $('installTabs').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-install-os]');
        if (btn) renderInstallPanel(btn.getAttribute('data-install-os'));
      });

      // ---------------- CLOUDFLARE TURNSTILE (WHEN CONFIGURED) ----------------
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

      // ---------------- PERMANENT SESSION & API CLIENT ----------------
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

      if (!ALLOW_PUBLIC_SIGNUP) {
        $('registerTabBtn').style.display = 'none';
      }

      function hydrateSavedLoginPrefs() {
        const savedEmail = readPref(SAVED_EMAIL_KEY);
        if (savedEmail) {
          if ($('loginEmail') && !$('loginEmail').value) $('loginEmail').value = savedEmail;
          if ($('ownerEmail') && !$('ownerEmail').value) $('ownerEmail').value = savedEmail;
        }
        const savedTab = readPref(SAVED_TAB_KEY);
        if (savedTab === 'owner' || savedTab === 'login') {
          setAuthTab(savedTab);
        }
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
        authSubmitBtn.textContent = tab === 'register' ? 'إنشاء حساب جديد والدخول' : tab === 'owner' ? 'دخول المالك (Admin)' : 'دخول إلى الاستوديو';
      }

      $('authTabs').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-auth-tab]');
        if (btn) setAuthTab(btn.getAttribute('data-auth-tab'));
      });

      authForm.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('[data-toggle-vis]');
        if (!toggleBtn) return;
        const targetId = toggleBtn.getAttribute('data-toggle-vis');
        const input = $(targetId);
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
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
            loginErr.textContent = 'يرجى إدخال مفتاح المالك الرئيسي (GATEWAY_KEY).';
            return;
          }
          emailToRemember = ownerEmail;
          payload = {
            gatewayKey: ownerKey,
            email: ownerEmail || undefined,
            rememberMe,
          };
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
        resetTurnstileWidget();
        hydrateSavedLoginPrefs();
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
        const userEmailText = user.email && !user.email.endsWith('.local') ? ' · ' + user.email : '';
        $('sidebarUserName').textContent = (user.displayName || user.email) + userEmailText;
        $('sidebarUserName').title = user.email || user.displayName || '';
        $('sidebarUserRole').textContent = user.role === 'admin' ? 'ADMIN' : state.hasByok ? 'BYOK ∞' : 'USER';
        const isAdmin = user.role === 'admin';
        $('openAdminBtn').style.display = isAdmin ? 'inline-flex' : 'none';
        $('resetCooldownsBtn').style.display = isAdmin ? 'inline-flex' : 'none';
      }

      async function init() {
        syncInstallButtonsVisibility();
        hydrateSavedLoginPrefs();
        const qs = new URLSearchParams(window.location.search);
        const qsMode = qs.get('mode');
        if (qsMode && ['auto', 'code', 'document', 'image', 'video'].includes(qsMode)) {
          setTaskMode(qsMode);
        }
        const qsView = qs.get('view');
        if (qsView && ['chat', 'imageStudio', 'arena'].includes(qsView)) {
          switchWorkspace(qsView);
        }

        // Instant zero-password-flash boot from verified cached profile while /api/auth/me refreshes in background
        let cachedUser = null;
        try {
          const rawUser = readPref(CACHED_USER_KEY);
          if (rawUser) cachedUser = JSON.parse(rawUser);
        } catch {}

        if (cachedUser && cachedUser.id) {
          applyUserToHeaderUI(cachedUser);
          const local = readLocalHistoryBackup();
          if (Array.isArray(local.projects) && local.projects.length) {
            state.projects = local.projects;
          }
          renderProjectsList();
          renderSessionTabsBar();
          renderMessages();
          loginOverlay.classList.add('hidden');
        }

        try {
          const me = await apiFetch('/api/auth/me');
          if (me?.sessionRecoveryToken) {
            persistVerifiedSession(me, true);
          } else if (me?.user && cachedUser) {
            writePref(CACHED_USER_KEY, JSON.stringify(me.user));
          }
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

        await Promise.all([loadStatus(), loadProjects()]);
        renderSessionTabsBar();
        renderMessages();
      }

      async function loadStatus() {
        try {
          state.status = await apiFetch('/api/status');
          state.hasByok = Boolean(state.status.hasByok);
          state.todayUsage = state.status.userUsage || state.todayUsage;
          renderStatusUI();
        } catch (err) {
          console.error('Status error:', err);
        }
      }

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
        } catch (err) {
          const local = readLocalHistoryBackup();
          if (local.projects?.length) {
            state.projects = local.projects;
            renderProjectsList();
            renderSessionTabsBar();
          }
          console.error('Projects error:', err);
        }
      }

      function updateProjectToolbar() {
        const hasActive = Boolean(state.activeProjectId);
        $('projectSysPromptBtn').style.display = hasActive ? 'inline-flex' : 'none';
        $('exportProjectMdBtn').style.display = hasActive ? 'inline-flex' : 'none';
      }

      async function selectProject(projectId) {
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

      // ---------------- MULTI-SESSION TASK ISOLATION (ACTIVE vs DONE) ----------------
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
        if ($('filterActiveBtn')) $('filterActiveBtn').textContent = 'الحالية (' + activeCount + ')';
        if ($('filterDoneBtn')) $('filterDoneBtn').textContent = 'المنفّذة ✓ (' + doneCount + ')';
        if ($('filterAllBtn')) $('filterAllBtn').textContent = 'الكل (' + state.projects.length + ')';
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
        const activeSessions = state.projects.filter((p) => p.session_status !== 'done').slice(0, 8);
        const currentProj = state.activeProjectId ? state.projects.find((p) => p.id === state.activeProjectId) : null;
        if (currentProj && !activeSessions.some((p) => p.id === currentProj.id)) {
          activeSessions.unshift(currentProj);
        }

        let html =
          '<button type="button" class="session-tab-chip' + (!state.activeProjectId ? ' active' : '') + '" data-new-session="1" title="بدء جلسة جديدة مستقلة">' +
            '<span>+ جلسة جديدة</span>' +
          '</button>';

        if (currentProj) {
          const isDone = currentProj.session_status === 'done';
          html +=
            '<button type="button" class="session-isolate-btn" data-toggle-done="' + escapeAttr(currentProj.id) + '" title="عزل المهمة في قسم المنفّذة أو إعادتها للمهام الحالية">' +
              (isDone ? '↺ إعادة للمهام الحالية' : '✓ إنهاء وعزل كمهمة منفّذة') +
            '</button>';
        }

        for (const p of activeSessions) {
          const isCur = p.id === state.activeProjectId;
          const isDone = p.session_status === 'done';
          html +=
            '<button type="button" class="session-tab-chip' + (isCur ? ' active' : '') + (isDone ? ' is-done' : '') + '" data-select-session="' + escapeAttr(p.id) + '" title="' + escapeAttr(p.title) + '">' +
              '<span class="session-dot' + (isDone ? ' done' : '') + '"></span>' +
              '<span class="t-label">' + escapeHtml(p.title) + '</span>' +
            '</button>';
        }
        bar.innerHTML = html;
      }

      $('sessionTabsBar')?.addEventListener('click', async (e) => {
        if (e.target.closest('[data-new-session]')) {
          startNewIsolatedChat();
          return;
        }
        const doneId = e.target.closest('[data-toggle-done]')?.getAttribute('data-toggle-done');
        if (doneId) {
          await toggleSessionDoneStatus(doneId);
          return;
        }
        const selId = e.target.closest('[data-select-session]')?.getAttribute('data-select-session');
        if (selId) {
          await selectProject(selId);
        }
      });

      $('projectSearchInput').addEventListener('input', (e) => {
        state.projectSearchQuery = e.target.value.trim().toLowerCase();
        renderProjectsList();
      });

      function renderProjectsList() {
        syncSessionFilterButtons();
        const q = state.projectSearchQuery;
        let filtered = state.projects;
        if (state.sessionFilter === 'active') {
          filtered = filtered.filter((p) => p.session_status !== 'done');
        } else if (state.sessionFilter === 'done') {
          filtered = filtered.filter((p) => p.session_status === 'done');
        }
        if (q) {
          filtered = filtered.filter((p) => String(p.title || '').toLowerCase().includes(q));
        }
        $('projectCountLabel').textContent = String(filtered.length);
        if (filtered.length === 0) {
          const emptyMsg = q
            ? 'لا نتائج مطابقة.'
            : state.sessionFilter === 'done'
            ? 'لا توجد مهام منفّذة بعد. اضغط (✓) على أي جلسة لعزلها هنا.'
            : 'لا توجد جلسات حالية. اضغط «+ محادثة جديدة» للبدء.';
          projectsList.innerHTML = '<div style="padding:12px 10px; font-size:12px; color:var(--text-muted); text-align:center; line-height:1.6;">' + emptyMsg + '</div>';
          return;
        }
        projectsList.innerHTML = filtered.map((p) => {
          const active = p.id === state.activeProjectId ? ' active' : '';
          const isDone = p.session_status === 'done';
          return '<div class="project-item' + active + '" data-pid="' + escapeAttr(p.id) + '">' +
            '<span class="project-title" title="' + escapeAttr(p.title) + '">' + (isDone ? '✓ ' : '') + escapeHtml(p.title) + '</span>' +
            '<div class="project-actions">' +
              '<button type="button" class="icon-mini-btn" data-mark-status="' + escapeAttr(p.id) + '" title="' + (isDone ? 'إعادة للمهام الحالية' : 'نقل للمهام المنفّذة') + '">' + (isDone ? '↺' : '✓') + '</button>' +
              '<button type="button" class="icon-mini-btn" data-rename="' + escapeAttr(p.id) + '" title="تعديل الاسم">✎</button>' +
              '<button type="button" class="icon-mini-btn danger" data-delete="' + escapeAttr(p.id) + '" title="حذف الجلسة">🗑</button>' +
            '</div>' +
          '</div>';
        }).join('');
      }

      projectsList.addEventListener('click', async (e) => {
        const statusId = e.target.closest('[data-mark-status]')?.getAttribute('data-mark-status');
        if (statusId) {
          e.stopPropagation();
          await toggleSessionDoneStatus(statusId);
          return;
        }
        const renameId = e.target.closest('[data-rename]')?.getAttribute('data-rename');
        if (renameId) {
          e.stopPropagation();
          const proj = state.projects.find((p) => p.id === renameId);
          const nextTitle = prompt('الاسم الجديد للجلسة:', proj?.title || '');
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
          if (!confirm('حذف الجلسة وجميع رسائلها؟')) return;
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
        const blob = new Blob([await res.text()], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'session-' + state.activeProjectId.slice(0, 8) + '.md';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      });

      // ---------------- v3.0 WORKSPACE SWITCHER, PERSONAS & FRONTIER TOGGLES ----------------
      function switchWorkspace(view) {
        state.workspaceView = view;
        document.querySelectorAll('#workspaceSwitcher .view-tab').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-view') === view);
        });
        $('viewChat').classList.toggle('active', view === 'chat');
        $('viewImageStudio').classList.toggle('active', view === 'imageStudio');
        $('viewArena').classList.toggle('active', view === 'arena');
      }
      $('workspaceSwitcher').addEventListener('click', (e) => {
        const tab = e.target.closest('[data-view]');
        if (tab) switchWorkspace(tab.getAttribute('data-view'));
      });

      $('personaBar').addEventListener('click', (e) => {
        const chip = e.target.closest('[data-persona]');
        if (!chip) return;
        state.personaId = chip.getAttribute('data-persona') || 'general';
        document.querySelectorAll('#personaBar .persona-chip').forEach((c) => {
          c.classList.toggle('active', c.getAttribute('data-persona') === state.personaId);
        });
      });

      $('webSearchToggle').addEventListener('click', () => {
        state.webSearch = !state.webSearch;
        $('webSearchToggle').classList.toggle('active', state.webSearch);
      });

      $('deepThinkingToggle').addEventListener('click', () => {
        state.deepThinking = !state.deepThinking;
        $('deepThinkingToggle').classList.toggle('active', state.deepThinking);
      });

      // ---------------- VISION (PICKER + DRAG/DROP + PASTE) & DOCUMENT ATTACHMENTS ----------------
      function setPendingVisionDataUrl(dataUrl, label) {
        state.pendingImageDataUrl = dataUrl;
        $('visionPreviewImg').src = dataUrl;
        $('visionPreviewLabel').textContent = label || 'صورة جاهزة للتحليل البصري (Vision)';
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
              c.width = w;
              c.height = h;
              c.getContext('2d').drawImage(img, 0, 0, w, h);
              const compressed = c.toDataURL('image/jpeg', 0.85);
              setPendingVisionDataUrl(compressed, 'صورة Vision (' + w + '×' + h + ')');
            } catch {
              if (/^data:image\\/(jpeg|jpg|png|webp);base64,/i.test(rawUrl)) {
                setPendingVisionDataUrl(rawUrl, 'صورة جاهزة للتحليل البصري (Vision)');
              } else {
                alert('يرجى اختيار صورة بصيغة JPG أو PNG أو WebP.');
              }
            }
          };
          img.onerror = () => {
            if (/^data:image\\/(jpeg|jpg|png|webp);base64,/i.test(rawUrl)) {
              setPendingVisionDataUrl(rawUrl, 'صورة جاهزة للتحليل البصري (Vision)');
            } else {
              alert('تعذر قراءة هذه الصورة؛ جرب حفظها بصيغة JPG أو PNG.');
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
            if (!content) content = '[ملف PDF ممسوح ضوئياً — التقط لقطة شاشة وأرفقها كصورة Vision لقراءتها بدقة]';
          } else {
            content = await file.text();
          }
          state.pendingFile = { name: file.name, content: content.slice(0, 22000) };
          $('filePreviewName').textContent = file.name + ' (' + Math.ceil(content.length / 1024) + ' KB)';
          $('filePreviewBar').classList.add('visible');
        } catch {
          alert('تعذر قراءة الملف المحدد.');
        }
      }

      $('attachImageBtn').addEventListener('click', () => $('visionFileInput').click());
      $('clearVisionBtn').addEventListener('click', () => {
        state.pendingImageDataUrl = null;
        $('visionFileInput').value = '';
        $('visionPreviewBar').classList.remove('visible');
      });
      $('visionFileInput').addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) attachVisionImageFile(file);
      });

      $('attachDocBtn').addEventListener('click', () => $('docFileInput').click());
      $('clearFileBtn').addEventListener('click', () => {
        state.pendingFile = null;
        $('docFileInput').value = '';
        $('filePreviewBar').classList.remove('visible');
      });
      $('docFileInput').addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) attachDocumentFile(file);
      });

      // Drag & drop + Ctrl+V screenshot paste onto chat workspace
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

      // ---------------- DEDICATED PRO IMAGE STUDIO CONTROLLER ----------------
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
        const stage = $('studioStageArea');
        stage.innerHTML =
          '<canvas id="studioOverlayCanvas" style="display:none;"></canvas>' +
          '<img id="studioRawImg" src="' + escapeAttr(item.imageUrl) + '" alt="Generated art" crossorigin="anonymous" />';
        $('studioStageControls').style.display = 'flex';
        $('studioStageMeta').textContent = (item.modelLabel || 'Image AI') + ' · ' + (item.aspectRatio || '1:1') + (item.latencyMs ? ' · ' + (item.latencyMs / 1000).toFixed(1) + 's' : '');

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
          const grad = ctx.createLinearGradient(0, yBand, 0, yBand + bandH);
          grad.addColorStop(0, 'rgba(6,10,18,0.08)'); grad.addColorStop(0.5, 'rgba(6,10,18,0.72)'); grad.addColorStop(1, 'rgba(6,10,18,0.86)');
          ctx.fillStyle = grad; ctx.fillRect(0, yBand, w, bandH);
          ctx.font = '800 ' + Math.max(28, Math.round(w * 0.072)) + 'px Cairo, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
          ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 14; ctx.fillStyle = '#ffffff';
          ctx.fillText(txt, w / 2, yText, w * 0.88);
          rawImg.style.display = 'none'; canvas.style.display = 'block';
        };
        if (rawImg.complete && rawImg.naturalWidth > 0) redrawStudio();
        else rawImg.addEventListener('load', redrawStudio, { once: true });
        $('studioOverlayText').oninput = redrawStudio;
        $('studioOverlayPos').onchange = redrawStudio;
      }

      function renderStudioGallery() {
        $('studioGalleryCount').textContent = state.studioGallery.length + ' صورة';
        if (!state.studioGallery.length) return;
        $('studioGalleryGrid').innerHTML = state.studioGallery.map((g, i) =>
          '<div class="gallery-thumb" data-gal-idx="' + i + '" title="' + escapeAttr(g.modelLabel || '') + '">' +
            '<img src="' + escapeAttr(g.imageUrl) + '" alt="Gallery" />' +
          '</div>'
        ).join('');
      }
      $('studioGalleryGrid').addEventListener('click', (e) => {
        const el = e.target.closest('[data-gal-idx]');
        if (el) {
          const item = state.studioGallery[Number(el.getAttribute('data-gal-idx'))];
          if (item) renderStudioStage(item);
        }
      });

      $('studioGenerateImgBtn').addEventListener('click', async () => {
        const prompt = $('studioImgPrompt').value.trim();
        if (!prompt) { $('studioImgErr').textContent = 'اكتب وصفاً للصورة أولاً.'; return; }
        $('studioImgErr').textContent = '';
        const btn = $('studioGenerateImgBtn');
        btn.disabled = true;
        btn.textContent = 'جاري توليد الصورة...';
        $('studioStageArea').innerHTML = '<div style="text-align:center; color:var(--accent-hover); font-weight:700; padding:32px;">جاري المعالجة والرسم عبر محركات Cloudflare AI...</div>';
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
          if (res.overlayText && !$('studioOverlayText').value.trim()) {
            $('studioOverlayText').value = res.overlayText;
          }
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
        a.download = 'studio-yasser-' + Date.now() + '.png';
        a.href = (txt && canvas && canvas.width > 0) ? canvas.toDataURL('image/png') : (img?.src || '');
        a.click();
      });

      $('studioSendToVisionBtn').addEventListener('click', () => {
        const img = $('studioRawImg');
        if (!img?.src) return;
        if (img.src.startsWith('data:image/')) {
          setPendingVisionDataUrl(img.src, 'صورة من الاستوديو للتحليل (Vision)');
        } else {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth || 512; c.height = img.naturalHeight || 512;
          c.getContext('2d').drawImage(img, 0, 0);
          setPendingVisionDataUrl(c.toDataURL('image/jpeg', 0.88), 'صورة من الاستوديو للتحليل (Vision)');
        }
        switchWorkspace('chat');
        promptInput.focus();
      });

      // ---------------- DUAL-MODEL BATTLE ARENA CONTROLLER ----------------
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
            const think = side.reasoning ? '<details class="think-box"><summary>مسار التفكير</summary><pre>' + escapeHtml(side.reasoning) + '</pre></details>' : '';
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

      // ---------------- MODELS & QUOTA STATUS ----------------
      function renderStatusUI() {
        const st = state.status;
        if (!st) return;

        $('utcDayLabel').textContent = st.utcDay;
        $('bindingStatusFoot').textContent = 'D1 ' + (st.bindings.db ? '✓' : '○') + ' · AI ' + (st.bindings.ai ? '✓' : '○') + ' · R2 ' + (st.bindings.media ? '✓' : '○');

        const activeText = state.routingMode === 'auto'
          ? 'Auto · ' + st.readyCount + ' نموذج جاهز' + (state.hasByok ? ' (BYOK)' : '')
          : 'Manual · ' + (st.models.find((m) => m.id === state.selectedModel)?.label || state.selectedModel);
        $('activeRoutingLabel').textContent = activeText;

        if (state.user?.role === 'admin' || state.hasByok) {
          $('topRemainingChip').textContent = st.totalRemaining.toLocaleString('en-US') + ' متبقٍ اليوم';
        } else {
          const used = st.userUsage?.textCount || 0;
          const lim = state.user?.dailyTextLimit || 60;
          $('topRemainingChip').textContent = Math.max(0, lim - used) + ' / ' + lim + ' رسائلك اليوم';
        }

        $('modeAutoBtn').classList.toggle('active', state.routingMode === 'auto');
        $('modeManualBtn').classList.toggle('active', state.routingMode === 'manual');

        // Populate Dual-Model Arena selects once
        const selA = $('arenaModelA'), selB = $('arenaModelB');
        if (selA && selB && selA.options.length === 0) {
          const ready = st.models.filter((m) => m.configured);
          const list = ready.length >= 2 ? ready : st.models;
          const optsHtml = list.map((m) => '<option value="' + escapeAttr(m.id) + '">' + escapeHtml(m.label + ' (' + m.providerLabel + ')') + '</option>').join('');
          selA.innerHTML = optsHtml;
          selB.innerHTML = optsHtml;
          if (list.length >= 2) {
            selA.value = list[0].id;
            selB.value = list[1].id;
          }
        }

        sidebarModelsList.innerHTML = st.models.map((m) => {
          const isSel = state.routingMode === 'manual' && state.selectedModel === m.id;
          const dim = !m.configured || m.status === 'exhausted' ? ' dimmed' : '';
          const barClass = m.status === 'cooldown' || m.percentLeft < 25 ? ' warn' : m.status === 'exhausted' ? ' danger' : '';
          const rightText = !m.configured ? 'غير مفعّل' : m.status === 'cooldown' ? 'تهدئة' : m.remaining.toLocaleString('en-US') + ' left';
          const visTag = m.supportsVision ? ' · Vision' : '';
          return '<div class="model-row' + (isSel ? ' selected' : '') + dim + '" data-model-id="' + escapeAttr(m.id) + '">' +
            '<div class="model-row-top"><span class="model-name">' + escapeHtml(m.label) + '</span><span class="model-quota-num">' + escapeHtml(rightText) + '</span></div>' +
            '<div class="model-row-top" style="margin-top:2px;"><span class="model-provider-tag">' + escapeHtml(m.providerLabel + visTag) + '</span><span style="font-size:10px; color:var(--text-muted);">' + m.percentLeft + '%</span></div>' +
            '<div class="quota-bar"><div class="quota-bar-fill' + barClass + '" style="width:' + (m.configured ? m.percentLeft : 0) + '%"></div></div>' +
          '</div>';
        }).join('');

        if ($('quotaModal').classList.contains('open')) renderQuotaModal();
      }

      $('modeAutoBtn').addEventListener('click', () => { state.routingMode = 'auto'; state.selectedModel = 'auto'; renderStatusUI(); });
      $('modeManualBtn').addEventListener('click', () => {
        state.routingMode = 'manual';
        if (state.selectedModel === 'auto' && state.status?.models?.length) {
          state.selectedModel = (state.status.models.find((m) => m.configured) || state.status.models[0]).id;
        }
        renderStatusUI();
      });
      sidebarModelsList.addEventListener('click', (e) => {
        const row = e.target.closest('[data-model-id]');
        if (!row) return;
        state.routingMode = 'manual';
        state.selectedModel = row.getAttribute('data-model-id');
        renderStatusUI();
      });

      function renderQuotaModal() {
        const st = state.status;
        if (!st) return;
        const an = st.analytics || {};

        const textCards = st.models.map((m) => {
          const isManualSel = state.routingMode === 'manual' && state.selectedModel === m.id;
          const badgeLabel = m.status === 'ready' ? 'جاهز' : m.status === 'cooldown' ? 'تهدئة' : m.status === 'exhausted' ? 'استُنفد' : 'أضف المفتاح';
          const visionBadge = m.supportsVision ? ' <span class="model-provider-tag" style="color:var(--accent-hover);">👁 Vision</span>' : '';
          return '<div class="quota-card clickable' + (isManualSel ? ' active-manual' : '') + '" data-pick-model="' + escapeAttr(m.id) + '">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
              '<div><strong>' + escapeHtml(m.label) + '</strong> <span class="model-provider-tag">' + escapeHtml(m.providerLabel) + '</span>' + visionBadge + '</div>' +
              '<span class="badge-status ' + m.status + '">' + badgeLabel + '</span>' +
            '</div>' +
            '<div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary);">' +
              '<span>' + escapeHtml(m.notes || '') + '</span>' +
              '<span style="font-family:var(--font-mono);">' + m.remaining.toLocaleString('en-US') + ' / ' + m.dailyLimit.toLocaleString('en-US') + ' · RPM ' + (m.currentRpm || 0) + '/' + m.rpmLimit + '</span>' +
            '</div>' +
            '<div class="quota-bar"><div class="quota-bar-fill" style="width:' + (m.configured ? m.percentLeft : 0) + '%"></div></div>' +
          '</div>';
        }).join('');

        const mediaCards = (st.media || []).map((mm) =>
          '<div class="quota-card">' +
            '<div style="display:flex; justify-content:space-between; align-items:center;">' +
              '<div><strong>' + escapeHtml(mm.label) + '</strong> <span class="model-provider-tag">' + escapeHtml(mm.providerLabel) + '</span></div>' +
              '<span class="badge-status ' + (mm.configured ? 'ready' : 'unconfigured') + '">' + (mm.configured ? 'مفعّل' : 'غير مربوط') + '</span>' +
            '</div>' +
            '<div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary);">' +
              '<span>' + escapeHtml(mm.notes || '') + '</span>' +
              '<span style="font-family:var(--font-mono);">' + mm.remaining + ' / ' + mm.dailyLimit + '</span>' +
            '</div>' +
          '</div>'
        ).join('');

        $('quotaModalBody').innerHTML =
          '<div class="quota-summary-banner">' +
            '<div><div class="quota-big">' + st.totalRemaining.toLocaleString('en-US') + '</div><div style="font-size:12px; color:var(--text-secondary);">متبقٍ من السقف المفعّل اليوم (' + st.configuredDailyLimit.toLocaleString('en-US') + ')</div></div>' +
            '<div class="mode-switch"><button type="button" id="modalAutoBtn" class="' + (state.routingMode === 'auto' ? 'active' : '') + '">تلقائي Auto</button><button type="button" id="modalManualBtn" class="' + (state.routingMode === 'manual' ? 'active' : '') + '">يدوي Manual</button></div>' +
          '</div>' +
          '<div class="analytics-grid">' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalTokens || 0).toLocaleString('en-US') + '</div><div class="analytics-kpi-lbl">توكن اليوم</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">$' + Number(an.estimatedUsdSaved || 0).toFixed(3) + '</div><div class="analytics-kpi-lbl">توفير تقديري</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.cacheHits || 0) + '</div><div class="analytics-kpi-lbl">ردود الذاكرة الفورية</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + (an.avgLatencyMs ? an.avgLatencyMs + 'ms' : '—') + '</div><div class="analytics-kpi-lbl">متوسط السرعة</div></div>' +
          '</div>' +
          '<div style="display:flex; flex-direction:column; gap:8px;">' + textCards + '</div>' +
          '<div style="font-size:12px; font-weight:700; color:var(--text-muted);">نماذج الوسائط (FLUX · LTX-Video · Gemini TTS)</div>' +
          '<div style="display:flex; flex-direction:column; gap:8px;">' + mediaCards + '</div>';

        $('modalAutoBtn')?.addEventListener('click', () => { state.routingMode = 'auto'; state.selectedModel = 'auto'; renderStatusUI(); });
        $('modalManualBtn')?.addEventListener('click', () => { state.routingMode = 'manual'; renderStatusUI(); });
      }

      $('quotaModalBody').addEventListener('click', (e) => {
        const card = e.target.closest('[data-pick-model]');
        if (!card) return;
        state.routingMode = 'manual';
        state.selectedModel = card.getAttribute('data-pick-model');
        renderStatusUI();
      });
      $('openQuotaModalBtn').addEventListener('click', () => { $('quotaModal').classList.add('open'); loadStatus(); });
      $('closeQuotaModalBtn').addEventListener('click', () => $('quotaModal').classList.remove('open'));
      $('resetCooldownsBtn').addEventListener('click', async () => {
        await apiFetch('/api/cooldown/reset', { method: 'POST', body: '{}' });
        await loadStatus();
      });

      // ---------------- PERSONAL API KEYS & AES-GCM BYOK VAULT MODAL ----------------
      async function openVaultModal() {
        $('vaultModal').classList.add('open');
        $('vaultModalBody').innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-secondary);">جاري تحميل الخزنة المشفّرة...</div>';
        const [keysRes, byokRes] = await Promise.all([apiFetch('/api/user/keys'), apiFetch('/api/user/byok')]);
        const keys = keysRes.keys || [];
        const configuredMap = new Map((byokRes.configured || []).map((b) => [b.provider, b]));

        const providerMeta = [
          { id: 'google', label: 'Google AI Studio (GEMINI_KEY)', hint: '14,400 طلب/يوم + Gemini TTS' },
          { id: 'groq', label: 'Groq (GROQ_KEY)', hint: 'GPT-OSS 120B + Llama 3.3 بأقل من ثانية' },
          { id: 'nvidia', label: 'NVIDIA NIM (NVIDIA_KEY)', hint: 'Nemotron 3 Ultra 550B (40 RPM)' },
          { id: 'openrouter', label: 'OpenRouter (OPENROUTER_KEY)', hint: 'نماذج :free التلقائية' },
          { id: 'kilo', label: 'Kilo AI (KILO_KEY)', hint: 'مسار برمجة إضافي اختياري' },
          { id: 'huggingface', label: 'Hugging Face (HF_TOKEN)', hint: 'أولوية أعلى لـ LTX-Video' },
        ];

        const byokHtml = providerMeta.map((p) => {
          const cur = configuredMap.get(p.id);
          return '<div class="quota-card">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
              '<div><strong>' + escapeHtml(p.label) + '</strong><div style="font-size:11.5px; color:var(--text-muted);">' + escapeHtml(p.hint) + '</div></div>' +
              (cur ? '<span class="badge-status ready">' + escapeHtml(cur.keyHint) + '</span>' : '<span class="badge-status unconfigured">مشترك</span>') +
            '</div>' +
            '<div style="display:flex; gap:6px; margin-top:4px;">' +
              '<input type="password" class="field-input ltr" style="height:34px; font-size:12.5px;" id="byokIn-' + p.id + '" placeholder="الصق مفتاحك الخاص للتشفير بـ AES-256-GCM..." />' +
              '<button type="button" class="btn-ghost-sm accent" data-save-byok="' + p.id + '">حفظ</button>' +
              (cur ? '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-byok="' + p.id + '">حذف</button>' : '') +
            '</div>' +
          '</div>';
        }).join('');

        const apiKeysHtml = keys.length
          ? keys.map((k) =>
              '<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 10px; border-radius:8px; background:var(--bg-input); border:1px solid var(--border-subtle); font-size:12.5px;">' +
                '<div><strong>' + escapeHtml(k.name) + '</strong> <span style="font-family:var(--font-mono); color:var(--text-muted);">' + escapeHtml(k.keyPrefix) + '</span></div>' +
                '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-revoke-key="' + escapeAttr(k.id) + '">إلغاء</button>' +
              '</div>'
            ).join('')
          : '<div style="font-size:12.5px; color:var(--text-muted);">لم تنشئ مفاتيح OpenAI شخصية بعد.</div>';

        $('vaultModalBody').innerHTML =
          '<div class="quota-card">' +
            '<div style="font-weight:800; font-size:14px;">1) مفاتيح OpenAI الشخصية لحسابك (fag_sk_...)</div>' +
            '<p style="font-size:12.5px; color:var(--text-secondary);">استخدم هذه المفاتيح لربط حسابك مباشرةً بأي تطبيق يدعم OpenAI SDK مع عزل كامل لمشاريعك وحصتك.</p>' +
            '<div style="display:flex; gap:8px;">' +
              '<input id="newApiKeyName" class="field-input" style="height:36px;" placeholder="اسم المفتاح (مثلاً: Cursor أو Python App)" />' +
              '<button type="button" id="createPersonalKeyBtn" class="btn-open-artifact">توليد مفتاح</button>' +
            '</div>' +
            '<div id="newKeyRevealBox"></div>' +
            '<div style="display:flex; flex-direction:column; gap:6px; margin-top:6px;">' + apiKeysHtml + '</div>' +
          '</div>' +
          '<div style="font-weight:800; font-size:14px; margin-top:4px;">2) خزنة BYOK المشفّرة (افتح 26,000+ طلب/يوم لحسابك الشخصي)</div>' +
          '<p style="font-size:12.5px; color:var(--text-secondary);">تُشفّر مفاتيحك الخاصة بخوارزمية AES-256-GCM داخل D1 ولا تُعرض مجدداً أبداً، وتُستخدم حصراً لطلباتك متجاوزةً حدود الخطة المشتركة.</p>' +
          '<div style="display:flex; flex-direction:column; gap:8px;">' + byokHtml + '</div>';
      }

      $('vaultModalBody').addEventListener('click', async (e) => {
        if (e.target.id === 'createPersonalKeyBtn') {
          const name = $('newApiKeyName').value.trim() || 'مفتاح OpenAI شخصي';
          const res = await apiFetch('/api/user/keys', { method: 'POST', body: JSON.stringify({ name }) });
          await openVaultModal();
          $('newKeyRevealBox').innerHTML =
            '<div style="margin-top:8px; padding:10px 12px; border-radius:9px; background:var(--success-soft); border:1px solid rgba(16,185,129,0.4); direction:ltr; text-align:left; font-family:var(--font-mono); font-size:12px;">' +
              '<div style="color:var(--success); font-weight:700; margin-bottom:4px;">انسخ هذا المفتاح الآن (يظهر مرة واحدة فقط):</div>' +
              '<div style="word-break:break-all;">' + escapeHtml(res.key.rawKey) + '</div>' +
              '<button type="button" class="btn-ghost-sm" style="margin-top:6px;" data-copy-text="' + escapeAttr(res.key.rawKey) + '">نسخ المفتاح</button>' +
            '</div>';
          return;
        }
        const revokeId = e.target.closest('[data-revoke-key]')?.getAttribute('data-revoke-key');
        if (revokeId) {
          await apiFetch('/api/user/keys/' + encodeURIComponent(revokeId), { method: 'DELETE' });
          await openVaultModal();
          return;
        }
        const saveProv = e.target.closest('[data-save-byok]')?.getAttribute('data-save-byok');
        if (saveProv) {
          const val = ($('byokIn-' + saveProv)?.value || '').trim();
          if (!val) return;
          await apiFetch('/api/user/byok', { method: 'PUT', body: JSON.stringify({ provider: saveProv, apiKey: val }) });
          await Promise.all([openVaultModal(), loadStatus()]);
          return;
        }
        const delProv = e.target.closest('[data-del-byok]')?.getAttribute('data-del-byok');
        if (delProv) {
          await apiFetch('/api/user/byok/' + encodeURIComponent(delProv), { method: 'DELETE' });
          await Promise.all([openVaultModal(), loadStatus()]);
        }
      });

      $('openVaultBtn').addEventListener('click', openVaultModal);
      $('topVaultBtn').addEventListener('click', openVaultModal);
      $('closeVaultModalBtn').addEventListener('click', () => $('vaultModal').classList.remove('open'));

      // ---------------- ADMIN CONTROL PANEL MODAL ----------------
      async function openAdminModal() {
        $('adminModal').classList.add('open');
        $('adminModalBody').innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-secondary);">جاري تحميل بيانات المنصة...</div>';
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

        $('adminModalBody').innerHTML =
          '<div class="analytics-grid">' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalUsers || users.length) + '</div><div class="analytics-kpi-lbl">إجمالي المستخدمين</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.totalRequests || 0) + '</div><div class="analytics-kpi-lbl">طلبات اليوم</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">' + Number(an.cacheHits || 0) + '</div><div class="analytics-kpi-lbl">توفيرات الكاش</div></div>' +
            '<div class="analytics-kpi"><div class="analytics-kpi-val">$' + Number(an.estimatedUsdSaved || 0).toFixed(3) + '</div><div class="analytics-kpi-lbl">توفير تقديري</div></div>' +
          '</div>' +
          '<div style="overflow-x:auto;"><table class="admin-table"><thead><tr><th>المستخدم</th><th>الحالة / الدور</th><th>استهلاك اليوم</th><th>حد الرسائل</th><th>إجراءات</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      }

      $('adminModalBody').addEventListener('click', async (e) => {
        const saveUid = e.target.closest('[data-adm-save]')?.getAttribute('data-adm-save');
        if (saveUid) {
          const lim = Number($('admText-' + saveUid)?.value || 60);
          await apiFetch('/api/admin/users/' + encodeURIComponent(saveUid), {
            method: 'PATCH',
            body: JSON.stringify({ dailyTextLimit: lim }),
          });
          await openAdminModal();
          return;
        }
        const toggleBtn = e.target.closest('[data-adm-toggle]');
        if (toggleBtn) {
          const uid = toggleBtn.getAttribute('data-adm-toggle');
          const nextStatus = toggleBtn.getAttribute('data-next-status');
          await apiFetch('/api/admin/users/' + encodeURIComponent(uid), {
            method: 'PATCH',
            body: JSON.stringify({ status: nextStatus }),
          });
          await openAdminModal();
        }
      });

      $('openAdminBtn').addEventListener('click', openAdminModal);
      $('closeAdminModalBtn').addEventListener('click', () => $('adminModal').classList.remove('open'));

      // ---------------- OPENAI API INTEGRATION MODAL ----------------
      function openApiModal() {
        const baseUrl = window.location.origin + '/v1';
        const nl = String.fromCharCode(10);
        const sq = String.fromCharCode(39);
        const bs = String.fromCharCode(92);
        const pySnippet = [
          'from openai import OpenAI',
          '',
          'client = OpenAI(',
          '    base_url="' + baseUrl + '",',
          '    api_key="fag_sk_YOUR_PERSONAL_KEY",  # أنشئه من نافذة «مفاتيحي و BYOK»',
          ')',
          '',
          '# 1) محادثة ببث حي حقيقي (True Streaming + Failover)',
          'stream = client.chat.completions.create(',
          '    model="auto", stream=True,',
          '    messages=[{"role": "user", "content": "اشرح الحوسبة السحابية"}]',
          ')',
          'for chunk in stream:',
          '    print(chunk.choices[0].delta.content or "", end="")',
          '',
          '# 2) صور FLUX + صوت عربي Gemini TTS',
          'img = client.images.generate(model="flux-1-schnell", prompt="Arabian coffee pot at sunset")',
          'aud = client.audio.speech.create(model="gemini-tts", voice="Aoede", input="مرحباً بك")',
        ].join(nl);

        const curlSnippet = [
          'curl -X POST "' + baseUrl + '/chat/completions" ' + bs,
          '  -H "Authorization: Bearer fag_sk_YOUR_PERSONAL_KEY" ' + bs,
          '  -H "Content-Type: application/json" ' + bs,
          '  -d ' + sq + '{"model":"auto","stream":true,"messages":[{"role":"user","content":"مرحباً"}]}' + sq,
        ].join(nl);

        $('apiModalBody').innerHTML =
          '<p style="font-size:13px; color:var(--text-secondary);">كل مستخدم يحصل على مفاتيح OpenAI شخصية معزولة (<code>fag_sk_...</code>) تدعم البث المباشر <code>stream=True</code> والصور والصوت.</p>' +
          '<div class="quota-card" style="direction:ltr; text-align:left; font-family:var(--font-mono); font-size:12.5px;">' +
            '<div><strong>Base URL:</strong> ' + escapeHtml(baseUrl) + '</div>' +
            '<div><strong>Endpoints:</strong> /v1/chat/completions · /v1/models · /v1/images/generations · /v1/audio/speech</div>' +
            '<div><strong>Copyright:</strong> © 2026 Yasser Abbas Haroon</div>' +
          '</div>' +
          '<div class="code-block-wrap"><div class="code-block-head"><span>Python (OpenAI SDK)</span><button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(pySnippet) + '">نسخ</button></div><pre><code>' + escapeHtml(pySnippet) + '</code></pre></div>' +
          '<div class="code-block-wrap"><div class="code-block-head"><span>cURL</span><button type="button" class="btn-ghost-sm" data-copy-text="' + escapeAttr(curlSnippet) + '">نسخ</button></div><pre><code>' + escapeHtml(curlSnippet) + '</code></pre></div>';
        $('apiModal').classList.add('open');
      }

      $('topApiBtn').addEventListener('click', openApiModal);
      $('closeApiModalBtn').addEventListener('click', () => $('apiModal').classList.remove('open'));
      document.addEventListener('keydown', (e) => {
        if (e.altKey && (e.key === 'n' || e.key === 'N')) {
          e.preventDefault();
          startNewIsolatedChat();
        }
      });

      // ---------------- v4.0 SELF-LEARNING MEMORY & OFFLINE KNOWLEDGE ENGINE ----------------
      const MEMORY_STORAGE_KEY = 'fag_self_memory_v4';
      const OFFLINE_PACK_KEY = 'fag_offline_pack_v4';
      const FEEDBACK_STATS_KEY = 'fag_feedback_stats_v4';

      function getUserMemoryList() {
        try {
          const arr = JSON.parse(window.localStorage.getItem(MEMORY_STORAGE_KEY) || '[]');
          return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string' && x.trim()) : [];
        } catch {
          return [];
        }
      }
      function saveUserMemoryList(list) {
        try {
          window.localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
        } catch {}
      }
      function addUserMemoryRule(rule) {
        const clean = String(rule || '').trim().slice(0, 200);
        if (!clean) return;
        const cur = getUserMemoryList();
        if (!cur.includes(clean)) {
          cur.unshift(clean);
          saveUserMemoryList(cur);
        }
      }
      function getFeedbackStats() {
        try {
          return JSON.parse(window.localStorage.getItem(FEEDBACK_STATS_KEY) || '{"up":0,"down":0}');
        } catch {
          return { up: 0, down: 0 };
        }
      }
      function recordFeedbackStat(kind) {
        const st = getFeedbackStats();
        if (kind === 'up') st.up = (st.up || 0) + 1;
        else st.down = (st.down || 0) + 1;
        try { window.localStorage.setItem(FEEDBACK_STATS_KEY, JSON.stringify(st)); } catch {}
      }

      function getStoredOfflinePack() {
        try {
          const raw = window.localStorage.getItem(OFFLINE_PACK_KEY);
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      }
      async function syncOfflinePack(silent = false) {
        try {
          const res = await fetch('/api/offline-pack', { credentials: 'same-origin' });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const pack = await res.json();
          window.localStorage.setItem(OFFLINE_PACK_KEY, JSON.stringify({ ...pack, cachedAt: Date.now() }));
          if (!silent) renderBrainModal();
          return pack;
        } catch (err) {
          if (!silent) alert('تعذر تحديث حزمة الأوفلاين حالياً (تحقق من الاتصال بالإنترنت).');
          return getStoredOfflinePack();
        }
      }

      function updateNetworkBadge() {
        const badge = $('openBrainBtn');
        const txt = $('netStatusText');
        if (!badge || !txt) return;
        const online = navigator.onLine !== false;
        badge.classList.toggle('offline', !online);
        const memCount = getUserMemoryList().length;
        txt.textContent = online ? (memCount ? 'متصل · ' + memCount : 'متصل · ذاكرة') : 'أوفلاين · محلي';
      }
      window.addEventListener('online', () => { updateNetworkBadge(); syncOfflinePack(true); });
      window.addEventListener('offline', updateNetworkBadge);
      updateNetworkBadge();

      // Safe recursive-descent arithmetic parser for Offline Mode (zero eval!)
      function tryOfflineMath(input) {
        const clean = String(input || '')
          .replace(/[×x]/gi, '*')
          .replace(/[÷]/g, '/')
          .replace(/[^0-9+\\-*/().%\\s]/g, ' ')
          .trim();
        if (!clean || !/[0-9]/.test(clean) || !/[+\\-*/%]/.test(clean)) return null;
        const expr = clean.replace(/\\s+/g, '');
        if (!/^[0-9+\\-*/().%]+$/.test(expr) || expr.length > 80) return null;
        let pos = 0;
        const parseExpr = () => {
          let val = parseTerm();
          while (pos < expr.length && (expr[pos] === '+' || expr[pos] === '-')) {
            const op = expr[pos++];
            const right = parseTerm();
            val = op === '+' ? val + right : val - right;
          }
          return val;
        };
        const parseTerm = () => {
          let val = parseFactor();
          while (pos < expr.length && (expr[pos] === '*' || expr[pos] === '/' || expr[pos] === '%')) {
            const op = expr[pos++];
            const right = parseFactor();
            val = op === '*' ? val * right : op === '/' ? val / right : val % right;
          }
          return val;
        };
        const parseFactor = () => {
          if (expr[pos] === '+') { pos++; return parseFactor(); }
          if (expr[pos] === '-') { pos++; return -parseFactor(); }
          if (expr[pos] === '(') {
            pos++;
            const val = parseExpr();
            if (expr[pos] === ')') pos++;
            return val;
          }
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
        } catch {
          return null;
        }
      }

      function normalizeSearchTokens(text) {
        return String(text || '')
          .toLowerCase()
          .replace(/[أإآ]/g, 'ا')
          .replace(/ة/g, 'ه')
          .replace(/ى/g, 'ي')
          .replace(/[^a-z0-9\\u0600-\\u06FF\\s]/g, ' ')
          .split(/\\s+/)
          .filter((t) => t.length >= 2);
      }

      function answerOfflineLocally(query) {
        const mathHit = tryOfflineMath(query);
        if (mathHit) {
          return '### نتيجة الحساب المحلي (وضع الأوفلاين)\\n\\n**المعادلة:** \`' + mathHit.expr + '\`\\n\\n**الناتج الدقيق:** \`' + mathHit.result + '\`';
        }
        const qTokens = normalizeSearchTokens(query);
        const pack = getStoredOfflinePack();
        const entries = (pack && Array.isArray(pack.entries)) ? pack.entries : [];
        const localBackup = readLocalHistoryBackup();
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

        // Also search user's locally saved past conversations
        const byProj = localBackup.messagesByProject || {};
        Object.keys(byProj).forEach((pid) => {
          const msgs = byProj[pid] || [];
          for (let i = 0; i < msgs.length; i++) {
            if (msgs[i].role === 'assistant' && msgs[i].content) {
              const prevQ = msgs[i - 1]?.content || '';
              const hay = normalizeSearchTokens(prevQ + ' ' + msgs[i].content);
              let score = 0;
              for (const t of qTokens) { if (hay.includes(t)) score += 2; }
              if (score >= 4) {
                scored.push({ score, title: 'من محادثاتك المحفوظة: ' + prevQ.slice(0, 50), category: 'الذاكرة المحلية', content: String(msgs[i].content).slice(0, 700) });
              }
            }
          }
        });

        scored.sort((a, b) => b.score - a.score);
        const top = scored.slice(0, 2);
        if (top.length > 0) {
          return '### إجابة المحرك المحلي (بدون إنترنت)\\n\\n' + top.map((item) =>
            '#### ' + item.title + ' (' + item.category + ')\\n' + item.content
          ).join('\\n\\n---\\n\\n');
        }

        return '### أنت حالياً في وضع الأوفلاين (بدون اتصال بالإنترنت)\\n\\n' +
          '- يمكنك الاستفادة فوراً من **الحاسبة الرياضية الدقيقة**، والبحث داخل **حزمة المعرفة المحمّلة** (' + entries.length + ' مراجع)، والرجوع لجميع محادثاتك المحفوظة.\\n' +
          '- عند عودة الإنترنت ستتصل المنصة تلقائياً بـ **Gemma 4 Vision · Qwen 3.8 · GPT-OSS 120B · FLUX & Leonardo HD** لتوليد الصور والبحث الحي.';
      }

      function renderBrainModal() {
        const memList = getUserMemoryList();
        const pack = getStoredOfflinePack();
        const fb = getFeedbackStats();
        const online = navigator.onLine !== false;
        const packCount = pack?.entries?.length || 0;
        const cachedDate = pack?.cachedAt ? new Date(pack.cachedAt).toLocaleString('ar-IQ') : 'لم تُحمّل بعد';

        const memHtml = memList.length
          ? memList.map((rule, idx) =>
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; border-radius:9px; background:var(--bg-input); border:1px solid var(--border-subtle); font-size:12.5px;">' +
                '<span>' + escapeHtml(rule) + '</span>' +
                '<button type="button" class="btn-ghost-sm" style="color:var(--danger);" data-del-mem="' + idx + '">حذف</button>' +
              '</div>'
            ).join('')
          : '<div style="font-size:12.5px; color:var(--text-muted);">لا توجد قواعد محفوظة بعد. أضف تفضيلك (مثلاً: «اجعل الردود مختصرة مع أمثلة عملية» أو «اكتب الكود بـ TypeScript»).</div>';

        $('brainModalBody').innerHTML =
          '<div class="quota-card">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
              '<div><strong>1) حزمة العمل أوفلاين (Offline Knowledge Pack)</strong><div style="font-size:12px; color:var(--text-secondary);">حالة الاتصال: ' + (online ? 'متصل بالإنترنت ✓' : 'أوفلاين (يعمل المحرك المحلي)') + ' · المراجع المخزّنة: ' + packCount + ' · آخر تحديث: ' + escapeHtml(cachedDate) + '</div></div>' +
              '<button type="button" id="downloadOfflinePackBtn" class="btn-open-artifact">تحميل / تحديث الحزمة أوفلاين</button>' +
            '</div>' +
          '</div>' +
          '<div class="quota-card">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
              '<strong>2) الذاكرة الذاتية والتطوير المستمر (' + memList.length + ' قاعدة)</strong>' +
              '<span class="meta-pill byok">👍 ' + (fb.up || 0) + ' · 👎 ' + (fb.down || 0) + '</span>' +
            '</div>' +
            '<p style="font-size:12.5px; color:var(--text-secondary);">تُحقن هذه القواعد والتصحيحات تلقائياً في كل محادثة جديدة ليتكيّف النظام مع أسلوبك ويتطور باستمرار.</p>' +
            '<div style="display:flex; gap:6px;">' +
              '<input id="newMemoryInput" class="field-input" style="height:36px; font-size:13px;" placeholder="أضف قاعدة يتعلمها المساعد دائماً..." />' +
              '<button type="button" id="addMemoryRuleBtn" class="btn-open-artifact">حفظ</button>' +
            '</div>' +
            '<div style="display:flex; flex-direction:column; gap:6px; margin-top:4px;">' + memHtml + '</div>' +
          '</div>';
      }

      function openBrainModal() {
        renderBrainModal();
        $('brainModal').classList.add('open');
      }
      $('openBrainBtn')?.addEventListener('click', openBrainModal);
      $('sidebarBrainBtn')?.addEventListener('click', () => { closeMobileSidebar(); openBrainModal(); });
      $('closeBrainModalBtn')?.addEventListener('click', () => $('brainModal').classList.remove('open'));
      $('brainModalBody')?.addEventListener('click', async (e) => {
        if (e.target.id === 'downloadOfflinePackBtn') {
          e.target.disabled = true;
          e.target.textContent = 'جاري التحميل...';
          await syncOfflinePack(false);
          updateNetworkBadge();
          return;
        }
        if (e.target.id === 'addMemoryRuleBtn') {
          const val = ($('newMemoryInput')?.value || '').trim();
          if (val) {
            addUserMemoryRule(val);
            updateNetworkBadge();
            renderBrainModal();
          }
          return;
        }
        const delIdx = e.target.closest('[data-del-mem]')?.getAttribute('data-del-mem');
        if (delIdx !== null && delIdx !== undefined) {
          const cur = getUserMemoryList();
          cur.splice(Number(delIdx), 1);
          saveUserMemoryList(cur);
          updateNetworkBadge();
          renderBrainModal();
        }
      });

      // Silently warm offline knowledge pack on load when online
      if (navigator.onLine !== false && !getStoredOfflinePack()) {
        syncOfflinePack(true);
      }

      // ---------------- v5.0 14-SKILL COMMAND MATRIX MODAL ----------------
      let cachedSkillsList = null;
      async function openSkillsModal() {
        $('skillsModal').classList.add('open');
        if (!cachedSkillsList) {
          $('skillsModalBody').innerHTML = '<div style="text-align:center; padding:24px; color:var(--text-secondary);">جاري تحميل المهارات الـ 14...</div>';
          try {
            const res = await fetch('/api/skills', { credentials: 'same-origin' });
            const data = await res.json();
            cachedSkillsList = data.skills || [];
          } catch {
            cachedSkillsList = [];
          }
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
        $('skillsModalBody').innerHTML =
          '<p style="font-size:12.5px; color:var(--text-secondary);">اختر أي مهارة لتعبئة الأمر الاحترافي فوراً في مربع الكتابة (أو اكتب الأمر مباشرةً مثل <code>/SWOT</code> أو <code>/DIAGRAM</code> أو <code>/SECURITY</code>).</p>' + html;
      }

      $('openSkillsToolbarBtn')?.addEventListener('click', openSkillsModal);
      $('closeSkillsModalBtn')?.addEventListener('click', () => $('skillsModal').classList.remove('open'));
      $('skillsModalBody')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-run-skill]');
        if (!btn) return;
        const sample = btn.getAttribute('data-run-skill') || '';
        $('skillsModal').classList.remove('open');
        switchWorkspace('chat');
        promptInput.value = sample;
        autoResizeTextarea();
        promptInput.focus();
      });

      // ---------------- v6.0 AUTONOMOUS 3D HOLOGRAPHIC COMMAND SIMULATION ----------------
      let holoAnimId = null;
      let holoPulses = [];

      function trigger3dEnergyBurst(count = 7) {
        for (let i = 0; i < count; i++) {
          holoPulses.push({ idx: Math.floor(Math.random() * 240), p: 0, speed: 0.03 + Math.random() * 0.03 });
        }
      }

      function mountNeural3DCore() {
        if (holoAnimId) { cancelAnimationFrame(holoAnimId); holoAnimId = null; }
        const canvas = $('neural3dCanvas');
        const stage = $('holoStage');
        if (!canvas || !stage) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let rotY = 0.42, rotX = 0.24, velY = 0.007, velX = 0.0018;
        let dragging = false, lastX = 0, lastY = 0;

        // 64 Fibonacci-sphere 3D neural vertices + starfield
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

        const stars = Array.from({ length: 34 }, (_, i) => ({
          x: Math.sin(i * 12.7) * 2.1,
          y: Math.cos(i * 7.3) * 1.3,
          z: (i % 5) * 0.35,
          s: 0.8 + (i % 3) * 0.55,
        }));

        const onDown = (cx, cy, target) => {
          if (target && target.closest && target.closest('[data-holo-mode]')) return;
          dragging = true;
          lastX = cx;
          lastY = cy;
          trigger3dEnergyBurst(8);
        };
        const onMove = (cx, cy) => {
          if (!dragging) return;
          const dx = cx - lastX, dy = cy - lastY;
          lastX = cx; lastY = cy;
          rotY += dx * 0.011;
          rotX = Math.max(-1.25, Math.min(1.25, rotX + dy * 0.011));
          velY = dx * 0.0022;
          velX = dy * 0.0022;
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

          const speedBoost = state.sending ? 2.2 : 1;
          t += 0.018 * speedBoost;
          if (!dragging) {
            rotY += velY * speedBoost;
            rotX += velX;
            velY += (0.0068 - velY) * 0.03;
            velX += (0.0014 - velX) * 0.03;
          }
          if (Math.random() < (state.sending ? 0.35 : 0.14) && edges.length) {
            holoPulses.push({ idx: Math.floor(Math.random() * edges.length), p: 0, speed: 0.036 * speedBoost });
          }

          const cx = cw / 2, cy = ch / 2;
          const radius = Math.min(cw, ch) * 0.33;
          const fov = 3.25;
          const isLight = document.documentElement.getAttribute('data-theme') === 'light';
          const isOffline = navigator.onLine === false;
          const primaryRgb = isOffline ? '245, 158, 11' : isLight ? '5, 150, 105' : '16, 185, 129';
          const secondaryRgb = isOffline ? '251, 191, 36' : '6, 182, 212';

          // Perspective holographic floor grid
          ctx.strokeStyle = 'rgba(' + primaryRgb + ', 0.09)';
          ctx.lineWidth = 0.75;
          const floorY = ch * 0.82;
          for (let g = -4; g <= 4; g++) {
            ctx.beginPath();
            ctx.moveTo(cx + g * 24, floorY - 18);
            ctx.lineTo(cx + g * 64, ch);
            ctx.stroke();
          }

          // Parallax starfield
          for (let si = 0; si < stars.length; si++) {
            const st = stars[si];
            const sx = cx + ((st.x + Math.sin(t * 0.25 + si) * 0.08) * cw * 0.24);
            const sy = cy + ((st.y + Math.cos(t * 0.2 + si) * 0.06) * ch * 0.34);
            ctx.fillStyle = 'rgba(' + secondaryRgb + ', 0.28)';
            ctx.beginPath();
            ctx.arc(sx, sy, st.s, 0, Math.PI * 2);
            ctx.fill();
          }

          // Core radial plasma aura
          const aura = ctx.createRadialGradient(cx, cy, 3, cx, cy, radius * 1.55);
          aura.addColorStop(0, 'rgba(' + primaryRgb + ', 0.30)');
          aura.addColorStop(0.52, 'rgba(' + secondaryRgb + ', 0.09)');
          aura.addColorStop(1, 'rgba(' + primaryRgb + ', 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 1.55, 0, Math.PI * 2);
          ctx.fill();

          const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
          const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

          // 3 gyroscopic orbital rings + 7 orbiting AI model satellites
          for (let ring = 0; ring < 3; ring++) {
            ctx.beginPath();
            const rMul = ring === 0 ? 1.22 : ring === 1 ? 1.42 : 1.58;
            const tilt = ring === 0 ? 0.65 : ring === 1 ? -0.76 : 0.14;
            const spin = ring === 0 ? t * 0.62 : ring === 1 ? -t * 0.46 : t * 0.32;
            for (let s = 0; s <= 64; s++) {
              const a = (s / 64) * Math.PI * 2 + spin;
              const rx = Math.cos(a) * rMul;
              const ry = Math.sin(a) * rMul * Math.sin(tilt);
              const rz = Math.sin(a) * rMul * Math.cos(tilt);
              const pr = project3D(rx, ry, rz, cosY, sinY, cosX, sinX, cx, cy, radius, fov);
              if (s === 0) ctx.moveTo(pr.px, pr.py); else ctx.lineTo(pr.px, pr.py);
            }
            ctx.strokeStyle = 'rgba(' + (ring === 1 ? secondaryRgb : primaryRgb) + ', ' + (ring === 2 ? '0.22' : '0.35') + ')';
            ctx.lineWidth = 1.05;
            ctx.stroke();

            // Orbiting satellite node on each ring
            const satA = spin * 1.7 + ring * 2.1;
            const satP = project3D(
              Math.cos(satA) * rMul,
              Math.sin(satA) * rMul * Math.sin(tilt),
              Math.sin(satA) * rMul * Math.cos(tilt),
              cosY, sinY, cosX, sinX, cx, cy, radius, fov
            );
            ctx.fillStyle = 'rgba(' + secondaryRgb + ', 0.95)';
            ctx.beginPath();
            ctx.arc(satP.px, satP.py, 3.3 * satP.sc, 0, Math.PI * 2);
            ctx.fill();
          }

          // Compute vertices for selected 3D simulation mode
          const mode = state.holoMode || 'neural';
          const activePts = pts.map((p, i) => {
            if (mode === 'matrix') {
              const u = (i / N) * Math.PI * 4 + t * 0.9;
              const tube = 0.34;
              const R = 0.88;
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
              return {
                x: Math.cos(ang) * band,
                y: ((i / N) - 0.5) * 1.15,
                z: Math.sin(ang) * band,
              };
            }
            const pulseScale = 1 + Math.sin(t * 2.2 + i * 0.3) * 0.035;
            return { x: p.x * pulseScale, y: p.y * pulseScale, z: p.z * pulseScale };
          });

          const proj = activePts.map((p) => project3D(p.x, p.y, p.z, cosY, sinY, cosX, sinX, cx, cy, radius, fov));

          // Draw 3D neural edges
          ctx.lineWidth = 0.85;
          for (let k = 0; k < edges.length; k++) {
            const a = proj[edges[k][0]], b = proj[edges[k][1]];
            const depth = Math.max(0.08, Math.min(0.64, (1.45 - (a.z + b.z) * 0.5) * 0.33));
            ctx.strokeStyle = 'rgba(' + primaryRgb + ', ' + depth.toFixed(2) + ')';
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }

          // Draw real-time synaptic energy pulses racing along 3D edges
          for (let pi = holoPulses.length - 1; pi >= 0; pi--) {
            const pl = holoPulses[pi];
            pl.p += pl.speed || 0.04;
            if (pl.p >= 1 || !edges.length) {
              holoPulses.splice(pi, 1);
              continue;
            }
            const ed = edges[pl.idx % edges.length];
            const a = proj[ed[0]], b = proj[ed[1]];
            const px = a.px + (b.px - a.px) * pl.p;
            const py = a.py + (b.py - a.py) * pl.p;
            ctx.fillStyle = isLight ? 'rgba(5, 150, 105, 0.95)' : 'rgba(167, 243, 208, 0.96)';
            ctx.beginPath();
            ctx.arc(px, py, 2.7, 0, Math.PI * 2);
            ctx.fill();
          }

          // Draw glowing 3D nodes
          for (let i = 0; i < proj.length; i++) {
            const p = proj[i];
            const alpha = Math.max(0.22, Math.min(1, (1.55 - p.z) * 0.54));
            const nr = Math.max(1.4, 2.85 * p.sc);
            ctx.fillStyle = i % 5 === 0 ? 'rgba(' + secondaryRgb + ', ' + alpha.toFixed(2) + ')' : 'rgba(' + primaryRgb + ', ' + alpha.toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(p.px, p.py, nr, 0, Math.PI * 2);
            ctx.fill();
          }

          if (!reducedMotion) holoAnimId = requestAnimationFrame(drawFrame);
        }
        drawFrame();

        // Bind subtle real-time 3D card tilt on pointermove (resets cleanly on pointerdown/leave so clicks never shift)
        document.querySelectorAll('.deck-btn-3d').forEach((card) => {
          card.addEventListener('pointermove', (ev) => {
            if (ev.pointerType === 'touch') return;
            const r = card.getBoundingClientRect();
            const nx = ((ev.clientX - r.left) / Math.max(1, r.width)) - 0.5;
            const ny = ((ev.clientY - r.top) / Math.max(1, r.height)) - 0.5;
            card.style.setProperty('--rx', (-ny * 7).toFixed(2) + 'deg');
            card.style.setProperty('--ry', (nx * 7).toFixed(2) + 'deg');
          });
          const resetTilt = () => {
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
          };
          card.addEventListener('pointerleave', resetTilt);
          card.addEventListener('pointerdown', resetTilt);
        });
      }

      document.addEventListener('click', (e) => {
        const modeBtn = e.target.closest('[data-holo-mode]');
        if (modeBtn) {
          state.holoMode = modeBtn.getAttribute('data-holo-mode') || 'neural';
          document.querySelectorAll('[data-holo-mode]').forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-holo-mode') === state.holoMode);
          });
          trigger3dEnergyBurst(10);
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

      // ---------------- MESSAGES, EMBEDDED LIVE CLOUD APPS & TRUE STREAMING ----------------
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
          const onlineLabel = navigator.onLine === false ? 'OFFLINE SHIELD' : 'CORE v6.0 · LIVE';
          const curMode = state.holoMode || 'neural';
          messagesContainer.innerHTML =
            '<div class="scifi-deck">' +
              '<div class="holo-stage" id="holoStage" title="اسحب بإصبعك أو بالماوس لتدوير المحاكاة ثلاثية الأبعاد أو اضغط لإرسال نبضة طاقة">' +
                '<canvas id="neural3dCanvas"></canvas>' +
                '<div class="holo-hud-top">' +
                  '<span class="holo-pill">' + onlineLabel + '</span>' +
                  '<span class="holo-pill">7 MODELS · 14 SKILLS · CLOUD HOST</span>' +
                '</div>' +
                '<div class="holo-mode-bar">' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'neural' ? ' active' : '') + '" data-holo-mode="neural">نواة 3D</button>' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'orbit' ? ' active' : '') + '" data-holo-mode="orbit">مدار ذكي</button>' +
                  '<button type="button" class="holo-mode-btn' + (curMode === 'matrix' ? ' active' : '') + '" data-holo-mode="matrix">مصفوفة</button>' +
                '</div>' +
                '<div class="holo-hud-bottom" style="left:auto;">' +
                  '<span style="font-family:var(--font-mono);">YASSER ABBAS HAROON</span>' +
                '</div>' +
              '</div>' +

              '<div class="deck-heading">' +
                '<h2>نظام القيادة الذكي v6.0 · محاكاة 3D واستضافة تطبيقات حية</h2>' +
                '<p>تُبنى التطبيقات والمواقع وتُستضاف تلقائياً برابط سحابي حي مباشر داخل المنصة، مع عزل الجلسات بين المهام الحالية والمنفّذة، 14 مهارة تخصصية، صور FLUX HD، وعمل أوفلاين.</p>' +
              '</div>' +

              '<div class="deck-grid-3d">' +
                '<button type="button" class="deck-btn-3d" data-open-modal="skills">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span><span class="deck-btn-badge">14 SKILLS</span></div>' +
                  '<span class="deck-btn-title">مركز المهارات</span>' +
                  '<span class="deck-btn-desc" dir="ltr">/SWOT · /PRICING · /PLAN · /SECURITY</span>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-starter-mode="code" data-starter="ابنِ لي تطبيق إدارة مهام ومشاريع متكاملاً بواجهة عربية عصرية ووضع ليلي وإحصائيات وحفظ البيانات، واستضفه برابط حي مباشر">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span><span class="deck-btn-badge">LIVE HOST</span></div>' +
                  '<span class="deck-btn-title">تطبيق مستضاف حي</span>' +
                  '<span class="deck-btn-desc">بناء وتشغيل واستضافة برابط سحابي مباشر</span>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-jump-view="imageStudio">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg></span><span class="deck-btn-badge">FLUX HD</span></div>' +
                  '<span class="deck-btn-title">استوديو الصور</span>' +
                  '<span class="deck-btn-desc">FLUX.1 Schnell · Leonardo Lucid · Phoenix</span>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-starter-mode="code" data-starter="/DIAGRAM ارسم مخططاً معمارياً تفاعلياً لنظام ذكاء اصطناعي سحابي مع CDN وبوابة API وقواعد بيانات ومحرك أوفلاين">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4M17.5 10v4"/></svg></span><span class="deck-btn-badge">SVG LIVE</span></div>' +
                  '<span class="deck-btn-title">مخطط هندسي</span>' +
                  '<span class="deck-btn-desc">مخططات معمارية وتدفقية تفاعلية قابلة للتكبير</span>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-jump-view="arena">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M3 12h18M5 5l14 14M19 5L5 19"/></svg></span><span class="deck-btn-badge">ARENA</span></div>' +
                  '<span class="deck-btn-title">ساحة المقارنة</span>' +
                  '<span class="deck-btn-desc">اختبار نموذجين عالميين بالتوازي والتصويت</span>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-starter-web="1" data-starter-mode="auto" data-starter="ما أبرز مستجدات الذكاء الاصطناعي والنماذج المفتوحة في 2027؟ اذكر المصادر الموثقة">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><span class="deck-btn-badge">LIVE WEB</span></div>' +
                  '<span class="deck-btn-title">بحث ويب حي</span>' +
                  '<span class="deck-btn-desc">معلومات محدثة من الإنترنت مع روابط المصادر</span>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-starter-mode="document" data-starter="اعمل لي سيرة ذاتية احترافية لمهندس برمجيات أول بخبرة 6 سنوات جاهزة للطباعة A4 والتصدير PDF">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span><span class="deck-btn-badge">A4 PDF</span></div>' +
                  '<span class="deck-btn-title">وثائق و PDF</span>' +
                  '<span class="deck-btn-desc">سيرة ذاتية وتقارير رسمية جاهزة للطباعة</span>' +
                '</button>' +

                '<button type="button" class="deck-btn-3d" data-open-modal="brain">' +
                  '<div class="deck-btn-head"><span class="deck-icon-wrap"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><span class="deck-btn-badge">OFFLINE</span></div>' +
                  '<span class="deck-btn-title">الذاكرة والأوفلاين</span>' +
                  '<span class="deck-btn-desc">تعلّم ذاتي مستمر + حزمة عمل بدون إنترنت</span>' +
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
        const reasoningHtml = fo.reasoning
          ? '<details class="think-box"><summary>مسار التفكير والتحليل العميق</summary><pre>' + escapeHtml(fo.reasoning) + '</pre></details>'
          : '';

        const artifact = fo.artifact || null;
        let artifactHtml = '';
        if (artifact) {
          const hostedUrl = artifact.liveUrl || artifact.shortUrl || '';
          artifactHtml =
            '<div class="live-app-card">' +
              '<div class="live-app-bar">' +
                '<div class="live-app-title">' +
                  '<span class="live-cloud-pill">' + (hostedUrl ? 'مستضاف على السحابة · مباشر' : 'معاينة تفاعلية حية') + '</span>' +
                  '<span>' + escapeHtml(artifact.title || 'تطبيق سحابي حي') + '</span>' +
                '</div>' +
                '<span style="font-size:11px; color:var(--text-muted);">' + (artifact.printable ? 'وثيقة A4 / PDF' : 'تطبيق كامل تفاعلي') + '</span>' +
              '</div>' +
              '<iframe class="live-app-frame" data-live-app-idx="' + idx + '" sandbox="allow-scripts allow-forms allow-modals" referrerpolicy="no-referrer" title="' + escapeAttr(artifact.title || 'App') + '"></iframe>' +
              '<div class="live-app-actions">' +
                (hostedUrl
                  ? '<a class="btn-open-artifact" href="' + escapeAttr(hostedUrl) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">فتح الرابط الحي المستقل ↗</a>' +
                    '<button type="button" class="btn-ghost-sm accent" data-copy-text="' + escapeAttr(hostedUrl) + '">نسخ رابط الموقع</button>'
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
              '<div class="overlay-controls"><span style="color:var(--text-secondary); font-weight:600;">نص عربي:</span><input type="text" id="overlayInput-' + idx + '" value="' + escapeAttr(overlayText) + '" placeholder="أضف اسماً بخط عربي سليم..." /><select id="overlayPos-' + idx + '"><option value="bottom">أسفل</option><option value="center">وسط</option><option value="top">أعلى</option></select></div>' +
              '<div class="media-controls"><span class="meta-pill">' + escapeHtml(imgBadge) + '</span><button type="button" class="btn-open-artifact" data-dl-image="' + idx + '">تحميل الصورة</button></div>' +
            '</div>';
        } else if (m.mediaType === 'video' && m.mediaMeta?.videoUrl) {
          const vidUrl = m.mediaMeta.videoUrl;
          const audUrl = m.mediaMeta.audioUrl || '';
          mediaHtml =
            '<div class="media-card" data-video-widget="' + idx + '">' +
              '<div class="media-stage"><video id="vidEl-' + idx + '" src="' + escapeAttr(vidUrl) + '" controls playsinline crossorigin="anonymous"></video></div>' +
              (audUrl ? '<audio id="audEl-' + idx + '" src="' + escapeAttr(audUrl) + '" crossorigin="anonymous" preload="auto"></audio>' : '') +
              '<div class="media-controls">' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;"><span class="meta-pill">LTX-Video</span>' + (audUrl ? '<span class="meta-pill byok">+ Gemini TTS</span>' : '') + '</div>' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;">' + (audUrl ? '<button type="button" class="btn-open-artifact" data-mux-video="' + idx + '">تحميل الفيديو مع الصوت</button>' : '') + '<a class="btn-ghost-sm" href="' + escapeAttr(vidUrl) + '" download="ltx-video.mp4" style="text-decoration:none;">MP4</a></div>' +
              '</div>' +
            '</div>';
        }

        const modelLabel = fo.modelLabel || m.model || 'AI';
        const latencyLabel = m.latencyMs ? (m.latencyMs < 1000 ? m.latencyMs + 'ms' : (m.latencyMs / 1000).toFixed(1) + 's') : '';
        const skipped = Number(fo.skippedCount || 0);
        const traceText = Array.isArray(fo.attempts) ? fo.attempts.map((a) => a.label + (a.ok ? ' ✓ (' + a.ms + 'ms)' : ' ✕ (' + (a.reason || 'Error') + ')')).join(' → ') : '';
        const isLastAssistant = idx === state.messages.length - 1;

        const metaHtml =
          '<div class="msg-meta">' +
            '<span class="meta-pill">' + escapeHtml(modelLabel) + '</span>' +
            (fo.usedByok ? '<span class="meta-pill byok">BYOK</span>' : '') +
            (fo.cacheHit ? '<span class="meta-pill byok">فوري</span>' : '') +
            (Array.isArray(fo.webSources) && fo.webSources.length ? '<span class="meta-pill byok">ويب حي · ' + fo.webSources.length + '</span>' : '') +
            (latencyLabel ? '<span class="meta-pill">' + latencyLabel + '</span>' : '') +
            (skipped > 0 ? '<button type="button" class="meta-pill failover" data-toggle-trace="trace-' + idx + '">تخطّى ' + skipped + ' ▾</button>' : '') +
            '<button type="button" class="meta-action-btn" data-copy-text="' + escapeAttr(m.content) + '">نسخ</button>' +
            '<button type="button" class="meta-action-btn" data-fb-up="' + idx + '" title="إجابة ممتازة">👍</button>' +
            '<button type="button" class="meta-action-btn" data-fb-improve="' + idx + '" title="علّم المساعد تحسين الرد">👎 حسّن</button>' +
            (m.mediaType !== 'video' ? '<button type="button" class="meta-action-btn" data-tts-msg="' + idx + '">استماع</button>' : '') +
            (isLastAssistant && state.activeProjectId ? '<button type="button" class="meta-action-btn" data-regenerate="1">↻ إعادة</button>' : '') +
          '</div>' +
          (skipped > 0 ? '<div id="trace-' + idx + '" class="failover-trace">' + escapeHtml(traceText) + '</div>' : '');

        return '<div class="msg assistant"><div class="msg-bubble">' + sourcesHtml + reasoningHtml + '<div class="md-content">' + renderMarkdown(m.content) + '</div>' + artifactHtml + mediaHtml + '</div>' + metaHtml + '</div>';
      }

      messagesContainer.addEventListener('click', async (e) => {
        const fbUpBtn = e.target.closest('[data-fb-up]');
        if (fbUpBtn) {
          recordFeedbackStat('up');
          fbUpBtn.textContent = '✓ تم الحفظ';
          fbUpBtn.disabled = true;
          return;
        }
        const fbImproveBtn = e.target.closest('[data-fb-improve]');
        if (fbImproveBtn) {
          recordFeedbackStat('down');
          const rule = prompt('كيف تريد أن يحسّن المساعد إجاباته القادمة؟ (سيحفظها في الذاكرة الذاتية دائماً):', 'قدّم إجابات عملية مختصرة ومنظمة بخطوات واضحة بدون مقدمات طويلة');
          if (rule && rule.trim()) {
            addUserMemoryRule(rule.trim());
            updateNetworkBadge();
            if (state.activeProjectId) await sendMessage({ regenerate: true });
          }
          return;
        }
        const openModalKey = e.target.closest('[data-open-modal]')?.getAttribute('data-open-modal');
        if (openModalKey === 'skills') {
          openSkillsModal();
          return;
        }
        if (openModalKey === 'brain') {
          openBrainModal();
          return;
        }
        const jumpView = e.target.closest('[data-jump-view]')?.getAttribute('data-jump-view');
        if (jumpView) {
          switchWorkspace(jumpView);
          return;
        }
        const previewBtn = e.target.closest('[data-preview-code]');
        if (previewBtn) {
          const code = previewBtn.getAttribute('data-preview-code') || '';
          if (code) openArtifactDrawer({ title: 'تطبيق تفاعلي حي', code, printable: false });
          return;
        }
        const starter = e.target.closest('[data-starter]');
        if (starter) {
          setTaskMode(starter.getAttribute('data-starter-mode') || 'auto');
          if (starter.getAttribute('data-starter-web') === '1') {
            state.webSearch = true;
            $('webSearchToggle').classList.add('active');
          }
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
          btn.disabled = true;
          btn.textContent = 'جاري النطق...';
          try {
            const plain = String(msg.content).replace(/[#*\`>_]/g, '').slice(0, 700);
            const res = await apiFetch('/api/media/tts', { method: 'POST', body: JSON.stringify({ text: plain }) });
            await new Audio(res.audioUrl).play();
          } catch (err) {
            alert(err.message || 'تعذر تشغيل التعليق الصوتي.');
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

      // ---------------- CANVAS ARABIC OVERLAY & VIDEO MUXER ----------------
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
        const grad = ctx.createLinearGradient(0, yBand, 0, yBand + bandH);
        grad.addColorStop(0, 'rgba(6,10,18,0.08)'); grad.addColorStop(0.5, 'rgba(6,10,18,0.72)'); grad.addColorStop(1, 'rgba(6,10,18,0.85)');
        ctx.fillStyle = grad; ctx.fillRect(0, yBand, w, bandH);
        ctx.font = '800 ' + Math.max(28, Math.round(w * 0.075)) + 'px Cairo, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
        ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 14; ctx.fillStyle = '#ffffff';
        ctx.fillText(text, w / 2, yText, w * 0.88);
        img.style.display = 'none'; canvas.style.display = 'block';
      }

      function downloadCompositedImage(idx) {
        const canvas = $('imgCanvas-' + idx), img = $('imgRaw-' + idx);
        const text = ($('overlayInput-' + idx)?.value || '').trim();
        const a = document.createElement('a');
        a.download = 'flux-yasser-' + Date.now() + '.png';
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
          const a = document.createElement('a'); a.href = url; a.download = 'ltx-arabic-' + Date.now() + '.webm'; a.click();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
        } catch (err) { alert(err.message || 'تعذر الدمج في هذا المتصفح.'); }
        finally { btn.disabled = false; btn.textContent = old; }
      }

      // ---------------- ARTIFACT & LIVE CLOUD HOSTING DRAWER ----------------
      function openArtifactDrawer(artifact) {
        state.currentArtifact = artifact;
        drawerTitle.textContent = artifact.title || 'معاينة التطبيق الحي';
        drawerBody.classList.remove('show-code');
        artifactIframe.srcdoc = artifact.code;
        artifactCodePre.textContent = artifact.code;
        const pubBtn = $('publishHostedBtn');
        if (pubBtn) {
          pubBtn.textContent = artifact.liveUrl ? 'فتح الرابط الحي ↗' : 'نشر رابط حي';
        }
        artifactDrawer.classList.add('open');
      }
      function closeArtifactDrawer() { artifactDrawer.classList.remove('open'); artifactDrawer.classList.remove('fullscreen'); }
      $('closeDrawerBtn').addEventListener('click', closeArtifactDrawer);
      $('fullscreenDrawerBtn').addEventListener('click', () => artifactDrawer.classList.toggle('fullscreen'));
      $('tabPreviewBtn').addEventListener('click', () => drawerBody.classList.remove('show-code'));
      $('tabCodeBtn').addEventListener('click', () => drawerBody.classList.add('show-code'));
      $('publishHostedBtn')?.addEventListener('click', async () => {
        if (!state.currentArtifact?.code) return;
        const btn = $('publishHostedBtn');
        if (state.currentArtifact.liveUrl) {
          navigator.clipboard?.writeText(state.currentArtifact.liveUrl).catch(() => {});
          window.open(state.currentArtifact.liveUrl, '_blank', 'noopener');
          return;
        }
        const old = btn.textContent;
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
            btn.textContent = 'فتح الرابط الحي ↗';
            navigator.clipboard?.writeText(res.app.liveUrl).catch(() => {});
            window.open(res.app.liveUrl, '_blank', 'noopener');
          }
        } catch (err) {
          alert(err.message || 'تعذر نشر الرابط السحابي.');
          btn.textContent = old;
        } finally {
          btn.disabled = false;
        }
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

      // ---------------- COMPOSER, VOICE & LIVE STREAMING SEND ----------------
      function setTaskMode(mode) {
        state.taskMode = mode;
        document.querySelectorAll('#taskModeChips .mode-chip').forEach((c) => c.classList.toggle('active', c.getAttribute('data-mode') === mode));
        const inlineOpts = $('inlineImageOpts');
        if (inlineOpts) inlineOpts.classList.toggle('visible', mode === 'image');
      }
      $('taskModeChips').addEventListener('click', (e) => { const c = e.target.closest('[data-mode]'); if (c) setTaskMode(c.getAttribute('data-mode')); });

      function autoResizeTextarea() { promptInput.style.height = 'auto'; promptInput.style.height = Math.min(160, promptInput.scrollHeight) + 'px'; }
      promptInput.addEventListener('input', autoResizeTextarea);
      promptInput.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
      sendBtn.addEventListener('click', () => sendMessage());

      micBtn.addEventListener('click', () => {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) { alert('المتصفح لا يدعم SpeechRecognition.'); return; }
        if (state.isRecording && state.recognition) { state.recognition.stop(); return; }
        const rec = new SpeechRec(); rec.lang = 'ar-SA'; rec.interimResults = true;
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

        const initStatusText = state.taskMode === 'image'
          ? 'جاري توليد الصورة عالية الدقة عبر FLUX / Leonardo...'
          : state.taskMode === 'code'
            ? 'جاري بناء التطبيق وتجهيز رابط الاستضافة السحابي المباشر...'
            : state.webSearch
              ? 'جاري البحث في الويب الحي وجمع المصادر...'
              : attachedImage
                ? 'جاري تحليل الصورة عبر نموذج الرؤية (Vision)...'
                : state.deepThinking
                  ? 'جاري التفكير العميق وتحليل السؤال...'
                  : 'جاري تنفيذ المهمة عبر أسرع نموذج متاح...';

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
            const offlineAnswer = answerOfflineLocally(text);
            state.messages.push({
              role: 'assistant',
              content: offlineAnswer,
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
            personaId: state.personaId,
            webSearch: state.webSearch,
            deepThinking: state.deepThinking,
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
                  $('liveStreamMeta').innerHTML = '<span class="meta-pill">' + escapeHtml(evData.modelLabel || evData.model) + ' · بث حي</span>';
                } else if (currentEvent === 'reasoning') {
                  streamedReasoning += evData.delta || '';
                  let thinkPre = $('liveStreamThink');
                  if (!thinkPre) {
                    $('liveStreamThinkWrap').innerHTML = '<details class="think-box"><summary>جاري التحليل والاستدلال الداخلي... (اضغط للعرض)</summary><pre id="liveStreamThink"></pre></details>';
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

      // ---------------- MOBILE SIDEBAR & SAFE MARKDOWN ----------------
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
