/* landing.js - Public website layout, live Durame preview, FAQ, Partner info,
   Contact & Social Channels (Instagram, Telegram, X/Twitter, TikTok),
   Coverage Checker, Legal modals, and natural Amharic support. */
(function () {
  const SOCIAL = {
    instagram: 'https://www.instagram.com/godelivery___/',
    developerInstagram: 'https://www.instagram.com/bealu.d/',
    telegramChannel: 'https://t.me/Godeliveryet',
    twitter: 'https://x.com/Godeliveryet',
    tiktok: 'https://tiktok.com/@godeliveryet',
    email: 'godelivery251@gmail.com',
    phones: ['0983058537', '0986635784']
  };

  const css = `
/* Scoped website layout & visual system — supports both Light & Dark themes with GO DELIVERY blue + orange accents */
html:has(body.dm-web-on){scroll-padding-top:68px}
body.dm-web-on{
  --acc:#1971E5;
  --acc-h:#1254B5;
  --acc-fill:#1D63D8;
  --acc-fill-h:#154EB3;
  --acc-ink:#1554B8;
  --acc-ring:#1D63D8;
  --acc-soft:rgba(25,113,229,.10);
  --acc-bdr:rgba(25,113,229,.26);
  --ora:#E87112;
  --ora-h:#C95C08;
  --ora-fill:#C2410C;
  --ora-fill-h:#9A3412;
  --ora-ink:#B8420A;
  --ora-soft:rgba(232,113,18,.11);
  --ora-bdr:rgba(232,113,18,.28);
  --ok-ink:#166534;
  --ok-soft:rgba(22,163,74,.11);
  --ok-bdr:rgba(22,163,74,.28);
  --w-bg:#F8FAFC;
  --w-band:rgba(15,23,42,.024);
  --w-surf:#FFFFFF;
  --w-surf2:#EAF0F7;
  --w-foot-bg:#EFF4FA;
  --w-map-bg:#F1F5F9;
  --w-map-blk:#E2EBF5;
  --w-map-park:rgba(22,163,74,.08);
  --w-map-grid:rgba(15,23,42,.05);
  --w-map-road:#FFFFFF;
  --w-map-main:#CBD5E1;
  --w-map-lbl:#475569;
  --w-ink:#0F172A;
  --w-mut:#475569;
  --w-bdr:rgba(15,23,42,.09);
  --w-bdr-strong:rgba(15,23,42,.18);
  --w-sh:0 20px 44px rgba(15,23,42,.08);
  --bg:#F8FAFC;
  --card:#FFFFFF;
  --surf:#EAF0F7;
  --ink:#0F172A;
  --mut:#475569;
  --r:#0F172A;
  --rt:#1554B8;
  --g:#1D63D8;
  --s:#154EB3;
  --line:rgba(15,23,42,.10);
  --dlg-bg:rgba(15,23,42,.44);
  --tint-bg:rgba(25,113,229,.08);
  --glass-bg:rgba(255,255,255,.94);
  --glass-bg2:rgba(234,240,247,.90);
  --glass-bdr:rgba(15,23,42,.10);
  --glass-sh:0 16px 38px rgba(15,23,42,.08);
  background:var(--w-bg);
  background-image:none!important;
  color:var(--w-ink);
  color-scheme:light;
}
html[data-theme="dark"] body.dm-web-on{
  --acc:#3B82F6;
  --acc-h:#2563EB;
  --acc-fill:#2563EB;
  --acc-fill-h:#1D4ED8;
  --acc-ink:#60A5FA;
  --acc-ring:#60A5FA;
  --acc-soft:rgba(59,130,246,.16);
  --acc-bdr:rgba(96,165,250,.32);
  --ora:#F58220;
  --ora-h:#E06B0A;
  --ora-fill:#C2410C;
  --ora-fill-h:#9A3412;
  --ora-ink:#FB923C;
  --ora-soft:rgba(245,130,32,.15);
  --ora-bdr:rgba(245,130,32,.32);
  --ok-ink:#4ADE80;
  --ok-soft:rgba(34,197,94,.14);
  --ok-bdr:rgba(34,197,94,.30);
  --w-bg:#080D18;
  --w-band:rgba(148,184,255,.032);
  --w-surf:#0F192D;
  --w-surf2:#16253F;
  --w-foot-bg:#0B1222;
  --w-map-bg:#09101E;
  --w-map-blk:#121F38;
  --w-map-park:rgba(34,197,94,.08);
  --w-map-grid:rgba(148,168,199,.07);
  --w-map-road:#182A4A;
  --w-map-main:#263F6B;
  --w-map-lbl:#94A8C7;
  --w-ink:#EAF1FC;
  --w-mut:#94A8C7;
  --w-bdr:rgba(140,200,255,.12);
  --w-bdr-strong:rgba(140,200,255,.24);
  --w-sh:0 22px 48px rgba(2,6,18,.48);
  --bg:#080D18;
  --card:#101B30;
  --surf:#16253F;
  --ink:#EAF1FC;
  --mut:#94A8C7;
  --r:#EAF1FC;
  --rt:#93C5FD;
  --g:#2563EB;
  --s:#1D4ED8;
  --line:rgba(140,200,255,.14);
  --dlg-bg:rgba(2,6,18,.68);
  --tint-bg:rgba(59,130,246,.14);
  --glass-bg:rgba(16,27,48,.88);
  --glass-bg2:rgba(22,37,63,.86);
  --glass-bdr:rgba(140,200,255,.16);
  --glass-sh:0 16px 38px rgba(2,6,18,.44);
  background:var(--w-bg);
  color:var(--w-ink);
  color-scheme:dark;
}
body.dm-web-on{overflow-x:clip}
body.dm-web-on main{max-width:1200px;padding:0 20px 0}
body.dm-web-on .top,body.dm-web-on #ver{display:none!important}
body.dm-web-on #app{padding-top:0}
body.dm-web-on button,body.dm-web-on a{cursor:pointer}
body.dm-web-on :is(a,button,input,select,textarea):focus-visible{outline:2px solid var(--acc-ring);outline-offset:2px}

/* Skip to main content link (WCAG 2.2 keyboard nav) */
body.dm-web-on a.dm-skip{position:fixed;top:-96px;left:16px;z-index:95;background:var(--acc-fill);color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;font-weight:700;text-decoration:none;box-shadow:var(--w-sh);transition:top .14s ease}
body.dm-web-on a.dm-skip:focus{top:14px;text-decoration:none}

/* Seamless Scroll-Aware Top Bar */
.dm-navwrap{position:sticky;top:0;z-index:30;background:transparent;border-bottom:1px solid transparent;margin:0 -20px;padding:0 20px;transition:background-color .2s ease,border-color .2s ease;transform:translateZ(0)}
.dm-navwrap.is-scrolled{background:rgba(248,250,252,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom-color:var(--w-bdr)}
html[data-theme="dark"] .dm-navwrap.is-scrolled{background:rgba(8,13,24,.84)}
.dm-nav{max-width:1160px;margin:0 auto;height:72px;display:flex;align-items:center;justify-content:space-between;gap:16px;transition:height .2s ease}
.dm-navwrap.is-scrolled .dm-nav{height:60px}
.dm-brand-row{display:flex;align-items:center;gap:10px;min-width:0;flex-shrink:0}
.dm-mmenu{display:inline-grid;place-items:center;width:44px;height:44px;min-height:44px;padding:0;border-radius:10px;background:transparent;color:var(--w-ink);border:0;transition:background-color .16s ease}
.dm-brand{display:inline-flex;align-items:center;gap:10px;font-family:var(--font-disp);font-weight:800;font-size:17px;letter-spacing:-.02em;color:var(--w-ink);text-decoration:none;white-space:nowrap;flex-shrink:0;padding:4px 0;border-radius:8px}
body.dm-web-on a.dm-brand{color:var(--w-ink);text-decoration:none}
.dm-brand.static{cursor:default;user-select:none}
.dm-brand img{width:29px;height:29px;border-radius:8px;flex:none}
.dm-links{display:none;align-items:center;gap:4px}
body.dm-web-on .dm-links a{font-size:13.5px;font-weight:600;color:var(--w-mut);text-decoration:none;white-space:nowrap;flex-shrink:0;padding:8px 12px;border-radius:999px;transition:color .16s ease,background-color .16s ease}
body.dm-web-on .dm-links a.is-active{color:var(--w-ink);background:var(--w-surf2)}
.dm-nav-r{display:flex;align-items:center;gap:6px;flex-shrink:0}
.dm-nav-util{display:none;background:transparent;color:var(--w-mut);border:0;border-radius:9px;padding:0 10px;min-height:38px;min-width:38px;font-size:13px;font-weight:700;white-space:nowrap;align-items:center;justify-content:center;gap:5px;transition:color .16s ease,background-color .16s ease}
.dm-nav-theme{width:38px;padding:0}
.dm-nav-sep{display:none;width:1px;height:18px;background:var(--w-bdr-strong);margin:0 4px}
.dm-nav-login{display:none;background:transparent;color:var(--w-ink);border:0;border-radius:9px;padding:8px 12px;min-height:38px;font-size:13.5px;font-weight:700;white-space:nowrap;align-items:center;transition:background-color .16s ease}
.dm-nav-cta{background:var(--acc-fill);color:#fff;border:0;border-radius:999px;padding:0 18px;min-height:38px;font-size:13.5px;font-weight:700;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(29,99,216,.22);transition:background-color .16s ease}
@media(hover:hover) and (pointer:fine){
  body.dm-web-on .dm-links a:hover{color:var(--w-ink);background:var(--w-surf2);text-decoration:none}
  .dm-nav-util:hover,.dm-nav-login:hover,.dm-mmenu:hover{color:var(--w-ink);background:var(--w-surf2);filter:none}
  .dm-nav-cta:hover{background:var(--acc-fill-h);filter:none}
}
@media(min-width:1020px) and (min-height:541px){.dm-links{display:flex}.dm-nav-util,.dm-nav-login{display:inline-flex}.dm-nav-sep{display:block}.dm-mmenu{display:none}}
@media(max-width:720px){.dm-nav{height:60px;gap:8px}.dm-navwrap.is-scrolled .dm-nav{height:58px}.dm-brand{font-size:16px}.dm-nav-cta{padding:0 15px;font-size:13px;min-height:38px}}

/* Hero Section — focused, airy, zero contact/social clutter */
.dm-hero-wrap{position:relative;margin:0;padding:0}
.dm-hero-wrap::before{content:'';position:absolute;top:-64px;left:50%;transform:translateX(-50%);width:100vw;height:560px;background:radial-gradient(620px 320px at 24% 34%,rgba(37,137,255,.09),transparent 72%),radial-gradient(500px 280px at 78% 36%,rgba(232,113,18,.07),transparent 72%);pointer-events:none;z-index:0}
html[data-theme="dark"] .dm-hero-wrap::before{background:radial-gradient(640px 340px at 24% 34%,rgba(59,130,246,.15),transparent 74%),radial-gradient(500px 300px at 78% 38%,rgba(245,130,32,.10),transparent 74%)}
.dm-hero{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr);gap:32px;align-items:center;padding:36px 0 44px}
@media(min-width:960px){.dm-hero{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:56px;padding:64px 0 68px}}
.dm-hero-copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0;width:100%}
.dm-h1{font-family:var(--font-disp);font-size:clamp(34px,4.5vw,54px);font-weight:800;line-height:1.06;letter-spacing:-.03em;margin:0 0 18px;color:var(--w-ink);text-wrap:balance;max-width:16ch}
.dm-h1 .ora{color:var(--ora-ink)}
.dm-lead{font-size:17px;line-height:1.62;color:var(--w-mut);max-width:48ch;margin:0 0 28px}

.dm-cta-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;max-width:100%}
body.dm-web-on .dm-btn-pri,body.dm-web-on a.dm-btn-pri{background:var(--acc-fill);color:#fff;border:0;border-radius:12px;padding:13px 24px;min-height:48px;font-size:15px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;text-decoration:none;box-shadow:0 10px 24px rgba(29,99,216,.26);transition:background-color .16s ease,box-shadow .16s ease}
body.dm-web-on .dm-btn-pri:hover,body.dm-web-on a.dm-btn-pri:hover{background:var(--acc-fill-h);color:#fff;text-decoration:none;filter:none}
body.dm-web-on .dm-btn-ora,body.dm-web-on a.dm-btn-ora{background-color:var(--ora-fill);background-image:linear-gradient(135deg,var(--ora-fill),var(--ora-fill-h));color:#fff;border:0;border-radius:12px;padding:12px 22px;min-height:48px;font-size:15px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;text-decoration:none;box-shadow:0 10px 24px rgba(194,65,12,.26);transition:filter .16s ease,box-shadow .16s ease}
body.dm-web-on .dm-btn-ora:hover,body.dm-web-on a.dm-btn-ora:hover{filter:brightness(1.07);color:#fff;text-decoration:none}
body.dm-web-on .dm-btn-sec,body.dm-web-on a.dm-btn-sec{background:var(--w-surf);color:var(--w-ink);border:1px solid var(--w-bdr-strong);border-radius:12px;padding:12px 20px;min-height:48px;font-size:15px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;text-decoration:none;transition:border-color .16s ease,color .16s ease,background-color .16s ease}
body.dm-web-on .dm-btn-sec:hover,body.dm-web-on a.dm-btn-sec:hover{border-color:var(--acc-ring);color:var(--acc-ink);background:var(--w-surf2);text-decoration:none;filter:none}

/* Clean Hero Key-Facts Strip */
.dm-hero-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;width:100%;max-width:540px;margin-top:34px}
.dm-hstat{min-width:0}
.dm-hstat b{display:block;font-family:var(--font-disp);font-size:18px;font-weight:800;color:var(--w-ink);line-height:1.2;font-variant-numeric:tabular-nums}
.dm-hstat b.ora{color:var(--ora-ink)}
.dm-hstat span{display:block;font-size:13px;color:var(--w-mut);margin-top:4px;line-height:1.4}

/* Seamless Animated Delivery Route Map */
.dm-phone-col{display:flex;justify-content:center;align-items:center;min-width:0;width:100%}
.dm-route-stage{width:100%;max-width:520px;min-width:0;position:relative;display:flex;flex-direction:column;gap:8px}
.dm-rc-map{position:relative;width:100%;aspect-ratio:520/348;overflow:hidden;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 62%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 62%,transparent 100%)}
.dm-rc-map svg{display:block;width:100%;height:100%}
.dm-map-node{cursor:pointer;outline:none}
.dm-map-node .dm-mn-pin{transition:r .16s ease,stroke .16s ease,fill .16s ease}
.dm-map-node .dm-mn-pill{fill:var(--w-surf);stroke:var(--w-bdr-strong);stroke-width:1.1;transition:stroke .16s ease,fill .16s ease}
.dm-map-node .dm-mn-txt{fill:var(--w-ink);transition:fill .16s ease}
.dm-map-node.on .dm-mn-pill{fill:var(--w-surf);stroke:var(--ok-bdr);stroke-width:1.4}
.dm-map-node:focus-visible .dm-mn-pill{stroke:var(--acc-ring);stroke-width:2.2}
@keyframes dmRouteFlow{from{stroke-dashoffset:40}to{stroke-dashoffset:0}}
.dm-route-flow{animation:dmRouteFlow 1.5s linear infinite}
.dm-rider-static{display:none}
.dm-route-bar{display:flex;align-items:center;justify-content:center;gap:12px;padding:0 12px;font-size:13px;color:var(--w-mut)}
.dm-phone-all{background:var(--acc-soft);color:var(--acc-ink);border:1px solid var(--acc-bdr);border-radius:99px;padding:8px 16px;min-height:40px;font-size:13px;font-weight:700;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;gap:6px;transition:background-color .16s ease,color .16s ease,border-color .16s ease}

/* Open Now — Editorial Full-Bleed Poster Carousel */
.dm-sec-hd-row{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px}
.dm-sec-hd-row .dm-sec-hd{margin:0}
.dm-reel-wrap{position:relative;margin:0 -20px}
@media(min-width:1200px){
  .dm-reel-wrap{margin:0}
  .dm-reel-wrap::after{content:'';position:absolute;top:0;right:0;bottom:14px;width:64px;pointer-events:none;z-index:3;background:linear-gradient(90deg,transparent,var(--w-bg))}
}
.dm-reel-nav{position:absolute;top:42%;z-index:5;width:38px;height:38px;min-height:38px;padding:0;border-radius:50%;background:rgba(7,11,20,.78);border:1px solid rgba(255,255,255,.18);color:#F8FAFC;box-shadow:0 6px 20px rgba(0,0,0,.38);display:inline-grid;place-items:center;transform:translateY(-50%);transition:opacity .18s ease,transform .18s var(--ease),background-color .16s ease,border-color .16s ease,color .16s ease;-webkit-tap-highlight-color:transparent}
.dm-reel-nav.prev{left:8px}
.dm-reel-nav.next{right:8px}
@media(min-width:760px){
  .dm-reel-nav{width:42px;height:42px;min-height:42px}
  .dm-reel-nav.prev{left:12px}
  .dm-reel-nav.next{right:12px}
}
:root[data-theme="light"] .dm-reel-nav{background:rgba(255,255,255,.92);border-color:rgba(15,23,42,.14);color:#0F172A;box-shadow:0 6px 20px rgba(15,23,42,.16)}
body.dm-web-on .dm-reel-nav:active{transform:translateY(-50%) scale(.94);border-color:var(--ora-fill);filter:none}
.dm-reel-nav.is-hidden{opacity:0;pointer-events:none;transform:translateY(-50%) scale(.88)}
.dm-reel{display:flex;gap:16px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding-inline:20px;overscroll-behavior-x:contain;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;padding:4px 20px 14px;scrollbar-width:none}
.dm-reel::-webkit-scrollbar{display:none}
@media(min-width:1200px){.dm-reel{scroll-padding-inline:2px 56px;padding:4px 56px 14px 2px}}
.dm-poster{position:relative;flex:0 0 272px;height:348px;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.10);background:#0c1322;padding:0;text-align:left;cursor:pointer;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;justify-content:space-between;color:#F8FAFC;contain:layout style;-webkit-tap-highlight-color:transparent;user-select:none;transition:border-color .18s ease,box-shadow .18s ease}
.dm-poster:last-child{scroll-snap-align:end}
body.dm-web-on .dm-poster:active,body.dm-web-on .dm-poster:hover,body.dm-web-on .dm-cat-cell:active,body.dm-web-on .dm-fq:active{transform:none;filter:none}
body.dm-web-on .dm-poster.is-clicked{border-color:rgba(251,146,60,.82);transition-duration:.08s}
body.dm-web-on .dm-poster.is-clicked .dm-poster-scrim{opacity:.78;transition-duration:.08s}
body.dm-web-on .dm-poster.is-clicked .dm-poster-go{background:var(--ora-fill);border-color:var(--ora-fill);color:#fff;transition-duration:.08s}
:root[data-theme="light"] .dm-poster{border-color:rgba(15,23,42,.10);box-shadow:0 14px 30px rgba(15,23,42,.10)}
@media(min-width:760px){.dm-poster{flex:0 0 296px;height:372px}}
.dm-poster-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.dm-poster-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(6,10,18,.34) 0%,rgba(6,10,18,.08) 38%,rgba(6,10,18,.74) 70%,rgba(6,10,18,.96) 100%);transition:opacity .12s ease}
.dm-poster-top{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 14px 0}
.dm-poster-tag{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:rgba(7,11,20,.78);border:1px solid rgba(255,255,255,.16);font-size:11.5px;font-weight:700;color:#F8FAFC;white-space:nowrap}
.dm-poster-dot{width:6px;height:6px;border-radius:50%;background:#4ADE80}
.dm-poster-go{width:34px;height:34px;border-radius:50%;background:rgba(7,11,20,.76);border:1px solid rgba(255,255,255,.18);color:#F8FAFC;display:inline-grid;place-items:center;transition:background-color .16s ease,border-color .16s ease,transform .16s var(--ease)}
.dm-poster-bot{position:relative;z-index:2;padding:0 18px 18px;display:flex;flex-direction:column;gap:5px;min-width:0}
.dm-poster-num{font-family:var(--font-mono);font-size:11px;font-weight:700;letter-spacing:.08em;color:#FDBA74}
.dm-poster-bot h3{margin:0;font-family:var(--font-disp);font-size:20px;font-weight:800;line-height:1.18;letter-spacing:-.02em;color:#FFFFFF;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dm-poster-addr{font-size:12.5px;color:#CBD5E1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dm-poster-dishes{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.dm-poster-dish{padding:3px 9px;border-radius:999px;background:rgba(7,11,20,.68);border:1px solid rgba(255,255,255,.16);font-size:11.5px;font-weight:600;color:#F1F5F9;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.dm-reel-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:10px}
.dm-reel-dots{display:inline-flex;align-items:center;gap:6px}
body.dm-web-on .dm-reel-dot{width:7px;height:7px;min-height:7px;padding:0;border:0;border-radius:999px;background:var(--w-bdr-strong);cursor:pointer;transition:width .2s var(--ease),background-color .2s ease;position:relative}
body.dm-web-on .dm-reel-dot::after{content:'';position:absolute;inset:-10px -4px}
body.dm-web-on .dm-reel-dot.on{width:22px;background:linear-gradient(90deg,var(--ora-fill),var(--acc-fill))}
body.dm-web-on .dm-reel-dot:active{transform:none}
.dm-reel-hint{font-size:12.5px;color:var(--w-mut);font-family:var(--font-mono);font-variant-numeric:tabular-nums}
body.dm-web-on .dm-phone-foot-btn,body.dm-web-on a.dm-phone-foot-btn{background:none;border:0;padding:6px 8px;margin:-6px -8px;min-height:36px;color:var(--ora-ink);font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:5px;text-decoration:none;border-radius:8px}
body.dm-web-on .dm-phone-foot-btn:hover,body.dm-web-on a.dm-phone-foot-btn:hover{text-decoration:underline;filter:none}

/* Sections — tonal visual rhythm instead of hard divider lines */
.dm-sec{padding:60px 0;scroll-margin-top:0}
@media(min-width:900px){.dm-sec{padding:76px 0}}
.dm-band{position:relative;z-index:0}
.dm-band::before{content:'';position:absolute;top:0;bottom:0;left:50%;width:100vw;transform:translateX(-50%);pointer-events:none;z-index:-1;background:linear-gradient(180deg,transparent 0%,var(--w-band) 26%,var(--w-band) 74%,transparent 100%)}
.dm-footer.dm-band::before{background:linear-gradient(180deg,transparent 0%,var(--w-band) 38%,var(--w-band) 100%)}
.dm-sec-hd{max-width:640px;margin:0 0 32px;text-align:left}
.dm-sec-hd.center{margin:0 auto 28px;text-align:center}
.dm-sec-ey{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--ora-ink);margin-bottom:8px}
.dm-sec-hd h2{font-family:var(--font-disp);font-size:clamp(24px,3.2vw,34px);line-height:1.15;margin:0 0 10px;color:var(--w-ink);text-wrap:balance}
.dm-sec-hd p{margin:0;color:var(--w-mut);font-size:15px;line-height:1.6}

.dm-icobox{width:42px;height:42px;border-radius:12px;background:var(--acc-soft);color:var(--acc-ink);display:grid;place-items:center;flex:none}
.dm-icobox.ora{background:var(--ora-soft);color:var(--ora-ink)}

/* What We Deliver — Open 2x2 Spatial Grid (no divider lines) */
.dm-cat-matrix{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
@media(min-width:760px){.dm-cat-matrix{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 44px}}
.dm-cat-cell{background:transparent;border:0;border-radius:16px;padding:12px 14px;margin:-12px -14px;display:flex;align-items:flex-start;gap:16px;text-align:left;cursor:pointer;color:var(--w-ink);transition:background-color .16s ease}
.dm-cat-cell:hover{filter:none}
.dm-cat-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.dm-cat-hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.dm-cat-hd h3{margin:0;font-family:var(--font-disp);font-size:19px;font-weight:700;color:var(--w-ink);line-height:1.25;transition:color .16s ease}
.dm-cat-state{font-size:12px;font-weight:700;white-space:nowrap;flex:none;display:inline-flex;align-items:center;gap:6px;color:var(--w-mut)}
.dm-cat-state.live{color:var(--ok-ink)}
.dm-cat-state.live::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--ok)}
.dm-cat-body p{margin:0;font-size:14.5px;color:var(--w-mut);line-height:1.58;max-width:46ch}
.dm-cat-go{margin-top:4px;font-size:13.5px;font-weight:700;color:var(--acc-ink);display:inline-flex;align-items:center;gap:5px;transition:color .16s ease}
.dm-cat-go svg{transition:transform .16s ease}

/* How It Works — Editorial Split + Connected Step Rail (Cardless) */
.dm-how-split{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:start}
@media(min-width:900px){.dm-how-split{grid-template-columns:minmax(0,.84fr) minmax(0,1.16fr);gap:56px}}
.dm-how-intro .dm-sec-hd{margin:0 0 20px}
body.dm-web-on a.dm-how-link{background:none;border:0;padding:6px 0;min-height:40px;color:var(--acc-ink);font-size:14.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;text-decoration:none;cursor:pointer}
body.dm-web-on a.dm-how-link:hover{text-decoration:underline;color:var(--acc-ink);filter:none}
.dm-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.dm-step{display:grid;grid-template-columns:44px minmax(0,1fr);gap:18px;align-items:stretch}
.dm-step-rail{display:flex;flex-direction:column;align-items:center}
.dm-step-num{width:40px;height:40px;border-radius:50%;background:var(--ora-soft);border:1px solid var(--ora-bdr);color:var(--ora-ink);font-family:var(--font-mono);font-size:13.5px;font-weight:800;display:grid;place-items:center;flex:none}
.dm-step-line{width:1px;flex:1;min-height:24px;background:var(--w-bdr-strong);margin:8px 0}
.dm-step:last-child .dm-step-line{display:none}
.dm-step-body{padding:4px 0 32px}
.dm-step:last-child .dm-step-body{padding-bottom:4px}
.dm-step-body h3{margin:0 0 6px;font-family:var(--font-disp);font-size:19px;font-weight:700;color:var(--w-ink);line-height:1.25}
.dm-step-body p{margin:0;font-size:14.5px;color:var(--w-mut);line-height:1.62;max-width:54ch}

/* Coverage & Delivery Fees — Cardless Formula Lockup + Animated Motorcycle Stops */
.dm-cov-split{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;align-items:center}
@media(min-width:880px){.dm-cov-split{grid-template-columns:minmax(0,.96fr) minmax(0,1.04fr);gap:48px}}
.dm-cov-copy{display:flex;flex-direction:column;gap:22px;min-width:0}
.dm-cov-copy .dm-sec-hd{margin:0}
.dm-formula{display:flex;align-items:flex-end;flex-wrap:wrap;gap:12px 22px;padding:6px 0 10px;font-variant-numeric:tabular-nums}
.dm-formula-part{display:flex;flex-direction:column;gap:4px}
.dm-formula-val{font-family:var(--font-disp);font-size:clamp(34px,4.5vw,50px);font-weight:800;letter-spacing:-.035em;line-height:1;color:var(--w-ink)}
.dm-formula-val.ora{color:var(--ora-ink)}
.dm-formula-lbl{font-size:13.5px;font-weight:600;color:var(--w-mut)}
.dm-formula-plus{font-family:var(--font-disp);font-size:clamp(24px,3vw,34px);font-weight:700;color:var(--w-mut);line-height:1;padding-bottom:22px}
.dm-cov-points{display:flex;flex-direction:column;gap:10px}
.dm-cov-pt{display:flex;align-items:flex-start;gap:10px;font-size:14.5px;color:var(--w-mut);line-height:1.55}
.dm-cov-pt b{color:var(--w-ink);font-weight:700}
.dm-cov-pt svg{flex:none;margin-top:3px;color:var(--acc-ink)}
.dm-cov-pt.ora svg{color:var(--ora-ink)}
.dm-ride-viz{--ride-dur:9s;width:100%;max-width:500px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
.dm-ride-hud{display:grid;align-items:center;min-height:46px;padding:0 8px}
.dm-ride-state{grid-area:1/1;display:flex;align-items:baseline;justify-content:space-between;gap:12px;opacity:0;transform:translateY(6px)}
.dm-ride-state-l{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
.dm-ride-price{font-family:var(--font-disp);font-size:clamp(30px,3.6vw,40px);font-weight:800;letter-spacing:-.035em;line-height:1;font-variant-numeric:tabular-nums;color:var(--w-ink)}
.dm-ride-price.ora{color:var(--ora-ink)}
.dm-ride-delta{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-family:var(--font-mono);font-size:11.5px;font-weight:700;background:var(--acc-tint);border:1px solid var(--acc-bdr);color:var(--acc-ink)}
.dm-ride-delta.ora{background:var(--ora-tint);border-color:var(--ora-bdr);color:var(--ora-ink)}
.dm-ride-km{font-family:var(--font-mono);font-size:12.5px;font-weight:700;color:var(--w-mut)}
.dm-ride-state.s1{animation:dmFareS1 var(--ride-dur) ease-out infinite}
.dm-ride-state.s2{animation:dmFareS2 var(--ride-dur) ease-out infinite}
.dm-ride-state.s3{animation:dmFareS3 var(--ride-dur) ease-out infinite}
.dm-ride-svg{width:100%;height:auto;display:block;overflow:visible}
.dm-ride-sky{fill:rgba(44,72,118,.26)}
html[data-theme="light"] .dm-ride-sky{fill:#E4ECF8;opacity:.8}
.dm-ride-road{stroke:var(--w-bdr-strong);stroke-width:3;stroke-linecap:round}
.dm-ride-dash{stroke:var(--w-bdr);stroke-width:1.4;stroke-dasharray:6 7;stroke-linecap:round}
.dm-ride-prog{fill:none;stroke:url(#dmRideGrad);stroke-width:4;stroke-linecap:round;stroke-dasharray:378;stroke-dashoffset:378;animation:dmRideProg var(--ride-dur) cubic-bezier(.42,0,.2,1) infinite}
.dm-ride-moto{animation:dmRideMoto var(--ride-dur) cubic-bezier(.42,0,.2,1) infinite}
.dm-ride-moto-bob{animation:dmRideBob var(--ride-dur) linear infinite}
.dm-ride-pop{opacity:0;font-family:var(--font-mono);font-size:11px;font-weight:800}
.dm-ride-pop.p1{fill:var(--ora-ink);animation:dmStopPop1 var(--ride-dur) ease-out infinite}
.dm-ride-pop.p2{fill:var(--acc-ink);animation:dmStopPop2 var(--ride-dur) ease-out infinite}
.dm-ride-pop.p3{fill:var(--ok);animation:dmStopPop3 var(--ride-dur) ease-out infinite}
.dm-ride-ping{fill:none;stroke-width:2;opacity:0}
.dm-ride-ping.p1{stroke:var(--ora-ink);transform-origin:172px 128px;animation:dmStopPing1 var(--ride-dur) ease-out infinite}
.dm-ride-ping.p2{stroke:var(--acc-ink);transform-origin:298px 128px;animation:dmStopPing2 var(--ride-dur) ease-out infinite}
.dm-ride-ping.p3{stroke:var(--ok);transform-origin:424px 128px;animation:dmStopPing3 var(--ride-dur) ease-out infinite}
.dm-ride-dot{fill:var(--w-bg);stroke-width:2.4}
.dm-ride-stop-km{font-family:var(--font-mono);font-size:11.5px;font-weight:700;fill:var(--w-mut)}
.dm-ride-stop-fee{font-family:var(--font-disp);font-size:13px;font-weight:800;fill:var(--w-ink);opacity:.55}
.dm-ride-stop-fee.f1{fill:var(--ora-ink);animation:dmFeeLit1 var(--ride-dur) linear infinite}
.dm-ride-stop-fee.f2{animation:dmFeeLit2 var(--ride-dur) linear infinite}
.dm-ride-stop-fee.f3{animation:dmFeeLit3 var(--ride-dur) linear infinite}
@keyframes dmRideMoto{
  0%,6%{transform:translateX(0);opacity:1}
  21%,36%{transform:translateX(126px);opacity:1}
  51%,66%{transform:translateX(252px);opacity:1}
  80%,93%{transform:translateX(378px);opacity:1}
  97%{transform:translateX(378px);opacity:0}
  98%{transform:translateX(0);opacity:0}
  100%{transform:translateX(0);opacity:1}
}
@keyframes dmRideBob{
  0%,6%,21%,36%,51%,66%,80%,100%{transform:translateY(0)}
  10%,14%,18%,40%,44%,48%,70%,74%,78%{transform:translateY(-1.6px)}
  12%,16%,42%,46%,72%,76%{transform:translateY(.5px)}
}
@keyframes dmRideProg{
  0%,6%{stroke-dashoffset:378;opacity:1}
  21%,36%{stroke-dashoffset:252;opacity:1}
  51%,66%{stroke-dashoffset:126;opacity:1}
  80%,93%{stroke-dashoffset:0;opacity:1}
  97%{stroke-dashoffset:0;opacity:0}
  98%{stroke-dashoffset:378;opacity:0}
  100%{stroke-dashoffset:378;opacity:1}
}
@keyframes dmFareS1{
  0%,4%{opacity:1;transform:translateY(0)}
  47%{opacity:1;transform:translateY(0)}
  50%,97%{opacity:0;transform:translateY(-5px)}
  100%{opacity:1;transform:translateY(0)}
}
@keyframes dmFareS2{
  0%,48%{opacity:0;transform:translateY(6px)}
  51%,77%{opacity:1;transform:translateY(0)}
  80%,100%{opacity:0;transform:translateY(-5px)}
}
@keyframes dmFareS3{
  0%,78%{opacity:0;transform:translateY(6px)}
  81%,94%{opacity:1;transform:translateY(0)}
  97%,100%{opacity:0;transform:translateY(-5px)}
}
@keyframes dmStopPing1{0%,20%{transform:scale(.45);opacity:0}22%{transform:scale(.6);opacity:.9}34%,100%{transform:scale(2.1);opacity:0}}
@keyframes dmStopPing2{0%,50%{transform:scale(.45);opacity:0}52%{transform:scale(.6);opacity:.9}64%,100%{transform:scale(2.1);opacity:0}}
@keyframes dmStopPing3{0%,79%{transform:scale(.45);opacity:0}81%{transform:scale(.6);opacity:.9}93%,100%{transform:scale(2.1);opacity:0}}
@keyframes dmStopPop1{0%,20%{opacity:0;transform:translateY(5px)}24%,34%{opacity:1;transform:translateY(-6px)}38%,100%{opacity:0;transform:translateY(-12px)}}
@keyframes dmStopPop2{0%,50%{opacity:0;transform:translateY(5px)}54%,64%{opacity:1;transform:translateY(-6px)}68%,100%{opacity:0;transform:translateY(-12px)}}
@keyframes dmStopPop3{0%,79%{opacity:0;transform:translateY(5px)}83%,93%{opacity:1;transform:translateY(-6px)}96%,100%{opacity:0;transform:translateY(-12px)}}
@keyframes dmFeeLit1{0%,19%{opacity:.45}22%,94%{opacity:1}97%,100%{opacity:.45}}
@keyframes dmFeeLit2{0%,49%{opacity:.45}52%,94%{opacity:1}97%,100%{opacity:.45}}
@keyframes dmFeeLit3{0%,78%{opacity:.45}81%,94%{opacity:1}97%,100%{opacity:.45}}
@media(max-width:720px){
  .dm-cov-split{gap:20px}
  .dm-formula{gap:10px 16px;padding:14px 0}
  .dm-formula-plus{padding-bottom:20px}
  .dm-ride-viz{max-width:100%}
  .dm-ride-hud{padding:0}
}
.dm-soon-list{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px}
.dm-soon-chip{display:inline-flex;align-items:center;padding:3px 10px;border-radius:8px;background:linear-gradient(135deg,rgba(25,113,229,.11),rgba(232,113,18,.10));border:1px dashed var(--acc-bdr);color:var(--w-ink);font-size:12.5px;font-weight:700;letter-spacing:.01em;user-select:none;-webkit-user-select:none;pointer-events:none}
.dm-soon-chip.lvl-1{filter:blur(.8px);opacity:.95}
.dm-soon-chip.lvl-2{filter:blur(1.8px);opacity:.80}
.dm-soon-chip.lvl-3{filter:blur(2.8px);opacity:.66}
.dm-soon-chip.lvl-4{filter:blur(3.9px);opacity:.52}
.dm-soon-chip.lvl-5{filter:blur(5.2px);opacity:.38}
.dm-faq-soon{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px}
.dm-faq-soon-lbl{font-weight:600;color:var(--w-ink)}

/* Mobile App & Telegram — Cardless Split + Cropped Animated Phone Preview */
.dm-app-split{display:grid;grid-template-columns:minmax(0,1fr);gap:34px;align-items:center}
@media(min-width:880px){.dm-app-split{grid-template-columns:minmax(0,1.06fr) minmax(0,.94fr);gap:56px}}
.dm-app-copy{min-width:0}
.dm-app-copy h2{font-family:var(--font-disp);font-size:clamp(24px,3.2vw,34px);line-height:1.15;margin:0 0 12px;color:var(--w-ink);text-wrap:balance}
.dm-app-copy p{margin:0;color:var(--w-mut);font-size:15px;line-height:1.62;max-width:52ch}
.dm-app-pts{list-style:none;margin:20px 0 24px;padding:0;display:grid;gap:10px}
.dm-app-pts li{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:var(--w-ink);line-height:1.5}
.dm-app-pts svg{color:var(--ora-ink);flex:none;margin-top:2px}
.dm-app-note{margin-top:12px;font-size:12.5px;color:var(--w-mut)}
.dm-app-stage{position:relative;display:flex;justify-content:center;padding-top:4px;--app-dur:8.4s}
.dm-app-glow{position:absolute;inset:10% 12% 14%;border-radius:50%;background:radial-gradient(circle at 38% 36%,rgba(25,113,229,.16),transparent 62%),radial-gradient(circle at 68% 58%,rgba(232,113,18,.15),transparent 62%);filter:blur(26px);pointer-events:none}
html[data-theme="light"] .dm-app-glow{opacity:.55}
.dm-device{position:relative;width:100%;max-width:316px;padding:10px 10px 0;border-radius:36px 36px 0 0;background:linear-gradient(180deg,var(--w-surf2),var(--w-surf));border:1px solid var(--w-bdr-strong);border-bottom:0;box-shadow:0 20px 50px rgba(3,8,20,.28);-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 78%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 78%,transparent 100%)}
html[data-theme="light"] .dm-device{background:linear-gradient(180deg,#E8EEF7,#F3F7FC);box-shadow:0 20px 44px rgba(15,23,42,.10)}
.dm-device-scr{background:var(--w-bg);border:1px solid var(--w-bdr);border-bottom:0;border-radius:27px 27px 0 0;padding:12px 14px 44px;display:flex;flex-direction:column;gap:12px;overflow:hidden}
.dm-device-top{display:flex;align-items:center;justify-content:space-between;font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--w-mut);padding:0 4px}
.dm-device-cam{width:10px;height:10px;border-radius:50%;background:var(--w-surf2);border:1px solid var(--w-bdr-strong)}
.dm-device-hd{display:flex;align-items:center;justify-content:space-between;padding:2px 2px 8px;border-bottom:1px solid var(--w-bdr)}
.dm-device-brand{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-disp);font-size:13px;font-weight:800;color:var(--w-ink);letter-spacing:-.01em}
.dm-device-brand img{width:22px;height:22px;border-radius:6px;display:block}
.dm-device-city{font-size:11px;font-weight:700;color:var(--ok-ink);display:inline-flex;align-items:center;gap:5px}
.dm-device-city::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--ok)}
.dm-notif-slot{position:relative;height:64px}
.dm-notif{position:absolute;inset:0;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--w-surf);border:1px solid var(--w-bdr-strong);box-shadow:0 8px 20px rgba(3,8,20,.14);opacity:0}
html[data-theme="light"] .dm-notif{box-shadow:0 8px 18px rgba(15,23,42,.07)}
.dm-notif-ico{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex:none}
.dm-notif-ico.ora{background:var(--ora-soft);color:var(--ora-ink)}
.dm-notif-ico.acc{background:var(--acc-soft);color:var(--acc-ink)}
.dm-notif-ico.ok{background:var(--ok-tint);color:var(--ok-ink)}
.dm-notif-txt{min-width:0;display:flex;flex-direction:column;gap:2px}
.dm-notif-txt b{font-size:12.5px;font-weight:800;color:var(--w-ink);line-height:1.2}
.dm-notif-txt span{font-size:11.5px;color:var(--w-mut);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dm-notif.n1{animation:dmNotif1 var(--app-dur) ease-out infinite}
.dm-notif.n2{animation:dmNotif2 var(--app-dur) ease-out infinite}
.dm-notif.n3{animation:dmNotif3 var(--app-dur) ease-out infinite}
.dm-mini-ord{background:var(--w-surf);border:1px solid var(--w-bdr);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px}
.dm-mini-ord-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
.dm-mini-ord-hd b{font-size:13px;font-weight:800;color:var(--w-ink)}
.dm-mini-ord-hd span{font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--ora-ink)}
.dm-mini-bars{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.dm-mini-seg{height:5px;border-radius:999px;background:var(--w-bdr-strong);overflow:hidden;position:relative}
.dm-mini-seg::after{content:'';position:absolute;inset:0;border-radius:999px;transform-origin:left center;transform:scaleX(0)}
.dm-mini-seg.s1::after{background:var(--ora-fill);animation:dmBar1 var(--app-dur) ease-out infinite}
.dm-mini-seg.s2::after{background:var(--acc-fill);animation:dmBar2 var(--app-dur) ease-out infinite}
.dm-mini-seg.s3::after{background:var(--ok);animation:dmBar3 var(--app-dur) ease-out infinite}
.dm-mini-lbls{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:10.5px;font-weight:700;color:var(--w-mut)}
.dm-mini-lbls span:nth-child(2){text-align:center}
.dm-mini-lbls span:nth-child(3){text-align:right}
.dm-mini-saved{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:12px;border:1px solid var(--w-bdr);background:var(--w-surf);font-size:12px;color:var(--w-mut)}
.dm-mini-saved b{color:var(--w-ink);font-weight:700}
@keyframes dmNotif1{
  0%,2%{opacity:0;transform:translateY(-8px) scale(.98)}
  6%,30%{opacity:1;transform:translateY(0) scale(1)}
  34%,100%{opacity:0;transform:translateY(6px) scale(.98)}
}
@keyframes dmNotif2{
  0%,33%{opacity:0;transform:translateY(-8px) scale(.98)}
  38%,63%{opacity:1;transform:translateY(0) scale(1)}
  67%,100%{opacity:0;transform:translateY(6px) scale(.98)}
}
@keyframes dmNotif3{
  0%,66%{opacity:0;transform:translateY(-8px) scale(.98)}
  71%,94%{opacity:1;transform:translateY(0) scale(1)}
  98%,100%{opacity:0;transform:translateY(6px) scale(.98)}
}
@keyframes dmBar1{0%,2%{transform:scaleX(0)}8%,95%{transform:scaleX(1)}99%,100%{transform:scaleX(0)}}
@keyframes dmBar2{0%,34%{transform:scaleX(0)}42%,95%{transform:scaleX(1)}99%,100%{transform:scaleX(0)}}
@keyframes dmBar3{0%,67%{transform:scaleX(0)}75%,95%{transform:scaleX(1)}99%,100%{transform:scaleX(0)}}

/* Partner Dual-Track Split (Shops vs Riders — zero nested cards) */
.dm-tracks{display:grid;grid-template-columns:1fr;gap:36px}
@media(min-width:820px){.dm-tracks{grid-template-columns:1fr 1fr;gap:48px}}
.dm-track{position:relative;display:flex;flex-direction:column;padding:24px 0 4px;border-top:2px solid var(--acc);overflow:hidden}
.dm-track-rider{border-top-color:var(--ora)}
.dm-track::before{content:"";position:absolute;inset:0 0 auto 0;height:140px;background:radial-gradient(ellipse 75% 100% at 18% 0%,rgba(59,130,246,.08),transparent 72%);pointer-events:none}
.dm-track-rider::before{background:radial-gradient(ellipse 75% 100% at 18% 0%,rgba(249,115,22,.08),transparent 72%)}
:root[data-theme="light"] .dm-track::before{background:radial-gradient(ellipse 75% 100% at 18% 0%,rgba(29,99,216,.06),transparent 72%)}
:root[data-theme="light"] .dm-track-rider::before{background:radial-gradient(ellipse 75% 100% at 18% 0%,rgba(194,65,12,.06),transparent 72%)}
@media(min-width:820px){.dm-track{padding:28px 0 8px}}
.dm-track-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
.dm-track-role{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--acc-ink)}
.dm-track-rider .dm-track-role{color:var(--ora-ink)}
.dm-track-meta{font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:var(--w-mut)}
.dm-track h3{margin:0 0 8px;font-size:clamp(20px,2.4vw,24px);line-height:1.2;letter-spacing:-.02em;color:var(--w-ink);max-width:24ch}
.dm-track-lead{margin:0 0 18px;font-size:14.5px;line-height:1.58;color:var(--w-mut);max-width:46ch}
.dm-track-pts{display:grid;gap:11px;margin:0;padding:0;list-style:none}
.dm-track-pts li{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:1.52;color:var(--w-mut)}
.dm-track-pts li b{color:var(--w-ink);font-weight:700}
.dm-track-pts .ck{color:var(--acc-ink);flex:none;margin-top:2px;display:inline-flex}
.dm-track-rider .dm-track-pts .ck{color:var(--ora-ink)}
.dm-track-act{margin-top:auto;padding-top:22px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}

/* FAQ Editorial Split (cardless hairline accordion) */
.dm-faq-split{display:grid;grid-template-columns:1fr;gap:28px;align-items:start}
@media(min-width:900px){.dm-faq-split{grid-template-columns:.78fr 1.22fr;gap:56px}}
.dm-faq-intro h2{margin:0 0 10px;font-size:clamp(24px,3.2vw,34px);line-height:1.12;letter-spacing:-.025em;color:var(--w-ink);max-width:16ch}
.dm-faq-intro p{margin:0;font-size:15px;line-height:1.62;color:var(--w-mut);max-width:34ch}
body.dm-web-on a.dm-faq-jump{display:inline-flex;align-items:center;gap:6px;margin-top:18px;font-size:14px;font-weight:700;color:var(--acc-ink);text-decoration:none;min-height:40px}
body.dm-web-on a.dm-faq-jump:hover{text-decoration:underline}
.dm-faq{display:flex;flex-direction:column}
.dm-fitem{border-bottom:1px solid rgba(140,200,255,.07)}
:root[data-theme="light"] .dm-fitem{border-bottom-color:rgba(15,23,42,.07)}
.dm-fitem:last-child{border-bottom:0}
.dm-fq{width:100%;background:transparent;color:var(--w-ink);border:0;padding:18px 4px;min-height:56px;display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;font-size:15.5px;font-weight:700;line-height:1.4;border-radius:0;transition:color .16s ease}
.dm-fq:hover{color:var(--acc-ink);filter:none}
.dm-fq-ico{color:var(--ora-ink);width:22px;height:22px;display:inline-grid;place-items:center;flex:none;transition:transform .2s var(--ease)}
.dm-fq[aria-expanded="true"] .dm-fq-ico{transform:rotate(45deg)}
.dm-fa{padding:0 36px 18px 4px;font-size:14.5px;color:var(--w-mut);line-height:1.65;max-width:62ch}
.dm-faq-more{margin-top:18px}

/* Legal Modal Content */
.dm-legal-body{max-height:58vh;overflow:auto;padding-right:4px;margin:10px 0 0;display:grid;gap:12px;text-align:left}
.dm-legal-sec{background:var(--surf);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.dm-legal-sec b{display:block;font-size:14px;color:var(--r);margin-bottom:4px}
.dm-legal-sec p{margin:0;font-size:13.5px;color:var(--mut);line-height:1.58}

/* Contact & Socials — Open on Mobile, Framed Closing Band on Desktop */
.dm-reach-band{position:relative;display:flex;flex-direction:column;gap:22px;padding:0;border:0;border-radius:0;background:none;box-shadow:none}
@media(min-width:900px){
  .dm-reach-band{flex-direction:row;align-items:center;justify-content:space-between;gap:48px;padding:44px 48px;border-radius:24px;border:1px solid rgba(255,255,255,.11);background:radial-gradient(ellipse 55% 75% at 8% 0%,rgba(59,130,246,.045),transparent 65%),radial-gradient(ellipse 50% 70% at 94% 100%,rgba(249,115,22,.035),transparent 65%),#0b1220;overflow:hidden}
  :root[data-theme="light"] .dm-reach-band{border-color:var(--w-bdr-strong);background:radial-gradient(ellipse 60% 80% at 6% 0%,rgba(29,99,216,.07),transparent 68%),radial-gradient(ellipse 55% 75% at 96% 100%,rgba(194,65,12,.06),transparent 68%),var(--w-surf);box-shadow:0 16px 38px rgba(15,23,42,.05)}
}
.dm-reach-main{flex:1 1 auto;min-width:0;max-width:540px}
.dm-reach-main h2{margin:0 0 10px;font-size:clamp(24px,3.2vw,34px);line-height:1.12;letter-spacing:-.025em;color:var(--w-ink)}
.dm-reach-main p{margin:0 0 20px;font-size:15px;line-height:1.6;color:var(--w-mut)}
.dm-reach-alt{display:flex;flex-wrap:wrap;align-items:center;gap:4px 18px;margin-top:14px}
body.dm-web-on a.dm-reach-sublink{display:inline-flex;align-items:center;gap:7px;min-height:36px;font-size:13.5px;font-weight:600;color:var(--w-mut);text-decoration:none;transition:color .16s ease}
body.dm-web-on a.dm-reach-sublink.mono{font-family:var(--font-mono)}
body.dm-web-on a.dm-reach-sublink:hover{color:var(--acc-ink);text-decoration:underline}
.dm-reach-channels{flex:0 0 auto;width:100%;min-width:0;display:flex;flex-direction:column;gap:12px;margin-top:8px}
@media(min-width:900px){.dm-reach-channels{flex:0 0 320px;width:auto;margin-top:0}}
.dm-reach-ch-lbl{font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--w-mut)}
.dm-ch-pills{display:flex;align-items:center;gap:10px}
body.dm-web-on a.dm-ch-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:44px;height:44px;min-height:44px;padding:0;border-radius:12px;background:var(--w-surf);border:1px solid var(--w-bdr);color:var(--w-ink);font-size:13.5px;font-weight:700;text-decoration:none;transition:border-color .16s ease,color .16s ease,background-color .16s ease}
body.dm-web-on a.dm-ch-pill span{display:none}
@media(min-width:900px){
  .dm-ch-pills{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  body.dm-web-on a.dm-ch-pill{width:auto;height:auto;padding:8px 12px;background:rgba(7,11,20,.62);border-color:rgba(255,255,255,.11)}
  body.dm-web-on a.dm-ch-pill span{display:inline}
  :root[data-theme="light"] body.dm-web-on a.dm-ch-pill{background:var(--w-bg);border-color:var(--w-bdr-strong)}
}
body.dm-web-on a.dm-ch-pill svg{flex:none;color:var(--w-mut);transition:color .16s ease}
body.dm-web-on a.dm-ch-pill:hover{border-color:var(--ora-ink);color:var(--w-ink);background:var(--w-surf2);text-decoration:none}
body.dm-web-on a.dm-ch-pill:hover svg{color:var(--ora-ink)}
.dm-socials{display:flex;flex-wrap:wrap;gap:10px}
body.dm-web-on a.dm-soc{width:44px;height:44px;border-radius:12px;background:var(--w-surf2);border:1px solid var(--w-bdr);color:var(--w-ink);display:inline-grid;place-items:center;text-decoration:none;transition:border-color .16s ease,color .16s ease,background-color .16s ease}
@media(hover:hover) and (pointer:fine){
  .dm-map-node:hover:not(.on) .dm-mn-pin{stroke:var(--acc-fill);fill:var(--acc-soft)}
  .dm-map-node:hover:not(.on) .dm-mn-pill{stroke:var(--acc-ring);fill:var(--w-surf2)}
  .dm-map-node:hover:not(.on) .dm-mn-txt{fill:var(--acc-ink)}
  .dm-phone-all:hover{background:var(--acc-fill);border-color:var(--acc-fill);color:#fff;filter:none}
  .dm-cat-cell:hover{background:var(--w-surf)}
  .dm-cat-cell:hover h3,.dm-cat-cell:hover .dm-cat-go{color:var(--acc-ink)}
  .dm-cat-cell:hover .dm-cat-go svg{transform:translateX(3px)}
  .dm-reel-nav:hover:not(.is-hidden){background:var(--w-surf2);border-color:var(--acc-ring);color:var(--acc-ink);transform:translateY(-50%) scale(1.06);filter:none}
  :root[data-theme="light"] .dm-reel-nav:hover:not(.is-hidden){background:#fff;border-color:var(--acc-fill);color:var(--acc-ink)}
  .dm-poster-bg{transition:transform .38s var(--ease)}
  .dm-poster:hover{border-color:rgba(96,165,250,.55);box-shadow:0 16px 34px rgba(15,23,42,.22)}
  .dm-poster:hover .dm-poster-bg{transform:scale(1.035)}
  .dm-poster:hover .dm-poster-go{background:var(--ora-fill);border-color:var(--ora-fill);color:#fff;transform:translate(1.5px,-1.5px)}
  body.dm-web-on a.dm-soc:hover{border-color:var(--ora-ink);color:var(--ora-ink);text-decoration:none}
}

/* Footer — Editorial Seamless + Architectural Wordmark */
.dm-footer{color:var(--w-mut);margin:24px 0 0;padding:56px 0 32px;scroll-margin-top:80px}
.dm-ft-top{display:flex;flex-direction:column;gap:32px}
@media(min-width:820px){.dm-ft-top{flex-direction:row;align-items:flex-start;justify-content:space-between;gap:48px}}
.dm-ft-brand{max-width:340px;display:flex;flex-direction:column;gap:12px}
.dm-ft-desc{margin:0;font-family:var(--w-disp);font-size:17px;font-weight:600;letter-spacing:-.015em;line-height:1.4;color:var(--w-ink2)}
.dm-ft-status{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--w-mut);margin-top:2px}
.dm-ft-dot{width:7px;height:7px;border-radius:999px;background:var(--ok);flex:none}
.dm-ft-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 36px}
@media(min-width:820px){.dm-ft-cols{grid-template-columns:repeat(2,minmax(160px,200px));gap:48px}}
.dm-ft-h{margin:0 0 12px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--w-ink)}
.dm-flist{display:grid;gap:2px}
body.dm-web-on .dm-flist a,body.dm-web-on .dm-flist button{background:none;border:0;padding:6px 0;min-height:36px;color:var(--w-mut);font-size:14px;font-weight:500;text-align:left;text-decoration:none;display:inline-flex;align-items:center;justify-content:flex-start;width:fit-content;transition:color .16s ease}
body.dm-web-on .dm-flist a:hover,body.dm-web-on .dm-flist button:hover{color:var(--w-ink);text-decoration:none;filter:none}
.dm-ft-mark{margin:40px 0 18px;font-family:var(--font-disp);font-weight:800;font-size:clamp(42px,11.6vw,144px);line-height:.88;letter-spacing:-.045em;text-align:center;white-space:nowrap;overflow:hidden;user-select:none;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,.11) 0%,rgba(255,255,255,.015) 90%);-webkit-background-clip:text;background-clip:text;color:transparent}
:root[data-theme="light"] .dm-ft-mark{background:linear-gradient(180deg,rgba(15,23,42,.085) 0%,rgba(15,23,42,.012) 90%);-webkit-background-clip:text;background-clip:text;color:transparent}
.dm-fbot{padding-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;font-size:13px;color:var(--w-mut)}
.dm-flegal{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px}
.dm-flegal button{background:none;border:0;padding:6px 0;min-height:36px;color:var(--w-mut);font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:5px}
.dm-flegal button:hover{color:var(--w-ink);text-decoration:underline;filter:none}
.dm-flegal button.dm-ft-util{padding:6px 12px;border-radius:999px;border:1px solid var(--w-bdr);background:var(--w-surf);color:var(--w-ink);font-weight:600;text-decoration:none}
.dm-flegal button.dm-ft-util:hover{border-color:var(--acc-ring);color:var(--acc-ink);text-decoration:none}
.dm-dev-wrap{display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px}
body.dm-web-on a.dm-dev-link{color:var(--acc-ink)!important;font-weight:700;text-decoration:underline;text-underline-offset:3px;padding:6px 4px;display:inline-flex;align-items:center;min-height:36px}
body.dm-web-on a.dm-dev-link:hover{color:var(--ora-ink)!important}

/* Left-Aligned Mobile Website Menu Overlay (scroll isolated from background) */
.dm-webmenu{position:fixed;inset:0;z-index:80;background:var(--w-bg);color:var(--w-ink);display:flex;flex-direction:column;padding:8px 20px calc(22px + env(safe-area-inset-bottom,0px));overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;animation:dmFade .16s ease}
@keyframes dmFade{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.dm-webmenu-top{display:flex;align-items:center;justify-content:space-between;gap:12px;height:52px;flex:none}
.dm-webmenu-close{width:44px;height:44px;min-height:44px;padding:0;border-radius:10px;background:transparent;border:0;color:var(--w-ink);display:inline-grid;place-items:center;transition:background-color .16s ease}
.dm-webmenu-list{flex:1 0 auto;display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:16px 0 20px}
.dm-webmenu-link{background:none;border:0;padding:12px 4px;min-height:48px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-family:var(--font-disp);font-size:19px;font-weight:700;letter-spacing:-.015em;color:var(--w-ink);text-align:left;border-radius:10px;transition:color .14s ease}
.dm-webmenu-link svg{color:var(--w-mut);flex:none}
.dm-webmenu-foot{flex:none;display:flex;flex-direction:column;gap:12px;padding-top:16px;border-top:1px solid var(--w-bdr)}
.dm-webmenu-toggles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dm-webmenu-lang{background:var(--w-surf);color:var(--w-ink);border:1px solid var(--w-bdr);border-radius:12px;padding:10px 14px;min-height:44px;font-size:13.5px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:7px}
.dm-webmenu-acts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:10px}
.dm-webmenu-login{background:transparent;color:var(--w-ink);border:1px solid var(--w-bdr-strong);border-radius:12px;padding:12px 16px;min-height:48px;font-size:14.5px;font-weight:700}
.dm-webmenu-cta{background:var(--acc-fill);color:#fff;border:0;border-radius:12px;padding:12px 18px;min-height:48px;font-size:14.5px;font-weight:700;box-shadow:0 8px 20px rgba(29,99,216,.24)}

/* Text wrapping & overflow prevention across rotated / compact screens */
.dm-cov-copy,.dm-app-copy,.dm-track,.dm-reach-band,.dm-fitem,.dm-legal-sec,.dm-h1,.dm-lead,.dm-sec-hd h2,.dm-sec-hd p{min-width:0;overflow-wrap:anywhere}

/* Clean Mobile Layout — same clear top-to-bottom story as desktop */
@media(max-width:720px){
  .dm-hero{padding:24px 0 32px;gap:24px}
  .dm-hero-copy{align-items:flex-start;text-align:left}
  .dm-h1{font-size:clamp(28px,7.6vw,36px);line-height:1.1;margin:0 0 12px;max-width:100%}
  .dm-lead{font-size:14.5px;line-height:1.58;margin:0 0 20px;max-width:100%}
  .dm-cta-row{width:100%;gap:10px}
  body.dm-web-on .dm-cta-row .dm-btn-pri,body.dm-web-on .dm-cta-row .dm-btn-ora,body.dm-web-on .dm-cta-row .dm-btn-sec{flex:1 1 100%;width:100%;white-space:normal;padding:12px 16px;min-height:48px;font-size:14.5px}
  .dm-hero-stats{margin-top:20px;padding-top:16px;gap:10px;max-width:100%}
  .dm-hstat b{font-size:15.5px}
  .dm-hstat span{font-size:11.5px}
  .dm-route-stage{max-width:100%}
  .dm-route-bar{padding:0 4px}
  .dm-phone-all{min-height:44px;padding:8px 15px}
  .dm-sec{padding:36px 0}
  .dm-sec-hd{margin-bottom:18px}
  .dm-sec-hd h2{font-size:22px}
  .dm-sec-hd p{font-size:14px}
  .dm-app-split{gap:26px}
  .dm-device{max-width:292px}
  .dm-tracks{gap:28px}
  .dm-track{padding:20px 0 4px}
  .dm-track-act .dm-btn-pri,.dm-track-act .dm-btn-sec{width:100%;min-height:48px}
  .dm-fq{font-size:14.5px;padding:15px 2px;min-height:50px}
  .dm-fa{font-size:13.5px;padding:0 12px 15px 2px}
  .dm-reach-main h2{font-size:22px}
  .dm-reach-main p{font-size:14px;margin-bottom:18px}
  body.dm-web-on a.dm-reach-sublink{font-size:13.5px}
  .dm-ft-mark{margin:28px 0 14px;font-size:clamp(38px,13.5vw,72px)}
  .dm-fbot{font-size:12px}
  .dm-footer{margin-top:36px;padding:32px 0 22px}
}
@media(max-height:540px) and (orientation:landscape){
  .dm-nav{height:52px;gap:10px}
  .dm-links{display:none!important}
  .dm-nav-login{display:none!important}
  .dm-mmenu{display:inline-grid!important}
  .dm-hero{padding:18px 0 24px;gap:22px}
  .dm-h1{font-size:clamp(26px,4.4vw,36px)}
  .dm-sec{padding:24px 0}
  .dm-webmenu-list{gap:6px;padding:10px 0}
  .dm-webmenu-link{font-size:17px;min-height:40px}
}
@media(prefers-reduced-motion:reduce){
  .dm-webmenu,.dm-route-flow,.dm-ride-prog,.dm-ride-moto,.dm-ride-moto-bob,.dm-ride-state,.dm-ride-ping,.dm-ride-pop,.dm-ride-stop-fee,.dm-notif,.dm-mini-seg::after{animation:none!important}
  .dm-ride-prog{stroke-dashoffset:126!important;opacity:1!important}
  .dm-ride-moto{transform:translateX(252px)!important;opacity:1!important}
  .dm-ride-state.s2{opacity:1!important;transform:none!important}
  .dm-ride-stop-fee{opacity:1!important}
  .dm-notif.n2{opacity:1!important;transform:none!important}
  .dm-mini-seg.s1::after,.dm-mini-seg.s2::after{transform:scaleX(1)!important}
  .dm-rider-anim{display:none!important}
  .dm-rider-static{display:inline!important}
  .dm-fq-ico,.dm-poster-bg,.dm-poster-go{transition:none!important}
  .dm-reel{scroll-behavior:auto!important}
}
`;

  if (!document.getElementById('dm-landing-css')) {
    const st = document.createElement('style');
    st.id = 'dm-landing-css';
    st.textContent = css;
    document.head.appendChild(st);
  }

  Object.assign(AM, {
    'About, Contact & Socials': 'ስለ እኛ እና መገኛ አድራሻ'
  });

  const T = (en, am) => (S.lang === 'am' ? am : en);

  const SOC_ICO = {
    instagram: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>'
  };

  function socialLinksHtml() {
    const items = [
      ['Instagram', SOCIAL.instagram, SOC_ICO.instagram],
      ['Telegram Channel', SOCIAL.telegramChannel, SOC_ICO.telegram],
      ['X (Twitter)', SOCIAL.twitter, SOC_ICO.twitter],
      ['TikTok', SOCIAL.tiktok, SOC_ICO.tiktok]
    ];
    return `<div class="dm-socials">${items.map(([lbl, href, svg]) =>
      `<a class="dm-soc" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(lbl)}" title="${esc(lbl)}">${svg}</a>`
    ).join('')}</div>`;
  }

  function soonCitiesHtml(compact) {
    const cities = S.lang === 'am'
      ? (compact ? ['ሀዋሳ', 'ሶዶ', 'ሆሳዕና', 'ሀላባ', 'አዲስ አበባ'] : ['ሀዋሳ', 'ወላይታ ሶዶ', 'ሆሳዕና', 'ሀላባ', 'አዲስ አበባ'])
      : (compact ? ['Hawassa', 'Sodo', 'Hosaena', 'Halaba', 'Addis'] : ['Hawassa', 'Wolaita Sodo', 'Hosaena', 'Halaba', 'Addis Ababa']);
    return `<span class="dm-soon-list" aria-label="${esc(T('Upcoming cities coming soon', 'በቅርቡ የሚከፈቱ ከተሞች'))}">${cities.map((c, idx) =>
      `<span class="dm-soon-chip lvl-${idx + 1}">${esc(c)}</span>`
    ).join('')}</span>`;
  }

  function getFaqs() {
    return [
      {
        q: T('How fast is delivery in Durame?', 'በዱራሜ ትዕዛዝ በስንት ጊዜ ይደርሳል?'),
        a: T('Orders from approved Durame restaurants and shops are picked up promptly, and you can track your delivery on the live map right to your door.',
          'በዱራሜ ከተፈቀዱ ምግብ ቤቶችና ሱቆች የሚያዙ ትዕዛዞች በፍጥነት ይወሰዳሉ፤ እስከ በርዎ ሲመጣም በካርታ መከታተል ይችላሉ።')
      },
      {
        q: T('How are delivery fees and pricing handled?', 'የማድረሻ ክፍያ እና ዋጋ እንዴት ይሰላል?'),
        a: T('GO DELIVERY has no subscription plans or membership fees — browsing is completely free. Delivery across Durame starts at ETB 30 for the first 1 km plus ETB 10 for each additional km, shown clearly before you confirm your order.',
          'GO DELIVERY ምንም አይነት የደንበኝነት ምዝገባ ወይም ወርሃዊ ክፍያ የለውም — ሱቆችን ማየት ነፃ ነው። በዱራሜ የማድረሻ ክፍያ የመጀመሪያው 1 ኪ.ሜ 30 ብር ሲሆን ለእያንዳንዱ ተጨማሪ ኪ.ሜ +10 ብር ነው፤ ትዕዛዝ ሲያስተላልፉም በግልጽ ይታይዎታል።')
      },
      {
        q: T('Can I cancel my order, and how do refunds or missing items work?', 'ትዕዛዜን መሰረዝ እችላለሁ? ዕቃ ቢጎድልስ?'),
        a: T('You can cancel your order anytime before shop preparation starts in the app, on the website, or by calling 0983058537. Because orders use Cash on Delivery, nothing is charged upfront — if an item is missing or wrong on arrival, call our support team immediately and we will adjust or resolve it before payment.',
          'ሱቁ ዝግጅት ከመጀመሩ በፊት ትዕዛዝዎን በድረ-ገጹ፣ በመተግበሪያው ወይም በ0983058537 ደውለው መሰረዝ ይችላሉ። ክፍያው ዕቃው ሲደርስ በጥሬ ገንዘብ ስለሆነ ቅድመ ክፍያ የለም፤ የጎደለ ወይም የተሳሳተ ዕቃ ካለ ሳይከፍሉ ወዲያውኑ የድጋፍ ቡድናችንን ያግኙ።')
      },
      {
        q: T('Which areas do you deliver to?', 'የትኞቹ አካባቢዎች ነው የምታደርሱት?'),
        html: `<div>${esc(T('We cover Circle, Downtown, German, Hospital, and nearby neighborhoods across Durame within 10+ km.',
          'አደባባይ፣ አሮጌ፣ ጀርመን ሰፈር፣ ሆስፒታል ሰፈር እና በ10+ ኪ.ሜ ክልል ውስጥ ያሉ የዱራሜ አካባቢዎችን እንሸፍናለን።'))}</div>
          <div class="dm-faq-soon"><span class="dm-faq-soon-lbl">${esc(T('Upcoming cities:', 'በቅርቡ የሚከፈቱ ከተሞች፦'))}</span> ${soonCitiesHtml(false)}</div>`
      },
      {
        q: T('What are your service hours, order limits, and support response?', 'የስራ ሰዓት፣ የዕቃ ገደብ እና የድጋፍ አገልግሎት እንዴት ነው?'),
        a: T('GO DELIVERY operates daily from 7:30 AM to 10:00 PM inside Durame’s 10+ km delivery zone. Riders use motorbikes, bicycles, or foot couriers, so packages must fit safely inside a standard courier box (no bulk cement/rebar or hazardous goods). Our support team handles order updates, cancellations, missing items, and shop or rider onboarding promptly by phone and Telegram.',
          'GO DELIVERY በየቀኑ ከ1:30 – 4:00 (ምሽት) በዱራሜ 10+ ኪ.ሜ ክልል ውስጥ ይሰራል። አድራሾቻችን በሞተር፣ በብስክሌት ወይም በእግር ስለሚጓዙ በመደበኛ የማድረሻ ቦርሳ የሚገቡ ዕቃዎች ብቻ ይደርሳሉ (ብዛት ያለው ሲሚንቶ/ብረት ወይም አደገኛ ዕቃዎች አይደርሱም)። ቡድናችን የትዕዛዝ ለውጥ፣ ስረዛ እና የድጋፍ ጥያቄዎችን በስልክና በቴሌግራም በፍጥነት ይመልሳል።')
      },
      {
        q: T('How do I get the mobile app?', 'የሞባይል መተግበሪያውን እንዴት ማግኘት እችላለሁ?'),
        a: T('On Android, tap "Download App" or "Get App" anywhere on this page to download the GO DELIVERY app directly. On iPhone/iOS, our app is coming soon — tap "App for iOS soon" to order immediately by phone call or Telegram Bot (@GoDeliveryEtBot).',
          'በአንድሮይድ ስልክ «መተግበሪያ አውርድ» የሚለውን በመንካት በቀጥታ ማውረድ ይችላሉ። በiPhone/iOS የምትጠቀሙ ከሆነ የiOS መተግበሪያው በቅርቡ ስለሚመጣ «የiOS መተግበሪያ በቅርቡ» የሚለውን ነክተው በስልክ ወይም በቴሌግራም (@GoDeliveryEtBot) ወዲያውኑ ማዘዝ ይችላሉ።')
      },
      {
        q: T('How do I pay for my order?', 'ክፍያው እንዴት ይከፈላል?'),
        a: T('Cash on Delivery is active across Durame today. Digital options like Telebirr and CBE Birr are coming next.',
          'ለጊዜው ዕቃው ሲደርስዎት በጥሬ ገንዘብ መክፈል ይችላሉ። ቴሌብር እና ሲቢኢ ብር በቅርቡ ይጀምራሉ።')
      },
      {
        q: T('What is the Handover PIN?', 'የመረከቢያ ኮድ (PIN) ምንድን ነው?'),
        a: T('Once a rider is on the way with your order, GO DELIVERY sends your private verification PIN via SMS. Share this PIN with your rider only after receiving your order.',
          'አድራሽ ትዕዛዝዎን ይዞ ሲወጣ የመረከቢያ ኮድዎ (PIN) ወደ ስልክዎ በSMS ይላክልዎታል። ትዕዛዝዎን ከተቀበሉ በኋላ ብቻ ይህን ቁጥር ለአድራሹ ይንገሩ።')
      },
      {
        q: T('Can I order using Telegram without installing anything?', 'መተግበሪያ ሳልጭን በቴሌግራም ማዘዝ እችላለሁ?'),
        a: T('Yes! Open @GoDeliveryEtBot on Telegram, browse Durame shops, share your delivery pin and phone number once, and confirm Cash on Delivery.',
          'አዎ! በቴሌግራም @GoDeliveryEtBot ን ከፍተው ሱቆችን ይምረጡ፣ ቦታዎንና ስልክ ቁጥርዎን አንዴ በማጋራት ትዕዛዝዎን ማስተላለፍ ይችላሉ።')
      },
      {
        q: T('How do partner shops join and get paid?', 'ሱቆች እንዴት አጋር መሆንና ክፍያ መቀበል ይችላሉ?'),
        a: T('Submit your shop details, menu, and Durame location online in minutes. Once approved by our team, our riders handle delivery and partner payouts are tracked clearly for every order.',
          'የሱቅዎን ስም፣ ዝርዝር እና በዱራሜ ያሉበትን ቦታ በጥቂት ደቂቃዎች ያስመዝግቡ። ከጸደቀ በኋላ አድራሾቻችን ያደርሱልዎታል፤ የእያንዳንዱ ትዕዛዝ ሂሳብም በግልጽ ይሰላል።')
      },
      {
        q: T('How can I apply to become a delivery rider?', 'አድራሽ (Delivery Rider) ለመሆን እንዴት ማመልከት እችላለሁ?'),
        a: T('Use the contact form below and select "Become a Rider" (or call 0983058537). Our team reviews every application quickly.',
          'ከታች ባለው የመገኛ ቅጽ ላይ «አድራሽ መሆን እፈልጋለሁ» የሚለውን መርጠው ይላኩ ወይም 0983058537 ላይ ይደውሉ። ቡድናችን ማመልከቻዎን በፍጥነት ያየዋል።')
      }
    ];
  }

  function getLandSpots() {
    if (typeof visibleLandmarks === 'function') return visibleLandmarks();
    return [
      { id: 'circle', en: 'Circle', am: 'አደባባይ', lat: 7.2360, lon: 37.9020 },
      { id: 'downtown', en: 'Downtown', am: 'አሮጌ', lat: 7.2348, lon: 37.9012 },
      { id: 'german', en: 'German', am: 'ጀርመን ሰፈር', lat: 7.2328, lon: 37.9042 },
      { id: 'hospital', en: 'Hospital', am: 'ሆስፒታል ሰፈር', lat: 7.2392, lon: 37.8986 }
    ];
  }
  const spotLabel = s => (S.lang === 'am' ? s.am : (s.en || s.am));

  function isWebsiteMode() {
    return typeof standalone === 'function' && !standalone() && (S.gate === 'webinfo' || (!S.tok && S.gate === 'loc'));
  }
  const webBrand = () => 'GO DELIVERY';

  window.openContactDlg = function () {
    closeDlg();
    const botHref = typeof tgBotHref === 'function' ? tgBotHref() : '';
    const botUser = (S.tgBot && S.tgBot.botUsername) || 'GoDeliveryEtBot';
    const d = document.createElement('div');
    d.id = 'dlg';
    d.className = 'dlg';
    d.innerHTML = `<div class="dbox" role="dialog" aria-modal="true" style="max-width:460px;max-height:88vh;overflow:auto">
      <div class="row"><h3 style="margin:0">${esc(T('Contact & Social Channels', 'አድራሻና ማህበራዊ ገጾቻችን'))}</h3><button type="button" class="alt" style="min-height:34px;padding:4px 10px" onclick="closeDlg()">✕</button></div>
      <p class="mut" style="margin:6px 0 12px">${esc(T('Durame, Kembata Zone, Ethiopia · Daily 7:30 AM – 10:00 PM', 'ዱራሜ፣ ከምባታ ዞን · በየቀኑ ከጠዋቱ 1:30 እስከ ማታ 4:00'))}</p>
      <div style="display:grid;gap:8px">
        <a class="btn" href="tel:${SOCIAL.phones[0]}">${ico('headphones', 16, 'si')}${esc(T('Call', 'ይደውሉ'))} ${SOCIAL.phones[0]}</a>
        <a class="btn alt" href="tel:${SOCIAL.phones[1]}">${ico('headphones', 16, 'si')}${esc(T('Call', 'ይደውሉ'))} ${SOCIAL.phones[1]}</a>
        <a class="btn alt" href="${esc(botHref || SOCIAL.telegramChannel)}" target="_blank" rel="noopener noreferrer">${ico('send', 16, 'si')}Telegram (@${esc(botUser)})</a>
        <a class="btn alt" href="mailto:${esc(SOCIAL.email)}">${ico('note', 16, 'si')}${esc(SOCIAL.email)}</a>
      </div>
      <div style="margin-top:14px">
        <b style="font-size:13px">${esc(T('Social Channels', 'ማህበራዊ ገጾች'))}</b>
        ${socialLinksHtml()}
      </div>
      <div class="btns"><button type="button" onclick="closeDlg()">${esc(L('Close'))}</button></div>
    </div>`;
    d.addEventListener('click', e => { if (e.target === d) closeDlg(); });
    document.body.append(d);
  };

  async function ensurePreviewMerchants() {
    if (S._landMerchantsTried || (S.merchants && S.merchants.length)) return;
    S._landMerchantsTried = true;
    try {
      const list = await api('/merchants?cityId=1');
      if (Array.isArray(list) && list.length) {
        S.merchants = list;
        if (isWebsiteMode()) draw();
      }
    } catch {}
  }

  window.landSetCat = function (cat) {
    S.landCat = cat;
    draw();
  };

  window.landToggleFaq = function (idx) {
    S.landFaq = S.landFaq === idx ? -1 : idx;
    draw();
  };

  window.landScroll = function (id) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduced ? 'auto' : 'smooth';
    if (S.gate !== 'loc' && S.gate !== 'webinfo') {
      S.gate = 'webinfo';
      draw();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior, block: 'start' });
      }, 40);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior, block: 'start' });
  };

  window.landScrollContact = function () {
    landScroll('dm-contact');
  };

  window.landBrowseCategory = function (cat) {
    S.cat = cat || 'All';
    S.observe = true;
    observeDurame();
  };

  window.landOpenShop = async function (id) {
    await observeDurame();
    openShop(id);
  };

  window.landPickSpot = function (idx) {
    const spots = getLandSpots();
    if (!spots[idx]) return;
    S.landSpot = idx;
    S.landEstGps = null;
    draw();
  };

  window.landCheckGps = function () {
    if (!navigator.geolocation) return toast(L('Location was blocked.'));
    S.landEstBusy = true;
    draw();
    getPos().then(async p => {
      const lat = p.coords.latitude, lon = p.coords.longitude;
      try {
        const r = await api(`/cities/resolve?lat=${lat}&lon=${lon}`);
        S.landEstGps = { lat, lon, res: r };
      } catch {
        S.landEstGps = { lat, lon, res: null };
      }
      S.landEstBusy = false;
      draw();
    }).catch(() => {
      S.landEstBusy = false;
      toast(L('Location was blocked.'));
      draw();
    });
  };

  window.landOpenLegal = function (kind) {
    closeDlg();
    const title = kind === 'privacy'
      ? T('Privacy Policy', 'የግላዊነት ፖሊሲ')
      : kind === 'prohibited'
        ? T('Prohibited Items', 'የማይደርሱ ዕቃዎች')
        : T('Terms of Service', 'የአገልግሎት ደንብ');
    const sections = kind === 'privacy' ? [
      [
        T('1. Information We Collect', '1. የምንሰበስበው መረጃ'),
        T('When you create an account, place an order, or send an inquiry, ' + webBrand() + ' collects only your name, Ethiopian phone number, optional email address, and your Durame delivery coordinates or neighborhood landmark.',
          'መለያ ሲከፍቱ፣ ትዕዛዝ ሲያስተላልፉ ወይም መልዕክት ሲልኩ ' + webBrand() + ' ስምዎን፣ የስልክ ቁጥርዎን፣ ኢሜይልዎን (ከሰጡ) እና በዱራሜ ያሉበትን የማድረሻ ቦታ ብቻ ይመዘግባል።')
      ],
      [
        T('2. How Your Information Is Used', '2. መረጃዎ እንዴት ጥቅም ላይ ይውላል'),
        T('We use your details solely to confirm orders with partner shops, calculate accurate distance-based delivery fees, complete deliveries, and resolve support requests.',
          'መረጃዎ ጥቅም ላይ የሚውለው ትዕዛዝዎን ከሱቆች ጋር ለማረጋገጥ፣ ትክክለኛ የማድረሻ ዋጋ ለማስላት፣ ትዕዛዝዎን ለማድረስ እና የደንበኛ ድጋፍ ለመስጠት ብቻ ነው።')
      ],
      [
        T('3. Location & Live Rider Tracking', '3. የቦታ መረጃ እና የአድራሽ ክትትል'),
        T('GPS access is optional while browsing. Your coordinates are checked strictly to verify coverage within Durame’s 10+ km delivery zone and guide the assigned rider to your doorstep.',
          'ሱቆችን በሚመለከቱበት ጊዜ የጂፒኤስ መረጃ አይገደድም። አካባቢዎ የሚፈተሸው በዱራሜ የማድረሻ ክልል ውስጥ መሆንዎን ለማረጋገጥና አድራሹ በትክክል ወደ በርዎ እንዲመጣ ብቻ ነው።')
      ],
      [
        T('4. Telegram OTP & Order Alerts', '4. የቴሌግራም ማረጋገጫ ኮድና ማሳወቂያዎች'),
        T('Your phone number is verified via @GoDeliveryEtBot for free OTP signup codes, password resets, and optional order progress updates. Push notifications on web/Android require your explicit permission.',
          'ስልክ ቁጥርዎ በ @GoDeliveryEtBot በነፃ የማረጋገጫ ኮድ (OTP)፣ የይለፍ ቃል ቅየራ እና የትዕዛዝ ሁኔታ መልዕክቶችን ለመላክ ያገለግላል።')
      ],
      [
        T('5. Partner Shops, Drivers & Feedback Forms', '5. የሱቅ አጋሮች፣ የአድራሽ ማመልከቻ እና አስተያየቶች'),
        T('Messages, partner registrations, and rider applications submitted on this site are securely stored for GO DELIVERY operations and forwarded to our official admin team. Your contact data is never sold or shared with third-party advertisers.',
          'በቅጹ የሚላኩ መልዕክቶች፣ የሱቅ ምዝገባዎች እና የአድራሽ ማመልከቻዎች ለGO DELIVERY አስተዳደር ቡድን ብቻ ይደርሳሉ። መረጃዎ ለማንኛውም ሶስተኛ ወገን አይሸጥም ወይም አይተላለፍም።')
      ],
      [
        T('6. Data Security & Retention', '6. የመረጃ ደህንነት'),
        T('Account passwords are stored using one-way cryptographic hashing. We retain order and inquiry records only as long as needed to provide service, handle payouts, and comply with Ethiopian commerce standards.',
          'የይለፍ ቃሎች በምስጢራዊ መንገድ (Hashed) ተጠብቀው ይቀመጣሉ። መረጃዎች የሚቆዩት ለአገልግሎት፣ ለክፍያ ማረጋገጫ እና ለደንበኛ ድጋፍ አስፈላጊ እስከሆኑ ድረስ ብቻ ነው።')
      ],
      [
        T('7. Your Rights & Contact', '7. መብቶችዎ እና መገኛ አድራሻችን'),
        T('You may request updates or deletion of your saved addresses or account data anytime by contacting godelivery251@gmail.com, calling 0983058537 / 0986635784, or messaging our Telegram support.',
          'መረጃዎን ለማሻሻል ወይም ለማጥፋት በማንኛውም ጊዜ በ godelivery251@gmail.com፣ በስልክ 0983058537 / 0986635784 ወይም በቴሌግራም ልታገኙን ትችላላችሁ።')
      ]
    ] : kind === 'prohibited' ? [
      [
        T('1. Compact Motorbike Capacity', '1. በሞተር የሚጫን መጠን'),
        T('Riders operate on motorbikes, bicycles, or on foot across Durame. Orders must fit safely inside a standard courier delivery box.',
          'አድራሾቻችን በሞተር፣ በብስክሌት ወይም በእግር ስለሚጓዙ ዕቃዎች በመደበኛ የማድረሻ ቦርሳ ውስጥ የሚገቡ መሆን አለባቸው።')
      ],
      [
        T('2. Prohibited & Hazardous Items', '2. የተከለከሉ እና አደገኛ ዕቃዎች'),
        T('We strictly do not transport hazardous chemicals, flammable fuel, weapons, illegal substances, bulk construction cement/rebar, or fragile uncovered liquids.',
          'አደገኛ ኬሚካሎች፣ ነዳጅ፣ የጦር መሳሪያዎች፣ ህገ-ወጥ ዕቃዎች፣ በብዛት የሚጫን ሲሚንቶና ብረት እንዲሁም ክዳን የሌላቸው ፈሳሾች በፍጹም አይደርሱም።')
      ],
      [
        T('3. Right to Refuse Unsafe Loads', '3. ደህንነቱ ያልተጠበቀ ጭነትን አለመቀበል'),
        T('Our team and riders reserve the right to cancel or refuse any package that poses a safety risk on Durame roads.',
          'ለአድራሹ ወይም ለመንገድ ደህንነት አደጋ የሚፈጥር ማንኛውንም ዕቃ ቡድናችን ወይም አድራሹ የመሰረዝ መብት አለው።')
      ]
    ] : [
      [
        T('1. Durame Service Area', '1. የዱራሜ አገልግሎት ክልል'),
        T(webBrand() + ' connects customers in Durame with approved restaurants, grocers, retail shops, and hardware stores within a 10+ km delivery radius.',
          webBrand() + ' በዱራሜ የሚገኙ ደንበኞችን በ10+ ኪ.ሜ ክልል ውስጥ ካሉ ምግብ ቤቶችና ሱቆች ጋር ያገናኛል።')
      ],
      [
        T('2. Verified Account for Ordering', '2. ለማዘዝ የተረጋገጠ መለያ'),
        T('Browsing shops is open to all visitors. Checkout and live order tracking are handled through your verified phone account.',
          'ሱቆችን በነጻ ማየት ይቻላል፤ ትዕዛዝ ለማስተላለፍ እና አድራሹን በቀጥታ ለመከታተል ግን የተረጋገጠ መለያ ያስፈልጋል።')
      ],
      [
        T('3. Cash on Delivery & Handover Verification', '3. ክፍያ እና የመረከቢያ ማረጋገጫ'),
        T('Customers agree to pay Cash on Delivery upon arrival and verify receipt by sharing the private Handover PIN sent via SMS only after receiving their order.',
          'ትዕዛዝዎ ሲደርስ በጥሬ ገንዘብ መክፈል እና ዕቃውን ከተረከቡ በኋላ በSMS የተላከልዎትን የመረከቢያ ኮድ ለአድራሹ በመንገር ማረጋገጥ ይኖርብዎታል።')
      ],
      [
        T('4. Order Cancellations & Quality', '4. ትዕዛዝ መሰረዝ እና ጥራት'),
        T('Orders can be cancelled before preparation begins. For missing items or delivery issues, reach our Durame team at 0983058537 or godelivery251@gmail.com.',
          'ዝግጅት ከመጀመሩ በፊት ትዕዛዝ መሰረዝ ይቻላል። ማንኛውም ችግር ካጋጠመ በ0983058537 ወይም godelivery251@gmail.com ያግኙን።')
      ]
    ];

    const d = document.createElement('div');
    d.id = 'dlg';
    d.className = 'dlg';
    d.innerHTML = `<div class="dbox" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="max-width:540px;max-height:88vh;display:flex;flex-direction:column">
      <div class="row" style="margin-bottom:4px">
        <div>
          <span class="pill" style="background:var(--ora-soft);color:var(--ora-ink);font-size:11px;margin-bottom:4px">${esc(webBrand())}</span>
          <h3 style="margin:0">${esc(title)}</h3>
        </div>
        <button type="button" class="alt" aria-label="${esc(L('Close'))}" style="min-height:40px;min-width:40px;padding:6px;display:inline-grid;place-items:center" onclick="closeDlg()"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="dm-legal-body">${sections.map(([h, p]) => `<div class="dm-legal-sec"><b>${esc(h)}</b><p>${esc(p)}</p></div>`).join('')}</div>
      <div class="btns" style="margin-top:14px"><button type="button" onclick="closeDlg()">${esc(L('Close'))}</button></div>
    </div>`;
    d.addEventListener('click', e => { if (e.target === d) closeDlg(); });
    document.body.append(d);
  };


  function havKm(aLat, aLon, bLat, bLon) {
    const R = 6371, r = Math.PI / 180;
    const d1 = (bLat - aLat) * r, d2 = (bLon - aLon) * r;
    const x = Math.sin(d1 / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(d2 / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  function getRouteState() {
    const spots = getLandSpots();
    const idx = (typeof S.landSpot === 'number' && spots[S.landSpot]) ? S.landSpot : 0;
    const gps = S.landEstGps;
    const spot = spots[idx];
    const pt = gps
      ? { id: 'gps', name: T('Your GPS', 'GPS ቦታዎ'), fullName: T('Your GPS Location', 'አሁን ያሉበት ቦታ'), lat: gps.lat, lon: gps.lon }
      : { id: spot.id || String(idx), name: spotLabel(spot), fullName: spotLabel(spot), lat: spot.lat, lon: spot.lon };
    const distCenter = havKm(7.2333, 37.9000, pt.lat, pt.lon);
    const sampleShop = (S.merchants && S.merchants.find(m => m.lat != null && m.lon != null)) || { lat: 7.2333, lon: 37.9000 };
    const dKm = havKm(sampleShop.lat, sampleShop.lon, pt.lat, pt.lon);
    const inZone = gps && gps.res ? gps.res.status === 'LIVE' : (distCenter <= 10 && dKm <= 10);
    const estFee = 30 + Math.ceil(Math.max(0, dKm - 1)) * 10;
    const etaMin = Math.max(12, Math.min(35, Math.round(12 + dKm * 4.5)));
    return { spots, idx, gps, pt, distCenter, dKm, inZone, estFee, etaMin };
  }

  function renderHeroPreview(botHref, botUser, route) {
    const r = route || getRouteState();
    const pickup = { x: 118, y: 244, label: T('Main Square', 'ዋና አደባባይ') };
    const routes = {
      circle: {
        x: 320, y: 148, sx: 230, sy: 186,
        d: 'M 118 244 L 222 238 Q 238 237 238 220 L 238 164 Q 238 148 256 148 L 320 148'
      },
      downtown: {
        x: 248, y: 232, sx: 188, sy: 240,
        d: 'M 118 244 L 214 238 Q 234 237 248 232'
      },
      german: {
        x: 396, y: 236, sx: 274, sy: 234,
        d: 'M 118 244 L 248 236 Q 320 232 396 236'
      },
      hospital: {
        x: 224, y: 92, sx: 152, sy: 142,
        d: 'M 118 244 L 122 146 Q 123 114 152 106 L 224 92'
      },
      gps: {
        x: 386, y: 112, sx: 274, sy: 148,
        d: 'M 118 244 L 222 238 Q 238 237 238 220 L 238 164 Q 238 148 256 148 L 320 148 Q 354 148 386 112'
      }
    };
    const activeKey = r.gps ? 'gps' : (routes[r.pt.id] ? r.pt.id : 'circle');
    const dest = routes[activeKey];
    const mapAria = T(
      `Interactive Durame delivery map showing simulated route from Main Square to ${r.pt.name}`,
      `በዱራሜ ከዋና አደባባይ ወደ ${r.pt.name} የማድረሻ መስመር እይታ`
    );

    const spotNodesHtml = r.spots.map((sp, i) => {
      const n = routes[sp.id];
      if (!n) return '';
      const isAct = !r.gps && r.idx === i;
      const lbl = spotLabel(sp);
      const pillW = Math.max(62, Math.round(lbl.length * 7.6 + 22));
      const pillH = 22;
      const above = sp.id === 'hospital';
      const pillY = above ? (n.y - 36) : (n.y + 14);
      const txtY = pillY + 15;
      const nodeAria = T(`Preview delivery route to ${lbl}`, `ወደ ${lbl} የማድረሻ መስመር ይመልከቱ`);
      return `<g class="dm-map-node${isAct ? ' on' : ''}" role="button" tabindex="0" aria-pressed="${isAct}" aria-label="${esc(nodeAria)}" onclick="landPickSpot(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();landPickSpot(${i})}">
        <circle cx="${n.x}" cy="${n.y}" r="24" fill="transparent"/>
        <rect class="dm-mn-pill" x="${n.x - pillW / 2}" y="${pillY}" width="${pillW}" height="${pillH}" rx="11"/>
        <text class="dm-mn-txt" x="${n.x}" y="${txtY}" text-anchor="middle" font-size="11.5" font-weight="${isAct ? '800' : '600'}" font-family="var(--font-ui)">${esc(lbl)}</text>
        ${isAct
          ? `<circle cx="${n.x}" cy="${n.y}" r="8.5" fill="var(--ok)" stroke="var(--w-surf)" stroke-width="2.5"/><circle cx="${n.x}" cy="${n.y}" r="2.8" fill="#fff"/>`
          : `<circle class="dm-mn-pin" cx="${n.x}" cy="${n.y}" r="5.5" fill="var(--w-surf)" stroke="var(--acc-ink)" stroke-width="2"/>`}
      </g>`;
    }).join('');

    const riderIcon = `<circle r="15" fill="var(--w-surf)" stroke="var(--acc-fill)" stroke-width="2.2"/>
      <g transform="translate(-8.5,-8.5) scale(0.71)" fill="none" stroke="var(--acc-ink)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M8.5 17h4l3-7h-4l-2 4H6M14.5 7h3l1 3"/>
      </g>`;

    return `<div class="dm-route-stage" aria-live="polite">
      <div class="dm-rc-map">
        <svg viewBox="0 0 520 348" role="group" aria-label="${esc(mapAria)}">

          <!-- Subtle cartographic grid -->
          <g stroke="var(--w-map-grid)" stroke-width="1">
            <path d="M 60 0 V 348 M 180 0 V 348 M 300 0 V 348 M 420 0 V 348"/>
            <path d="M 0 60 H 520 M 0 180 H 520 M 0 300 H 520"/>
          </g>

          <!-- Green park / open space patches -->
          <g fill="var(--w-map-park)">
            <rect x="262" y="42" width="84" height="54" rx="18"/>
            <rect x="52" y="152" width="46" height="58" rx="14"/>
          </g>

          <!-- Urban neighborhood blocks -->
          <g fill="var(--w-map-blk)">
            <rect x="34" y="44" width="66" height="44" rx="10"/>
            <rect x="142" y="28" width="64" height="40" rx="10"/>
            <rect x="374" y="34" width="94" height="46" rx="10"/>
            <rect x="144" y="122" width="70" height="38" rx="10"/>
            <rect x="144" y="176" width="70" height="44" rx="10"/>
            <rect x="264" y="176" width="62" height="40" rx="10"/>
            <rect x="364" y="168" width="96" height="48" rx="10"/>
            <rect x="44" y="268" width="58" height="46" rx="10"/>
            <rect x="146" y="264" width="82" height="44" rx="10"/>
            <rect x="268" y="262" width="92" height="44" rx="10"/>
            <rect x="384" y="264" width="88" height="44" rx="10"/>
          </g>

          <!-- Secondary roads -->
          <g fill="none" stroke="var(--w-map-road)" stroke-linecap="round">
            <path d="M 0 106 Q 140 94 280 104 T 520 112" stroke-width="6"/>
            <path d="M 320 0 L 318 348" stroke-width="6"/>
            <path d="M 238 0 L 238 348" stroke-width="7"/>
            <path d="M 418 0 L 416 348" stroke-width="5"/>
          </g>

          <!-- Main arterial roads & Durame Circle roundabout -->
          <g fill="none" stroke-linecap="round">
            <path d="M 0 248 Q 160 236 300 234 T 520 242" stroke="var(--w-map-road)" stroke-width="10"/>
            <path d="M 122 0 L 118 348" stroke="var(--w-map-road)" stroke-width="9"/>
            <path d="M 0 148 L 520 148" stroke="var(--w-map-road)" stroke-width="8"/>
            <circle cx="320" cy="148" r="18" fill="var(--w-map-bg)" stroke="var(--w-map-road)" stroke-width="7"/>
            <circle cx="320" cy="148" r="18" stroke="var(--w-map-main)" stroke-width="1.2" stroke-dasharray="4 4"/>
            <path d="M 0 248 Q 160 236 300 234 T 520 242" stroke="var(--w-map-main)" stroke-width="1.2" stroke-dasharray="6 7"/>
            <path d="M 122 0 L 118 348" stroke="var(--w-map-main)" stroke-width="1.2" stroke-dasharray="6 7"/>
          </g>

          <!-- Animated simulated route -->
          <g pointer-events="none">
            <path d="${dest.d}" fill="none" stroke="var(--acc-fill)" stroke-opacity=".22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="dm-route-flow" d="${dest.d}" fill="none" stroke="var(--acc-fill)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 10"/>
          </g>

          <!-- Pickup marker (Main Square kitchen) -->
          <g pointer-events="none">
            <circle cx="${pickup.x}" cy="${pickup.y}" r="8.5" fill="var(--ora-fill)" stroke="var(--w-surf)" stroke-width="2.5"/>
            <circle cx="${pickup.x}" cy="${pickup.y}" r="2.8" fill="#fff"/>
            <text x="${pickup.x}" y="${pickup.y + 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ora-ink)" font-family="var(--font-ui)">${esc(pickup.label)}</text>
          </g>

          <!-- Interactive neighborhood pins & labels -->
          ${spotNodesHtml}
          ${r.gps ? `<g pointer-events="none"><circle cx="${dest.x}" cy="${dest.y}" r="8.5" fill="var(--ok)" stroke="var(--w-surf)" stroke-width="2.5"/><circle cx="${dest.x}" cy="${dest.y}" r="2.8" fill="#fff"/><text x="${dest.x}" y="${dest.y + 24}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--w-ink)" font-family="var(--font-ui)">${esc(r.pt.name)}</text></g>` : ''}

          <!-- Gliding simulated courier -->
          <g class="dm-rider-anim" pointer-events="none">
            ${riderIcon}
            <animateMotion path="${dest.d}" dur="5.2s" repeatCount="indefinite" calcMode="spline" keyPoints="0;1;1" keyTimes="0;0.82;1" keySplines="0.4 0 0.2 1; 0 0 1 1"/>
          </g>
          <g class="dm-rider-static" transform="translate(${dest.sx}, ${dest.sy})" pointer-events="none">
            ${riderIcon}
          </g>
        </svg>
      </div>

      <div class="dm-route-bar">
        ${botHref
          ? `<button type="button" class="dm-phone-foot-btn" data-href="${esc(botHref)}" onclick="openTgSheet(this.dataset.href)">${ico('send', 13, 'si m0')} @${esc(botUser)}</button>`
          : `<a class="dm-phone-foot-btn" href="${esc(SOCIAL.telegramChannel)}" target="_blank" rel="noopener noreferrer">${ico('send', 13, 'si m0')} @${esc(botUser)}</a>`}
      </div>
    </div>`;
  }

  let _reelRaf = 0;
  window.landReelSync = function () {
    if (_reelRaf) return;
    _reelRaf = requestAnimationFrame(() => {
      _reelRaf = 0;
      const el = document.getElementById('dm-spot-reel');
      if (!el) return;
      const cards = el.querySelectorAll('.dm-poster');
      const total = cards.length || 1;
      const step = cards[0] ? (cards[0].getBoundingClientRect().width + 16) : 312;
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      const atStart = el.scrollLeft <= 6;
      const atEnd = max <= 6 || el.scrollLeft >= max - 6;
      const idx = atEnd ? (total - 1) : Math.max(0, Math.min(total - 1, Math.round(el.scrollLeft / step)));
      const prev = document.getElementById('dm-reel-prev');
      const next = document.getElementById('dm-reel-next');
      if (prev) { prev.classList.toggle('is-hidden', atStart); prev.tabIndex = atStart ? -1 : 0; }
      if (next) { next.classList.toggle('is-hidden', atEnd); next.tabIndex = atEnd ? -1 : 0; }
      const dots = document.querySelectorAll('#dm-reel-dots .dm-reel-dot');
      dots.forEach((d, i) => {
        const on = i === idx;
        d.classList.toggle('on', on);
        d.setAttribute('aria-current', on ? 'true' : 'false');
      });
      const pos = document.getElementById('dm-reel-pos');
      if (pos) pos.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    });
  };
  window.landReelTo = function (idx) {
    const el = document.getElementById('dm-spot-reel');
    if (!el) return;
    const cards = el.querySelectorAll('.dm-poster');
    const step = cards[0] ? (cards[0].getBoundingClientRect().width + 16) : 312;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = Math.max(0, Math.min(max, idx * step));
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' });
  };
  window.landReelStep = function (dir) {
    const el = document.getElementById('dm-spot-reel');
    if (!el) return;
    const card = el.querySelector('.dm-poster');
    const step = card ? (card.getBoundingClientRect().width + 16) : 312;
    const cur = Math.round(el.scrollLeft / step);
    window.landReelTo(cur + dir);
  };
  window.landOpenPoster = function (el, id) {
    if (!el || el.dataset.opening) return;
    el.dataset.opening = '1';
    el.classList.add('is-clicked');
    setTimeout(() => {
      el.classList.remove('is-clicked');
      delete el.dataset.opening;
      if (id) landOpenShop(id);
      else observeDurame();
    }, 120);
  };

  function renderLiveSpotsSection(allMerchants) {
    const fallback = [
      { id: 0, name: 'Success Restaurant', vertical: 'Food', address: T('Main Square, Durame', 'ዋና አደባባይ፣ ዱራሜ'), items: [{ name: 'Burger' }, { name: 'Special Burger' }, { name: 'Pizza Special' }] },
      { id: 0, name: 'Success Pastry and Bakery', vertical: 'Food', address: T('Main Square, Durame', 'ዋና አደባባይ፣ ዱራሜ'), items: [{ name: 'Bread' }, { name: 'Cookies' }, { name: 'Cake' }] },
      { id: 0, name: 'Wow Restaurant', vertical: 'Food', address: T('Stadium Road, Durame', 'ስታዲየም መንገድ፣ ዱራሜ'), items: [{ name: 'Pizza Special' }, { name: 'Burger' }, { name: 'Chicken' }] },
      { id: 0, name: 'Best Juice', vertical: 'Food', address: T('Commercial Street, Durame', 'ንግድ መንገድ፣ ዱራሜ'), items: [{ name: 'Normal Juice' }, { name: 'Spris' }, { name: 'Best Special' }] }
    ];
    const pool = (allMerchants && allMerchants.length) ? allMerchants : fallback;
    const totalCount = (allMerchants && allMerchants.length) ? allMerchants.length : 8;
    // Interleave merchants by photo URL so adjacent posters never repeat the same image
    const byImg = new Map();
    for (const m of pool) {
      const key = (typeof shopImg === 'function' ? shopImg(m) : '') || ('_' + (m.id || m.name));
      if (!byImg.has(key)) byImg.set(key, []);
      byImg.get(key).push(m);
    }
    const ordered = [];
    let hasMore = true;
    while (hasMore) {
      hasMore = false;
      for (const bucket of byImg.values()) {
        if (bucket.length) { ordered.push(bucket.shift()); hasMore = true; }
      }
    }

    return `<section class="dm-sec" id="dm-live-spots" role="region" aria-roledescription="carousel" aria-label="${esc(T('Open spots in Durame', 'በዱራሜ ክፍት የሆኑ ሱቆች'))}">
      <div class="dm-sec-hd-row">
        <div class="dm-sec-hd">
          <div class="dm-sec-ey">${esc(T('Open Now in Durame', 'በዱራሜ አሁን ክፍት'))}</div>
          <h2>${esc(T(`${totalCount} local spots ready for delivery`, `${totalCount} የዱራሜ ምግብ ቤቶችና ሱቆች ዝግጁ ናቸው`))}</h2>
          <p>${esc(T('Swipe or browse verified Durame kitchens, bakeries, and juice bars — tap any spot to open its menu.', 'የተረጋገጡ የዱራሜ ምግብ ቤቶችን፣ ኬክ ቤቶችን እና ጁስ ቤቶችን ያስሱ — ሜኑውን ለመክፈት ይጫኑ።'))}</p>
        </div>
        <button type="button" class="dm-phone-all" onclick="observeDurame()">${esc(T(`See all ${totalCount} →`, `ሁሉንም ${totalCount} →`))}</button>
      </div>
      <div class="dm-reel-wrap">
        <button type="button" class="dm-reel-nav prev is-hidden" id="dm-reel-prev" tabindex="-1" onclick="landReelStep(-1)" aria-label="${esc(T('Previous shops', 'ቀዳሚ ሱቆች'))}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button type="button" class="dm-reel-nav next" id="dm-reel-next" onclick="landReelStep(1)" aria-label="${esc(T('Next shops', 'ቀጣይ ሱቆች'))}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
        <div class="dm-reel" id="dm-spot-reel" onscroll="landReelSync()">
          ${ordered.map((m, i) => {
            const im = typeof shopImg === 'function' ? shopImg(m) : '';
            const idArg = m.id ? Number(m.id) : 0;
            const items = Array.isArray(m.items) ? m.items.filter(it => it && it.available !== false) : [];
            const dishes = items.slice(0, 2).map(it => it.name).filter(Boolean);
            const itemCnt = items.length;
            const num = String(i + 1).padStart(2, '0');
            return `<button type="button" class="dm-poster" onclick="landOpenPoster(this,${idArg})">
              ${im ? `<img class="dm-poster-bg" src="${esc(im)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}
              <span class="dm-poster-scrim" aria-hidden="true"></span>
              <span class="dm-poster-top">
                <span class="dm-poster-tag"><span class="dm-poster-dot" aria-hidden="true"></span>${esc(itemCnt ? T(`${itemCnt} items`, `${itemCnt} ዓይነቶች`) : T('Open now', 'ክፍት ነው'))}</span>
                <span class="dm-poster-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
              </span>
              <span class="dm-poster-bot">
                <span class="dm-poster-num">${num}</span>
                <h3>${esc(m.name)}</h3>
                <span class="dm-poster-addr">${esc(m.address || T('Durame, Ethiopia', 'ዱራሜ፣ ኢትዮጵያ'))}</span>
                ${dishes.length ? `<span class="dm-poster-dishes">${dishes.map(d => `<span class="dm-poster-dish">${esc(d)}</span>`).join('')}</span>` : ''}
              </span>
            </button>`;
          }).join('')}
        </div>
      </div>
      <div class="dm-reel-foot">
        <div class="dm-reel-dots" id="dm-reel-dots" role="tablist" aria-label="${esc(T('Shop slides', 'የሱቆች ዝርዝር'))}">
          ${ordered.map((m, i) => `<button type="button" class="dm-reel-dot${i === 0 ? ' on' : ''}" onclick="landReelTo(${i})" aria-label="${esc(T(`Show spot ${i + 1}`, `ሱቅ ${i + 1} አሳይ`))}" aria-current="${i === 0 ? 'true' : 'false'}"></button>`).join('')}
        </div>
        <span class="dm-reel-hint" id="dm-reel-pos">01 / ${String(ordered.length).padStart(2, '0')}</span>
      </div>
    </section>`;
  }

  function renderCoverageInfo() {
    const shopLbl = T('Shop', 'ሱቅ');
    const km1 = T('1 km', '1 ኪ.ሜ');
    const km2 = T('2 km', '2 ኪ.ሜ');
    const km3 = T('3 km', '3 ኪ.ሜ');
    const f30 = T('ETB 30', '30 ብር');
    const f40 = T('ETB 40', '40 ብር');
    const f50 = T('ETB 50', '50 ብር');
    const baseTag = T('Base rate', 'መነሻ ዋጋ');
    const plusTag = T('+ETB 10', '+10 ብር');
    return `<div class="dm-cov-split" id="dm-coverage">
      <div class="dm-cov-copy">
        <div class="dm-sec-hd">
          <div class="dm-sec-ey">${esc(T('Coverage & Delivery Fees', 'የማድረሻ ክልልና ዋጋ'))}</div>
          <h2>${esc(T('Simple distance-based fees across Durame', 'በርቀት ላይ የተመሰረተ ግልጽ የማድረሻ ዋጋ'))}</h2>
          <p>${esc(T('Delivery is calculated from the shop to your pin and shown upfront before you confirm.', 'የማድረሻ ዋጋው ከሱቁ እስከ አድራሻዎ ተሰልቶ ከማረጋገጥዎ በፊት በግልጽ ይታያል።'))}</p>
        </div>
        <div class="dm-formula" aria-label="${esc(T('ETB 30 for the first 1 km plus ETB 10 per extra km', 'ለመጀመሪያው 1 ኪ.ሜ 30 ብር እና ለእያንዳንዱ ተጨማሪ ኪ.ሜ 10 ብር'))}">
          <div class="dm-formula-part">
            <span class="dm-formula-val ora">${esc(f30)}</span>
            <span class="dm-formula-lbl">${esc(T('First 1 km', 'የመጀመሪያው 1 ኪ.ሜ'))}</span>
          </div>
          <span class="dm-formula-plus" aria-hidden="true">+</span>
          <div class="dm-formula-part">
            <span class="dm-formula-val">${esc(T('ETB 10', '10 ብር'))}</span>
            <span class="dm-formula-lbl">${esc(T('Each extra km', 'እያንዳንዱ ተጨማሪ ኪ.ሜ'))}</span>
          </div>
        </div>
        <div class="dm-cov-points">
          <div class="dm-cov-pt">${ico('pin', 16, 'si m0')}<span><b>${esc(T('10 km Durame zone:', '10 ኪ.ሜ የዱራሜ ክልል፦'))}</b> ${esc(T('Ordering runs daily 7:30 AM – 10:00 PM across town and nearby areas. Menu browsing stays open anywhere.', 'በየቀኑ ከ1:30 – 4:00 (ምሽት) ትዕዛዝ ይሰራል። ከክልሉ ውጭ ሜኑዎችን ማየት ይቻላል።'))}</span></div>
          <div class="dm-cov-pt ora">${ico('check', 16, 'si m0')}<span><b>${esc(T('Cash on arrival:', 'ሲደርስ በጥሬ ገንዘብ፦'))}</b> ${esc(T('No subscription fees or hidden markups — pay only after your order arrives.', 'ምንም ወርሃዊ ክፍያ ወይም ድብቅ ጭማሪ የለም — ዕቃው ሲደርስ ብቻ ይክፈሉ።'))}</span></div>
        </div>
      </div>
      <div class="dm-ride-viz" aria-hidden="true">
        <div class="dm-ride-hud">
          <div class="dm-ride-state s1">
            <div class="dm-ride-state-l">
              <span class="dm-ride-price ora">${esc(f30)}</span>
              <span class="dm-ride-delta ora">${esc(baseTag)}</span>
            </div>
            <span class="dm-ride-km">${esc(km1)}</span>
          </div>
          <div class="dm-ride-state s2">
            <div class="dm-ride-state-l">
              <span class="dm-ride-price">${esc(f40)}</span>
              <span class="dm-ride-delta">${esc(plusTag)}</span>
            </div>
            <span class="dm-ride-km">${esc(km2)}</span>
          </div>
          <div class="dm-ride-state s3">
            <div class="dm-ride-state-l">
              <span class="dm-ride-price">${esc(f50)}</span>
              <span class="dm-ride-delta">${esc(plusTag)}</span>
            </div>
            <span class="dm-ride-km">${esc(km3)}</span>
          </div>
        </div>
        <svg class="dm-ride-svg" viewBox="0 54 470 134" fill="none">
          <defs>
            <linearGradient id="dmRideGrad" x1="46" y1="0" x2="424" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="var(--ora-fill)"/>
              <stop offset="34%" stop-color="var(--ora-fill)"/>
              <stop offset="38%" stop-color="var(--acc-fill)"/>
              <stop offset="86%" stop-color="var(--acc-fill)"/>
              <stop offset="100%" stop-color="var(--ok)"/>
            </linearGradient>
            <linearGradient id="dmHeadBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--ora-ink)" stop-opacity=".35"/>
              <stop offset="100%" stop-color="var(--ora-ink)" stop-opacity="0"/>
            </linearGradient>
          </defs>

          <!-- Minimal Durame skyline & hills behind the road -->
          <path class="dm-ride-sky" d="M22 128 Q84 96 154 128 Z"/>
          <path class="dm-ride-sky" d="M250 128 Q340 88 438 128 Z" opacity=".7"/>
          <rect class="dm-ride-sky" x="34" y="96" width="24" height="32" rx="3"/>
          <rect class="dm-ride-sky" x="156" y="102" width="28" height="26" rx="3"/>
          <rect class="dm-ride-sky" x="190" y="90" width="22" height="38" rx="3"/>
          <rect class="dm-ride-sky" x="284" y="100" width="28" height="28" rx="3"/>
          <rect class="dm-ride-sky" x="406" y="94" width="28" height="34" rx="3"/>

          <!-- Road base & dashed lane -->
          <line class="dm-ride-road" x1="22" y1="128" x2="448" y2="128"/>
          <line class="dm-ride-dash" x1="30" y1="136" x2="440" y2="136"/>

          <!-- Animated distance progress trail -->
          <path class="dm-ride-prog" d="M46 128 L424 128"/>

          <!-- Stop pings & floating increment pops -->
          <circle class="dm-ride-ping p1" cx="172" cy="128" r="9"/>
          <circle class="dm-ride-ping p2" cx="298" cy="128" r="9"/>
          <circle class="dm-ride-ping p3" cx="424" cy="128" r="9"/>
          <text class="dm-ride-pop p1" x="172" y="76" text-anchor="middle">${esc(f30)}</text>
          <text class="dm-ride-pop p2" x="298" y="76" text-anchor="middle">${esc(plusTag)}</text>
          <text class="dm-ride-pop p3" x="424" y="76" text-anchor="middle">${esc(plusTag)}</text>

          <!-- 4 Milestone stops on the road -->
          <circle class="dm-ride-dot" cx="46" cy="128" r="5.5" stroke="var(--ora-ink)"/>
          <circle cx="46" cy="128" r="2.2" fill="var(--ora-fill)"/>
          <circle class="dm-ride-dot" cx="172" cy="128" r="5.5" stroke="var(--ora-ink)"/>
          <circle class="dm-ride-dot" cx="298" cy="128" r="5.5" stroke="var(--acc-ink)"/>
          <circle class="dm-ride-dot" cx="424" cy="128" r="5.5" stroke="var(--ok)"/>

          <!-- Stop labels below the road -->
          <text class="dm-ride-stop-km" x="46" y="158" text-anchor="middle">${esc(shopLbl)}</text>
          <text class="dm-ride-stop-km" x="172" y="158" text-anchor="middle">${esc(km1)}</text>
          <text class="dm-ride-stop-fee f1" x="172" y="177" text-anchor="middle">${esc(f30)}</text>
          <text class="dm-ride-stop-km" x="298" y="158" text-anchor="middle">${esc(km2)}</text>
          <text class="dm-ride-stop-fee f2" x="298" y="177" text-anchor="middle">${esc(f40)}</text>
          <text class="dm-ride-stop-km" x="424" y="158" text-anchor="middle">${esc(km3)}</text>
          <text class="dm-ride-stop-fee f3" x="424" y="177" text-anchor="middle">${esc(f50)}</text>

          <!-- Animated side-view delivery motorcycle -->
          <g transform="translate(46,125)">
            <g class="dm-ride-moto">
              <ellipse cx="1" cy="2" rx="22" ry="3.2" fill="var(--w-ink)" opacity=".14"/>
              <g class="dm-ride-moto-bob">
                <!-- Soft headlight beam -->
                <polygon points="20,-18 46,-26 46,-9" fill="url(#dmHeadBeam)"/>
                <!-- Wheels -->
                <circle cx="-14" cy="-7" r="7" fill="var(--w-bg)" stroke="var(--w-ink)" stroke-width="2.4"/>
                <circle cx="-14" cy="-7" r="2.2" fill="var(--w-mut)"/>
                <circle cx="15" cy="-7" r="7" fill="var(--w-bg)" stroke="var(--w-ink)" stroke-width="2.4"/>
                <circle cx="15" cy="-7" r="2.2" fill="var(--w-mut)"/>
                <!-- Chassis & fork -->
                <path d="M-14 -7 L-3 -7 L7 -17 L15 -7" stroke="var(--acc-fill)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M-14 -14 L2 -14 L10 -22 L16 -22" stroke="var(--w-ink)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <!-- Orange insulated delivery box -->
                <rect x="-24" y="-29" width="15" height="13" rx="3" fill="var(--ora-fill)" stroke="var(--w-bg)" stroke-width="1.4"/>
                <line x1="-21" y1="-22.5" x2="-12" y2="-22.5" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity=".85"/>
                <!-- Rider -->
                <path d="M-4 -15 L2 -26 L12 -22" stroke="var(--w-ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="4" cy="-32" r="4.8" fill="var(--acc-fill)" stroke="var(--w-bg)" stroke-width="1.3"/>
                <path d="M6 -33 L9.5 -32.5" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>`;
  }

  function renderWebsite() {
    ensurePreviewMerchants();
    const allMerchants = S.merchants || [];
    const shopCount = allMerchants.length ? allMerchants.length : 8;
    const botHref = typeof tgBotHref === 'function' ? tgBotHref() : '';
    const botUser = (S.tgBot && S.tgBot.botUsername) || 'GoDeliveryEtBot';
    const faqIdx = typeof S.landFaq === 'number' ? S.landFaq : -1;
    const faqs = getFaqs();
    const backBtn = S.gate === 'webinfo'
      ? `<div style="padding:14px 0 0"><button type="button" class="dm-btn-sec" onclick="S.gate=S.tok?'ok':'loc';draw();scrollTo(0,0)">${ico('arrowLeft', 16)} ${esc(T('Back to App', 'ወደ መተግበሪያው ተመለስ'))}</button></div>`
      : '';
    const devCreditHtml = S.lang === 'am'
      ? `<span class="dm-dev-wrap">በ<a class="dm-dev-link" href="${esc(SOCIAL.developerInstagram)}" target="_blank" rel="noopener noreferrer">በአሉ ደረሰ (Bealu Derese)</a> የተሰራ</span>`
      : `<span class="dm-dev-wrap">Developed by <a class="dm-dev-link" href="${esc(SOCIAL.developerInstagram)}" target="_blank" rel="noopener noreferrer">Bealu Derese</a></span>`;

    const wb = webBrand();
    const ios = typeof isIosDevice === 'function' && isIosDevice();
    const iosCta = T('App for iOS soon', 'የiOS መተግበሪያ በቅርቡ');
    const heroHeadline = S.lang === 'am'
      ? `ምግብ እና የዕለት ፍላጎቶች፣ በ<span class="ora">ዱራሜ</span> ወደ በርዎ`
      : `Food &amp; everyday essentials, delivered across <span class="ora">Durame</span>`;

    const countByVertical = v => {
      if (allMerchants.length) return allMerchants.filter(m => m.vertical === v).length;
      return v === 'Food' ? 8 : 0;
    };
    const categories = [
      {
        key: 'Food',
        ico: 'utensils',
        ora: true,
        title: T('Fresh meals, pastry & juice', 'ትኩስ ምግብ፣ ኬክ እና ጁስ'),
        desc: T('Burgers, pizza, traditional Ethiopian dishes, bakery cakes, and cold spris from Durame kitchens.', 'በርገር፣ ፒዛ፣ ባህላዊ ምግቦች፣ ትኩስ ኬክና ዳቦ እንዲሁም ቀዝቃዛ ስፕሪስ ከዱራሜ ምግብ ቤቶች።'),
        ctaLive: T('Browse food', 'ምግብ ይዩ')
      },
      {
        key: 'Grocery',
        ico: 'cart',
        ora: false,
        title: T('Groceries & Staples', 'ግሮሰሪ እና አስቤዛ'),
        desc: T('Fresh produce, cooking oil, eggs, and everyday household staples delivered from Durame grocers.', 'ትኩስ አትክልት፣ ዘይት፣ እንቁላልና የዕለት አስቤዛ ከዱራሜ ግሮሰሪዎች።'),
        ctaLive: T('Browse grocery →', 'ግሮሰሪ ይዩ →')
      },
      {
        key: 'Local Retail',
        ico: 'gift',
        ora: true,
        title: T('Retail & Gifts', 'ልዩ ልዩ ሱቆች እና ስጦታ'),
        desc: T('Neighborhood gifts, everyday accessories, clothing, and local retail shops across town.', 'የስጦታ ዕቃዎች፣ ልዩ ልዩ ቁሳቁሶች እና የሰፈር ሱቆች።'),
        ctaLive: T('Browse retail →', 'ሱቆችን ይዩ →')
      },
      {
        key: 'Construction Material',
        ico: 'wrench',
        ora: false,
        title: T('Compact Hardware', 'የግንባታ መሳሪያዎች'),
        desc: T('Motorbike-sized hardware, fasteners, electrical parts, and plumbing essentials.', 'በሞተር የሚጫኑ የግንባታ፣ የኤሌክትሪክ እና የቧንቧ መሳሪያዎች።'),
        ctaLive: T('Browse hardware →', 'መሳሪያዎችን ይዩ →')
      }
    ];

    const route = getRouteState();
    return `
    <a class="dm-skip" href="#dm-main-content">${esc(T('Skip to main content', 'ወደ ዋናው ይዘት እለፍ'))}</a>
    <div class="dm-navwrap" id="dmNavWrap">
      <header class="dm-nav">
        <div class="dm-brand-row">
          <a class="dm-brand" href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false">
            <img src="icon-192.png" alt="${esc(wb)} logo" width="29" height="29" decoding="async">
            <span>${esc(wb)}</span>
          </a>
        </div>
        <nav class="dm-links" aria-label="Primary">
          <a href="#dm-live-spots" data-sec="dm-live-spots" onclick="landScroll('dm-live-spots');return false">${esc(T('Spots', 'ሱቆች'))}</a>
          <a href="#dm-services" data-sec="dm-services" onclick="landScroll('dm-services');return false">${esc(T('Services', 'አገልግሎቶች'))}</a>
          <a href="#dm-how" data-sec="dm-how" onclick="landScroll('dm-how');return false">${esc(T('How It Works', 'አሰራሩ'))}</a>
          <a href="#dm-coverage-sec" data-sec="dm-coverage-sec" onclick="landScroll('dm-coverage-sec');return false">${esc(T('Fees', 'ዋጋና ክልል'))}</a>
          <a href="#dm-partner" data-sec="dm-partner" onclick="landScroll('dm-partner');return false">${esc(T('Partner', 'አጋር ይሁኑ'))}</a>
        </nav>
        <div class="dm-nav-r">
          <button type="button" class="dm-nav-util dm-nav-theme" aria-label="${esc(S.theme === 'light' ? L('Dark') : L('Light'))}" title="${esc(S.theme === 'light' ? L('Dark') : L('Light'))}" onclick="setTheme(S.theme==='light'?'dark':'light')">${ico(S.theme === 'light' ? 'moon' : 'sun', 16, 'si m0')}</button>
          <button type="button" class="dm-nav-util" aria-label="${esc(S.lang === 'am' ? 'Switch to English' : 'ወደ አማርኛ ቀይር')}" onclick="setLang('${S.lang === 'am' ? 'en' : 'am'}')">${S.lang === 'am' ? 'EN' : 'አማ'}</button>
          <span class="dm-nav-sep" aria-hidden="true"></span>
          <button type="button" class="dm-nav-login" onclick="goLogin()">${esc(L('Log in'))}</button>
          <button type="button" class="dm-nav-cta" onclick="observeDurame()">${esc(T('Order Now', 'አሁን ይዘዙ'))}</button>
          <button type="button" class="dm-mmenu" aria-label="${esc(L('Menu'))}" aria-expanded="${!!S.webMenuOpen}" aria-controls="dmWebMenu" onclick="toggleMenu()">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </header>
    </div>

    ${backBtn}

    <div class="dm-hero-wrap" id="dm-main-content">
      <section class="dm-hero" id="top">
        <div class="dm-hero-copy">
          <h1 class="dm-h1">${heroHeadline}</h1>
          <p class="dm-lead">${esc(T('Order from local Durame restaurants, bakeries, and shops. Pay cash at your door and follow your rider live on the map.', 'በዱራሜ ካሉ ምግብ ቤቶች፣ ኬክ ቤቶችና ሱቆች ይዘዙ። ሲደርስዎት በጥሬ ገንዘብ ይክፈሉ፤ አድራሽዎንም በካርታ ይከታተሉ።'))}</p>
          <div class="dm-cta-row">
            <button type="button" class="dm-btn-pri" onclick="observeDurame()">${esc(T('Browse Shops', 'ሱቆችን ይዩ'))}</button>
            <button type="button" class="dm-btn-sec" onclick="installApp()">${ico(ios ? 'send' : 'download', 16)} ${esc(ios ? iosCta : T('Download Android App', 'የአንድሮይድ መተግበሪያ'))}</button>
          </div>
          <div class="dm-hero-stats" aria-label="${esc(T('Service summary', 'የአገልግሎት ማጠቃለያ'))}">
            <div class="dm-hstat">
              <b>${esc(T(`${shopCount} open spots`, `${shopCount} ክፍት ሱቆች`))}</b>
              <span>${esc(T('Across Durame', 'በመላው ዱራሜ'))}</span>
            </div>
            <div class="dm-hstat">
              <b class="ora">${esc(T('From ETB 30', 'ከ30 ብር'))}</b>
              <span>${esc(T('ETB 10 per extra km', 'ተጨማሪ ኪ.ሜ 10 ብር'))}</span>
            </div>
            <div class="dm-hstat">
              <b>${esc(T('Pay on arrival', 'ሲደርስ ክፍያ'))}</b>
              <span>${esc(T('Cash with live tracking', 'ጥሬ ገንዘብ እና ቀጥታ ካርታ'))}</span>
            </div>
          </div>
        </div>
        <div class="dm-phone-col">${renderHeroPreview(botHref, botUser, route)}</div>
      </section>
    </div>

    ${renderLiveSpotsSection(allMerchants)}

    <section class="dm-sec dm-band" id="dm-services">
      <div class="dm-sec-hd">
        <div class="dm-sec-ey">${esc(T('What We Deliver', 'የምናደርሳቸው'))}</div>
        <h2>${esc(T('Order food today, with more shops joining across Durame', 'ዛሬ ምግብ ይዘዙ፤ ተጨማሪ የዱራሜ ሱቆች በቅርቡ ይቀላቀላሉ'))}</h2>
      </div>
      <div class="dm-cat-matrix">
        ${categories.map(c => {
          const isLive = countByVertical(c.key) > 0;
          return `<button type="button" class="dm-cat-cell" onclick="landBrowseCategory('${c.key}')">
            <span class="dm-icobox${c.ora ? ' ora' : ''}" aria-hidden="true">${ico(c.ico, 20)}</span>
            <span class="dm-cat-body">
              <span class="dm-cat-hd">
                <h3>${esc(c.title)}</h3>
                <span class="dm-cat-state${isLive ? ' live' : ''}">${esc(isLive ? T('Live now', 'ክፍት ነው') : T('Onboarding', 'በመመዝገብ ላይ'))}</span>
              </span>
              <p>${esc(c.desc)}</p>
              ${isLive ? `<span class="dm-cat-go">${esc(c.ctaLive)} <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>` : ''}
            </span>
          </button>`;
        }).join('')}
      </div>
    </section>

    <section class="dm-sec" id="dm-how">
      <div class="dm-how-split">
        <div class="dm-how-intro">
          <div class="dm-sec-hd">
            <div class="dm-sec-ey">${esc(T('How It Works', 'አሰራሩ'))}</div>
            <h2>${esc(T('From tap to doorstep in 3 steps', 'በ3 ቀላል ደረጃዎች ወደ በርዎ'))}</h2>
            <p>${esc(T('No subscription fees or upfront card required. Browse free, see your delivery fee before confirming, and pay on arrival.', 'ምንም ወርሃዊ ክፍያ የለም። በነፃ ይምረጡ፣ የማድረሻ ዋጋውን አስቀድመው ይዩና ዕቃው ሲደርስ ይክፈሉ።'))}</p>
          </div>
          <a class="dm-how-link" href="#dm-coverage-sec" onclick="landScroll('dm-coverage-sec');return false">${esc(T('See delivery fees & coverage', 'የማድረሻ ዋጋና ክልል ይዩ'))} <span aria-hidden="true">→</span></a>
        </div>
        <ol class="dm-steps">
          <li class="dm-step">
            <div class="dm-step-rail" aria-hidden="true"><span class="dm-step-num">01</span><span class="dm-step-line"></span></div>
            <div class="dm-step-body">
              <h3>${esc(T('Pick a shop and add items', 'ሱቅ መርጠው ዕቃዎችን ያስገቡ'))}</h3>
              <p>${esc(T('Browse Durame menus on this website, the Android app, or @' + botUser + ' on Telegram and add any extras you want.', 'በዱራሜ ያሉ ሱቆችን በድረ-ገጽ፣ በአንድሮይድ መተግበሪያ ወይም በቴሌግራም @' + botUser + ' ይምረጡ።'))}</p>
            </div>
          </li>
          <li class="dm-step">
            <div class="dm-step-rail" aria-hidden="true"><span class="dm-step-num">02</span><span class="dm-step-line"></span></div>
            <div class="dm-step-body">
              <h3>${esc(T('Pin your address and confirm', 'አድራሻዎን መርጠው ያረጋግጡ'))}</h3>
              <p>${esc(T('Share your GPS or pick a Durame neighborhood landmark to see the exact distance-based fee before placing your order.', 'ያሉበትን ቦታ ወይም ሰፈር ይምረጡ፤ የማድረሻ ዋጋውን በግልጽ አይተው ትዕዛዝዎን ያረጋግጡ።'))}</p>
            </div>
          </li>
          <li class="dm-step">
            <div class="dm-step-rail" aria-hidden="true"><span class="dm-step-num">03</span><span class="dm-step-line"></span></div>
            <div class="dm-step-body">
              <h3>${esc(T('Track live and pay at your door', 'በካርታ ይከታተሉና ሲደርስ ይክፈሉ'))}</h3>
              <p>${esc(T('Follow your rider on the live map, share your SMS handover code on arrival, and pay cash on delivery.', 'አድራሽዎን በካርታ ይከታተሉ፤ ዕቃው ሲደርስ በSMS የተላከውን ኮድ ሰጥተው በጥሬ ገንዘብ ይክፈሉ።'))}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="dm-sec dm-band" id="dm-coverage-sec">
      ${renderCoverageInfo()}
    </section>

    <section class="dm-sec" id="dm-app">
      <div class="dm-app-split">
        <div class="dm-app-copy">
          <div class="dm-sec-ey">${esc(ios ? T('iPhone & iPad · Coming Soon', 'ለiPhone እና iPad · በቅርቡ') : T('Android & Telegram', 'አንድሮይድ እና ቴሌግራም'))}</div>
          <h2>${esc(ios ? T('iOS app coming soon — order on web, Telegram, or phone', 'የiOS መተግበሪያ በቅርቡ — በድረ-ገጽ፣ በቴሌግራም ወይም በስልክ ይዘዙ') : T('Order from your phone, your way', 'ከስልክዎ በሚመችዎ መንገድ ይዘዙ'))}</h2>
          <p>${esc(ios ? T('Our dedicated iPhone app is on the way. Until then, order anytime right here on the website, via @' + botUser + ' on Telegram, or by calling our Durame team.', 'ለiPhone የሚሆነው መተግበሪያችን በቅርቡ ይለቀቃል። እስከዚያው በዚህ ድረ-ገጽ፣ በቴሌግራም (@' + botUser + ') ወይም በስልክ በቀጥታ ማዘዝ ይችላሉ።') : T('Install the Android app for saved Durame addresses and instant delivery alerts, or order straight through @' + botUser + ' on Telegram with nothing to install.', 'የተቀመጡ የዱራሜ አድራሻዎችን እና ፈጣን ማሳወቂያዎችን ለማግኘት የአንድሮይድ መተግበሪያውን ይጫኑ — ወይም ምንም ሳይጭኑ በቴሌግራም @' + botUser + ' ይዘዙ።'))}</p>
          <ul class="dm-app-pts">
            <li>${ico('check', 16)}<span>${esc(T('Saved Durame addresses & one-tap repeat orders', 'የተቀመጡ የዱራሜ አድራሻዎች እና ፈጣን ድጋሚ ትዕዛዝ'))}</span></li>
            <li>${ico('check', 16)}<span>${esc(T('Live rider notifications and 4-digit handover PIN', 'ቀጥታ የአድራሽ ማሳወቂያ እና ባለ 4-አሃዝ መረከቢያ ኮድ'))}</span></li>
            <li>${ico('check', 16)}<span>${esc(T('Zero-install ordering anytime on @' + botUser, 'ምንም ሳይጭኑ በማንኛውም ሰዓት በ @' + botUser + ' ይዘዙ'))}</span></li>
          </ul>
          <div class="dm-cta-row">
            <button type="button" class="dm-btn-ora" onclick="installApp()">${ico(ios ? 'send' : 'download', 16)} ${esc(ios ? iosCta : T('Download Android App', 'የአንድሮይድ መተግበሪያ አውርድ'))}</button>
            ${ios ? `<a class="dm-btn-pri" style="text-decoration:none" href="tel:${SOCIAL.phones[0]}">${ico('headphones', 16)} ${esc(T('Call', 'ይደውሉ'))} ${SOCIAL.phones[0]}</a>` : ''}
            ${botHref
              ? `<button type="button" class="dm-btn-sec" data-href="${esc(botHref)}" onclick="openTgSheet(this.dataset.href)">${ico('send', 16)} ${esc(T('Open Telegram Bot', 'ቴሌግራም ቦት ክፈት'))}</button>`
              : `<a class="dm-btn-sec" href="https://t.me/${encodeURIComponent(botUser)}" target="_blank" rel="noopener noreferrer">${ico('send', 16)} ${esc(T('Open Telegram Bot', 'ቴሌግራም ቦት ክፈት'))}</a>`}
          </div>
          ${ios ? '' : `<div class="dm-app-note">${esc(T('Official Android APK · Direct install for any Android phone', 'ኦፊሴላዊ የአንድሮይድ APK · በማንኛውም አንድሮይድ ስልክ ላይ ይሰራል'))}</div>`}
        </div>
        <div class="dm-app-stage" aria-hidden="true">
          <div class="dm-app-glow"></div>
          <div class="dm-device">
            <div class="dm-device-scr">
              <div class="dm-device-top">
                <span>9:41</span>
                <span class="dm-device-cam"></span>
                <span>5G · 94%</span>
              </div>
              <div class="dm-device-hd">
                <span class="dm-device-brand"><img src="icon-192.png" alt="" width="22" height="22" decoding="async">${esc(wb)}</span>
                <span class="dm-device-city">${esc(T('Durame', 'ዱራሜ'))}</span>
              </div>
              <div class="dm-notif-slot">
                <div class="dm-notif n1">
                  <span class="dm-notif-ico ora">${ico('check', 16)}</span>
                  <span class="dm-notif-txt">
                    <b>${esc(T('Order accepted', 'ትዕዛዝ ተቀባይነት አገኘ'))}</b>
                    <span>${esc(T('Kitchen is preparing your meal', 'ምግብዎ በመዘጋጀት ላይ ነው'))}</span>
                  </span>
                </div>
                <div class="dm-notif n2">
                  <span class="dm-notif-ico acc">${ico('bike', 16)}</span>
                  <span class="dm-notif-txt">
                    <b>${esc(T('Rider on the way', 'አድራሹ በመንገድ ላይ ነው'))}</b>
                    <span>${esc(T('Live map active · Circle, Durame', 'ቀጥታ ካርታ · አደባባይ፣ ዱራሜ'))}</span>
                  </span>
                </div>
                <div class="dm-notif n3">
                  <span class="dm-notif-ico ok">${ico('shield', 16)}</span>
                  <span class="dm-notif-txt">
                    <b>${esc(T('Arriving at your door', 'በርዎ ላይ ደርሷል'))}</b>
                    <span>${esc(T('PIN 4829 · Pay cash at door', 'ኮድ 4829 · ሲደርስ በጥሬ ገንዘብ'))}</span>
                  </span>
                </div>
              </div>
              <div class="dm-mini-ord">
                <div class="dm-mini-ord-hd">
                  <b>Success Restaurant</b>
                  <span>${esc(T('ETB 30 fee', '30 ብር ማድረሻ'))}</span>
                </div>
                <div class="dm-mini-bars">
                  <span class="dm-mini-seg s1"></span>
                  <span class="dm-mini-seg s2"></span>
                  <span class="dm-mini-seg s3"></span>
                </div>
                <div class="dm-mini-lbls">
                  <span>${esc(T('Preparing', 'በመዘጋጀት ላይ'))}</span>
                  <span>${esc(T('On the way', 'በመንገድ ላይ'))}</span>
                  <span>${esc(T('At door', 'በር ላይ'))}</span>
                </div>
              </div>
              <div class="dm-mini-saved">
                <span>${esc(T('Saved address', 'የተቀመጠ አድራሻ'))}</span>
                <b>${esc(T('Circle, Durame', 'አደባባይ፣ ዱራሜ'))}</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="dm-sec dm-band" id="dm-partner">
      <div class="dm-sec-hd">
        <div class="dm-sec-ey">${esc(T('For Businesses & Riders', 'ለባለሱቆች እና ለአድራሾች'))}</div>
        <h2>${esc(T('Partner with ' + wb + ' in Durame', 'በዱራሜ ከ ' + wb + ' ጋር ይስሩ'))}</h2>
        <p>${esc(T('Join Durame’s local delivery network — whether you run a shop or ride a motorbike around town.', 'በዱራሜ ሱቅ ቢኖርዎትም ሆነ በሞተር ማድረስ ቢፈልጉ በቀላሉ ይቀላቀሉ።'))}</p>
      </div>
      <div class="dm-tracks">
        <div class="dm-track dm-track-shop">
          <div class="dm-track-top">
            <span class="dm-track-role">${ico('briefcase', 15)} ${esc(T('Shops & Restaurants', 'ሱቆች እና ምግብ ቤቶች'))}</span>
            <span class="dm-track-meta">${esc(T('2-min signup', 'የ2 ደቂቃ ምዝገባ'))}</span>
          </div>
          <h3>${esc(T('Reach customers across Durame without your own fleet', 'የራስዎ አድራሽ ሳያስፈልግዎት በመላው ዱራሜ ይሽጡ'))}</h3>
          <p class="dm-track-lead">${esc(T('Restaurants, bakeries, grocers, and local retail shops can onboard online and start taking orders fast.', 'ምግብ ቤቶች፣ ኬክ ቤቶች፣ ግሮሰሪዎች እና ሱቆች በኦንላይን ተመዝግበው ወዲያውኑ ትዕዛዝ መቀበል ይችላሉ።'))}</p>
          <ul class="dm-track-pts">
            <li><span class="ck">${ico('check', 15)}</span><span><b>${esc(T('Menu setup included:', 'የሜኑ ዝግጅት:'))}</b> ${esc(T('We verify your shop, prepare menu photos, and activate your store.', 'ሱቅዎን አረጋግጠን የምግብ ፎቶዎችን አዘጋጅተን ወደ ስራ እናስገባለን።'))}</span></li>
            <li><span class="ck">${ico('check', 15)}</span><span><b>${esc(T('Riders dispatched automatically:', 'ዝግጁ አድራሾች:'))}</b> ${esc(T('Orders alert your phone while our riders handle pickup and delivery.', 'ትዕዛዝ ሲመጣ ወዲያውኑ ይደርስዎታል፤ አድራሾቻችንም ያደርሱልዎታል።'))}</span></li>
            <li><span class="ck">${ico('check', 15)}</span><span><b>${esc(T('Clear payout statements:', 'ግልጽ የሂሳብ ዝርዝር:'))}</b> ${esc(T('Track every completed order, customer rating, and settlement in one place.', 'እያንዳንዱን ትዕዛዝ፣ የደንበኛ ደረጃ እና ሂሳብ በግልጽ ይከታተሉ።'))}</span></li>
          </ul>
          <div class="dm-track-act">
            <button type="button" class="dm-btn-pri" onclick="S.gate='mreg';draw();scrollTo(0,0)">${esc(T('Register Your Shop', 'ሱቅዎን ያስመዝግቡ'))}</button>
          </div>
        </div>
        <div class="dm-track dm-track-rider">
          <div class="dm-track-top">
            <span class="dm-track-role">${ico('bike', 15)} ${esc(T('Durame Riders', 'የዱራሜ አድራሾች'))}</span>
            <span class="dm-track-meta">${esc(T('Flexible shifts', 'በሚመችዎት ሰዓት'))}</span>
          </div>
          <h3>${esc(T('Deliver around town and earn on every trip', 'በከተማው እያደረሱ በእያንዳንዱ ጉዞ ገቢ ያግኙ'))}</h3>
          <p class="dm-track-lead">${esc(T('Ride short, predictable Durame routes with clear distance earnings and simple cash handover.', 'በዱራሜ አጫጭር መንገዶች በግልጽ የጉዞ ክፍያ እና ቀላል የርክክብ ስርዓት ይስሩ።'))}</p>
          <ul class="dm-track-pts">
            <li><span class="ck">${ico('check', 15)}</span><span><b>${esc(T('Short town routes:', 'አጫጭር መንገዶች:'))}</b> ${esc(T('Quick pickups from local kitchens and shops to nearby Durame neighborhoods.', 'ከዱራሜ ምግብ ቤቶች እና ሱቆች ወደ ቅርብ ሰፈሮች ፈጣን ማድረስ።'))}</span></li>
            <li><span class="ck">${ico('check', 15)}</span><span><b>${esc(T('Transparent trip fees:', 'ግልጽ የጉዞ ገቢ:'))}</b> ${esc(T('Clear distance-based delivery fees tracked on every completed drop-off.', 'ለእያንዳንዱ የርቀት ማድረስ ግልጽ የክፍያ ዝርዝር።'))}</span></li>
            <li><span class="ck">${ico('check', 15)}</span><span><b>${esc(T('Live map & handover PIN:', 'ቀጥታ ካርታ እና ኮድ:'))}</b> ${esc(T('Built-in route pins and 4-digit code confirmation for safe cash collection.', 'የደንበኛ ቦታ ካርታ እና ባለ 4-አሃዝ የመረከቢያ ኮድ።'))}</span></li>
          </ul>
          <div class="dm-track-act">
            <button type="button" class="dm-btn-sec" onclick="landScrollContact('Become a Rider')">${esc(T('Apply as a Rider', 'አድራሽ ለመሆን ያመልክቱ'))}</button>
          </div>
        </div>
      </div>
    </section>

    <section class="dm-sec" id="dm-faq">
      <div class="dm-faq-split">
        <div class="dm-faq-intro">
          <div class="dm-sec-ey">${esc(T('Common Questions', 'የተለመዱ ጥያቄዎች'))}</div>
          <h2>${esc(T('Answers for customers & partners', 'ለደንበኞችና ለባለሱቆች መልሶች'))}</h2>
          <p>${esc(T('Quick details on delivery speed, distance fees, cancellations, and partnering with us in Durame.', 'ስለ ማድረስ ፍጥነት፣ የርቀት ክፍያ፣ ትዕዛዝ ስረዛ እና በዱራሜ አጋር ስለመሆን ፈጣን መልሶች።'))}</p>
          <a class="dm-faq-jump" href="#dm-contact" onclick="landScroll('dm-contact');return false">${esc(T('Still have a question? Reach our team →', 'ተጨማሪ ጥያቄ አለዎት? ያግኙን →'))}</a>
        </div>
        <div>
          <div class="dm-faq">
            ${(S.landFaqAll ? faqs : faqs.slice(0, 5)).map((item, i) => {
              const open = faqIdx === i;
              const btnId = 'dm-faq-btn-' + i;
              const panelId = 'dm-faq-panel-' + i;
              return `<div class="dm-fitem">
                <button type="button" id="${btnId}" class="dm-fq" aria-expanded="${open}" aria-controls="${panelId}" onclick="landToggleFaq(${i})">
                  <span>${esc(item.q)}</span>
                  <span class="dm-fq-ico" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 4v12M4 10h12"/></svg></span>
                </button>
                ${open ? `<div id="${panelId}" class="dm-fa" role="region" aria-labelledby="${btnId}">${item.html ? item.html : esc(item.a)}</div>` : ''}
              </div>`;
            }).join('')}
          </div>
          ${faqs.length > 5 ? `<div class="dm-faq-more"><button type="button" class="dm-btn-sec" style="min-height:44px;padding:8px 18px;font-size:13.5px" onclick="S.landFaqAll=!S.landFaqAll;draw()">${esc(S.landFaqAll ? T('Show fewer questions', 'ጥቂት ጥያቄዎችን አሳይ') : T(`Show all ${faqs.length} questions`, `ሁሉንም ${faqs.length} ጥያቄዎች ይዩ`))}</button></div>` : ''}
        </div>
      </div>
    </section>

    <section class="dm-sec" id="dm-contact">
      <div class="dm-reach-band">
        <div class="dm-reach-main">
          <div class="dm-sec-ey">${esc(T('Contact & Socials', 'አድራሻና ማህበራዊ ገጾች'))}</div>
          <h2>${esc(T('Reach our Durame team directly', 'በዱራሜ በቀጥታ ያግኙን'))}</h2>
          <p>${esc(T('Call to order, ask about a delivery, or join as a shop or rider — Durame, Kembata Zone, daily 7:30 AM – 10:00 PM.', 'በስልክ ለማዘዝ፣ ስለ ትዕዛዝ ለመጠየቅ ወይም እንደ ሱቅ እና አድራሽ ለመቀላቀል — ዱራሜ፣ ከምባታ ዞን፣ በየቀኑ 1:30 – 4:00 (ምሽት)።'))}</p>
          <div class="dm-cta-row">
            <a class="dm-btn-pri" style="text-decoration:none" href="tel:${SOCIAL.phones[0]}">${ico('headphones', 17)} ${esc(T('Call', 'ይደውሉ'))} ${SOCIAL.phones[0]}</a>
            <a class="dm-btn-sec" href="${esc(botHref || SOCIAL.telegramChannel)}" target="_blank" rel="noopener noreferrer">${ico('send', 16)} @${esc(botUser)}</a>
          </div>
          <div class="dm-reach-alt">
            <a class="dm-reach-sublink mono" href="tel:${SOCIAL.phones[1]}">${ico('headphones', 14)} ${SOCIAL.phones[1]}</a>
            <a class="dm-reach-sublink" href="mailto:${esc(SOCIAL.email)}">${ico('mail', 14)} ${esc(SOCIAL.email)}</a>
          </div>
        </div>
        <div class="dm-reach-channels">
          <div class="dm-reach-ch-lbl">${esc(T('Follow ' + wb, wb + ' ን ይከተሉ'))}</div>
          <div class="dm-ch-pills">
            <a class="dm-ch-pill" href="${esc(SOCIAL.telegramChannel)}" target="_blank" rel="noopener noreferrer" aria-label="Telegram @Godeliveryet">${SOC_ICO.telegram}<span>Telegram</span></a>
            <a class="dm-ch-pill" href="${esc(SOCIAL.instagram)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${SOC_ICO.instagram}<span>Instagram</span></a>
            <a class="dm-ch-pill" href="${esc(SOCIAL.twitter)}" target="_blank" rel="noopener noreferrer" aria-label="X @Godeliveryet">${SOC_ICO.twitter}<span>X</span></a>
            <a class="dm-ch-pill" href="${esc(SOCIAL.tiktok)}" target="_blank" rel="noopener noreferrer" aria-label="TikTok">${SOC_ICO.tiktok}<span>TikTok</span></a>
          </div>
        </div>
      </div>
    </section>
    <footer class="dm-footer dm-band">
      <div class="dm-ft-top">
        <div class="dm-ft-brand">
          <div class="dm-brand static" style="color:var(--w-ink)">
            <img src="icon-192.png" alt="" width="28" height="28" decoding="async">
            <span>${esc(wb)}</span>
          </div>
          <p class="dm-ft-desc">${esc(T('Set to GO. Right on time.', 'ሁሌም ዝግጁ፣ ሁሌም በሰዓቱ።'))}</p>
          <span class="dm-ft-status"><span class="dm-ft-dot" aria-hidden="true"></span>${esc(T('Durame, Kembata Zone · Daily 7:30 AM – 10:00 PM', 'ዱራሜ፣ ከምባታ ዞን · በየቀኑ 1:30 – 4:00 (ምሽት)'))}</span>
        </div>
        <div class="dm-ft-cols">
          <nav aria-label="${esc(T('Services', 'አገልግሎቶች'))}">
            <h3 class="dm-ft-h">${esc(T('Services', 'አገልግሎቶች'))}</h3>
            <div class="dm-flist">
              <button type="button" onclick="landBrowseCategory('Food')">${esc(T('Food Delivery', 'የምግብ ማድረስ'))}</button>
              <button type="button" onclick="landBrowseCategory('Grocery')">${esc(T('Grocery Delivery', 'የአስቤዛ ማድረስ'))}</button>
              <button type="button" onclick="landBrowseCategory('Local Retail')">${esc(T('Retail', 'ልዩ ልዩ ሱቆች'))}</button>
              <button type="button" onclick="landBrowseCategory('Construction Material')">${esc(T('Construction Tools', 'የግንባታ መሳሪያዎች'))}</button>
            </div>
          </nav>
          <nav aria-label="${esc(T('Platform', 'መድረክ'))}">
            <h3 class="dm-ft-h">${esc(T('Platform', 'መድረክ'))}</h3>
            <div class="dm-flist">
              <button type="button" onclick="observeDurame()">${esc(T('Browse Durame', 'የዱራሜ ሱቆችን ይዩ'))}</button>
              <button type="button" onclick="S.gate='mreg';draw();scrollTo(0,0)">${esc(L('Partner with us'))}</button>
              <button type="button" onclick="landScroll('dm-contact')">${esc(T('Ride With Us', 'ከእኛ ጋር ይስሩ'))}</button>
              <button type="button" onclick="landScroll('dm-faq')">${esc(T('FAQ', 'ጥያቄና መልስ'))}</button>
              <button type="button" onclick="installApp()">${esc(ios ? iosCta : L('Install app'))}</button>
            </div>
          </nav>
        </div>
      </div>
      <div class="dm-ft-mark" aria-hidden="true">${esc(wb)}</div>
      <div class="dm-fbot">
        <span>© ${new Date().getFullYear()} ${esc(wb)} · ${devCreditHtml}</span>
        <div class="dm-flegal">
          <button type="button" onclick="landOpenLegal('privacy')">${esc(T('Privacy Policy', 'ግላዊነት'))}</button>
          <button type="button" onclick="landOpenLegal('terms')">${esc(T('Terms', 'ደንቦች'))}</button>
          <button type="button" onclick="landOpenLegal('prohibited')">${esc(T('Prohibited Items', 'የማይደርሱ ዕቃዎች'))}</button>
          <button type="button" class="dm-ft-util" onclick="setLang(S.lang==='am'?'en':'am')">${S.lang === 'am' ? 'English' : 'አማርኛ'}</button>
          <button type="button" class="dm-ft-util" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="${esc(T('Back to top', 'ወደ ላይ ተመለስ'))}">${esc(T('Top', 'ወደ ላይ'))} ↑</button>
        </div>
      </div>
    </footer>`;
  }

  /* Centered Full-Screen Website Menu Overlay (scroll isolated from background) */
  function closeWebMenu(restoreFocus) {
    const wasOpen = !!S.webMenuOpen || !!document.getElementById('dmWebMenu');
    S.webMenuOpen = false;
    const old = document.getElementById('dmWebMenu');
    if (old) old.remove();
    const btn = document.querySelector('.dm-mmenu');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      if (restoreFocus && wasOpen) btn.focus();
    }
    if (typeof window._lockBgScroll === 'function' && !S.menuOpen) window._lockBgScroll(false);
  }
  window._closeWebMenuIfOpen = function () {
    if (S.webMenuOpen) { closeWebMenu(true); return true; }
    return false;
  };

  function renderWebMenu() {
    const old = document.getElementById('dmWebMenu');
    if (old) old.remove();
    if (!S.webMenuOpen || !isWebsiteMode()) return;
    if (typeof window._lockBgScroll === 'function') window._lockBgScroll(true);
    const wb = webBrand();
    const ios = typeof isIosDevice === 'function' && isIosDevice();
    const iosCta = T('App for iOS soon', 'የiOS መተግበሪያ በቅርቡ');
    const wrap = document.createElement('div');
    wrap.id = 'dmWebMenu';
    wrap.className = 'dm-webmenu';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', L('Menu'));
    const chev = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`;
    wrap.innerHTML = `
      <div class="dm-webmenu-top">
        <span class="dm-brand static"><img src="icon-192.png" alt="${esc(wb)} logo" width="29" height="29" decoding="async"><span>${esc(wb)}</span></span>
        <button type="button" class="dm-webmenu-close" id="dmWmX" aria-label="${esc(L('Close'))}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <nav class="dm-webmenu-list" aria-label="${esc(L('Menu'))}">
        <button type="button" class="dm-webmenu-link" data-act="spots"><span>${esc(T('Open Spots', 'ክፍት ሱቆች'))}</span>${chev}</button>
        <button type="button" class="dm-webmenu-link" data-act="services"><span>${esc(T('What We Deliver', 'የምናደርሳቸው'))}</span>${chev}</button>
        <button type="button" class="dm-webmenu-link" data-act="how"><span>${esc(T('How It Works', 'አሰራሩ'))}</span>${chev}</button>
        <button type="button" class="dm-webmenu-link" data-act="coverage"><span>${esc(T('Coverage & Fees', 'የማድረሻ ክልልና ዋጋ'))}</span>${chev}</button>
        <button type="button" class="dm-webmenu-link" data-act="app"><span>${esc(ios ? iosCta : T('Android & Telegram', 'አንድሮይድ እና ቴሌግራም'))}</span>${chev}</button>
        <button type="button" class="dm-webmenu-link" data-act="partner"><span>${esc(T('Partner With Us', 'አጋር ይሁኑ'))}</span>${chev}</button>
        <button type="button" class="dm-webmenu-link" data-act="faq"><span>${esc(T('FAQ', 'ጥያቄና መልስ'))}</span>${chev}</button>
        <button type="button" class="dm-webmenu-link" data-act="contact"><span>${esc(T('Contact & Socials', 'አድራሻና ማህበራዊ ገጾች'))}</span>${chev}</button>
      </nav>
      <div class="dm-webmenu-foot">
        <div class="dm-webmenu-toggles">
          <button type="button" class="dm-webmenu-lang" data-act="theme">${ico(S.theme === 'light' ? 'moon' : 'sun', 15, 'si m0')} ${esc(S.theme === 'light' ? L('Dark') : L('Light'))}</button>
          <button type="button" class="dm-webmenu-lang" data-act="lang">${S.lang === 'am' ? 'English' : 'አማርኛ'}</button>
        </div>
        <div class="dm-webmenu-acts">
          <button type="button" class="dm-webmenu-login" data-act="login">${esc(L('Log in'))}</button>
          <button type="button" class="dm-webmenu-cta" data-act="order">${esc(T('Order Now', 'አሁን ይዘዙ'))}</button>
        </div>
      </div>`;
    wrap.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const focusables = [...wrap.querySelectorAll('button:not([disabled]), a[href]')];
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.body.appendChild(wrap);
    const xBtn = document.getElementById('dmWmX');
    if (xBtn) {
      xBtn.onclick = () => closeWebMenu(true);
      xBtn.focus();
    }
    wrap.querySelectorAll('[data-cat]').forEach(b => {
      b.onclick = () => {
        const c = b.getAttribute('data-cat');
        closeWebMenu(false);
        landBrowseCategory(c);
      };
    });
    wrap.querySelectorAll('[data-act]').forEach(b => {
      b.onclick = () => {
        const a = b.getAttribute('data-act');
        if (a === 'lang') {
          setLang(S.lang === 'am' ? 'en' : 'am');
          return;
        }
        if (a === 'theme') {
          setTheme(S.theme === 'light' ? 'dark' : 'light');
          return;
        }
        closeWebMenu(false);
        if (a === 'spots') landScroll('dm-live-spots');
        else if (a === 'how') landScroll('dm-how');
        else if (a === 'services') landScroll('dm-services');
        else if (a === 'coverage') landScroll('dm-coverage-sec');
        else if (a === 'partner') landScroll('dm-partner');
        else if (a === 'faq') landScroll('dm-faq');
        else if (a === 'contact') landScroll('dm-contact');
        else if (a === 'app') landScroll('dm-app');
        else if (a === 'login') goLogin();
        else if (a === 'order') observeDurame();
      };
    });
  }

  const _tm0 = toggleMenu;
  toggleMenu = function (force) {
    if (isWebsiteMode()) {
      S.webMenuOpen = typeof force === 'boolean' ? force : !S.webMenuOpen;
      if (S.webMenuOpen) renderWebMenu();
      else closeWebMenu(true);
      const btn = document.querySelector('.dm-mmenu');
      if (btn) btn.setAttribute('aria-expanded', String(!!S.webMenuOpen));
      return;
    }
    closeWebMenu(false);
    return _tm0(force);
  };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && S.webMenuOpen) closeWebMenu(true);
  });

  /* Wrap viewKey, gate, renderDrawer, and draw cleanly */
  const _vk0 = viewKey;
  viewKey = function () {
    const base = _vk0();
    if (isWebsiteMode()) {
      const iosTag = typeof isIosDevice === 'function' && isIosDevice() ? 'ios' : 'std';
      return 'web:' + iosTag + ':' + (S.theme || 'dark') + ':' + (S.gate || '') + ':' + (S.lang || '') + ':' + webBrand() + ':' + (S.landCat || 'All') + ':' + (S.landFaq ?? -1) + ':' + (S.landFaqAll ? 1 : 0) + ':' + (S.landSpot ?? 0) + ':' + (S.landEstBusy ? 1 : 0) + ':' + ((S.merchants || []).length);
    }
    return base;
  };

  const _gateWeb = gate;
  gate = function () {
    if (isWebsiteMode()) return renderWebsite();
    return _gateWeb();
  };

  const _rd0 = renderDrawer;
  renderDrawer = function (animate) {
    _rd0(animate);
    const lists = document.querySelectorAll('#drawer .dr-list');
    if (lists && lists[1]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dr-item';
      btn.innerHTML = `<span class="dr-l">${ico('compass', 17)}<span>${esc(L('About, Contact & Socials'))}</span></span>`;
      btn.onclick = () => menuAct(() => {
        if (typeof standalone === 'function' && standalone()) {
          openContactDlg();
        } else {
          S.gate = 'webinfo';
          draw();
          scrollTo(0, 0);
        }
      });
      lists[1].appendChild(btn);
    }
  };

  function goWebWelcome() {
    if (typeof standalone === 'function' && standalone()) return;
    S.observe = false;
    S.mer = null;
    S.cartOpen = false;
    S.errandOpen = false;
    S.addrOpen = false;
    S.pickOpen = false;
    S.notesOpen = false;
    S.trackOpen = null;
    S.rv = null;
    S.rc = null;
    S.msg = '';
    S.gate = S.tok ? 'webinfo' : 'loc';
    draw();
    scrollTo(0, 0);
  }
  window.goWebWelcome = goWebWelcome;

  const _drawWeb = draw;
  draw = function () {
    const web = isWebsiteMode();
    document.body.classList.toggle('dm-web-on', web);
    if (!web) closeWebMenu();
    _drawWeb();
    const brandEl = document.getElementById('brand');
    if (brandEl) {
      const canReturnWelcome = typeof standalone === 'function' && !standalone() && !web;
      if (canReturnWelcome) {
        brandEl.style.cursor = 'pointer';
        brandEl.setAttribute('role', 'button');
        brandEl.setAttribute('tabindex', '0');
        brandEl.onclick = goWebWelcome;
        brandEl.onkeydown = e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            goWebWelcome();
          }
        };
      } else {
        brandEl.style.cursor = '';
        brandEl.removeAttribute('role');
        brandEl.removeAttribute('tabindex');
        brandEl.onclick = null;
        brandEl.onkeydown = null;
      }
    }
    if (web) syncNavScroll();
    if (web && S.webMenuOpen) renderWebMenu();
  };

  let navTick = false;
  function syncNavScroll() {
    const wrap = document.getElementById('dmNavWrap');
    if (!wrap) return;
    const y = window.scrollY || 0;
    wrap.classList.toggle('is-scrolled', y > 14);
    const links = wrap.querySelectorAll('.dm-links a[data-sec]');
    if (!links.length) return;
    let activeId = '';
    if (y > 200) {
      links.forEach(a => {
        const id = a.getAttribute('data-sec');
        const sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= 180) activeId = id;
      });
    }
    links.forEach(a => {
      const on = a.getAttribute('data-sec') === activeId;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (navTick || !isWebsiteMode()) return;
    navTick = true;
    requestAnimationFrame(() => {
      navTick = false;
      syncNavScroll();
    });
  }, { passive: true });

  if (isWebsiteMode()) {
    const ov = document.getElementById('permov');
    if (ov) ov.remove();
  }

  draw();
})();
