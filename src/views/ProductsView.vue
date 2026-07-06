<template>
  <section class="page-hero">
    <div class="container">
      <div class="section-label reveal">产品服务</div>
      <h1 class="reveal reveal-d1">六大产品矩阵<br><span class="hero-accent">覆盖业务全链路</span></h1>
      <p class="reveal reveal-d2">从下单管理到AI智能生成，以技术驱动业务增长。</p>
      <div class="breadcrumb reveal reveal-d3"><router-link to="/">首页</router-link> <span>/</span> <span>产品服务</span></div>
    </div>
  </section>

  <!-- Product 1 -->
  <section class="section" style="padding-top: 1rem;">
    <div class="container">
      <div class="product-split">
        <div class="reveal">
          <span class="num-label">01 / 下单管理</span>
          <h2 style="font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem;">BS下单管理系统</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.7; font-size: 0.95rem;">浏览器端下单管理平台，支持多渠道订单统一接入、智能分配与实时追踪，全面提升订单处理效率与准确性。</p>
          <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">多渠道订单统一接入与管理</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">智能订单分配与自动路由</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">实时订单追踪与状态同步</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">多维度数据分析与报表导出</span></div>
          </div>
          <router-link to="/contact" class="btn btn-primary">预约演示 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></router-link>
        </div>
        <div class="reveal reveal-d1 product-visual">
          <svg viewBox="0 0 400 300" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.3">
            <rect x="40" y="40" width="320" height="40" rx="6" stroke-width="1.5"/>
            <line x1="60" y1="60" x2="120" y2="60"/>
            <rect x="280" y="52" width="60" height="16" rx="8" stroke="var(--text-accent)" opacity="0.5"/>
            <rect x="40" y="100" width="320" height="30" rx="4" opacity="0.5"/>
            <rect x="40" y="140" width="320" height="30" rx="4" opacity="0.4"/>
            <rect x="40" y="180" width="320" height="30" rx="4" opacity="0.3"/>
            <rect x="40" y="220" width="200" height="30" rx="4" opacity="0.2"/>
            <circle cx="55" cy="115" r="3" fill="var(--text-accent)" opacity="0.6"/>
            <circle cx="55" cy="155" r="3" fill="var(--text-accent)" opacity="0.5"/>
            <circle cx="55" cy="195" r="3" fill="var(--text-accent)" opacity="0.4"/>
          </svg>
        </div>
      </div>
    </div>
  </section>

  <!-- Product 2 -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="product-split">
        <div class="reveal product-visual" style="order: -1;">
          <svg viewBox="0 0 400 300" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.3">
            <rect x="40" y="60" width="140" height="200" rx="4"/>
            <rect x="200" y="60" width="70" height="95" rx="4" opacity="0.6"/>
            <rect x="280" y="60" width="70" height="95" rx="4" opacity="0.5"/>
            <rect x="200" y="165" width="150" height="95" rx="4" opacity="0.4"/>
            <line x1="60" y1="90" x2="160" y2="90" opacity="0.5"/>
            <line x1="60" y1="110" x2="120" y2="110" opacity="0.4"/>
            <line x1="60" y1="130" x2="140" y2="130" opacity="0.3"/>
            <rect x="60" y="150" width="100" height="8" rx="2" stroke="var(--text-accent)" opacity="0.4"/>
            <rect x="60" y="166" width="70" height="8" rx="2" stroke="var(--text-accent)" opacity="0.3"/>
          </svg>
        </div>
        <div class="reveal reveal-d1">
          <span class="num-label">02 / 工程管理</span>
          <h2 style="font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem;">精装工程管理系统</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.7; font-size: 0.95rem;">精装工程项目全流程数字化管理，涵盖进度追踪、质量管控、材料管理与成本核算，让工程管理更高效透明。</p>
          <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">项目进度可视化追踪与预警</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">施工质量管控与验收管理</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">材料采购与库存精细化管理</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">成本核算与利润分析</span></div>
          </div>
          <router-link to="/contact" class="btn btn-primary">预约演示 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- Product 3 -->
  <section class="section">
    <div class="container">
      <div class="product-split">
        <div class="reveal">
          <span class="num-label">03 / 零售运营</span>
          <h2 style="font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem;">零售金功夫系统</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.7; font-size: 0.95rem;">面向零售行业的一体化运营管理平台，POS收银、会员管理、库存调拨、数据分析一站搞定。</p>
          <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">智能POS收银与多支付方式</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">会员CRM与精准营销</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">多门店库存调拨与管理</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">经营数据看板与决策支持</span></div>
          </div>
          <router-link to="/contact" class="btn btn-primary">预约演示 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></router-link>
        </div>
        <div class="reveal reveal-d1 product-visual">
          <svg viewBox="0 0 400 300" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.3">
            <circle cx="200" cy="120" r="70" stroke-width="1.5"/>
            <circle cx="200" cy="120" r="45" opacity="0.5"/>
            <circle cx="200" cy="120" r="20" opacity="0.4"/>
            <line x1="200" y1="50" x2="200" y2="70" opacity="0.5"/>
            <line x1="270" y1="120" x2="290" y2="120" opacity="0.5"/>
            <line x1="130" y1="120" x2="110" y2="120" opacity="0.5"/>
            <rect x="140" y="210" width="50" height="30" rx="3" opacity="0.4"/>
            <rect x="200" y="210" width="50" height="30" rx="3" opacity="0.3"/>
            <rect x="260" y="210" width="50" height="30" rx="3" opacity="0.2"/>
          </svg>
        </div>
      </div>
    </div>
  </section>

  <!-- Product 4 -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="product-split">
        <div class="reveal product-visual" style="order: -1;">
          <svg viewBox="0 0 400 300" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.3">
            <circle cx="200" cy="150" r="6" fill="var(--text-accent)" opacity="0.6"/>
            <circle cx="200" cy="150" r="40" opacity="0.3"/>
            <circle cx="200" cy="150" r="80" opacity="0.2"/>
            <circle cx="200" cy="150" r="120" opacity="0.1"/>
            <circle cx="120" cy="100" r="4" fill="var(--text-accent)" opacity="0.5"/>
            <circle cx="280" cy="90" r="4" fill="var(--text-accent)" opacity="0.4"/>
            <circle cx="300" cy="180" r="4" fill="var(--text-accent)" opacity="0.5"/>
            <circle cx="130" cy="200" r="4" fill="var(--text-accent)" opacity="0.3"/>
            <line x1="200" y1="150" x2="120" y2="100" opacity="0.2"/>
            <line x1="200" y1="150" x2="280" y2="90" opacity="0.2"/>
            <line x1="200" y1="150" x2="300" y2="180" opacity="0.2"/>
            <line x1="200" y1="150" x2="130" y2="200" opacity="0.2"/>
          </svg>
        </div>
        <div class="reveal reveal-d1">
          <span class="num-label">04 / AI引擎</span>
          <h2 style="font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem;">飞流AI</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.7; font-size: 0.95rem;">AI驱动的智能内容生成与流程自动化引擎，助力企业实现智能化转型与降本增效。</p>
          <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">智能文案与内容自动生成</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">业务流程自动化编排</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">多模型智能对话与知识库</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">企业级API集成与定制</span></div>
          </div>
          <router-link to="/contact" class="btn btn-primary">预约演示 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- Product 5 -->
  <section class="section">
    <div class="container">
      <div class="product-split">
        <div class="reveal">
          <span class="num-label">05 / 智能演示</span>
          <h2 style="font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem;">AIPPT</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.7; font-size: 0.95rem;">AI一键生成专业演示文稿，智能排版、内容优化、模板匹配，让汇报与展示更高效。</p>
          <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">主题输入一键生成完整PPT</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">智能排版与风格匹配</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">内容自动优化与扩写</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">海量模板与素材库</span></div>
          </div>
          <router-link to="/contact" class="btn btn-primary">预约演示 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></router-link>
        </div>
        <div class="reveal reveal-d1 product-visual">
          <svg viewBox="0 0 400 300" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.3">
            <rect x="60" y="50" width="280" height="200" rx="8" stroke-width="1.5"/>
            <rect x="80" y="70" width="120" height="12" rx="2" stroke="var(--text-accent)" opacity="0.5"/>
            <line x1="80" y1="100" x2="320" y2="100" opacity="0.3"/>
            <line x1="80" y1="115" x2="280" y2="115" opacity="0.2"/>
            <rect x="80" y="140" width="100" height="60" rx="4" opacity="0.4"/>
            <rect x="200" y="140" width="120" height="25" rx="3" opacity="0.3"/>
            <rect x="200" y="175" width="90" height="25" rx="3" opacity="0.2"/>
            <rect x="80" y="220" width="240" height="8" rx="2" opacity="0.2"/>
          </svg>
        </div>
      </div>
    </div>
  </section>

  <!-- Product 6 -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="product-split">
        <div class="reveal product-visual" style="order: -1;">
          <svg viewBox="0 0 400 300" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.3">
            <rect x="40" y="80" width="120" height="140" rx="6" stroke-width="1.5"/>
            <rect x="240" y="80" width="120" height="140" rx="6" stroke-width="1.5"/>
            <path d="M160 120 L240 120 M160 150 L240 150 M160 180 L240 180" stroke-dasharray="4 4" opacity="0.5"/>
            <path d="M240 135 L160 135 M240 165 L160 165" stroke-dasharray="4 4" opacity="0.4"/>
            <circle cx="100" cy="110" r="6" fill="var(--text-accent)" opacity="0.4"/>
            <circle cx="300" cy="110" r="6" fill="var(--text-accent)" opacity="0.4"/>
            <line x1="80" y1="140" x2="120" y2="140" opacity="0.3"/>
            <line x1="280" y1="140" x2="320" y2="140" opacity="0.3"/>
            <line x1="80" y1="160" x2="100" y2="160" opacity="0.2"/>
            <line x1="280" y1="160" x2="300" y2="160" opacity="0.2"/>
          </svg>
        </div>
        <div class="reveal reveal-d1">
          <span class="num-label">06 / 订单协同</span>
          <h2 style="font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem;">前后端统一订单处理平台</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.7; font-size: 0.95rem;">打通前后端订单数据流，实现从客户下单到生产交付的端到端统一处理与协同。</p>
          <div style="display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">前后端数据实时同步</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">订单全生命周期管理</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">生产排程与交付协同</span></div>
            <div style="display: flex; align-items: flex-start; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:2px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.875rem;">多系统对接与数据打通</span></div>
          </div>
          <router-link to="/contact" class="btn btn-primary">预约演示 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section-sm" style="padding: 3rem 0;">
    <div class="container">
      <div class="reveal" style="display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; padding: 2rem 0;">
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 700; margin-bottom: 0.3rem;">找到适合您的产品方案</h2>
          <p style="color: var(--text-secondary); font-size: 0.92rem;">联系我们，获取专属产品演示与报价。</p>
        </div>
        <router-link to="/contact" class="btn btn-primary">立即咨询 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useMagneticHover } from '@/composables/useMagneticHover'
import { useMouseGlow } from '@/composables/useMouseGlow'

useScrollReveal()
useMagneticHover()
useMouseGlow()
</script>
