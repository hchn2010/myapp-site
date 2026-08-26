"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Boxes, Check, Download, LockKeyhole, Orbit, Sparkles, WalletCards } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const apps = [
  {
    id: "codebook", index: "01", name: "Codebook", category: "隐私工具",
    eyebrow: "Your secrets, quietly protected.",
    title: "把重要密码，留在只属于你的安全空间。",
    description: "清晰收纳账号与密码，用更安静、更可信的方式管理数字生活。",
    accent: "#78E8C8", accentRgb: "120, 232, 200", Icon: LockKeyhole, preview: "vault",
    detailTitle: "重要信息，不必散落在记忆里。",
    detailCopy: "Codebook 将账号信息整理为清晰、安静的个人保险库，让查找与维护密码不再成为负担。",
    features: ["统一收纳", "清晰分组", "快速定位"], version: "概念版 0.1",
  },
  {
    id: "ledger", index: "02", name: "Mono Ledger", category: "生活效率",
    eyebrow: "Money, made visible.",
    title: "一眼看清，每一笔生活的流向。",
    description: "一款克制、轻盈的记账工具，让记录变得自然，让选择更有依据。",
    accent: "#FFB86B", accentRgb: "255, 184, 107", Icon: WalletCards, preview: "ledger",
    detailTitle: "记录不是负担，而是理解生活的开始。",
    detailCopy: "Mono Ledger 用更少的步骤完成日常记账，并把复杂数字转化为容易理解的月度趋势。",
    features: ["极速记一笔", "月度视图", "分类趋势"], version: "概念版 0.1",
  },
  {
    id: "vland", index: "03", name: "Vland Atlas", category: "数字生态",
    eyebrow: "A world built in layers.",
    title: "进入一座持续生长的数字大陆。",
    description: "探索土地、资产与社区之间的关系，在可视化星图中理解整个 Vland 生态。",
    accent: "#9B8CFF", accentRgb: "155, 140, 255", Icon: Boxes, preview: "atlas",
    detailTitle: "从一枚土地代币，看见整个世界的关系。",
    detailCopy: "Vland Atlas 通过可视化结构串联土地、资产和社区，让复杂生态拥有可以探索的空间秩序。",
    features: ["生态关系图", "土地层级", "路线探索"], version: "概念版 0.1",
  },
] as const;

