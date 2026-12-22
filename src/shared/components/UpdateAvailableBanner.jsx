import React, { useEffect, useState } from 'react';
import { BUILD_INFO } from '../../generated/buildInfo.js';
import i18n from '../../i18n.js';

const CHECK_MS = 5 * 60 * 1000;

function isBusyWorkflow() {
  const p = window.location.pathname || '';
  // Avoid auto-refresh during active assessment/game/lesson interaction routes.
  return /\/online-tests\/.+|\/placement-test|\/games\/.+\/play|\/lesson\/[^/]+/.test(p);
}

async function fetchServerBuild() {
  const res = await fetch(`/build-info.json?ts=${Date.now()}`, { cache: 'no-store', credentials: 'same-origin' });
  if (!res.ok) throw new Error('build-info ' + res.status);
  return res.json();
}

async function applyUpdate() {
  try {
    const regs = await navigator.serviceWorker?.getRegistrations?.();
    if (regs) await Promise.all(regs.map((r) => r.unregister()));
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => /workbox|vite-pwa|precache/i.test(n)).map((n) => caches.delete(n)));
    }
  } catch {}
  window.location.reload();
}

export default function UpdateAvailableBanner() {
  const [serverBuild, setServerBuild] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const info = await fetchServerBuild();
        if (cancelled) return;
        const localId = BUILD_INFO?.buildId || '';
        const remoteId = info?.buildId || '';
        if (remoteId && localId && remoteId !== localId) setServerBuild(info);
      } catch {
        // ignore - offline or transient
      }
    };
    check();
    const t = window.setInterval(check, CHECK_MS);
    const onFocus = () => check();
    const onVisible = () => { if (document.visibilityState === 'visible') check(); };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisible);
    return () => { cancelled = true; window.clearInterval(t); window.removeEventListener('focus', onFocus); document.removeEventListener('visibilitychange', onVisible); };
  }, []);

  if (!serverBuild) return null;
  const busy = isBusyWorkflow();
  const t = (k, fallback) => {
    const v = i18n.t(k);
    return v && v !== k ? v : fallback;
  };
  return (
    <div role="status" aria-live="polite" style={{position:'fixed',right:16,bottom:16,zIndex:10000,maxWidth:360,background:'#1e2f5f',color:'#fff',padding:'12px 14px',borderRadius:14,boxShadow:'0 10px 30px rgba(0,0,0,.25)',fontSize:13,lineHeight:1.4}}>
      <div style={{fontWeight:700,marginBottom:4}}>{t('updateAvailableTitle','Website update available')}</div>
      <div style={{opacity:.9,marginBottom:10}}>{busy ? t('updateAvailableBusy','A new version is ready. Update after you finish your current activity.') : t('updateAvailableBody','A new version is ready.')}</div>
      <div style={{display:'flex',gap:8}}>
        <button onClick={applyUpdate} style={{background:'#fff',color:'#1e2f5f',border:0,borderRadius:10,padding:'8px 12px',fontWeight:700,cursor:'pointer'}}>{t('updateNow','Update now')}</button>
        <button onClick={()=>setServerBuild(null)} style={{background:'transparent',color:'#fff',border:'1px solid rgba(255,255,255,.35)',borderRadius:10,padding:'8px 12px',cursor:'pointer'}}>{t('later','Later')}</button>
      </div>
    </div>
  );
}
