<template>
  <div class="card about-card">
    <h2 style="margin-top:0">About Me</h2>
    
    <p 
      style="
        color: var(--muted); 
        margin-bottom:18px; 
        font-style:italic; 
        font-size:0.95rem; 
        letter-spacing:0.5px;
      "
    >
      - Who I am &amp; what I bring -
    </p>
    
    <p style="color:var(--muted); max-width:70ch; line-height:1.6;">
      I am a Mechatronics and Software Development Engineer with 4+ years of experience 
      in full-stack development, building scalable applications and intuitive user interfaces.  
      Skilled in Vue.js, Laravel, Python, PHP, and C#, with strong knowledge of relational 
      and NoSQL databases. I enjoy designing clean, efficient solutions and collaborating 
      with teams to deliver impactful products.  
      Passionate about continuous learning and problem-solving, I aim to contribute to 
      innovative projects where I can merge technical expertise with creativity.
    </p>
  </div>
</template>

<style scoped>
.about-card {
  padding: 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.about-card:hover {
  transform: scale(1.03) translateY(-4px);
  box-shadow: 0 10px 25px rgba(124, 58, 237, 0.4), 
              0 0 15px rgba(124, 58, 237, 0.6); 
}
</style>
