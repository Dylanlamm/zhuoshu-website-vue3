<template>
  <section class="page-hero">
    <div class="container">
      <div class="section-label reveal">荣誉资质</div>
      <h1 class="reveal reveal-d1"><span class="hero-accent">技术实力</span> 品质保障</h1>
      <p class="reveal reveal-d2">每一项荣誉都是技术实力与服务品质的见证。</p>
      <div class="breadcrumb reveal reveal-d3"><router-link to="/">首页</router-link> <span>/</span> <span>荣誉资质</span></div>
    </div>
  </section>

  <!-- Key Honor -->
  <section class="section" style="padding-top: 1rem;">
    <div class="container">
      <div class="reveal" style="display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 3rem; align-items: center;">
        <div style="text-align: center;">
          <div style="width: 180px; height: 240px; margin: 0 auto; background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-md); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.5rem; position: relative;">
            <div style="position: absolute; top: 1rem; left: 50%; transform: translateX(-50%); width: 40px; height: 40px; border: 1.5px solid var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="1.5"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>
            </div>
            <div style="margin-top: 3rem;">
              <div class="mono" style="font-size: 0.7rem; color: var(--text-muted); letter-spacing: 0.1em; margin-bottom: 0.5rem;">CERTIFICATE</div>
              <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-primary); text-align: center; line-height: 1.4; margin-bottom: 0.8rem;">国家高新技术企业</div>
              <div style="width: 100%; height: 1px; background: var(--border-subtle); margin-bottom: 0.8rem;"></div>
              <div style="font-size: 0.7rem; color: var(--text-muted);">证书编号</div>
              <div class="mono" style="font-size: 0.8rem; font-weight: 600; color: var(--text-accent);">GR202535101209</div>
            </div>
          </div>
        </div>
        <div>
          <span class="num-label">国家级认证</span>
          <h2 style="font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem; line-height: 1.3;">国家高新技术企业认定</h2>
          <p style="color: var(--text-secondary); margin-bottom: 1.2rem; line-height: 1.7; font-size: 0.92rem;">
            卓数智联于2025年正式通过国家高新技术企业认定，证书编号 <span class="mono" style="color: var(--text-accent);">GR202535101209</span>。这是国家对企业在核心自主知识产权、科技成果转化能力、研究开发组织管理水平等各方面综合实力的权威认可。
          </p>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem;">
            <div style="padding: 0.8rem; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);">
              <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.2rem;">认定级别</div>
              <div style="font-size: 0.9rem; font-weight: 600;">国家级</div>
            </div>
            <div style="padding: 0.8rem; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);">
              <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.2rem;">认定年度</div>
              <div class="mono" style="font-size: 0.9rem; font-weight: 600;">2025</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Software Copyrights -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">知识产权</div>
        <h2 class="section-title">20+ 软件著作权</h2>
        <p class="section-desc">持续的技术创新与知识产权积累，是我们服务客户的核心底气。</p>
      </div>

      <div class="reveal" style="margin-bottom: 2rem;">
        <div class="stats-row">
          <div class="stat-item"><div class="stat-num"><span data-count="20">0</span><span class="unit">+</span></div><div class="stat-label">软件著作权</div></div>
          <div class="stat-item"><div class="stat-num"><span data-count="6">0</span></div><div class="stat-label">核心产品</div></div>
          <div class="stat-item"><div class="stat-num"><span data-count="3">0</span></div><div class="stat-label">行业领域</div></div>
          <div class="stat-item"><div class="stat-num"><span data-count="5">0</span><span class="unit">+</span></div><div class="stat-label">年技术积累</div></div>
        </div>
      </div>

      <div class="grid grid-3">
        <div class="card reveal">
          <span class="num-label">01 / 下单管理</span>
          <h3 class="card-title">BS下单管理系统 V1.0</h3>
          <p class="card-desc">多渠道订单统一接入与智能分配管理系统</p>
        </div>
        <div class="card reveal reveal-d1">
          <span class="num-label">02 / 工程管理</span>
          <h3 class="card-title">精装工程管理系统 V1.0</h3>
          <p class="card-desc">精装工程项目全流程数字化管理平台</p>
        </div>
        <div class="card reveal reveal-d2">
          <span class="num-label">03 / 零售运营</span>
          <h3 class="card-title">零售金功夫系统 V1.0</h3>
          <p class="card-desc">零售行业一体化运营管理平台</p>
        </div>
        <div class="card reveal">
          <span class="num-label">04 / AI引擎</span>
          <h3 class="card-title">飞流AI智能引擎 V1.0</h3>
          <p class="card-desc">AI驱动的内容生成与流程自动化引擎</p>
        </div>
        <div class="card reveal reveal-d1">
          <span class="num-label">05 / 智能演示</span>
          <h3 class="card-title">AIPPT智能演示系统 V1.0</h3>
          <p class="card-desc">AI一键生成专业演示文稿系统</p>
        </div>
        <div class="card reveal reveal-d2">
          <span class="num-label">06 / 订单协同</span>
          <h3 class="card-title">统一订单处理平台 V1.0</h3>
          <p class="card-desc">前后端统一订单处理与协同平台</p>
        </div>
      </div>

      <div class="reveal" style="text-align: center; margin-top: 1.5rem;">
        <p style="color: var(--text-muted); font-size: 0.82rem;">以上为部分软件著作权展示，实际持有数量 20+ 项，持续增加中。</p>
      </div>
    </div>
  </section>

  <!-- Quality Commitment -->
  <section class="section">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">品质承诺</div>
        <h2 class="section-title">以国家级技术认证为基石</h2>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0;">
        <div class="reveal" style="padding: 1.2rem 2rem 1.2rem 0; border-bottom: 1px solid var(--border-subtle); border-right: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">01</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">自主研发</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">核心技术完全自主可控，持续研发投入。</p>
        </div>
        <div class="reveal reveal-d1" style="padding: 1.2rem 0 1.2rem 2rem; border-bottom: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">02</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">安全可靠</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">企业级安全防护，数据加密与权限管控。</p>
        </div>
        <div class="reveal" style="padding: 1.2rem 2rem 1.2rem 0; border-right: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">03</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">高性能</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">高并发架构设计，稳定支撑业务增长。</p>
        </div>
        <div class="reveal reveal-d1" style="padding: 1.2rem 0 1.2rem 2rem;">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">04</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">持续迭代</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">敏捷开发流程，快速响应需求变化。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section-sm" style="padding: 3rem 0;">
    <div class="container">
      <div class="reveal" style="display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; padding: 2rem 0;">
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 700; margin-bottom: 0.3rem;">信赖源于实力</h2>
          <p style="color: var(--text-secondary); font-size: 0.92rem;">国家高新技术企业 · 20+软件著作权 · 100+客户信赖之选</p>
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
