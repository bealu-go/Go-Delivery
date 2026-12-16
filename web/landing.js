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

/* Hero Section */
.dm-hero{display:grid;grid-template-columns:1fr;gap:30px;align-items:stretch;padding:32px 0 40px}
@media(min-width:940px){.dm-hero{grid-template-columns:1.1fr .9fr;gap:48px;padding:52px 0 56px}}
.dm-hero-copy{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;min-width:0}
.dm-kicker{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--ora);background:var(--ora-soft);border:1px solid var(--ora-bdr);border-radius:10px;padding:5px 11px;margin-bottom:14px;letter-spacing:.01em}
.dm-kicker-dot{width:7px;height:7px;border-radius:50%;background:var(--ora);flex:none}
.dm-h1{font-family:var(--font-disp);font-size:clamp(32px,4.2vw,52px);line-height:1.08;letter-spacing:-.025em;margin:0 0 16px;color:var(--w-ink);text-wrap:balance;max-width:17ch}
.dm-h1 .ora{color:var(--ora)}
.dm-lead{font-size:17px;line-height:1.6;color:var(--w-mut);max-width:52ch;margin:0 0 24px}
.dm-cta-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:20px}
.dm-btn-pri{background:var(--acc);color:#fff;border:0;border-radius:12px;padding:13px 24px;min-height:48px;font-size:15px;font-weight:700;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;box-shadow:0 10px 24px rgba(37,137,255,.26)}
.dm-btn-pri:hover{background:var(--acc-h)}
.dm-btn-ora{background:linear-gradient(135deg,var(--ora),var(--ora-h));color:#fff;border:0;border-radius:12px;padding:12px 20px;min-height:48px;font-size:15px;font-weight:700;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;box-shadow:0 10px 24px rgba(245,130,32,.26)}
.dm-btn-ora:hover{filter:brightness(1.06)}
.dm-btn-sec{background:var(--w-surf);color:var(--w-ink);border:1px solid var(--w-bdr);border-radius:12px;padding:12px 20px;min-height:48px;font-size:15px;font-weight:700;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;text-decoration:none}
.dm-btn-sec:hover{border-color:var(--acc);text-decoration:none}
.dm-hero-soc{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:16px}
.dm-soc-pill{display:inline-flex;align-items:center;gap:6px;padding:6px 11px;min-height:34px;border-radius:10px;background:var(--w-surf);border:1px solid var(--w-bdr);color:var(--w-ink);font-size:12.5px;font-weight:700;text-decoration:none;transition:border-color .16s ease,color .16s ease,transform .16s var(--ease)}
.dm-soc-pill svg{width:15px;height:15px;flex:none}
.dm-trust{font-size:13px;color:var(--w-mut);display:flex;flex-wrap:wrap;gap:8px;align-items:center}

/* Live App Phone Showcase */
.dm-phone-col{display:flex;justify-content:center;align-items:center}
.dm-phone{width:100%;max-width:390px;background:var(--w-surf);border:1px solid var(--w-bdr);border-radius:28px;padding:16px;box-shadow:var(--w-sh);position:relative;contain:layout style}
.dm-phone-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px}
.dm-phone-title{font-family:var(--font-disp);font-weight:800;font-size:15px;color:var(--w-ink)}
.dm-phone-loc{font-size:12px;color:var(--w-mut)}
.dm-phone-cats{display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.dm-pcat{background:var(--w-bg);color:var(--w-mut);border:1px solid var(--w-bdr);border-radius:10px;padding:6px 11px;min-height:32px;font-size:12px;font-weight:700;white-space:nowrap;flex-shrink:0}
.dm-pcat.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.dm-phone-banner{background:linear-gradient(135deg,#174EA6 25%,#2589FF 78%,rgba(245,130,32,.85) 140%);color:#fff;border-radius:16px;padding:14px 16px;margin:6px 0 12px;position:relative;overflow:hidden}
.dm-phone-tag{display:inline-block;font-size:11px;font-weight:800;background:var(--ora);color:#fff;padding:2px 8px;border-radius:6px;margin-bottom:6px}
.dm-phone-banner b{display:block;font-family:var(--font-disp);font-size:16px;margin-bottom:2px}
.dm-phone-banner span{font-size:12px;opacity:.92}
.dm-phone-list{display:grid;gap:8px}
.dm-pshop{display:flex;align-items:center;gap:11px;background:var(--w-bg);border:1px solid var(--w-bdr);border-radius:14px;padding:9px;cursor:pointer;text-align:left;width:100%;color:var(--w-ink);transition:border-color .16s ease,transform .16s var(--ease)}
.dm-pshop-img{width:48px;height:48px;border-radius:11px;overflow:hidden;position:relative;display:grid;place-items:center;flex:none;background:var(--w-surf2)}
.dm-pshop-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.dm-pshop-tx{flex:1;min-width:0}
.dm-pshop-tx b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dm-pshop-tx span{font-size:12px;color:var(--w-mut)}
.dm-pshop-go{font-size:12px;font-weight:700;color:var(--ora);white-space:nowrap}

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

.dm-cat-thumb{height:110px;border-radius:12px;overflow:hidden;position:relative;background:var(--w-surf2);margin-bottom:4px}
.dm-cat-thumb img{width:100%;height:100%;object-fit:cover;display:block}

/* Steps */
.dm-stepnum{font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--ora)}

/* Live Coverage Checker */
.dm-est{background:var(--w-surf);border:1px solid var(--w-bdr);border-radius:20px;padding:22px;display:grid;grid-template-columns:1fr;gap:20px;align-items:center}
@media(min-width:860px){.dm-est{grid-template-columns:1.1fr .9fr;padding:28px}}
.dm-spots{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.dm-spot{background:var(--w-bg);color:var(--w-ink);border:1px solid var(--w-bdr);border-radius:10px;padding:8px 13px;min-height:38px;font-size:13px;font-weight:600}
.dm-spot.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.dm-est-res{background:var(--w-bg);border:1px solid var(--w-bdr);border-radius:16px;padding:18px}
.dm-soon-row{display:flex;flex-direction:column;gap:8px;padding:10px 0 0;font-size:13px;color:var(--w-mut)}
.dm-soon-list{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px}
.dm-soon-chip{display:inline-flex;align-items:center;padding:3px 10px;border-radius:8px;background:linear-gradient(135deg,rgba(25,113,229,.11),rgba(232,113,18,.10));border:1px dashed var(--acc-bdr);color:var(--w-ink);font-size:12.5px;font-weight:700;letter-spacing:.01em;user-select:none;-webkit-user-select:none;pointer-events:none}
.dm-soon-chip.lvl-1{filter:blur(.8px);opacity:.95}
.dm-soon-chip.lvl-2{filter:blur(1.8px);opacity:.80}
.dm-soon-chip.lvl-3{filter:blur(2.8px);opacity:.66}
.dm-soon-chip.lvl-4{filter:blur(3.9px);opacity:.52}
.dm-soon-chip.lvl-5{filter:blur(5.2px);opacity:.38}
.dm-faq-soon{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px}
.dm-faq-soon-lbl{font-weight:600;color:var(--w-ink)}

/* Android App Showcase Box */
.dm-apk-box{background:linear-gradient(125deg,rgba(25,113,229,.09) 0%,var(--w-surf) 52%,rgba(232,113,18,.11) 100%);border:1px solid var(--ora-bdr);border-radius:22px;padding:24px;display:grid;grid-template-columns:1fr;gap:20px;align-items:center}
@media(min-width:860px){.dm-apk-box{grid-template-columns:1.3fr .7fr;padding:30px}}

/* Partner Split */
.dm-partner-box{background:var(--w-surf);border:1px solid var(--w-bdr);border-radius:22px;padding:24px;display:grid;grid-template-columns:1fr;gap:24px;align-items:center}
@media(min-width:860px){.dm-partner-box{grid-template-columns:1.1fr .9fr;padding:32px}}
.dm-partner-feats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
@media(max-width:460px){.dm-partner-feats{grid-template-columns:1fr}}
.dm-partner-feats .dm-wcard{background:var(--w-bg);padding:16px}
.dm-chk{display:grid;gap:10px;margin:14px 0 0;padding:0;list-style:none}
.dm-chk li{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:var(--w-mut);line-height:1.5}
.dm-chk li span.ck{color:var(--ora);flex:none;margin-top:2px}

/* FAQ Accordion */
.dm-faq{max-width:820px;margin:0 auto;display:grid;gap:10px}
.dm-fitem{background:var(--w-surf);border:1px solid var(--w-bdr);border-radius:14px;overflow:hidden}
.dm-fq{width:100%;background:transparent;color:var(--w-ink);border:0;padding:16px 18px;min-height:52px;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;font-size:15px;font-weight:700;border-radius:0}
.dm-fq:hover{background:var(--w-surf2);filter:none}
.dm-fq-ico{color:var(--ora);font-size:20px;line-height:1;flex:none}
.dm-fa{padding:0 18px 16px;font-size:14px;color:var(--w-mut);line-height:1.6}
.dm-faq-more{text-align:center;margin-top:12px}

/* Legal Modal Content */
.dm-legal-body{max-height:58vh;overflow:auto;padding-right:4px;margin:10px 0 0;display:grid;gap:12px;text-align:left}
.dm-legal-sec{background:var(--surf);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.dm-legal-sec b{display:block;font-size:14px;color:var(--r);margin-bottom:4px}
.dm-legal-sec p{margin:0;font-size:13.5px;color:var(--mut);line-height:1.58}

/* Contact & Socials */
.dm-cinfo{display:grid;gap:12px}
.dm-crow{display:flex;align-items:center;gap:14px;background:var(--w-surf);border:1px solid var(--w-bdr);border-radius:16px;padding:14px 16px;text-decoration:none;color:var(--w-ink)}
.dm-crow>div{min-width:0;overflow-wrap:anywhere}
.dm-crow:hover{border-color:var(--acc);text-decoration:none}
.dm-cform{background:var(--w-surf);border:1px solid var(--w-bdr);border-radius:20px;padding:22px}
.dm-cform label{display:block;font-size:13px;font-weight:700;margin:12px 0 4px;color:var(--w-ink)}
.dm-cform input,.dm-cform select,.dm-cform textarea{width:100%;background:var(--w-bg);border:1px solid var(--w-bdr);color:var(--w-ink);border-radius:11px;padding:10px 13px}
.dm-socials{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
.dm-soc{width:44px;height:44px;border-radius:12px;background:var(--w-surf2);border:1px solid var(--w-bdr);color:var(--w-ink);display:inline-grid;place-items:center;text-decoration:none;transition:transform .16s var(--ease),border-color .16s ease,color .16s ease}
@media(hover:hover){
  .dm-soc-pill:hover{border-color:var(--ora);color:var(--ora);transform:translateY(-1px);text-decoration:none}
  .dm-pshop:hover{border-color:var(--acc);transform:translateY(-1px)}
  .dm-wcard:hover{border-color:var(--acc-bdr);transform:translateY(-2px)}
  .dm-soc:hover{border-color:var(--ora);color:var(--ora);transform:translateY(-2px);text-decoration:none}
}

/* Footer */
.dm-footer{background:#EFF4FA;color:#334155;margin:48px -20px 0;padding:44px 20px 26px;border-top:1px solid var(--w-bdr);scroll-margin-top:74px}
html[data-theme="dark"] .dm-footer{background:#0B1222;color:#93A6C5}
.dm-fgrid{max-width:1160px;margin:0 auto;display:grid;grid-template-columns:1fr;gap:28px}
@media(min-width:760px){.dm-fgrid{grid-template-columns:1.5fr 1fr 1fr 1.2fr}}
.dm-footer h4{margin:0 0 12px;font-size:13px;font-weight:800;letter-spacing:.03em;color:var(--w-ink)}
.dm-flist{display:grid;gap:8px}
.dm-flist a,.dm-flist button{background:none;border:0;padding:0;min-height:auto;color:var(--w-mut);font-size:14px;font-weight:500;text-align:left;text-decoration:none;justify-content:flex-start}
.dm-flist a:hover,.dm-flist button:hover{color:var(--acc);text-decoration:underline;filter:none}
.dm-fbot{max-width:1160px;margin:28px auto 0;padding-top:18px;border-top:1px solid var(--w-bdr);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--w-mut)}
.dm-flegal{display:flex;flex-wrap:wrap;gap:16px}
.dm-flegal button{background:none;border:0;padding:0;min-height:auto;color:var(--w-mut);font-size:13px;font-weight:500}
.dm-flegal button:hover{color:var(--acc);text-decoration:underline;filter:none}
.dm-footer .dm-soc{background:#FFFFFF;border-color:var(--w-bdr);color:var(--w-ink)}
html[data-theme="dark"] .dm-footer .dm-soc{background:var(--w-surf);color:var(--w-ink)}
.dm-footer .dm-soc:hover{border-color:var(--ora);color:var(--ora)}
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

  function quickSocialsHeroHtml() {
    const pills = [
      ['Instagram', SOCIAL.instagram, SOC_ICO.instagram, true],
      ['Telegram', SOCIAL.telegramChannel, SOC_ICO.telegram, true],
      ['X (@Godeliveryet)', SOCIAL.twitter, SOC_ICO.twitter, true],
      ['TikTok', SOCIAL.tiktok, SOC_ICO.tiktok, true],
      [SOCIAL.email, 'mailto:' + SOCIAL.email, ico('mail', 15, 'si m0'), false],
      [SOCIAL.phones[0], 'tel:' + SOCIAL.phones[0], ico('headphones', 15, 'si m0'), false]
    ];
    return `<div class="dm-hero-soc" aria-label="${esc(T('Quick Contact & Socials', 'ፈጣን መገኛና ማህበራዊ ገጾች'))}">${pills.map(([lbl, href, svg, ext]) =>
      `<a class="dm-soc-pill" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${svg}<span>${esc(lbl)}</span></a>`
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

  window.landSendInquiry = async function (ev) {
    if (ev) ev.preventDefault();
    if (S.landSending) return;
    const nm = ($('#cf_name') && $('#cf_name').value || '').trim();
    const phn = ph(($('#cf_phone') && $('#cf_phone').value || '').trim());
    const email = ($('#cf_email') && $('#cf_email').value || '').trim();
    const kind = ($('#cf_topic') && $('#cf_topic').value) || 'Customer Support';
    const message = ($('#cf_msg') && $('#cf_msg').value || '').trim();
    const err = $('#cf_err');
    if (nm.length < 2) { if (err) err.textContent = T('Please enter your name (2+ characters).', 'እባክዎ ስምዎን ያስገቡ (ቢያንስ 2 ፊደል)።'); return; }
    if (!/^\d{9,15}$/.test(phn)) { if (err) err.textContent = T('Enter a valid Ethiopian phone number (e.g. 09XXXXXXXX).', 'ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (ለምሳሌ 09XXXXXXXX)።'); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { if (err) err.textContent = T('Enter a valid email address or leave it empty.', 'ትክክለኛ ኢሜይል ያስገቡ ወይም ባዶ ይተዉት።'); return; }
    if (message.length < 4) { if (err) err.textContent = T('Please write a short message.', 'እባክዎ አጭር መልዕክት ይጻፉ።'); return; }
    if (err) err.textContent = '';
    S.landSending = true;
    draw();
    try {
      const res = await api('/inquiries', { m: 'POST', b: { kind, name: nm, phone: phn, email, message } });
      S.landSentRes = {
        id: res.id,
        emailed: !!res.emailed,
        telegramSent: !!res.telegramSent,
        summary: `[${kind}] ${nm} (${phn}): ${message}`
      };
      S.landSentMsg = S.landSentRes.summary;
      toast(T('Message received by our team!', 'መልዕክትዎ ለቡድናችን ደርሷል!'));
    } catch (e) {
      toast(errTxt(e));
    } finally {
      S.landSending = false;
      draw();
    }
  };

  function havKm(aLat, aLon, bLat, bLon) {
    const R = 6371, r = Math.PI / 180;
    const d1 = (bLat - aLat) * r, d2 = (bLon - aLon) * r;
    const x = Math.sin(d1 / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(d2 / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  function renderPhonePreview() {
    const all = S.merchants || [];
    const cat = S.landCat || 'All';
    const shown = (cat === 'All' ? all : all.filter(m => m.vertical === cat)).slice(0, 3);
    const cats = [
      ['All', T('All', 'ሁሉም')],
      ['Food', T('Food', 'ምግብ')],
      ['Grocery', T('Grocery', 'ግሮሰሪ')],
      ['Local Retail', T('Retail', 'ሱቆች')],
      ['Construction Material', T('Tools', 'መሳሪያ')]
    ];
    const fallback = [
      { id: 0, name: 'Success Restaurant', vertical: 'Food', address: T('Main Square, Durame', 'ዋና አደባባይ፣ ዱራሜ') },
      { id: 0, name: 'Best Juice', vertical: 'Food', address: T('Commercial Street, Durame', 'ንግድ መንገድ፣ ዱራሜ') },
      { id: 0, name: 'Wow Restaurant', vertical: 'Food', address: T('Stadium Road, Durame', 'ስታዲየም መንገድ፣ ዱራሜ') }
    ];
    const rows = cat === 'All' ? (shown.length ? shown : fallback) : shown;

    return `<div class="dm-phone">
      <div class="dm-phone-top">
        <div>
          <div class="dm-phone-title">${esc(webBrand())}</div>
          <div class="dm-phone-loc">${ico('pin', 12, 'si m0')} ${esc(T('Durame · Starting ETB 30', 'ዱራሜ · መነሻ 30 ብር'))}</div>
        </div>
        <button type="button" class="dm-pcat on" onclick="observeDurame()">${esc(T('Explore Shops', 'ሱቆችን ይዩ'))}</button>
      </div>
      <div class="dm-phone-cats">
        ${cats.map(([k, lbl]) => `<button type="button" class="dm-pcat ${cat === k ? 'on' : ''}" onclick="landSetCat('${k}')">${esc(lbl)}</button>`).join('')}
      </div>
      <div class="dm-phone-banner">
        <span class="dm-phone-tag">${esc(T('DURAME LIVE', 'በዱራሜ ስራ ላይ'))}</span>
        <b>${esc(T('Delivery from ETB 30', 'ከ30 ብር ጀምሮ ፈጣን ማድረስ'))}</b>
        <span>${esc(T('8 local restaurants & pastry spots live now', '8 የዱራሜ ምግብና ኬክ ቤቶች አሁን ዝግጁ ናቸው'))}</span>
      </div>
      <div class="dm-phone-list">
        ${rows.length ? rows.map(m => {
          const im = typeof shopImg === 'function' ? shopImg(m) : '';
          const act = m.id ? `landOpenShop(${m.id})` : 'observeDurame()';
          return `<button type="button" class="dm-pshop" onclick="${act}">
            <span class="dm-pshop-img">${im ? `<img src="${esc(im)}" alt="${esc(m.name)}" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">` : ico('utensils', 18)}</span>
            <span class="dm-pshop-tx">
              <b>${esc(m.name)}</b>
              <span>${esc(L(m.vertical))}${m.address ? ' · ' + esc(m.address) : ''}</span>
            </span>
            <span class="dm-pshop-go">${esc(T('View', 'ይዩ'))}</span>
          </button>`;
        }).join('') : `<div class="dm-pshop" style="cursor:default">
            <span class="dm-pshop-img">${ico('briefcase', 18)}</span>
            <span class="dm-pshop-tx">
              <b>${esc(L(cat))}</b>
              <span>${esc(T('No shops listed here yet — partners onboarding soon', 'እዚህ ምድብ ውስጥ ሱቆች በቅርቡ ይጨመራሉ'))}</span>
            </span>
          </div>`}
      </div>
    </div>`;
  }

  function renderCoverageChecker() {
    const spots = getLandSpots();
    const idx = (typeof S.landSpot === 'number' && spots[S.landSpot]) ? S.landSpot : 0;
    const gps = S.landEstGps;
    const pt = gps
      ? { name: T('Your GPS Location', 'አሁን ያሉበት ቦታ'), lat: gps.lat, lon: gps.lon }
      : { name: spotLabel(spots[idx]), lat: spots[idx].lat, lon: spots[idx].lon };
    const distCenter = havKm(7.2333, 37.9000, pt.lat, pt.lon);
    const sampleShop = (S.merchants && S.merchants.find(m => m.lat != null && m.lon != null)) || { lat: 7.2360, lon: 37.9020 };
    const dKm = havKm(sampleShop.lat, sampleShop.lon, pt.lat, pt.lon);
    const inZone = gps && gps.res ? gps.res.status === 'LIVE' : (distCenter <= 10 && dKm <= 10);
    const estFee = 30 + Math.ceil(Math.max(0, dKm - 1)) * 10;

    return `<div class="dm-est" id="dm-coverage">
      <div>
        <div class="dm-sec-ey">${esc(T('Check Delivery Coverage & Pricing', 'የማድረሻ ክልልና ዋጋ'))}</div>
        <h3 style="margin:0 0 8px;font-size:22px;color:var(--w-ink)">${esc(T('Compact Durame coverage starting at ETB 30', 'በዱራሜ ከ30 ብር ጀምሮ ፈጣን ማድረስ'))}</h3>
        <p style="margin:0;font-size:14px;color:var(--w-mut);line-height:1.6">${esc(T('Durame’s compact ~10 km² urban area (~60k residents) keeps delivery quick: ETB 30 for the first 1 km, then +ETB 10 per extra km.', 'የዱራሜ ~10 ኪ.ሜ² ስፋት (~60 ሺህ ነዋሪ) ፈጣን ማድረስን ያስችላል፦ የመጀመሪያው 1 ኪ.ሜ 30 ብር፣ ለእያንዳንዱ ተጨማሪ ኪ.ሜ +10 ብር።'))}</p>
        <div class="dm-spots">
          ${spots.map((s, i) => `<button type="button" class="dm-spot ${!gps && idx === i ? 'on' : ''}" onclick="landPickSpot(${i})">${esc(spotLabel(s))}</button>`).join('')}
          <button type="button" class="dm-spot ${gps ? 'on' : ''}" onclick="landCheckGps()" ${S.landEstBusy ? 'disabled' : ''}>${ico('pin', 14, 'si m0')} ${esc(S.landEstBusy ? T('Checking…', 'በመፈተሽ ላይ…') : T('Use My GPS', 'ቦታዬን ተጠቀም'))}</button>
        </div>
      </div>
      <div class="dm-est-res">
        <div class="row" style="margin-bottom:8px">
          <b>${esc(pt.name)}</b>
          <span style="font-size:13px;font-weight:700;color:${inZone ? 'var(--ok)' : 'var(--warn)'}">${esc(inZone ? T('Live Delivery Zone', 'አገልግሎት የሚሰጥበት ክልል') : T('Observe Mode Only', 'ለመመልከት ብቻ'))}</span>
        </div>
        <div class="row" style="padding:6px 0;border-bottom:1px solid var(--w-bdr);font-size:14px">
          <span style="color:var(--w-mut)">${esc(T('Starting Delivery Fee', 'መነሻ የማድረሻ ዋጋ'))}</span>
          <b class="mono">${inZone ? `ETB ${estFee} (${esc(T('base 30', 'መነሻ 30'))})` : esc(T('From ETB 30', 'ከ30 ብር'))}</b>
        </div>
        <div class="row" style="padding:6px 0;border-bottom:1px solid var(--w-bdr);font-size:14px">
          <span style="color:var(--w-mut)">${esc(T('Distance from Durame Center', 'ከዱራሜ መሃል ያለው ርቀት'))}</span>
          <b class="mono">${distCenter.toFixed(1)} ${esc(L('km'))}</b>
        </div>
        <div class="row" style="padding:6px 0;border-bottom:1px solid var(--w-bdr);font-size:14px">
          <span style="color:var(--w-mut)">${esc(T('Service Hours', 'የስራ ሰዓት'))}</span>
          ${inZone
            ? `<span style="font-size:13px;font-weight:700;color:var(--ok)">${esc(T('Open · 7:30 AM – 10:00 PM', 'ክፍት · 1:30 – 4:00 (ምሽት)'))}</span>`
            : `<a href="#browse" onclick="observeDurame();return false" style="font-size:13px">${esc(T('Browse Durame shops', 'የዱራሜ ሱቆችን ይዩ'))}</a>`}
        </div>
        <div class="dm-soon-row">
          <span>${esc(T('Upcoming cities', 'በቅርቡ የሚከፈቱ ከተሞች'))}</span>
          ${soonCitiesHtml(true)}
        </div>
      </div>
    </div>`;
  }

  function renderWebsite() {
    ensurePreviewMerchants();
    const shopCount = (S.merchants && S.merchants.length) ? S.merchants.length : 8;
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
      ? `ምግብ፣ አስቤዛ እና <span class="ora">ፈጣን ማድረስ</span> በዱራሜ ወደ በርዎ`
      : `FOOD, GROCERY &amp; <span class="ora">FAST DELIVERY</span> IN DURAME`;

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

    <div class="dm-sections">
    <section class="dm-hero" id="top">
      <div class="dm-hero-copy">
        <div class="dm-kicker"><span class="dm-kicker-dot" aria-hidden="true"></span>${esc(T('Live across Durame · Kembata Zone, Ethiopia', 'በዱራሜ ስራ ላይ · ከምባታ ዞን፣ ኢትዮጵያ'))}</div>
        <h1 class="dm-h1">${heroHeadline}</h1>
        <p class="dm-lead">${esc(T('Order fresh meals, pastries, juices, and neighborhood essentials delivered across Durame starting at ETB 30 — via web, Android app, or Telegram.', 'ትኩስ ምግብ፣ ኬክና ዳቦ፣ ጁስ እና የዕለት ፍላጎቶችን በዱራሜ ከ30 ብር ጀምሮ በድረ-ገጽ፣ በአንድሮይድ መተግበሪያ ወይም በቴሌግራም ይዘዙ።'))}</p>
        <div class="dm-cta-row">
          <button type="button" class="dm-btn-pri" onclick="observeDurame()">${esc(T('Browse Shops', 'ሱቆችን ይዩ'))}</button>
          <button type="button" class="dm-btn-ora" onclick="installApp()">${ico(ios ? 'send' : 'download', 16)} ${esc(ios ? iosCta : T('Download App', 'መተግበሪያ አውርድ'))}</button>
          <button type="button" class="dm-btn-sec" onclick="goLogin()">${esc(L('Log in'))}</button>
        </div>
        ${quickSocialsHeroHtml()}
        <div class="dm-trust">
          <span>${esc(T('Starting at ETB 30 in Durame', 'በዱራሜ ከ30 ብር ጀምሮ'))}</span>
          <span aria-hidden="true">·</span>
          <span>${esc(T('Live GPS rider map', 'ቀጥታ የአድራሽ ካርታ'))}</span>
          <span aria-hidden="true">·</span>
          <span><a href="#signup" onclick="goSignup();return false">${esc(L('Create account'))}</a></span>
        </div>
      </div>
      <div class="dm-phone-col">${renderPhonePreview()}</div>
    </section>

    <section class="dm-band" aria-label="Platform highlights">
      <div class="dm-band-it"><div class="dm-band-v">${shopCount}</div><div class="dm-band-k">${esc(T('Durame Spots Live', 'የዱራሜ ምግብና ኬክ ቤቶች'))}</div></div>
      <div class="dm-band-it ora"><div class="dm-band-v">${esc(T('From ETB 30', 'ከ30 ብር'))}</div><div class="dm-band-k">${esc(T('Starting Delivery · First 1 km', 'መነሻ ማድረሻ · የመጀመሪያው 1 ኪ.ሜ'))}</div></div>
      <div class="dm-band-it"><div class="dm-band-v">~10 ${esc(L('km'))}²</div><div class="dm-band-k">${esc(T('Compact City (~60k Pop.)', 'የዱራሜ ክልል (~60 ሺህ ነዋሪ)'))}</div></div>
      <div class="dm-band-it ora"><div class="dm-band-v">${esc(T('Pay at Door', 'ሲደርስ ክፍያ'))}</div><div class="dm-band-k">${esc(T('Cash & Verified Digital', 'በጥሬ ገንዘብ ወይም በቴሌብር'))}</div></div>
    </section>

    <section class="dm-sec" id="dm-services">
      <div class="dm-sec-hd">
        <div class="dm-sec-ey">${esc(T('Categories', 'ምድቦች'))}</div>
        <h2>${esc(T('Everything you need in Durame, delivered fast', 'በዱራሜ የሚፈልጉትን ሁሉ በፍጥነት እናደርሳለን'))}</h2>
        <p>${esc(T('Tap any category to browse Durame spots or check newly added shops.', 'በዱራሜ ያሉ ሱቆችን ለመመልከት ከታች አንዱን ምድብ ይምረጡ።'))}</p>
      </div>
      <div class="dm-grid4">
        <button type="button" class="dm-wcard click" onclick="landBrowseCategory('Food')">
          <div class="dm-icobox ora">${ico('utensils', 22)}</div>
          <h3>${esc(T('Food, Pastry & Juice', 'ምግብ፣ ዳቦ/ኬክ እና ጁስ'))}</h3>
          <p>${esc(T('Burgers, pizza, local Ethiopian dishes, fresh bakery goods, and cold juices from Durame kitchens.', 'በርገር፣ ፒዛ፣ ባህላዊ ምግቦች፣ ትኩስ ዳቦና ኬክ እንዲሁም ጁስ።'))}</p>
          <span class="dm-act">${esc(T('Browse Food', 'ምግብ ይዩ'))}</span>
        </button>
        <button type="button" class="dm-wcard click" onclick="landBrowseCategory('Grocery')">
          <div class="dm-icobox">${ico('cart', 22)}</div>
          <h3>${esc(T('Groceries & Staples', 'ግሮሰሪ እና አስቤዛ'))}</h3>
          <p>${esc(T('Category ready for fresh produce, cooking oil, eggs, and home staples across Durame.', 'ትኩስ አትክልት፣ ዘይት፣ እንቁላልና አስቤዛ — አዳዲስ ሱቆች በመመዝገብ ላይ ናቸው።'))}</p>
          <span class="dm-act">${esc(T('Browse Grocery', 'ግሮሰሪ ይዩ'))}</span>
        </button>
        <button type="button" class="dm-wcard click" onclick="landBrowseCategory('Local Retail')">
          <div class="dm-icobox ora">${ico('gift', 22)}</div>
          <h3>${esc(T('Retail & Gifts', 'ልዩ ልዩ ሱቆች እና ስጦታ'))}</h3>
          <p>${esc(T('Category ready for neighborhood gifts, accessories, clothing, and everyday retail shops.', 'የስጦታና ልዩ ልዩ የሰፈር ሱቆች — አዳዲስ አጋሮች በመመዝገብ ላይ ናቸው።'))}</p>
          <span class="dm-act">${esc(T('Browse Retail', 'ሱቆችን ይዩ'))}</span>
        </button>
        <button type="button" class="dm-wcard click" onclick="landBrowseCategory('Construction Material')">
          <div class="dm-icobox">${ico('wrench', 22)}</div>
          <h3>${esc(T('Construction Tools', 'የግንባታ መሳሪያዎች'))}</h3>
          <p>${esc(T('Category ready for motorbike-sized hardware, fasteners, electrical, and plumbing supplies.', 'በሞተር የሚጫኑ የግንባታና የቧንቧ መሳሪያዎች — አዳዲስ ሱቆች በመመዝገብ ላይ ናቸው።'))}</p>
          <span class="dm-act">${esc(T('Browse Hardware', 'መሳሪያዎችን ይዩ'))}</span>
        </button>
      </div>
    </section>

    <section class="dm-sec" id="dm-coverage-sec">${renderCoverageChecker()}</section>

    <section class="dm-sec" id="dm-how">
      <div class="dm-sec-hd">
        <div class="dm-sec-ey">${esc(T('Simple Process', 'ቀላል አሰራር'))}</div>
        <h2>${esc(T('Order in 3 easy steps', 'በ3 ቀላል ደረጃዎች ይዘዙ'))}</h2>
      </div>
      <div class="dm-grid3">
        <div class="dm-wcard">
          <span class="dm-stepnum">01. ${esc(T('Browse & Pick', 'ይምረጡ'))}</span>
          <h3>${esc(T('Pick a shop & add items', 'ሱቅ መርጠው ዕቃዎችን ያስገቡ'))}</h3>
          <p>${esc(T('Explore shops in Durame via web, the mobile app, or @' + botUser + ' on Telegram and customize add-ons in seconds.', 'በዱራሜ ያሉ ሱቆችን በድረ-ገጽ፣ በመተግበሪያ ወይም በቴሌግራም @' + botUser + ' ይመልከቱ።'))}</p>
        </div>
        <div class="dm-wcard">
          <span class="dm-stepnum">02. ${esc(T('Confirm', 'ያረጋግጡ'))}</span>
          <h3>${esc(T('Pin address & place order', 'አድራሻዎን መርጠው ትዕዛዝ ይላኩ'))}</h3>
          <p>${esc(T('Share your GPS or neighborhood landmark to see your distance-based fee (starting ETB 30) before confirming.', 'ያሉበትን ቦታ ካርታው ላይ ያመልክቱና ጠቅላላ ሂሳቡን አይተው ትዕዛዝዎን ያረጋግጡ።'))}</p>
        </div>
        <div class="dm-wcard">
          <span class="dm-stepnum">03. ${esc(T('Handover', 'መረከብ'))}</span>
          <h3>${esc(T('Track delivery to your door', 'ትዕዛዝዎን እስከ በርዎ ይከታተሉ'))}</h3>
          <p>${esc(T('Watch your order move toward your door on the live map until smooth handover.', 'ትዕዛዝዎ ወደ በርዎ ሲመጣ በካርታ ላይ በቀጥታ እያዩ ይረከቡ።'))}</p>
        </div>
      </div>
    </section>

    <section class="dm-sec" id="dm-partner">
      <div class="dm-partner-box">
        <div>
          <div class="dm-sec-ey">${esc(T('Partner With Us', 'ከእኛ ጋር አጋር ይሁኑ'))}</div>
          <h2 style="margin:0 0 10px;font-size:clamp(22px,3vw,28px);color:var(--w-ink)">${esc(T('Grow your shop or deliver with ' + wb, 'ንግድዎን ወይም ገቢዎን ከ ' + wb + ' ጋር ያሳድጉ'))}</h2>
          <p style="margin:0 0 16px;color:var(--w-mut);font-size:15px;line-height:1.6">${esc(T('Restaurants, grocery stores, retail shops, and local riders in Durame can onboard directly online in minutes — no dedicated delivery fleet required.', 'በዱራሜ ያሉ ምግብ ቤቶች፣ ግሮሰሪዎች፣ ልዩ ልዩ ሱቆች እና አድራሾች በጥቂት ደቂቃዎች መመዝገብ ይችላሉ።'))}</p>
          <ul class="dm-chk">
            <li><span class="ck">${ico('check', 16)}</span><span><b>01. ${esc(T('Apply:', 'ያመልክቱ:'))}</b> ${esc(T('Register your shop name, category, and Durame location online in 2 minutes.', 'የሱቅዎን ስም፣ ምድብ እና በዱራሜ ያሉበትን ቦታ በ2 ደቂቃ ውስጥ ያስመዝግቡ።'))}</span></li>
            <li><span class="ck">${ico('check', 16)}</span><span><b>02. ${esc(T('Review & Menu:', 'ማረጋገጫ:'))}</b> ${esc(T('Our team verifies your shop, sets up menu photos, and activates your store.', 'ቡድናችን ሱቅዎን አይቶ ያጸድቃል፤ የምግብ ፎቶዎችንም ያዘጋጃል።'))}</span></li>
            <li><span class="ck">${ico('check', 16)}</span><span><b>03. ${esc(T('Go Live:', 'ስራ ይጀምሩ:'))}</b> ${esc(T('Receive orders automatically while our riders handle every delivery across town.', 'ትዕዛዝ ሲመጣ ወዲያውኑ ይደርስዎታል፤ አድራሾቻችንም ያደርሱልዎታል።'))}</span></li>
          </ul>
          <div class="dm-cta-row" style="margin-top:20px;margin-bottom:0">
            <button type="button" class="dm-btn-pri" onclick="S.gate='mreg';draw();scrollTo(0,0)">${esc(T('Register Your Shop', 'ሱቅዎን ያስመዝግቡ'))}</button>
            <button type="button" class="dm-btn-sec" onclick="landScroll('dm-contact')">${esc(T('Apply as a Rider', 'አድራሽ ለመሆን ያመልክቱ'))}</button>
          </div>
        </div>
        <div class="dm-partner-feats">
          <div class="dm-wcard dm-feat-only"><div class="dm-icobox">${ico('bike', 20)}</div><h3>${esc(T('Rider Fleet Included', 'ዝግጁ አድራሾች'))}</h3></div>
          <div class="dm-wcard dm-feat-only"><div class="dm-icobox ora">${ico('wallet', 20)}</div><h3>${esc(T('Clear Payout Statements', 'ግልጽ የሂሳብ ዝርዝር'))}</h3></div>
          <div class="dm-wcard dm-feat-only"><div class="dm-icobox">${ico('bell', 20)}</div><h3>${esc(T('Instant Order Alerts', 'ፈጣን የትዕዛዝ ማሳወቂያ'))}</h3></div>
          <div class="dm-wcard dm-feat-only"><div class="dm-icobox ora">${ico('award', 20)}</div><h3>${esc(T('Ratings & Repeat Orders', 'ደረጃና ተደጋጋሚ ትዕዛዝ'))}</h3></div>
        </div>
      </div>
    </section>

    <section class="dm-sec" id="dm-faq">
      <div class="dm-sec-hd">
        <div class="dm-sec-ey">${esc(T('Common Questions', 'የተለመዱ ጥያቄዎች'))}</div>
        <h2>${esc(T('Answers for customers & partners', 'ለደንበኞችና ለባለሱቆች መልሶች'))}</h2>
      </div>
      <div class="dm-faq">
        ${(S.landFaqAll ? faqs : faqs.slice(0, 5)).map((item, i) => {
          const open = faqIdx === i;
          return `<div class="dm-fitem">
            <button type="button" class="dm-fq" aria-expanded="${open}" onclick="landToggleFaq(${i})">
              <span>${esc(item.q)}</span>
              <span class="dm-fq-ico" aria-hidden="true">${open ? '×' : '+'}</span>
            </button>
            ${open ? `<div class="dm-fa">${item.html ? item.html : esc(item.a)}</div>` : ''}
          </div>`;
        }).join('')}
      </div>
      ${faqs.length > 5 ? `<div class="dm-faq-more"><button type="button" class="dm-btn-sec" style="min-height:40px;padding:8px 16px;font-size:13px" onclick="S.landFaqAll=!S.landFaqAll;draw()">${esc(S.landFaqAll ? T('Show fewer questions', 'ጥቂት ጥያቄዎችን አሳይ') : T(`Show all ${faqs.length} questions`, `ሁሉንም ${faqs.length} ጥያቄዎች ይዩ`))}</button></div>` : ''}
    </section>

    <section class="dm-sec" id="dm-app">
      <div class="dm-apk-box">
        <div>
          <div class="dm-sec-ey">${esc(ios ? T('iPhone & iPad · Coming Soon', 'ለiPhone እና iPad · በቅርቡ') : T('Official Android App', 'ትክክለኛው የአንድሮይድ መተግበሪያ'))}</div>
          <h2 style="margin:0 0 8px;font-size:clamp(22px,3vw,30px);color:var(--w-ink)">${esc(ios ? T('App for iOS soon — order via Call or Telegram', 'የiOS መተግበሪያ በቅርቡ — በስልክ ወይም በቴሌግራም ይዘዙ') : T('Download ' + wb + ' for Android', wb + ' ን በአንድሮይድ ስልክዎ ያውርዱ'))}</h2>
          <p style="margin:0 0 16px;font-size:14.5px;color:var(--w-mut);line-height:1.6">${esc(ios ? T('Our dedicated iPhone app is coming soon. Meanwhile on iOS, you can order anytime on this website, directly through our Telegram Bot, or by calling our team directly.', 'ለiPhone የሚሆነው መተግበሪያችን በቅርቡ ይለቀቃል። እስከዚያው ድረስ በዚህ ድረ-ገጽ፣ በቴሌግራም ቦታችን ወይም በስልክ በቀጥታ ወዲያውኑ ማዘዝ ይችላሉ።') : T('Install the dedicated Android app for faster checkout, saved Durame addresses, live order notifications, and native performance.', 'ፈጣን ትዕዛዝ፣ የተቀመጡ አድራሻዎችና ቀጥታ የትዕዛዝ ማሳወቂያ ለማግኘት የአንድሮይድ መተግበሪያውን በቀጥታ ያውርዱ።'))}</p>
          <div class="dm-cta-row" style="margin-bottom:0">
            <button type="button" class="dm-btn-ora" onclick="installApp()">${ico(ios ? 'send' : 'download', 16)} ${esc(ios ? iosCta : T('Download App', 'መተግበሪያውን ያውርዱ'))}</button>
            ${ios ? `<a class="dm-btn-pri" style="text-decoration:none" href="tel:${SOCIAL.phones[0]}">${ico('headphones', 16)} ${esc(T('Call', 'ይደውሉ'))} ${SOCIAL.phones[0]}</a>` : ''}
            ${botHref ? `<button type="button" class="dm-btn-sec" data-href="${esc(botHref)}" onclick="openTgSheet(this.dataset.href)">${ico('send', 16)} ${esc(T('Telegram Bot', 'ቴሌግራም ቦት'))}</button>` : ''}
          </div>
        </div>
        <div style="text-align:center">
          <img src="icon-192.png" alt="${esc(wb)} Mobile App" width="84" height="84" decoding="async" style="border-radius:20px;border:2px solid rgba(232,113,18,.42);box-shadow:0 10px 26px rgba(15,23,42,.14)">
          <div style="margin-top:10px;font-size:13px;font-weight:700;color:var(--w-ink)">${esc(wb)}</div>
          <div style="font-size:12px;color:var(--w-mut)">${esc(ios ? iosCta : T('Official Android app', 'ኦፊሴላዊ የአንድሮይድ መተግበሪያ'))}</div>
        </div>
      </div>
    </section>

    <section class="dm-sec" id="dm-contact">
      <div class="dm-sec-hd">
        <div class="dm-sec-ey">${esc(T('Contact & Social Channels', 'አድራሻና ማህበራዊ ገጾች'))}</div>
        <h2>${esc(T('Reach us directly in Durame', 'በዱራሜ በቀጥታ ያግኙን'))}</h2>
        <p>${esc(T('Order by phone, ask for order updates or cancellations, send feedback, or apply as a shop or rider — prompt response daily 7:30 AM – 10:00 PM.', 'በስልክ ይዘዙ፣ ስለ ትዕዛዝ ወይም ስረዛ ይጠይቁ፣ አስተያየት ይላኩ ወይም የሱቅ/አድራሽ ማመልከቻ ያስገቡ — በየቀኑ 1:30 – 4:00 (ምሽት) ፈጣን ምላሽ እንሰጣለን።'))}</p>
      </div>
      <div class="dm-grid2">
        <div class="dm-cinfo">
          <a class="dm-crow" href="tel:${SOCIAL.phones[0]}">
            <span class="dm-icobox">${ico('headphones', 20)}</span>
            <div><b>${esc(T('Call to Order & Support', 'ለማዘዝና ለድጋፍ ይደውሉ'))}</b><div class="mut mono">${SOCIAL.phones.join(' · ')}</div></div>
          </a>
          <a class="dm-crow" href="${esc(SOCIAL.telegramChannel)}" target="_blank" rel="noopener noreferrer">
            <span class="dm-icobox ora">${ico('send', 20)}</span>
            <div><b>${esc(T('Telegram Channel & Bot', 'የቴሌግራም ቻናል እና ቦት'))}</b><div class="mut">t.me/Godeliveryet · @${esc(botUser)}</div></div>
          </a>
          <a class="dm-crow" href="mailto:${esc(SOCIAL.email)}">
            <span class="dm-icobox">${ico('mail', 20)}</span>
            <div><b>${esc(T('Email', 'ኢሜይል'))}</b><div class="mut">${esc(SOCIAL.email)}</div></div>
          </a>
          <div class="dm-crow">
            <span class="dm-icobox ora">${ico('pin', 20)}</span>
            <div><b>${esc(T('Location & Hours', 'ቦታ እና የስራ ሰዓት'))}</b><div class="mut">${esc(T('Durame, Kembata Zone, Ethiopia · Daily 7:30 AM – 10:00 PM', 'ዱራሜ፣ ከምባታ ዞን · በየቀኑ 1:30 – 4:00 (ምሽት)'))}</div></div>
          </div>
          <div class="dm-wcard">
            <b style="font-size:15px">${esc(T('Follow GO DELIVERY', 'GO DELIVERY ን ይከተሉ'))}</b>
            <p>${esc(T('Instagram, Telegram Channel, X (@Godeliveryet), and TikTok updates for Durame.', 'በኢንስታግራም፣ በቴሌግራም፣ በኤክስ (@Godeliveryet) እና በቲክቶክ ይከተሉን።'))}</p>
            ${socialLinksHtml()}
          </div>
        </div>

        <div class="dm-cform">
          <h3 style="margin:0 0 4px">${esc(T('Send us a message', 'መልዕክት ይላኩልን'))}</h3>
          <p class="mut" style="margin:0 0 8px">${esc(T('Feedback, rider applications, and shop partnership requests go straight to our admin inbox & email.', 'አስተያየት፣ የአድራሽነት ማመልከቻ እና የሱቅ አጋርነት ጥያቄዎች በቀጥታ ለአስተዳዳሪያችን ይደርሳሉ።'))}</p>
          ${S.landSentRes ? `
            <div style="background:var(--w-bg);border:1px solid var(--ok);border-radius:14px;padding:16px;margin-top:10px">
              <b style="color:var(--ok)">${esc(T('Request received', 'ጥያቄዎ ደርሷል'))} #${esc(S.landSentRes.id)}</b>
              <p class="mut" style="margin:6px 0 8px">${esc(T('Saved for GO DELIVERY Admin and forwarded via Telegram & Email', 'ለ GO DELIVERY አስተዳዳሪ ተመዝግቦ በቴሌግራምና ኢሜይል ተልኳል'))} (${esc(SOCIAL.email)}).</p>
              <p class="mut" style="margin:0 0 12px">${esc(S.landSentRes.summary)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                <a class="dm-btn-pri" style="text-decoration:none" href="${esc(botHref || SOCIAL.telegramChannel)}" target="_blank" rel="noopener noreferrer">${esc(T('Open Telegram', 'ቴሌግራም ክፈት'))}</a>
                <a class="dm-btn-sec" href="tel:${SOCIAL.phones[0]}">${esc(T('Call', 'ይደውሉ'))} ${SOCIAL.phones[0]}</a>
                <button type="button" class="dm-btn-sec" onclick="S.landSentRes=null;S.landSentMsg=null;draw()">${esc(T('Send Another', 'ሌላ ላክ'))}</button>
              </div>
            </div>
          ` : `
            <form onsubmit="landSendInquiry(event)">
              <label for="cf_name">${esc(L('Full name'))}</label>
              <input id="cf_name" type="text" placeholder="${esc(L('Your name'))}" required>
              <label for="cf_phone">${esc(L('Phone number'))}</label>
              <input id="cf_phone" type="tel" inputmode="numeric" placeholder="09xx xxx xxx" required>
              <label for="cf_email">${esc(T('Email (optional)', 'ኢሜይል (አማራጭ)'))}</label>
              <input id="cf_email" type="email" placeholder="you@example.com">
              <label for="cf_topic">${esc(T('Topic', 'ርዕስ'))}</label>
              <select id="cf_topic">
                <option value="Customer Support">${esc(T('Customer Support', 'የደንበኞች ድጋፍ'))}</option>
                <option value="Merchant Partnership">${esc(T('Merchant Partnership', 'የሱቅ አጋርነት'))}</option>
                <option value="Become a Rider">${esc(T('Become a Rider', 'አድራሽ መሆን እፈልጋለሁ'))}</option>
                <option value="General Feedback">${esc(T('General Feedback', 'ጠቅላላ አስተያየት'))}</option>
              </select>
              <label for="cf_msg">${esc(T('Message', 'መልዕክት'))}</label>
              <textarea id="cf_msg" rows="3" placeholder="${esc(T('How can we help you in Durame?', 'በዱራሜ እንዴት ልንረዳዎት እንችላለን?'))}" required></textarea>
              <p class="err" id="cf_err" role="alert"></p>
              <button type="submit" class="dm-btn-pri" style="width:100%;justify-content:center;margin-top:6px" ${S.landSending ? 'disabled' : ''}>${esc(S.landSending ? T('Sending…', 'በመላክ ላይ…') : T('Send Message', 'መልዕክት ላክ'))}</button>
            </form>
          `}
        </div>
      </div>
    </section>
    </div>

    <footer class="dm-footer">
      <div class="dm-fgrid">
        <div>
          <div class="dm-brand static" style="color:var(--w-ink);margin-bottom:10px">
            <img src="icon-192.png" alt="" width="28" height="28" decoding="async">
            <span>${esc(wb)}</span>
          </div>
          <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:var(--w-mut)">${esc(T('Food, groceries, retail items, and compact construction supplies delivered across Durame, Ethiopia.', 'በዱራሜ ምግብ፣ አስቤዛ፣ ልዩ ልዩ ሱቆች እና የግንባታ ዕቃዎችን እናደርሳለን።'))}</p>
          ${socialLinksHtml()}
        </div>
        <div>
          <h4>${esc(T('Services', 'አገልግሎቶች'))}</h4>
          <div class="dm-flist">
            <button type="button" onclick="landBrowseCategory('Food')">${esc(T('Food Delivery', 'የምግብ ማድረስ'))}</button>
            <button type="button" onclick="landBrowseCategory('Grocery')">${esc(T('Grocery Delivery', 'የአስቤዛ ማድረስ'))}</button>
            <button type="button" onclick="landBrowseCategory('Local Retail')">${esc(T('Retail', 'ልዩ ልዩ ሱቆች'))}</button>
            <button type="button" onclick="landBrowseCategory('Construction Material')">${esc(T('Construction Tools', 'የግንባታ መሳሪያዎች'))}</button>
          </div>
        </div>
        <div>
          <h4>${esc(T('Platform', 'መድረክ'))}</h4>
          <div class="dm-flist">
            <button type="button" onclick="observeDurame()">${esc(T('Browse Durame', 'የዱራሜ ሱቆችን ይዩ'))}</button>
            <button type="button" onclick="S.gate='mreg';draw();scrollTo(0,0)">${esc(L('Partner with us'))}</button>
            <button type="button" onclick="landScroll('dm-contact')">${esc(T('Ride With Us', 'ከእኛ ጋር ይስሩ'))}</button>
            <button type="button" onclick="landScroll('dm-faq')">${esc(T('FAQ', 'ጥያቄና መልስ'))}</button>
            <button type="button" onclick="installApp()">${esc(ios ? iosCta : L('Install app'))}</button>
          </div>
        </div>
        <div>
          <h4>${esc(T('Contact', 'አድራሻ'))}</h4>
          <div class="dm-flist">
            <a href="tel:${SOCIAL.phones[0]}">${SOCIAL.phones[0]}</a>
            <a href="tel:${SOCIAL.phones[1]}">${SOCIAL.phones[1]}</a>
            <a href="mailto:${esc(SOCIAL.email)}">${esc(SOCIAL.email)}</a>
            <a href="${esc(SOCIAL.telegramChannel)}" target="_blank" rel="noopener noreferrer">t.me/Godeliveryet</a>
            <a href="${esc(SOCIAL.twitter)}" target="_blank" rel="noopener noreferrer">X: @Godeliveryet</a>
            <span style="font-size:13px;color:var(--w-mut)">${esc(L('Durame, Ethiopia'))}</span>
          </div>
        </div>
      </div>
      <div class="dm-fbot">
        <span>© ${new Date().getFullYear()} ${esc(wb)} · ${devCreditHtml}</span>
        <div class="dm-flegal">
          <button type="button" onclick="landOpenLegal('privacy')">${esc(T('Privacy Policy', 'ግላዊነት'))}</button>
          <button type="button" onclick="landOpenLegal('terms')">${esc(T('Terms', 'ደንቦች'))}</button>
          <button type="button" onclick="landOpenLegal('prohibited')">${esc(T('Prohibited Items', 'የማይደርሱ ዕቃዎች'))}</button>
          <button type="button" onclick="setLang(S.lang==='am'?'en':'am')">${S.lang === 'am' ? 'English' : 'አማርኛ'}</button>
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
      return 'web:' + iosTag + ':' + (S.theme || 'dark') + ':' + (S.gate || '') + ':' + (S.lang || '') + ':' + webBrand() + ':' + (S.landCat || 'All') + ':' + (S.landFaq ?? -1) + ':' + (S.landFaqAll ? 1 : 0) + ':' + (S.landSpot ?? 0) + ':' + (S.landEstBusy ? 1 : 0) + ':' + (S.landSending ? 1 : 0) + ':' + (S.landSentRes ? S.landSentRes.id : 0) + ':' + ((S.merchants || []).length);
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
