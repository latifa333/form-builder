<template>
  <div class="bg-neutral-950/80 backdrop-blur-xl rounded-2xl p-6 border border-lime-400/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] w-full max-w-xs">
    <div class="flex items-center gap-3 mb-6">
      <div class="p-1.5 bg-lime-400/10 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a3e635" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
      </div>
      <h3 class="text-white font-bold text-[11px] uppercase tracking-[0.2em]">Components</h3>
    </div>
    
    <div class="space-y-2">
      <div
        v-for="element in elements"
        :key="element.type"
        draggable="true"
        @dragstart="onDragStart($event, element.type)"
        class="group flex items-center gap-4 px-4 py-3 bg-neutral-900/50 hover:bg-lime-400/5 border border-neutral-800 hover:border-lime-400/40 rounded-xl text-white cursor-grab active:cursor-grabbing transition-all duration-300 hover:shadow-[0_0_15px_rgba(163,230,71,0.1)]"
      >
        <div class="text-neutral-400 group-hover:text-lime-400 transition-colors duration-300" v-html="element.icon"></div>
        <span class="text-sm font-semibold tracking-wide">{{ element.label }}</span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const elements = [
  { 
    type: 'text', 
    label: 'Text Field', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4Z"/><path d="M9 12h6"/><path d="M9 16h6"/><path d="M9 8h1"/></svg>' 
  },
  { 
    type: 'email', 
    label: 'Email', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' 
  },
  { 
    type: 'number', 
    label: 'Numeric', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="12" y1="2" y2="22"/><path d="M19 13H5"/><path d="M19 17H5"/><path d="M19 9H5"/></svg>' 
  },
  { 
    type: 'textarea', 
    label: 'Long Text', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2"/><path d="M7 8h10"/><path d="M7 12h10"/><path d="M7 16h6"/></svg>' 
  },
  { 
    type: 'select', 
    label: 'Selection', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m16 10-4 4-4-4"/></svg>' 
  },
  { 
    type: 'checkbox', 
    label: 'Option', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>' 
  },
  { 
    type: 'date', 
    label: 'Calendar', 
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>' 
  },
];

const onDragStart = (event: DragEvent, type: string) => {
  event.dataTransfer?.setData('text/plain', JSON.stringify({ type, from: 'palette' }));
  event.dataTransfer!.effectAllowed = 'copy';
};
</script>