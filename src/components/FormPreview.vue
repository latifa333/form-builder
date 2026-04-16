<template>
  <div class="bg-neutral-950/80 backdrop-blur-xl rounded-3xl p-8 border border-neutral-800 shadow-2xl">
    <div class="flex items-center gap-3 mb-8">
      <div class="h-2 w-2 rounded-full bg-lime-400 animate-pulse"></div>
      <h3 class="text-white font-bold text-lg tracking-tight">Form Preview</h3>
    </div>
    
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div v-for="element in elements" :key="element.id" class="group">
        <label class="text-white font-bold text-[11px] uppercase tracking-widest block mb-2 group-focus-within:text-lime-400 transition-colors">
          {{ element.label }}
          <span v-if="element.required" class="text-lime-500 ml-1">/</span>
        </label>
        
        <input
          v-if="element.type === 'text' || element.type === 'email' || element.type === 'number'"
          :type="element.type"
          :placeholder="element.placeholder"
          v-model="formData[element.id]"
          :required="element.required"
          class="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-500 focus:border-lime-400/50 focus:ring-4 focus:ring-lime-400/5 focus:outline-none transition-all"
        />
        
        <textarea
          v-else-if="element.type === 'textarea'"
          :placeholder="element.placeholder"
          v-model="formData[element.id]"
          :required="element.required"
          rows="4"
          class="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-500 focus:border-lime-400/50 focus:ring-4 focus:ring-lime-400/5 focus:outline-none transition-all resize-none"
        ></textarea>
        
        <div v-else-if="element.type === 'select'" class="relative">
          <select
            v-model="formData[element.id]"
            :required="element.required"
            class="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-xl text-white focus:border-lime-400/50 focus:ring-4 focus:ring-lime-400/5 focus:outline-none transition-all appearance-none"
          >
            <option value="" disabled class="bg-neutral-900">Select {{ element.label }}</option>
            <option v-for="opt in element.options" :key="opt" :value="opt" class="bg-neutral-900">{{ opt }}</option>
          </select>
          <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
        
        <label v-else-if="element.type === 'checkbox'" class="flex items-center gap-3 cursor-pointer group/check">
          <div class="relative flex items-center">
            <input 
              type="checkbox" 
              v-model="formData[element.id]" 
              :required="element.required"
              class="peer appearance-none w-5 h-5 bg-neutral-900 border border-neutral-800 rounded-md checked:bg-lime-400 checked:border-lime-400 transition-all"
            />
            <svg class="absolute w-3.5 h-3.5 text-black opacity-0 peer-checked:opacity-100 left-0.5 pointer-events-none transition-opacity" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <span class="text-white text-sm group-hover/check:text-lime-400 transition-colors">{{ element.label }}</span>
        </label>
        
        <input
          v-else-if="element.type === 'date'"
          type="date"
          v-model="formData[element.id]"
          :required="element.required"
          class="w-full px-4 py-3 bg-neutral-900/50 border border-neutral-800 rounded-xl text-white focus:border-lime-400/50 focus:ring-4 focus:ring-lime-400/5 focus:outline-none transition-all color-scheme-dark"
        />
      </div>
      
      <button
        type="submit"
        class="w-full py-4 bg-lime-400 hover:bg-lime-300 text-black font-black uppercase text-xs tracking-[0.2em] rounded-xl transition-all active:scale-[0.98] shadow-[0_10px_20px_rgba(163,230,71,0.2)]"
      >
        Execute Submission
      </button>
    </form>
    
    <div v-if="submitted" class="mt-6 p-4 bg-lime-400/10 border border-lime-400/20 rounded-xl flex items-center gap-3">
      <svg class="text-lime-400" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span class="text-white text-xs font-bold tracking-wide uppercase">Data transmitted successfully</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const elements = computed(() => store.state.elements);
const formData = reactive<Record<string, any>>({});
const submitted = ref(false);

const handleSubmit = () => {
  submitted.value = true;
  console.log('Form Data:', formData);
  setTimeout(() => {
    submitted.value = false;
  }, 3000);
};

import { computed } from 'vue';
</script>