<script setup>
import Hero from './components/Hero.vue'
import Tabs from './components/Tabs.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'

import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'

const current = ref('About')
const sections = ['About','Skills','Projects','Contact']

const scrolled = ref(false)
const updateScrolled = () => {
  scrolled.value = window.scrollY > 2
}

onMounted(() => {
  updateScrolled()
  window.addEventListener('scroll', updateScrolled, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', updateScrolled))

watch(current, async () => {
  const y = window.scrollY
  await nextTick()
  window.scrollTo({ top: y, behavior: 'auto' })
})
</script>

<template>
  <div>
    <header class="intro" :class="{ shrunk: scrolled }">
      <div class="container">
        <Hero />
      </div>

      <div v-if="!scrolled" class="scroll-indicator">
        <span>Scroll</span>
        <div class="arrow"></div>
      </div>
    </header>

    <div class="sticky-tabs" :class="{ visible: scrolled }">
      <nav class="container">
        <Tabs :tabs="sections" v-model="current" aria-label="Secciones de portafolio" />
      </nav>
    </div>

    <main class="container" :class="{ visible: scrolled }">
      <transition name="tab-fade">
        <section class="section" v-show="current==='About'"><About/></section>
      </transition>

      <transition name="tab-fade">
        <section class="section" v-show="current==='Skills'"><Skills/></section>
      </transition>

      <transition name="tab-fade">
        <section class="section" v-show="current==='Projects'"><Projects/></section>
      </transition>

      <transition name="tab-fade">
        <section class="section" v-show="current==='Contact'"><Contact/></section>
      </transition>
    </main>

    <footer class="container section" :class="{ visible: scrolled }" style="opacity:.7; font-size:.9rem;">
      © {{ new Date().getFullYear() }} Wendolyne Peña — Made with Vue
    </footer>
  </div>
</template>

<style>
.intro{
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100vh;
  transition: 
    min-height .65s cubic-bezier(.25,.8,.25,1),
    transform .65s cubic-bezier(.25,.8,.25,1),
    filter .65s ease,
    padding .65s ease;
  padding: 24px 0 16px;
}
.intro.shrunk{
  min-height: 280px;
  transform: scale(.94) translateY(-6px);
  filter: saturate(.95);
  padding: 8px 0 0;
}

.sticky-tabs,
main,
footer{
  opacity: 0;
  transform: translateY(16px);
  transition: opacity .55s ease, transform .55s ease;
  will-change: opacity, transform;
  pointer-events: none;
}
.sticky-tabs.visible,
main.visible,
footer.visible{
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.sticky-tabs{
  position: sticky; 
  top: 0; 
  z-index: 50; 
  backdrop-filter: blur(8px); 
  background: linear-gradient(180deg, rgba(15,18,32,0.85), rgba(15,18,32,0.6));
  border-bottom: 1px solid rgba(255,255,255,.08);
  overflow-anchor: none; 
}

.scroll-indicator{
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--muted);
  font-size: 0.9rem;
  opacity: 0.8;
  animation: fadeIn 1.2s ease .6s forwards;
  pointer-events: none;
}
.scroll-indicator span{
  margin-bottom: 6px;
  font-style: italic;
  letter-spacing: 1px;
}
.scroll-indicator .arrow{
  width: 18px;
  height: 18px;
  border-left: 2px solid var(--muted);
  border-bottom: 2px solid var(--muted);
  transform: rotate(-45deg);
  animation: bounce 1.6s infinite;
}
@keyframes bounce {
  0%, 100% { transform: translateY(0) rotate(-45deg); }
  50% { transform: translateY(8px) rotate(-45deg); }
}
@keyframes fadeIn {
  from { opacity: 0; transform: translate(-50%, 10px); }
  to { opacity: 0.8; transform: translate(-50%, 0); }
}

.tab-fade-enter-from, .tab-fade-leave-to { 
  opacity: 0; 
  transform: translateY(10px);
}
.tab-fade-enter-to, .tab-fade-leave-from { 
  opacity: 1; 
  transform: translateY(0);
}
.tab-fade-enter-active, .tab-fade-leave-active { 
  transition: opacity .24s ease, transform .24s ease; 
}

@media (prefers-reduced-motion: reduce){
  .intro, .sticky-tabs, main, footer, .scroll-indicator{
    transition: none !important;
    transform: none !important;
    animation: none !important;
  }
  .tab-fade-enter-active, .tab-fade-leave-active{
    transition: none !important;
  }
}
</style>
