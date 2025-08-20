<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
const punch = 'Full-stack Developer · Vue / PHP / Odoo /  Python · Driven by product excellence'

const keywords = [
  'Vue.js',
  'Laravel',
  'Python',
  'PHP',
  'JavaScript',
  'C#',
  'C++',
  'Dart',
  'Odoo',
  'React',
  'Tailwind',
  'Livewire',
  'Vuetify',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'MariaDB',
  'ArangoDB',
  'Git',
  'Figma'
]
const idx = ref(0)
let timer

onMounted(() => {
  timer = setInterval(() => {
    idx.value = (idx.value + 1) % keywords.length
  }, 2000) 
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="hero" aria-label="Introduction">
    <img class="avatar" src="/images/Wendolyne.jpg" alt="Portrait of Wendolyne Peña" />

    <div class="hero-body">
      <h1 class="hero-title">Wendolyne Peña</h1>
      <p class="hero-sub">{{ punch }}</p>

      <div class="rotator" aria-live="polite">
        <span class="label">Focus:</span>
        <transition name="fade-up" mode="out-in">
          <span class="word" :key="idx">{{ keywords[idx] }}</span>
        </transition>
      </div>

      <div class="hero-ctas">
        <a
          href="/Wendolyne_Pena_Resume.pdf"
          class="btn outline"
          download="Wendolyne_Pena_Resume.pdf"
          rel="noreferrer noopener"
        >
          Download Resume
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.avatar{
  width:240px; height:240px; border-radius:24px; object-fit:cover;
  border:2px solid rgba(255,255,255,.1);
}

.hero{
  display:grid; gap:24px; align-items:center;
}
@media (min-width: 900px){
  .hero{ grid-template-columns: 280px 1fr; }
}
.hero-body{ display:flex; flex-direction:column; gap:12px }
.hero-title{ margin:0; font-size: clamp(2rem, 5vw, 2.8rem); font-weight: 800; line-height:1.1 }
.hero-sub{ margin:0; color:var(--muted); max-width:60ch }

/* Rotator */
.rotator{
  display:flex; align-items:center; gap:.6rem;
  background: var(--bg-soft);
  border:1px solid rgba(255,255,255,.08);
  border-radius:999px; padding:.45rem .8rem;
  width:max-content; color:var(--txt);
}
.rotator .label{ opacity:.75; font-size:.9rem }
.rotator .word{ font-weight:700 }

.fade-up-enter-from{ opacity:0; transform: translateY(6px) }
.fade-up-enter-to{ opacity:1; transform: translateY(0) }
.fade-up-leave-from{ opacity:1; transform: translateY(0) }
.fade-up-leave-to{ opacity:0; transform: translateY(-6px) }
.fade-up-enter-active, .fade-up-leave-active{ transition: .25s ease }

.hero-ctas{ display:flex; gap:.6rem; flex-wrap:wrap; margin-top:6px }
</style>
