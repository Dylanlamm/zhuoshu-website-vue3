import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 公司信息
  const company = ref({
    name: '厦门卓数智联科技有限公司',
    shortName: '卓数智联',
    certCode: 'GR202535101209',
    phone: '400-000-0000',
    email: 'contact@zhuoshu.cn',
    address: '福建省厦门市',
    copyright: '© 2025 厦门卓数智联科技有限公司 · GR202535101209'
  })

  // 导航菜单
  const navLinks = ref([
    { label: '首页', to: '/' },
    { label: '产品服务', to: '/products' },
    { label: '解决方案', to: '/solutions' },
    { label: '案例', to: '/cases' },
    { label: '关于我们', to: '/about' },
    { label: '荣誉资质', to: '/honors' }
  ])

  // 移动端菜单状态
  const mobileMenuOpen = ref(false)

  const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  const closeMobileMenu = () => {
    mobileMenuOpen.value = false
  }

  // 产品列表
  const products = ref([
    {
      id: 'bs-order',
      num: '01',
      label: '下单管理',
      title: 'BS下单管理系统',
      desc: '浏览器端下单管理平台，支持多渠道订单统一接入、智能分配与实时追踪，全面提升订单处理效率与准确性。',
      tags: ['多渠道接入', '智能分配', '实时追踪', '数据分析'],
      featured: true
    },
    {
      id: 'project-mgmt',
      num: '02',
      label: '工程管理',
      title: '精装工程管理系统',
      desc: '全流程数字化管理，涵盖进度追踪、质量管控、材料管理与成本核算。',
      tags: []
    },
    {
      id: 'retail',
      num: '03',
      label: '零售运营',
      title: '零售金功夫系统',
      desc: '一体化运营管理，POS收银、会员管理、库存调拨、数据分析。',
      tags: []
    },
    {
      id: 'feiliu-ai',
      num: '04',
      label: 'AI引擎',
      title: '飞流AI',
      desc: 'AI驱动的智能内容生成与流程自动化引擎，助力企业实现智能化转型与降本增效。支持多模型对话、知识库构建与企业级API集成。',
      tags: ['内容生成', '流程自动化', '多模型对话', 'API集成'],
      featured: true,
      accentTags: true
    },
    {
      id: 'aippt',
      num: '05',
      label: '智能演示',
      title: 'AIPPT',
      desc: 'AI一键生成专业演示文稿，智能排版、内容优化、模板匹配。',
      tags: []
    },
    {
      id: 'unified-order',
      num: '06',
      label: '订单协同',
      title: '前后端统一订单处理平台',
      desc: '打通前后端数据流，端到端统一处理与协同。',
      tags: []
    }
  ])

  // 统计数据
  const stats = ref([
    { count: 20, suffix: '+', label: '软件著作权' },
    { count: 6, suffix: '', label: '核心产品线' },
    { count: 100, suffix: '+', label: '服务客户' },
    { count: 5, suffix: '+', label: '年技术沉淀' }
  ])

  return {
    company,
    navLinks,
    mobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    products,
    stats
  }
})

// Pinia HMR 支持 — 修改 store 后热更新不会丢失状态
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAppStore, import.meta.hot))
}
