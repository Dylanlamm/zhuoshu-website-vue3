<template>
  <!-- Hero -->
  <section style="padding-top: calc(var(--nav-height) + 4rem); padding-bottom: 1rem;">
    <div class="container">
      <div style="max-width: 680px;">
        <div class="reveal" style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 1.2rem;">
          <span class="tag tag-accent">国家高新技术企业</span>
          <span class="tag mono">GR202535101209</span>
        </div>
        <h1 class="reveal reveal-d1" style="font-size: clamp(2.2rem, 5vw, 3.4rem); font-weight: 700; letter-spacing: -0.035em; line-height: 1.12; margin-bottom: 1.2rem;">
          数据驱动<br><span class="hero-accent">智联未来</span>
        </h1>
        <p class="reveal reveal-d2" style="font-size: 1.1rem; color: var(--text-secondary); max-width: 480px; line-height: 1.7; margin-bottom: 2rem;">
          厦门卓数智联科技，专注精装工程管理、零售数字化与AI智能应用，以数据智联赋能产业升级。
        </p>
        <div class="reveal reveal-d3" style="display: flex; gap: 0.8rem; flex-wrap: wrap;">
          <router-link to="/products" class="btn btn-primary">
            探索产品
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </router-link>
          <router-link to="/contact" class="btn btn-ghost">预约演示</router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- Stats -->
  <section class="section-sm">
    <div class="container">
      <div class="stats-row reveal">
        <div class="stat-item">
          <div class="stat-num"><span data-count="20">0</span><span class="unit">+</span></div>
          <div class="stat-label">软件著作权</div>
        </div>
        <div class="stat-item">
          <div class="stat-num"><span data-count="6">0</span></div>
          <div class="stat-label">核心产品线</div>
        </div>
        <div class="stat-item">
          <div class="stat-num"><span data-count="100">0</span><span class="unit">+</span></div>
          <div class="stat-label">服务客户</div>
        </div>
        <div class="stat-item">
          <div class="stat-num"><span data-count="5">0</span><span class="unit">+</span></div>
          <div class="stat-label">年技术沉淀</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Products — Bento 布局 -->
  <section class="section" id="products">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">核心产品</div>
        <h2 class="section-title">六大产品矩阵，全面赋能业务场景</h2>
        <p class="section-desc">从下单管理到AI智能生成，覆盖精装工程全链路，以技术驱动业务增长。</p>
      </div>

      <div class="bento">
        <!-- 大卡片：BS下单管理系统 -->
        <div class="card bento-lg reveal" style="padding: 2rem;">
          <div class="icon-box">
            <svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
          </div>
          <span class="num-label">01 / 下单管理</span>
          <h3 class="card-title" style="font-size: 1.3rem; margin-bottom: 0.6rem;">BS下单管理系统</h3>
          <p class="card-desc" style="margin-bottom: 1.2rem; max-width: 420px;">浏览器端下单管理平台，支持多渠道订单统一接入、智能分配与实时追踪，全面提升订单处理效率与准确性。</p>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
            <span class="tag">多渠道接入</span>
            <span class="tag">智能分配</span>
            <span class="tag">实时追踪</span>
            <span class="tag">数据分析</span>
          </div>
        </div>

        <!-- 精装工程管理系统 -->
        <div class="card reveal reveal-d1">
          <div class="icon-box">
            <svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v0M9 13v0M9 17v0"/></svg>
          </div>
          <span class="num-label">02 / 工程管理</span>
          <h3 class="card-title">精装工程管理系统</h3>
          <p class="card-desc">全流程数字化管理，涵盖进度追踪、质量管控、材料管理与成本核算。</p>
        </div>

        <!-- 零售金功夫 -->
        <div class="card reveal">
          <div class="icon-box">
            <svg viewBox="0 0 24 24"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.5 5M17 13v6a1 1 0 01-1 1H9a1 1 0 01-1-1v-6m6 4v0"/></svg>
          </div>
          <span class="num-label">03 / 零售运营</span>
          <h3 class="card-title">零售金功夫系统</h3>
          <p class="card-desc">一体化运营管理，POS收银、会员管理、库存调拨、数据分析。</p>
        </div>

        <!-- 飞流AI — 大卡片 -->
        <div class="card bento-lg reveal reveal-d1" style="padding: 2rem;">
          <div class="icon-box">
            <svg viewBox="0 0 24 24"><path d="M12 2a3 3 0 00-3 3v1a3 3 0 00-3 3v1a3 3 0 00-3 3 3 3 0 003 3v1a3 3 0 003 3 3 3 0 003-1 3 3 0 003 1 3 3 0 003-3v-1a3 3 0 003-3 3 3 0 00-3-3V9a3 3 0 00-3-3 3 3 0 00-3-3z"/><path d="M12 8v8M8 12h8"/></svg>
          </div>
          <span class="num-label">04 / AI引擎</span>
          <h3 class="card-title" style="font-size: 1.3rem; margin-bottom: 0.6rem;">飞流AI</h3>
          <p class="card-desc" style="margin-bottom: 1.2rem; max-width: 420px;">AI驱动的智能内容生成与流程自动化引擎，助力企业实现智能化转型与降本增效。支持多模型对话、知识库构建与企业级API集成。</p>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
            <span class="tag tag-accent">内容生成</span>
            <span class="tag tag-accent">流程自动化</span>
            <span class="tag tag-accent">多模型对话</span>
            <span class="tag tag-accent">API集成</span>
          </div>
        </div>

        <!-- AIPPT -->
        <div class="card reveal">
          <div class="icon-box">
            <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4M7 8h2M7 11h6M11 8h6"/></svg>
          </div>
          <span class="num-label">05 / 智能演示</span>
          <h3 class="card-title">AIPPT</h3>
          <p class="card-desc">AI一键生成专业演示文稿，智能排版、内容优化、模板匹配。</p>
        </div>

        <!-- 前后端统一订单 -->
        <div class="card reveal reveal-d1">
          <div class="icon-box">
            <svg viewBox="0 0 24 24"><path d="M4 7h16M4 7l3-3M4 7l3 3M20 17H4M20 17l-3-3M20 17l-3 3"/></svg>
          </div>
          <span class="num-label">06 / 订单协同</span>
          <h3 class="card-title">前后端统一订单处理平台</h3>
          <p class="card-desc">打通前后端数据流，端到端统一处理与协同。</p>
        </div>
      </div>

      <div style="margin-top: 1.5rem;" class="reveal">
        <router-link to="/products" class="btn btn-ghost">
          查看全部产品
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </router-link>
      </div>
    </div>
  </section>

  <!-- Solutions — 左右分栏，不等宽 -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">解决方案</div>
        <h2 class="section-title">针对行业痛点，提供定制化方案</h2>
      </div>

      <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 1rem;">
        <div class="card reveal" style="padding: 2rem; display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <span class="num-label">精装工程数字化</span>
            <h3 class="card-title" style="font-size: 1.2rem; margin-bottom: 0.6rem;">从设计到验收的全流程管理</h3>
            <p class="card-desc" style="margin-bottom: 1.5rem;">进度可视化追踪、施工质量管控、材料精细化管理、成本核算分析。让每一个工程项目都透明可控。</p>
          </div>
          <div style="display: flex; gap: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
            <div>
              <div class="mono data-highlight" style="font-size: 1.4rem; font-weight: 700; color: var(--data-gold);">45<span style="font-size:0.8rem; color: var(--text-muted);">%</span></div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">效率提升</div>
            </div>
            <div>
              <div class="mono data-highlight" style="font-size: 1.4rem; font-weight: 700; color: var(--data-gold);">32<span style="font-size:0.8rem; color: var(--text-muted);">%</span></div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">成本降低</div>
            </div>
            <div>
              <div class="mono data-highlight" style="font-size: 1.4rem; font-weight: 700; color: var(--data-gold);">98<span style="font-size:0.8rem; color: var(--text-muted);">%</span></div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">质量合格率</div>
            </div>
          </div>
        </div>

        <div class="card reveal reveal-d1">
          <span class="num-label">零售门店智能化</span>
          <h3 class="card-title">全渠道融合运营</h3>
          <p class="card-desc" style="margin-bottom: 1rem;">线上线下数据打通，会员精准营销，库存智能调拨。</p>
          <div style="display: flex; flex-direction: column; gap: 0.4rem;">
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; color: var(--text-secondary);">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>
              会员复购提升 <span class="data-accent mono">60%</span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; color: var(--text-secondary);">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>
              库存周转加快 <span class="data-accent mono">35%</span>
            </div>
          </div>
        </div>

        <div class="card reveal reveal-d2">
          <span class="num-label">企业AI转型</span>
          <h3 class="card-title">智能降本增效</h3>
          <p class="card-desc" style="margin-bottom: 1rem;">AI内容生成、流程自动化、智能分析，降低运营成本。</p>
          <div style="display: flex; flex-direction: column; gap: 0.4rem;">
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; color: var(--text-secondary);">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>
              内容产出 <span class="data-accent mono">10x</span> 效率
            </div>
            <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; color: var(--text-secondary);">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>
              运营成本降低 <span class="data-accent mono">50%</span>
            </div>
          </div>
        </div>
      </div>

      <div style="margin-top: 1.5rem;" class="reveal">
        <router-link to="/solutions" class="btn btn-ghost">
          了解更多方案
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </router-link>
      </div>
    </div>
  </section>

  <!-- Why Choose Us — 编号列表式，不用卡片网格 -->
  <section class="section">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">核心优势</div>
        <h2 class="section-title">为什么选择卓数智联</h2>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0;">
        <div class="reveal" style="padding: 1.5rem 2rem 1.5rem 0; border-bottom: 1px solid var(--border-subtle); border-right: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.4rem;">
            <span class="mono" style="font-size: 0.75rem; color: var(--text-muted);">01</span>
            <h3 style="font-size: 1rem; font-weight: 600;">国家高新技术企业</h3>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-secondary); padding-left: 2rem; line-height: 1.6;">通过国家高新技术企业认定，编码 GR202535101209，技术实力获国家级认可。</p>
        </div>

        <div class="reveal reveal-d1" style="padding: 1.5rem 0 1.5rem 2rem; border-bottom: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.4rem;">
            <span class="mono" style="font-size: 0.75rem; color: var(--text-muted);">02</span>
            <h3 style="font-size: 1rem; font-weight: 600;">20+ 软件著作权</h3>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-secondary); padding-left: 2rem; line-height: 1.6;">拥有丰富的自主知识产权，持续技术创新与研发投入。</p>
        </div>

        <div class="reveal" style="padding: 1.5rem 2rem 1.5rem 0; border-right: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.4rem;">
            <span class="mono" style="font-size: 0.75rem; color: var(--text-muted);">03</span>
            <h3 style="font-size: 1rem; font-weight: 600;">敏捷交付</h3>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-secondary); padding-left: 2rem; line-height: 1.6;">快速响应需求，高效迭代交付，确保项目按时上线。</p>
        </div>

        <div class="reveal reveal-d1" style="padding: 1.5rem 0 1.5rem 2rem;">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.4rem;">
            <span class="mono" style="font-size: 0.75rem; color: var(--text-muted);">04</span>
            <h3 style="font-size: 1rem; font-weight: 600;">全栈技术支持</h3>
          </div>
          <p style="font-size: 0.85rem; color: var(--text-secondary); padding-left: 2rem; line-height: 1.6;">从前端到后端，从数据到AI，全方位技术保障。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA — 简洁，不搞大渐变块 -->
  <section class="section-sm" style="padding-bottom: 3rem;">
    <div class="container">
      <div class="reveal" style="display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; padding: 2.5rem 0;">
        <div>
          <h2 style="font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.4rem;">开启您的数字化转型之旅</h2>
          <p style="color: var(--text-secondary); font-size: 0.95rem;">联系我们，获取专属解决方案与免费咨询服务。</p>
        </div>
        <router-link to="/contact" class="btn btn-primary">
          立即咨询
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </router-link>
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
