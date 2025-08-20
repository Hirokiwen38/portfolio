<script setup>
import { computed } from 'vue'
const props = defineProps({ tabs: Array, modelValue: String })
const emit = defineEmits(['update:modelValue'])

const onKey = (e, i) => {
  const len = props.tabs.length
  if (e.key === 'ArrowRight') emit('update:modelValue', props.tabs[(i+1)%len])
  if (e.key === 'ArrowLeft') emit('update:modelValue', props.tabs[(i-1+len)%len])
}
</script>

<template>
  <div role="tablist" class="tabs">
    <button
      v-for="(t,i) in tabs" :key="t"
      class="tab"
      role="tab"
      :aria-selected="t===modelValue"
      :tabindex="t===modelValue?0:-1"
      @click="$emit('update:modelValue', t)"
      @keydown="onKey($event, i)"
    >{{ t }}</button>
  </div>
</template>

<style scoped>
.tabs{
  display:flex; gap:.6rem; padding:12px;
  border-bottom:1px solid rgba(255,255,255,.08);
}

.tab{
  position: relative;
  padding:.55rem 1rem;
  border-radius:10px;
  font-weight:600;
  color: rgba(233,236,245,.82);
  background: transparent;
  border:1px solid transparent;
  cursor:pointer;
  transition: color .18s ease, background .18s ease,
              transform .18s ease, border-color .18s ease;
}

.tab:hover{
  color:#fff;
  transform: translateY(-1px);
}

.tab[aria-selected="true"]{
  color:#fff;
  background: rgba(255,255,255,.04);
  border-color: rgba(255,255,255,.12);
  box-shadow: 0 8px 18px rgba(124,92,255,.12); 
}

.tab::after{
  content:"";
  position:absolute; left:12px; right:12px; bottom:-8px;
  height:2px; border-radius:999px;
  background: var(--acc);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .25s ease;
  opacity:.9;
}
.tab[aria-selected="true"]::after{
  transform: scaleX(1);
}

.tab:focus-visible{
  outline:none;
  box-shadow:0 0 0 3px var(--ring);
}
</style>
