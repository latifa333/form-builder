<template>
  <div
    draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
    @click="$emit('select', element.id)"
    :class="[
      'group relative rounded-2xl p-5 border-2 transition-all duration-300 cursor-grab active:cursor-grabbing shadow-lg',
      isSelected 
        ? 'bg-lime-400/[0.03] border-lime-400 shadow-[0_0_30px_rgba(163,230,71,0.1)]' 
        : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700 hover:shadow-xl'
    ]"
  >
    <div class="flex items-start justify-between">
      <div class="flex-1">
        <label class="text-white font-bold text-[10px] uppercase tracking-[0.2em] block mb-2">
          {{ element.label }}
          <span v-if="element.required" class="text-lime-500 ml-1">/</span>
        </label>
        
        <div class="relative opacity-60 pointer-events-none">
          <input
            v-if="element.type === 'text' || element.type === 'email' || element.type === 'number'"
            :type="element.type"
            :placeholder="element.placeholder"
            class="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-500 text-sm"
            disabled
          />
          
          <textarea
            v-else-if="element.type === 'textarea'"
            :placeholder="element.placeholder"
            rows="2"
            class="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-500 text-sm resize-none"
            disabled
          ></textarea>
          
          <div v-else-if="element.type === 'select'" class="relative">
            <div class="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white text-sm flex justify-between items-center">
              <span>{{ element.placeholder || 'Selection data...' }}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          
          <div v-else-if="element.type === 'checkbox'" class="flex items-center gap-3">
            <div class="w-5 h-5 bg-neutral-950 border border-neutral-800 rounded-md"></div>
            <span class="text-white text-sm font-medium italic">Logic toggle</span>
          </div>
          
          <div
            v-else-if="element.type === 'date'"
            class="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white text-sm flex justify-between items-center"
          >
            <span>YYYY-MM-DD</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
          </div>
        </div>
      </div>
      
      <div class="flex flex-col gap-3 ml-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <button @click.stop="$emit('duplicate', element.id)" class="p-2 bg-neutral-950 border border-neutral-800 rounded-lg text-white hover:text-lime-400 hover:border-lime-400/30 transition-all shadow-sm" title="Clone">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
        </button>
        <button @click.stop="$emit('delete', element.id)" class="p-2 bg-neutral-950 border border-neutral-800 rounded-lg text-white hover:text-red-400 hover:border-red-400/30 transition-all shadow-sm" title="Remove">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
        </button>
      </div>

      <div class="absolute top-2 right-2 text-neutral-800 group-hover:text-neutral-600 transition-colors select-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { FormElement } from '../types/form';

defineProps<{
  element: FormElement;
  isSelected: boolean;
}>();

const emit = defineEmits(['select', 'delete', 'duplicate', 'drag-start', 'drag-end']);

const onDragStart = (event: DragEvent) => {
  event.dataTransfer?.setData('text/plain', JSON.stringify({ id: element.id }));
  emit('drag-start');
};

const onDragEnd = () => {
  emit('drag-end');
};
</script>