<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-inner">
      <router-link to="/" class="nav-logo" @click="closeMobileMenu">
        <span class="logo-mark">卓</span>
        <span class="logo-text">卓数智联</span>
      </router-link>

      <ul class="nav-links" :class="{ open: mobileMenuOpen }">
        <li><router-link to="/" exact-active-class="active" @click="closeMobileMenu">首页</router-link></li>
        <li><router-link to="/products" exact-active-class="active" @click="closeMobileMenu">产品服务</router-link></li>
        <li><router-link to="/solutions" exact-active-class="active" @click="closeMobileMenu">解决方案</router-link></li>
        <li><router-link to="/cases" exact-active-class="active" @click="closeMobileMenu">案例</router-link></li>
        <li><router-link to="/about" exact-active-class="active" @click="closeMobileMenu">关于我们</router-link></li>
        <li><router-link to="/honors" exact-active-class="active" @click="closeMobileMenu">荣誉资质</router-link></li>
        <li><router-link to="/contact" class="nav-cta" @click="closeMobileMenu">免费咨询</router-link></li>
      </ul>

      <div class="nav-toggle" :class="{ active: mobileMenuOpen }" @click="toggleMobileMenu">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const mobileMenuOpen = ref(false)
const isScrolled = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
