<script setup>
import { ref } from 'vue'

const form = ref({ name:'', email:'', message:'' })

const YOUR_WHATSAPP = '5216565700681'   
const YOUR_EMAIL    = 'w.endolyne@outlook.com'
const YOUR_LINKEDIN = 'https://www.linkedin.com/in/wendolyne-peña-04a43b270'
const YOUR_PHONE    = '+52 1 656 570 0681'

// Abrir cliente de correo con los datos del form
const toMail = () => {
  const subject = encodeURIComponent('Contact from Portfolio')
  const body = encodeURIComponent(
    `Name: ${form.value.name}\nEmail: ${form.value.email}\n\n${form.value.message}`
  )
  window.location.href = `mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`
}
</script>

<template>
  <div id="contact" class="grid cols-2">
    <!-- INFO -->
    <div class="card" style="padding:20px;">
      <h2 style="margin-top:0">Contact Me!</h2>
      <ul style="list-style:none; padding:0; margin:0 0 12px; color:var(--muted)">
        <li>📧 <a :href="`mailto:${YOUR_EMAIL}`">{{ YOUR_EMAIL }}</a></li>
        <li>📱 <a :href="`tel:${YOUR_PHONE.replace(/\\s|-/g,'')}`">{{ YOUR_PHONE }}</a></li>
        <li>🔗 <a :href="YOUR_LINKEDIN" target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li>💬 <a :href="`https://wa.me/${YOUR_WHATSAPP}`" target="_blank" rel="noreferrer">WhatsApp</a></li>
      </ul>
      <p style="margin:8px 0 0; color:var(--muted)">
        Feel free to contact me here or reach me via email.
      </p>
    </div>

    <!-- FORM -->
    <form class="card" style="padding:20px; display:grid; gap:12px" @submit.prevent>
      <div>
        <label>Name</label>
        <input v-model="form.name" placeholder="Name / Company" required />
      </div>
      <div>
        <label>Email</label>
        <input v-model="form.email" type="email" placeholder="example@email.com" required />
      </div>
      <div>
        <label>Message</label>
        <textarea v-model="form.message" rows="5" placeholder="Tell me more about your project..." required></textarea>
      </div>
      <div style="display:flex; gap:.6rem; flex-wrap:wrap">
        <button class="btn outline" @click="toMail">Send Email</button>
      </div>
    </form>
  </div>
</template>
