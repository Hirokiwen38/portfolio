<script setup>
const projects = [
  {
    title:'Portfolio',
    about:'Single Page Application built with Vue, featuring accessible tab navigation, elegant animations, and full dark mode support.',
    tech:['Vue 3','Vite','HTML','CSS','JavaScript'],
    links:{ github:'https://github.com/Hirokiwen38/portfolio', demo:'#' },
    img:'/images/portfoliowen.jpg'
  },
]
</script>

<template>
  <div class="grid cols-3">
    <article v-for="p in projects" :key="p.title" class="card project-card">
      <img :src="p.img" :alt="p.title" loading="lazy" style="width:100%; height:160px; object-fit:cover; display:block;">
      <div style="padding:16px">
        <h3 style="margin:0 0 6px">{{ p.title }}</h3>
        <p style="color:var(--muted); margin:0 0 8px">{{ p.about }}</p>
        <div class="chips" style="margin-bottom:12px;">
          <span class="chip" v-for="t in p.tech" :key="t">{{ t }}</span>
        </div>
        <div style="display:flex; gap:.6rem;">
          <a class="btn outline" :href="p.links.github" target="_blank" rel="noreferrer">GitHub</a>
          <a class="btn" :href="p.links.demo" target="_blank" rel="noreferrer">Demo</a>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.project-card {
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 10px 25px rgba(124, 58, 237, 0.4), 
              0 0 15px rgba(124, 58, 237, 0.6);
}
</style>
