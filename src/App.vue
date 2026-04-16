<template>
  <div class="min-h-screen bg-neutral-950 text-white font-sans selection:bg-lime-400/30">
    <div class="fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(163,230,71,0.05),transparent)] pointer-events-none"></div>

    <header class="sticky top-0 z-40 backdrop-blur-xl bg-black/40 border-b border-neutral-900 shadow-2xl relative">
      <div class="max-w-7xl mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="p-2 bg-lime-400/10 rounded-xl border border-lime-400/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a3e635" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
            </div>
            <h1 class="text-white font-black text-sm uppercase tracking-[0.25em]">Form Builder</h1>
          </div>
          
          <div class="flex gap-3">
            <button
              @click="showPreviewModal = true"
              class="group flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-lime-400/50 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest transition-all shadow-sm active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-neutral-500 group-hover:text-lime-400 transition-colors"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              Preview
            </button>
            
            <button
              @click="showJsonModal = true"
              class="group flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-lime-400/50 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest transition-all shadow-sm active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-neutral-500 group-hover:text-lime-400 transition-colors"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              JSON
            </button>
            
            <button
              @click="exportJson"
              class="group flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-lime-400/50 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest transition-all shadow-sm active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-neutral-500 group-hover:text-lime-400 transition-colors"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export
            </button>
            
            <button
              @click="clearForm"
              class="group flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-red-500/50 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest transition-all shadow-sm active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="text-neutral-500 group-hover:text-red-400 transition-colors"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              Clear
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 py-8 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div class="lg:col-span-1">
          <ElementPalette />
        </div>
        
        <div class="lg:col-span-2">
          <FormCanvas />
        </div>
        
        <div class="lg:col-span-1">
          <ElementProperties />
        </div>
      </div>
    </main>

    <PreviewModal 
      :is-open="showPreviewModal" 
      @close="showPreviewModal = false" 
    />

    <JsonModal 
      :is-open="showJsonModal" 
      :schema="formSchema"
      @close="showJsonModal = false" 
    />
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import ElementPalette from './components/ElementPalette.vue';
import FormCanvas from './components/FormCanvas.vue';
import ElementProperties from './components/ElementProperties.vue';
import PreviewModal from './components/PreviewModal.vue';
import JsonModal from './components/JsonModal.vue';

const store = useStore();
const formSchema = computed(() => store.getters.formSchema);
const showPreviewModal = ref(false);
const showJsonModal = ref(false);

const exportJson = () => {
  store.dispatch('exportToJson');
};

const clearForm = () => {
  if (confirm('Clear all form elements?')) {
    store.commit('CLEAR_FORM');
  }
};
</script>