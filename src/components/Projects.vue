<script setup>
const projects = [
  // {
  //   title:'POS Odoo Custom',
  //   about:'Customizaciones de POS y contabilidad, traducciones y UI.',
  //   tech:['Odoo','Python','XML','JS'],
  //   links:{ github:'#', demo:'#' },
  //   img:'/p1.jpg'
  // },
  {
    title:'Portfolio SPA',
    about:'SPA en Vue con tabs accesibles, animaciones y dark mode.',
    tech:['Vue 3','Vite'],
    links:{ github:'#', demo:'#' },
    img:'/p2.jpg'
  },
  // {
  //   title:'Smartsheet Connector',
  //   about:'Formulario HTML a Smartsheet vía API con validaciones.',
  //   tech:['JS','API'],
  //   links:{ github:'#', demo:'#' },
  //   img:'/p3.jpg'
  // },
]
</script>

<template>
  <div class="grid cols-3">
    <article v-for="p in projects" :key="p.title" class="card" style="overflow:hidden">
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
