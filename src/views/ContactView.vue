<template>
  <section class="page-hero">
    <div class="container">
      <div class="section-label reveal">联系我们</div>
      <h1 class="reveal reveal-d1">与我们<span class="hero-accent">建立联系</span></h1>
      <p class="reveal reveal-d2">无论您有什么需求，我们都期待与您交流。</p>
      <div class="breadcrumb reveal reveal-d3"><router-link to="/">首页</router-link> <span>/</span> <span>联系我们</span></div>
    </div>
  </section>

  <!-- Contact Info -->
  <section class="section" style="padding-top: 1rem;">
    <div class="container">
      <div class="grid grid-4 reveal">
        <div style="padding: 1.5rem 0; border-top: 1px solid var(--border-subtle);">
          <span class="num-label">电话咨询</span>
          <div class="mono" style="font-size: 1.2rem; font-weight: 600; color: var(--text-primary); margin-bottom: 0.3rem;">400-000-0000</div>
          <p style="font-size: 0.8rem; color: var(--text-muted);">周一至周五 9:00-18:00</p>
        </div>
        <div style="padding: 1.5rem 0; border-top: 1px solid var(--border-subtle);">
          <span class="num-label">邮箱联系</span>
          <div style="font-size: 0.95rem; font-weight: 500; color: var(--text-primary); margin-bottom: 0.3rem; word-break: break-all;">contact@zhuoshu.cn</div>
          <p style="font-size: 0.8rem; color: var(--text-muted);">24小时内回复</p>
        </div>
        <div style="padding: 1.5rem 0; border-top: 1px solid var(--border-subtle);">
          <span class="num-label">公司地址</span>
          <div style="font-size: 0.95rem; font-weight: 500; color: var(--text-primary); margin-bottom: 0.3rem;">福建省厦门市</div>
          <p style="font-size: 0.8rem; color: var(--text-muted);">欢迎到访交流</p>
        </div>
        <div style="padding: 1.5rem 0; border-top: 1px solid var(--border-subtle);">
          <span class="num-label">微信咨询</span>
          <div style="font-size: 0.95rem; font-weight: 500; color: var(--text-primary); margin-bottom: 0.3rem;">扫码添加客服</div>
          <p style="font-size: 0.8rem; color: var(--text-muted);">点击右下角浮窗</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact Form -->
  <section class="section" style="background: var(--bg-surface); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
    <div class="container">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start;">
        <div class="reveal">
          <div class="section-label">在线留言</div>
          <h2 style="font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 0.8rem;">告诉我们您的需求</h2>
          <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.7; font-size: 0.92rem;">填写以下表单，我们的专业顾问将在24小时内与您联系，为您提供专属解决方案与产品演示。</p>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <div style="display: flex; align-items: flex-start; gap: 0.8rem;">
              <div style="width: 32px; height: 32px; border-radius: var(--radius-sm); background: var(--accent-dim); border: 1px solid var(--accent-border); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>
              </div>
              <div>
                <h4 style="font-size: 0.9rem; font-weight: 600; margin-bottom: 0.15rem;">免费需求评估</h4>
                <p style="font-size: 0.82rem; color: var(--text-secondary);">专业团队为您分析需求，提供可行性建议</p>
              </div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 0.8rem;">
              <div style="width: 32px; height: 32px; border-radius: var(--radius-sm); background: var(--accent-dim); border: 1px solid var(--accent-border); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>
              </div>
              <div>
                <h4 style="font-size: 0.9rem; font-weight: 600; margin-bottom: 0.15rem;">专属方案定制</h4>
                <p style="font-size: 0.82rem; color: var(--text-secondary);">根据行业特点与业务场景，量身定制解决方案</p>
              </div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 0.8rem;">
              <div style="width: 32px; height: 32px; border-radius: var(--radius-sm); background: var(--accent-dim); border: 1px solid var(--accent-border); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-accent)" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>
              </div>
              <div>
                <h4 style="font-size: 0.9rem; font-weight: 600; margin-bottom: 0.15rem;">产品演示预约</h4>
                <p style="font-size: 0.82rem; color: var(--text-secondary);">一对一产品演示，直观感受产品价值</p>
              </div>
            </div>
          </div>
        </div>

        <div class="reveal reveal-d1">
          <form style="background: var(--bg-elevated); border: 1px solid var(--border-default); border-radius: var(--radius-lg); padding: 1.5rem;">
            <div class="form-group"><label>您的姓名 *</label><input type="text" class="form-input" placeholder="请输入您的姓名" required></div>
            <div class="form-group"><label>公司名称</label><input type="text" class="form-input" placeholder="请输入公司名称"></div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem;">
              <div class="form-group"><label>联系电话 *</label><input type="tel" class="form-input" placeholder="手机号码" required></div>
              <div class="form-group"><label>邮箱</label><input type="email" class="form-input" placeholder="电子邮箱"></div>
            </div>
            <div class="form-group"><label>感兴趣的产品</label><select class="form-input" style="appearance:none;cursor:pointer;"><option value="">请选择产品</option><option>BS下单管理系统</option><option>精装工程管理系统</option><option>零售金功夫系统</option><option>飞流AI</option><option>AIPPT</option><option>前后端统一订单处理平台</option><option>综合解决方案</option></select></div>
            <div class="form-group"><label>需求描述</label><textarea class="form-textarea" placeholder="请简要描述您的需求或问题..."></textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">提交需求</button>
            <p style="font-size: 0.75rem; color: var(--text-muted); text-align: center; margin-top: 0.8rem;">提交即表示您同意我们的隐私政策，我们承诺保护您的信息安全</p>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- WeChat QR -->
  <section class="section-sm">
    <div class="container">
      <div class="reveal" style="text-align: center; max-width: 400px; margin: 0 auto;">
        <div style="width: 160px; height: 160px; border-radius: var(--radius-md); background: var(--bg-surface); border: 1px solid var(--border-default); display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;">
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" opacity="0.15"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
        </div>
        <h3 style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.3rem;">微信扫码咨询</h3>
        <p style="color: var(--text-secondary); font-size: 0.85rem;">扫描上方二维码，添加客服微信，获取一对一专属服务。</p>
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
