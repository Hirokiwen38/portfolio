import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.mount('#app')

const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('is-visible')
  })
},{threshold:0.15})
window.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.fade-up').forEach(el=>io.observe(el))
})
