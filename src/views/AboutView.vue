<template>
  <section class="page-hero">
    <div class="container">
      <div class="section-label reveal">关于卓数智联</div>
      <h1 class="reveal reveal-d1">数据驱动<br><span class="hero-accent">智联未来</span></h1>
      <p class="reveal reveal-d2">以数据智联赋能产业升级，做值得信赖的数字化合作伙伴。</p>
      <div class="breadcrumb reveal reveal-d3"><router-link to="/">首页</router-link> <span>/</span> <span>关于我们</span></div>
    </div>
  </section>

  <!-- Company Intro -->
  <section class="section" style="padding-top: 1rem;">
    <div class="container">
      <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 3rem; align-items: start;">
        <div class="reveal">
          <p style="color: var(--text-secondary); margin-bottom: 1rem; line-height: 1.8; font-size: 0.95rem;">
            厦门卓数智联科技有限公司是一家专注于精装工程管理、零售数字化与AI智能应用的<strong style="color: var(--text-primary);">国家高新技术企业</strong>。公司总部位于厦门，致力于以数据智联技术赋能产业升级。
          </p>
          <p style="color: var(--text-secondary); margin-bottom: 1rem; line-height: 1.8; font-size: 0.95rem;">
            自成立以来，卓数智联始终坚持技术创新，已获得<strong style="color: var(--text-primary);">20+项软件著作权</strong>，高新技术企业编码 <span class="mono" style="color: var(--text-accent);">GR202535101209</span>。我们的产品覆盖下单管理、工程管理、零售运营、AI智能生成等多个领域，服务了上百家企业客户。
          </p>
          <p style="color: var(--text-secondary); line-height: 1.8; font-size: 0.95rem;">
            我们相信，数据是新时代的石油，而智联是提炼价值的钥匙。卓数智联将持续以技术为驱动，以客户为中心，为每一位合作伙伴创造真实、可量化的数字化价值。
          </p>
        </div>
        <div class="reveal reveal-d1" style="border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 2rem; background: var(--bg-surface);">
          <div style="display: flex; flex-direction: column; gap: 1.2rem;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
              <span style="font-size: 0.82rem; color: var(--text-muted);">成立年份</span>
              <span class="mono" style="font-size: 1.2rem; font-weight: 600;">2020</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
              <span style="font-size: 0.82rem; color: var(--text-muted);">总部</span>
              <span style="font-size: 0.95rem; font-weight: 500;">福建 · 厦门</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
              <span style="font-size: 0.82rem; color: var(--text-muted);">企业资质</span>
              <span style="font-size: 0.95rem; font-weight: 500;">国家高新技术企业</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: baseline;">
              <span style="font-size: 0.82rem; color: var(--text-muted);">知识产权</span>
              <span class="mono" style="font-size: 1.2rem; font-weight: 600;">20<span style="font-size:0.8rem; color: var(--text-muted);">+</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Mission & Vision — 分割线式而非卡片 -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">使命与愿景</div>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0;">
        <div class="reveal" style="padding: 0 2rem 0 0; border-right: 1px solid var(--border-subtle);">
          <span class="num-label">使命</span>
          <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem;">以数据智联赋能产业升级</h3>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.65;">让每一个企业都能享受数字化带来的效率红利。</p>
        </div>
        <div class="reveal reveal-d1" style="padding: 0 2rem; border-right: 1px solid var(--border-subtle);">
          <span class="num-label">愿景</span>
          <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem;">值得信赖的数字化伙伴</h3>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.65;">打造覆盖精装、零售与AI领域的全栈产品矩阵。</p>
        </div>
        <div class="reveal reveal-d2" style="padding: 0 0 0 2rem;">
          <span class="num-label">价值观</span>
          <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem;">客户至上 · 技术驱动</h3>
          <p style="font-size: 0.875rem; color: var(--text-secondary); line-height: 1.65;">诚信务实、持续创新——以真实价值赢得长期信赖。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Timeline -->
  <section class="section">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">发展历程</div>
        <h2 class="section-title">一路成长</h2>
      </div>
      <div class="timeline">
        <div class="timeline-item reveal">
          <div class="timeline-year">2020</div>
          <div class="timeline-content"><h4>公司成立</h4><p>厦门卓数智联科技有限公司正式成立，确立精装工程数字化方向，组建核心技术团队。</p></div>
        </div>
        <div class="timeline-item reveal">
          <div class="timeline-year">2021</div>
          <div class="timeline-content"><h4>核心产品上线</h4><p>BS下单管理系统与精装工程管理系统正式上线，服务首批精装工程客户。</p></div>
        </div>
        <div class="timeline-item reveal">
          <div class="timeline-year">2022</div>
          <div class="timeline-content"><h4>产品线拓展</h4><p>零售金功夫系统发布，进入零售数字化领域。获得首批软件著作权。</p></div>
        </div>
        <div class="timeline-item reveal">
          <div class="timeline-year">2023</div>
          <div class="timeline-content"><h4>AI战略布局</h4><p>飞流AI与AIPPT产品相继发布，正式进军AI智能应用领域。</p></div>
        </div>
        <div class="timeline-item reveal">
          <div class="timeline-year">2024</div>
          <div class="timeline-content"><h4>前后端统一平台</h4><p>前后端统一订单处理平台上线。软件著作权突破20项，服务客户超100家。</p></div>
        </div>
        <div class="timeline-item reveal">
          <div class="timeline-year">2025</div>
          <div class="timeline-content"><h4>国家高新技术企业</h4><p>通过国家高新技术企业认定（GR202535101209），迈入全新发展阶段。</p></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Team Culture — 编号列表 -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">团队与文化</div>
        <h2 class="section-title">优秀的人做优秀的事</h2>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0;">
        <div class="reveal" style="padding: 1.2rem 2rem 1.2rem 0; border-bottom: 1px solid var(--border-subtle); border-right: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">01</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">技术驱动</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">工程师文化浓厚，鼓励技术创新与开源贡献。</p>
        </div>
        <div class="reveal reveal-d1" style="padding: 1.2rem 0 1.2rem 2rem; border-bottom: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">02</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">快速迭代</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">敏捷开发，快速响应市场变化与客户需求。</p>
        </div>
        <div class="reveal" style="padding: 1.2rem 2rem 1.2rem 0; border-right: 1px solid var(--border-subtle);">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">03</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">客户至上</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">以客户成功为第一目标，深度参与业务落地。</p>
        </div>
        <div class="reveal reveal-d1" style="padding: 1.2rem 0 1.2rem 2rem;">
          <div style="display: flex; align-items: baseline; gap: 0.8rem; margin-bottom: 0.3rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--text-muted);">04</span>
            <h3 style="font-size: 0.95rem; font-weight: 600;">持续成长</h3>
          </div>
          <p style="font-size: 0.82rem; color: var(--text-secondary); padding-left: 2rem;">提供学习成长空间，与公司共同发展进步。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section-sm" style="padding: 3rem 0;">
    <div class="container">
      <div class="reveal" style="display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; padding: 2rem 0;">
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 700; margin-bottom: 0.3rem;">与卓数智联携手同行</h2>
          <p style="color: var(--text-secondary); font-size: 0.92rem;">无论是产品咨询、合作洽谈还是加入团队，我们都期待与您交流。</p>
        </div>
        <div style="display: flex; gap: 0.6rem;">
          <router-link to="/contact" class="btn btn-primary">联系我们</router-link>
          <router-link to="/products" class="btn btn-ghost">了解产品</router-link>
        </div>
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