function AppPreview({ type }: { type: (typeof apps)[number]["preview"] }) {
  if (type === "ledger") {
    return (
      <div className="preview-ui ledger-ui" aria-hidden="true">
        <div className="preview-topline"><span>本月结余</span><span>•••</span></div>
        <div className="money">¥ 8,420.00</div>
        <div className="trend"><span>收入 ¥12,860</span><b>+18%</b></div>
        <div className="chart-bars">
          {[32, 52, 38, 68, 46, 82, 60].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}
        </div>
        <div className="transaction"><span className="tx-icon">食</span><span>日常餐饮<small>今天 12:28</small></span><b>− ¥48</b></div>
        <div className="transaction"><span className="tx-icon">行</span><span>交通出行<small>昨天 18:40</small></span><b>− ¥16</b></div>
      </div>
    );
  }

  if (type === "atlas") {
    return (
      <div className="preview-ui atlas-ui" aria-hidden="true">
        <div className="preview-topline"><span>VLAND / ATLAS</span><span>LIVE</span></div>
        <div className="map-core"><span>V</span><i className="ring-one" /><i className="ring-two" /></div>
        <div className="map-label label-a"><b>Vfarm</b><small>生态农场</small></div>
        <div className="map-label label-b"><b>Vcity</b><small>未来城市</small></div>
        <div className="map-label label-c"><b>Vmine</b><small>数字矿区</small></div>
        <div className="atlas-stats"><span><b>2,000</b> 原始土地</span><span><b>03</b> 核心区域</span></div>
      </div>
    );
  }

  return (
    <div className="preview-ui vault-ui" aria-hidden="true">
      <div className="preview-topline"><span>我的保险库</span><span>⌁</span></div>
      <div className="vault-greeting"><small>晚上好</small><strong>你的数字生活很安全</strong></div>
      <div className="security-score"><span><LockKeyhole size={18} /></span><div><small>安全评分</small><b>优秀</b></div><strong>94</strong></div>
      <div className="vault-row"><span className="mini-logo">G</span><span>Google<small>个人账号</small></span><b>••••••</b></div>
      <div className="vault-row"><span className="mini-logo">A</span><span>Apple<small>主账号</small></span><b>••••••</b></div>
      <button tabIndex={-1}>＋ 添加新密码</button>
    </div>
  );
}

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(false);
  const active = apps[activeIndex];

  const move = useCallback((direction: number) => {
    setActiveIndex((current) => (current + direction + apps.length) % apps.length);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  return (
    <Sheet open={detailsOpen} onOpenChange={(open) => { setDetailsOpen(open); if (!open) setDownloadNotice(false); }}>
    <main className="site-shell" style={{ "--accent": active.accent, "--accent-rgb": active.accentRgb } as React.CSSProperties}>
      <div className="ambient" aria-hidden="true"><i /><i /><i /></div>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="App 星轨首页">
          <span className="brand-mark"><Orbit size={18} /></span><span>APP <b>ORBIT</b></span>
        </a>
        <div className="top-meta"><span>独立开发者作品集</span><span className="status"><i /> 3 个项目在线</span></div>
      </header>

      <section className="stage" id="top" aria-live="polite">
        <button className="orbit-arrow arrow-left" onClick={() => move(-1)} aria-label="上一个 App"><ArrowLeft size={20} /><span>PREV</span></button>

        <div className="app-copy" key={`${active.id}-copy`}>
          <div className="app-kicker"><span>{active.index} / 0{apps.length}</span><i /><span>{active.category}</span></div>
          <p className="eyebrow">{active.eyebrow}</p>
          <h1>{active.title}</h1>
          <p className="description">{active.description}</p>
          <div className="copy-actions">
            <button className="primary-action" type="button" onClick={() => setDetailsOpen(true)}>探索应用 <ArrowRight size={17} /></button>
            <span>Android · 移动端体验</span>
          </div>
        </div>

        <div className="visual-stage" key={`${active.id}-visual`}>
          <div className="orbit-label">SELECTED / {active.name.toUpperCase()}</div>
          <div className="device-halo" aria-hidden="true"><i /><i /><i /></div>
          <div className="device-frame"><div className="device-sensor" /><AppPreview type={active.preview} /></div>
          <div className="app-badge">
            <span className="app-icon"><active.Icon size={27} strokeWidth={1.7} /></span>
            <span><small>{active.category}</small><strong>{active.name}</strong></span>
          </div>
        </div>

        <button className="orbit-arrow arrow-right" onClick={() => move(1)} aria-label="下一个 App"><span>NEXT</span><ArrowRight size={20} /></button>
      </section>

      <nav className="app-dock" aria-label="App 导航">
        <span className="dock-title">应用轨道</span>
        <div className="dock-list">
          {apps.map((app, index) => (
            <button key={app.id} className={index === activeIndex ? "dock-item active" : "dock-item"} onClick={() => setActiveIndex(index)} aria-label={`查看 ${app.name}`} aria-current={index === activeIndex ? "true" : undefined}>
              <span className="dock-icon" style={{ "--item-accent": app.accent } as React.CSSProperties}><app.Icon size={19} strokeWidth={1.7} /></span>
              <span className="dock-name"><b>{app.name}</b><small>{app.category}</small></span><span className="dock-index">{app.index}</span>
            </button>
          ))}
        </div>
        <span className="keyboard-hint">← 使用方向键探索 →</span>
      </nav>
    </main>
    <SheetContent
      side="right"
      className="detail-sheet"
      style={{ "--accent": active.accent, "--accent-rgb": active.accentRgb } as React.CSSProperties}
    >
      <div className="detail-scroll">
        <SheetHeader className="detail-header">
          <div className="detail-heading-row">
            <span className="detail-app-icon"><active.Icon size={28} strokeWidth={1.7} /></span>
            <span className="detail-number">APP / {active.index}</span>
          </div>
          <SheetTitle className="detail-name">{active.name}</SheetTitle>
          <SheetDescription className="detail-category">{active.category} · ANDROID CONCEPT</SheetDescription>
        </SheetHeader>

        <section className="detail-hero">
          <p>{active.eyebrow}</p>
          <h2>{active.detailTitle}</h2>
          <span>{active.detailCopy}</span>
        </section>

        <section className="detail-showcase" aria-label={`${active.name} 界面预览`}>
          <div className="detail-preview-main"><AppPreview type={active.preview} /></div>
          <div className="detail-preview-side">
            <div className="signal-card"><Sparkles size={17} /><span>DESIGN SIGNAL</span><strong>清晰、克制、专注</strong></div>
            <div className="signal-lines"><i /><i /><i /><i /></div>
          </div>
        </section>

        <section className="feature-section">
          <div className="section-label"><span>核心体验</span><small>03 FEATURES</small></div>
          <div className="feature-grid">
            {active.features.map((feature, index) => (
              <article key={feature}><span>0{index + 1}</span><Check size={15} /><h3>{feature}</h3></article>
            ))}
          </div>
        </section>

        <section className="release-block" id="download">
          <div><small>当前版本</small><strong>{active.version}</strong></div>
          <div><small>目标平台</small><strong>Android</strong></div>
          <div><small>状态</small><strong>设计验证中</strong></div>
        </section>
      </div>

      <footer className="download-bar">
        <div><small>GET THE APP</small><strong>{downloadNotice ? "下载地址将在发布后接入" : `${active.name} · Android`}</strong></div>
        <button type="button" onClick={() => setDownloadNotice(true)} aria-describedby="download-status">
          <Download size={18} /> {downloadNotice ? "敬请期待" : "下载应用"}
        </button>
        <span className="sr-only" id="download-status" aria-live="polite">{downloadNotice ? "当前为界面演示，正式下载地址尚未接入。" : ""}</span>
      </footer>
    </SheetContent>
    </Sheet>
  );
}
