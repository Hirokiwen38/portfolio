<script setup>
const skills = [
  { cat: 'Frontend', items: ['Vue 3','JavaScript','HTML5','CSS3','Tailwind','Vuetify','React (basics)'] },
  { cat: 'Backend', items: ['Laravel (PHP)','Python (FastAPI)','Node.js (basics)','REST APIs'] },
  { cat: 'DB / DevOps', items: ['MySQL','PostgreSQL','MongoDB','MariaDB','ArangoDB','Docker','Nginx','Linux','CI/CD (basics)'] },
  { cat: 'ERP / Other', items: ['Odoo (módulos, UI)','Git','GitHub','Figma','Markdown'] },
]

const iconSlug = (label) => {
  const t = label.toLowerCase()
  if (t.includes('vue')) return 'vue'
  if (t.includes('react')) return 'react'
  if (t.includes('tailwind')) return 'tailwindcss'
  if (t.includes('vuetify')) return 'vuetify'
  if (t.includes('html')) return 'html5'
  if (t.includes('css')) return 'css3'
  if (t.includes('javascript')) return 'javascript'
  if (t.includes('laravel')) return 'laravel'
  if (t.includes('php')) return 'php'
  if (t.includes('python')) return 'python'
  if (t.includes('fastapi')) return 'fastapi'
  if (t.includes('node')) return 'nodejs'
  if (t.includes('rest')) return 'rest'
  if (t.includes('mysql')) return 'mysql'
  if (t.includes('postgre')) return 'postgresql'
  if (t.includes('mongo')) return 'mongodb'
  if (t.includes('maria')) return 'mariadb'
  if (t.includes('arango')) return 'arangodb'
  if (t.includes('docker')) return 'docker'
  if (t.includes('nginx')) return 'nginx'
  if (t.includes('linux')) return 'linux'
  if (t.includes('ci/cd') || t.includes('ci-cd') || t.includes('cicd')) return 'cicd'
  if (t.includes('odoo')) return 'odoo'
  if (t === 'git') return 'git'
  if (t.includes('github')) return 'github'
  if (t.includes('figma')) return 'figma'
  if (t.includes('markdown')) return 'markdown'
  return 'stack'
}

const maskStyle = (slug) => ({
  WebkitMaskImage: `url(/icons/${slug}.svg)`,
  maskImage: `url(/icons/${slug}.svg)`
})
</script>

<template>
  <div class="skills-grid">
    <div
      v-for="(g,idx) in skills"
      :key="g.cat"
      class="card skill-card"
      :style="{ animationDelay: `${idx * 70}ms` }"
    >
      <header class="skill-head">
        <span class="ring"></span>
        <h3 class="skill-title">{{ g.cat }}</h3>
      </header>

      <div class="chips">
        <span class="chip" v-for="it in g.items" :key="it" :title="it" tabindex="0">
          <span class="ico" :style="maskStyle(iconSlug(it))"></span>
          <span class="t">{{ it }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skills-grid{
  display:grid; gap:18px; grid-template-columns:1fr;
  perspective: 1200px; 
}
@media (min-width: 980px){
  .skills-grid{ grid-template-columns: repeat(2, 1fr); }
}

.skill-card{
  position: relative;
  padding:22px;
  border-radius:16px;
  background: linear-gradient(180deg, rgba(255,255,255,.02), rgba(255,255,255,.01)) var(--card);
  border:1px solid rgba(255,255,255,.06);
  box-shadow: 0 10px 30px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06);
  transition:
    transform .28s cubic-bezier(.2,.7,.2,1.3),
    border-color .22s ease,
    box-shadow .22s ease,
    background .22s ease,
    filter .22s ease;
  overflow: hidden;

  transform-style: preserve-3d;
  will-change: transform, box-shadow, filter;

  opacity: 0; transform: translateY(8px);
  animation: cardIn .38s ease forwards;
}
.skill-card::before{
  content:"";
  position:absolute; inset:0; border-radius:16px;
  padding:1px; pointer-events:none;
  background: radial-gradient(120% 120% at 0% 0%, rgba(124,92,255,.35), rgba(124,92,255,0) 60%),
              linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,0));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
}

.skill-card:hover{
  transform: translateY(-10px) scale(1.05) rotateX(2deg) rotateY(-1.5deg);
  border-color: rgba(255,255,255,.16);
  box-shadow: 0 28px 60px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.12);
  filter: saturate(1.1) brightness(1.05);
}
.skill-card:focus-within{
  transform: translateY(-10px) scale(1.05) rotateX(2deg) rotateY(-1.5deg);
  border-color: rgba(255,255,255,.2);
  box-shadow: 0 32px 70px rgba(0,0,0,.55), 0 0 0 3px var(--ring), inset 0 1px 0 rgba(255,255,255,.12);
  filter: saturate(1.12) brightness(1.07);
}

@keyframes cardIn{
  to { opacity:1; transform: translateY(0); }
}

.skill-head{
  display:flex; align-items:center; gap:10px; margin-bottom:14px;
}
.ring{
  width:12px; height:12px; border-radius:999px;
  background: radial-gradient(circle at 50% 50%, var(--acc), rgba(124,92,255,.25));
  box-shadow: 0 0 0 4px rgba(124,92,255,.18);
  transition: box-shadow .25s ease, transform .25s ease;
}
.skill-card:hover .ring,
.skill-card:focus-within .ring{
  box-shadow: 0 0 12px rgba(124,92,255,.65), 0 0 0 6px rgba(124,92,255,.25);
  transform: scale(1.15);
}

.skill-title{ margin:0; font-size:1.06rem; letter-spacing:.2px; }

.chips{
  display:flex; flex-wrap:wrap; gap:.6rem; margin-top:4px;
}
.chip{
  display:inline-flex; align-items:center; gap:.5rem;
  padding:.42rem .7rem;
  border-radius:999px;
  background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.02));
  border:1px solid rgba(255,255,255,.10);
  font-size:.9rem; color:var(--muted);
  transition: transform .15s ease, border-color .15s ease, background .15s ease, color .15s ease, box-shadow .15s ease;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.06);
}
.chip:hover,
.chip:focus-visible{
  transform: translateY(-1px);
  border-color: rgba(255,255,255,.18);
  color:#fff;
  background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03));
  box-shadow: 0 8px 18px rgba(0,0,0,.25);
  outline: none;
}

.ico{
  width:1.05rem; height:1.05rem; display:inline-block;
  background: currentColor;
  -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat;
  -webkit-mask-size:contain; mask-size:contain;
  -webkit-mask-position:center; mask-position:center;
}
.t{ white-space:nowrap }

@media (prefers-reduced-motion: reduce){
  .skill-card{ animation: none; opacity:1; transform:none }
  .skill-card:hover,
  .skill-card:focus-within{ transform:none }
}
</style>
