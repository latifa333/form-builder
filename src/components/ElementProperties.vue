<template>
  <div v-if="selectedElement" class="bg-neutral-950/80 backdrop-blur-xl rounded-2xl p-6 border border-lime-400/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] w-full max-w-xs">
    <div class="flex items-center gap-3 mb-6">
      <div class="p-1.5 bg-lime-400/10 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a3e635" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
      </div>
      <h3 class="text-white font-bold text-[11px] uppercase tracking-[0.2em]">Properties</h3>
    </div>
    
    <div class="space-y-4">
      <div>
        <label class="text-white text-[10px] font-bold uppercase tracking-wider block mb-1.5">Label</label>
        <input
          :value="selectedElement.label"
          @input="updateField('label', ($event.target as HTMLInputElement).value)"
          type="text"
          class="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-600 focus:border-lime-400/50 focus:ring-1 focus:ring-lime-400/20 focus:outline-none transition-all"
        />
      </div>
      
      <div v-if="selectedElement.type !== 'checkbox'">
        <label class="text-white text-[10px] font-bold uppercase tracking-wider block mb-1.5">Placeholder</label>
        <input
          :value="selectedElement.placeholder"
          @input="updateField('placeholder', ($event.target as HTMLInputElement).value)"
          type="text"
          class="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-600 focus:border-lime-400/50 focus:ring-1 focus:ring-lime-400/20 focus:outline-none transition-all"
        />
      </div>
      
      <div>
        <label class="flex items-center gap-3 cursor-pointer group">
          <div class="relative flex items-center">
            <input
              type="checkbox"
              :checked="selectedElement.required"
              @change="updateField('required', ($event.target as HTMLInputElement).checked)"
              class="peer appearance-none w-4 h-4 rounded border border-neutral-700 bg-neutral-900 checked:bg-lime-500 checked:border-lime-500 transition-all focus:ring-1 focus:ring-lime-400/20"
            />
            <svg class="absolute w-3 h-3 text-black opacity-0 peer-checked:opacity-100 left-0.5 pointer-events-none transition-opacity" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <span class="text-white text-sm group-hover:text-lime-400 transition-colors">Required field</span>
        </label>
      </div>
      
      <div v-if="selectedElement.type === 'select'">
        <label class="text-white text-[10px] font-bold uppercase tracking-wider block mb-1.5">Options (one per line)</label>
        <textarea
          :value="selectedElement.options?.join('\n')"
          @input="updateOptions"
          rows="4"
          class="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:border-lime-400/50 focus:ring-1 focus:ring-lime-400/20 focus:outline-none font-mono text-sm transition-all"
        ></textarea>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const selectedElement = computed(() => store.getters.selectedElement);

const updateField = (field: string, value: any) => {
  if (selectedElement.value) {
    store.commit('UPDATE_ELEMENT', {
      id: selectedElement.value.id,
      updates: { [field]: value },
    });
  }
};

const updateOptions = (event: Event) => {
  const textarea = event.target as HTMLTextAreaElement;
  const options = textarea.value.split('\n').filter(opt => opt.trim());
  if (selectedElement.value) {
    store.commit('UPDATE_ELEMENT', {
      id: selectedElement.value.id,
      updates: { options },
    });
  }
};
</script>