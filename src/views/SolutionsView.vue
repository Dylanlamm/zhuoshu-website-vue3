<template>
  <section class="page-hero">
    <div class="container">
      <div class="section-label reveal">行业解决方案</div>
      <h1 class="reveal reveal-d1">针对行业痛点<br><span class="hero-accent">提供定制化方案</span></h1>
      <p class="reveal reveal-d2">深度赋能业务场景，以数据驱动决策，以技术创造价值。</p>
      <div class="breadcrumb reveal reveal-d3"><router-link to="/">首页</router-link> <span>/</span> <span>解决方案</span></div>
    </div>
  </section>

  <!-- Solution 1: 精装工程 -->
  <section class="section" style="padding-top: 1rem;">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">精装行业</div>
        <h2 class="section-title">精装工程数字化解决方案</h2>
        <p class="section-desc">从设计到施工再到验收，全流程数字化管理，实时掌控工程进度与质量。</p>
      </div>

      <div class="reveal" style="margin-bottom: 2rem;">
        <h3 style="font-size: 0.9rem; font-weight: 600; color: var(--text-muted); margin-bottom: 1rem; letter-spacing: 0.05em;">行业痛点</h3>
        <div class="grid grid-4">
          <div style="padding: 1rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
            <span class="num-label">痛点 01</span>
            <p style="font-size: 0.82rem; color: var(--text-secondary);">进度不透明，各环节信息断层</p>
          </div>
          <div style="padding: 1rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
            <span class="num-label">痛点 02</span>
            <p style="font-size: 0.82rem; color: var(--text-secondary);">质量难管控，施工标准不统一</p>
          </div>
          <div style="padding: 1rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
            <span class="num-label">痛点 03</span>
            <p style="font-size: 0.82rem; color: var(--text-secondary);">材料管理混乱，浪费严重</p>
          </div>
          <div style="padding: 1rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
            <span class="num-label">痛点 04</span>
            <p style="font-size: 0.82rem; color: var(--text-secondary);">成本失控，利润难以核算</p>
          </div>
        </div>
      </div>

      <div class="reveal" style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 2rem; margin-bottom: 2rem;">
        <h3 style="font-size: 0.9rem; font-weight: 600; margin-bottom: 1.2rem; letter-spacing: 0.05em; color: var(--text-muted);">解决方案架构</h3>
        <div class="grid grid-3">
          <div>
            <span class="tag tag-accent">前端</span>
            <h4 style="font-size: 0.95rem; font-weight: 600; margin: 0.6rem 0 0.3rem;">项目看板</h4>
            <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6;">可视化项目进度，甘特图追踪节点，异常自动预警推送</p>
          </div>
          <div>
            <span class="tag tag-gold">中台</span>
            <h4 style="font-size: 0.95rem; font-weight: 600; margin: 0.6rem 0 0.3rem;">协同管理</h4>
            <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6;">施工日志、质量验收、材料出入库全链路在线协同</p>
          </div>
          <div>
            <span class="tag">后端</span>
            <h4 style="font-size: 0.95rem; font-weight: 600; margin: 0.6rem 0 0.3rem;">数据分析</h4>
            <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6;">成本核算、利润分析、人员效能多维数据报表</p>
          </div>
        </div>
      </div>

      <div class="reveal" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
        <div style="padding: 1.5rem; border-right: 1px solid var(--border-subtle); transition: background 0.3s var(--ease-out);" onmouseover="this.style.background='rgba(91,91,214,0.04)'" onmouseout="this.style.background='transparent'">
          <div class="mono data-highlight" style="font-size: 1.8rem; font-weight: 700; color: var(--data-gold);"><span data-count="40">0</span><span style="font-size:0.9rem; color: var(--text-muted);">%</span></div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">效率提升</div>
        </div>
        <div style="padding: 1.5rem; border-right: 1px solid var(--border-subtle); transition: background 0.3s var(--ease-out);" onmouseover="this.style.background='rgba(91,91,214,0.04)'" onmouseout="this.style.background='transparent'">
          <div class="mono data-highlight" style="font-size: 1.8rem; font-weight: 700; color: var(--data-gold);"><span data-count="30">0</span><span style="font-size:0.9rem; color: var(--text-muted);">%</span></div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">成本降低</div>
        </div>
        <div style="padding: 1.5rem; border-right: 1px solid var(--border-subtle); transition: background 0.3s var(--ease-out);" onmouseover="this.style.background='rgba(91,91,214,0.04)'" onmouseout="this.style.background='transparent'">
          <div class="mono data-highlight" style="font-size: 1.8rem; font-weight: 700; color: var(--data-gold);"><span data-count="95">0</span><span style="font-size:0.9rem; color: var(--text-muted);">%</span></div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">质量合格率</div>
        </div>
        <div style="padding: 1.5rem; transition: background 0.3s var(--ease-out);" onmouseover="this.style.background='rgba(91,91,214,0.04)'" onmouseout="this.style.background='transparent'">
          <div class="mono data-highlight" style="font-size: 1.8rem; font-weight: 700; color: var(--data-gold);"><span data-count="100">0</span><span style="font-size:0.9rem; color: var(--text-muted);">%</span></div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.2rem;">进度可视化</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Solution 2: 零售 -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">零售行业</div>
        <h2 class="section-title">零售门店智能化解决方案</h2>
        <p class="section-desc">线上线下融合，会员精准营销，库存智能调拨，数据驱动经营决策。</p>
      </div>

      <div class="reveal" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
        <div style="background: var(--bg-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 2rem;">
          <h4 style="font-size: 0.9rem; font-weight: 600; color: var(--text-accent); margin-bottom: 1rem; letter-spacing: 0.05em;">核心能力</h4>
          <div style="display: flex; flex-direction: column; gap: 0.6rem;">
            <div style="display: flex; gap: 0.5rem;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:3px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.85rem;">全渠道POS收银，支持微信/支付宝/聚合支付</span></div>
            <div style="display: flex; gap: 0.5rem;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:3px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.85rem;">会员CRM全生命周期管理，标签化精准营销</span></div>
            <div style="display: flex; gap: 0.5rem;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:3px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.85rem;">多门店库存统一管理，智能调拨补货</span></div>
            <div style="display: flex; gap: 0.5rem;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:3px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.85rem;">经营数据实时看板，销售趋势分析</span></div>
            <div style="display: flex; gap: 0.5rem;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2" style="margin-top:3px;flex-shrink:0"><path d="M5 13l4 4L19 7"/></svg><span style="color: var(--text-secondary); font-size: 0.85rem;">促销活动管理与效果追踪</span></div>
          </div>
        </div>
        <div>
          <h4 style="font-size: 0.9rem; font-weight: 600; color: var(--text-accent); margin-bottom: 1rem; letter-spacing: 0.05em;">应用场景</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.5rem;">
            <span class="tag">连锁门店</span><span class="tag">商超零售</span><span class="tag">母婴用品</span><span class="tag">家居建材</span><span class="tag">服装鞋帽</span><span class="tag">食品生鲜</span><span class="tag">数码电器</span><span class="tag">美妆个护</span>
          </div>
          <div style="padding: 1rem; background: var(--bg-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
            <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.65;"><strong style="color: var(--text-primary);">方案亮点：</strong>打通线上线下数据壁垒，实现会员、库存、订单全渠道统一管理，让每一个经营决策都有数据支撑。</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Solution 3: AI -->
  <section class="section">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">AI赋能</div>
        <h2 class="section-title">企业AI转型解决方案</h2>
        <p class="section-desc">AI内容生成、流程自动化、智能分析，帮助企业降低运营成本，提升效率。</p>
      </div>

      <div class="grid grid-3">
        <div class="card reveal">
          <span class="num-label">智能内容生成</span>
          <h3 class="card-title">飞流AI引擎</h3>
          <p class="card-desc" style="margin-bottom: 0.8rem;">自动生成营销文案、产品描述、报告文档，10倍提升内容产出效率。</p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.3rem;"><span class="tag">文案生成</span><span class="tag">报告撰写</span><span class="tag">创意策划</span></div>
        </div>
        <div class="card reveal reveal-d1">
          <span class="num-label">流程自动化</span>
          <h3 class="card-title">业务流程引擎</h3>
          <p class="card-desc" style="margin-bottom: 0.8rem;">将重复性业务流程自动化，从数据录入到审批流转，减少人工干预。</p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.3rem;"><span class="tag">数据录入</span><span class="tag">审批流转</span><span class="tag">报表生成</span></div>
        </div>
        <div class="card reveal reveal-d2">
          <span class="num-label">智能分析</span>
          <h3 class="card-title">数据洞察引擎</h3>
          <p class="card-desc" style="margin-bottom: 0.8rem;">AI驱动的数据洞察，自动发现业务趋势与异常，生成分析报告。</p>
          <div style="display: flex; flex-wrap: wrap; gap: 0.3rem;"><span class="tag">趋势预测</span><span class="tag">异常检测</span><span class="tag">决策辅助</span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section-sm" style="padding: 3rem 0;">
    <div class="container">
      <div class="reveal" style="display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; padding: 2rem 0;">
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 700; margin-bottom: 0.3rem;">获取您的专属方案</h2>
          <p style="color: var(--text-secondary); font-size: 0.92rem;">告诉我们您的行业与需求，我们为您量身定制数字化解决方案。</p>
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
