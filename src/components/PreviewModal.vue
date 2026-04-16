<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4" @click="close">
      <div class="bg-neutral-950 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-neutral-800 shadow-[0_0_50px_rgba(0,0,0,1)]" @click.stop>
        
        <div class="flex items-center justify-between px-8 py-6 border-b border-neutral-900">
          <div class="flex items-center gap-3">
            <div class="w-2 h-2 rounded-full bg-lime-400"></div>
            <h3 class="text-white font-bold text-sm uppercase tracking-widest">Interface Preview</h3>
          </div>
          <button @click="close" class="text-neutral-500 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        
        <div class="flex-1 overflow-auto p-8 bg-[radial-gradient(circle_at_top_right,rgba(163,230,71,0.02),transparent)]">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div v-for="element in elements" :key="element.id" class="group">
              <label class="text-white font-bold text-[10px] uppercase tracking-[0.2em] block mb-2 group-focus-within:text-lime-400 transition-colors">
                {{ element.label }}
                <span v-if="element.required" class="text-lime-500 ml-1">/</span>
              </label>
              
              <input
                v-if="element.type === 'text' || element.type === 'email' || element.type === 'number'"
                :type="element.type"
                :placeholder="element.placeholder"
                v-model="formData[element.id]"
                :required="element.required"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-600 focus:border-lime-400/40 focus:ring-4 focus:ring-lime-400/5 focus:outline-none transition-all text-sm"
              />
              
              <textarea
                v-else-if="element.type === 'textarea'"
                :placeholder="element.placeholder"
                v-model="formData[element.id]"
                :required="element.required"
                rows="4"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-xl text-white placeholder:text-neutral-600 focus:border-lime-400/40 focus:ring-4 focus:ring-lime-400/5 focus:outline-none resize-none text-sm transition-all"
              ></textarea>
              
              <div v-else-if="element.type === 'select'" class="relative">
                <select
                  v-model="formData[element.id]"
                  :required="element.required"
                  class="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:border-lime-400/40 focus:ring-4 focus:ring-lime-400/5 focus:outline-none text-sm appearance-none transition-all"
                >
                  <option value="" disabled class="bg-neutral-950 text-white">Select {{ element.label }}</option>
                  <option v-for="opt in element.options" :key="opt" :value="opt" class="bg-neutral-950 text-white">{{ opt }}</option>
                </select>
                <div class="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
              </div>
              
              <div v-else-if="element.type === 'checkbox'" class="flex items-center gap-3">
                <div class="relative flex items-center">
                  <input 
                    type="checkbox" 
                    v-model="formData[element.id]" 
                    :required="element.required" 
                    class="peer appearance-none w-5 h-5 bg-neutral-900 border border-neutral-800 rounded-md checked:bg-lime-400 checked:border-lime-400 transition-all cursor-pointer" 
                  />
                  <svg class="absolute w-3 h-3 text-black opacity-0 peer-checked:opacity-100 left-1 pointer-events-none transition-opacity" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span class="text-white text-sm font-bold tracking-wide">{{ element.label }}</span>
              </div>
              
              <input
                v-else-if="element.type === 'date'"
                type="date"
                v-model="formData[element.id]"
                :required="element.required"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-800 rounded-xl text-white focus:border-lime-400/40 focus:ring-4 focus:ring-lime-400/5 focus:outline-none text-sm color-scheme-dark transition-all"
              />
            </div>
            
            <button
              type="submit"
              class="w-full py-4 bg-lime-400 hover:bg-lime-300 text-black font-black uppercase text-xs tracking-[0.25em] rounded-xl transition-all active:scale-[0.98] shadow-[0_10px_30px_rgba(163,230,71,0.15)]"
            >
              Confirm Submission
            </button>
          </form>
          
          <div v-if="submitted" class="mt-6 p-4 bg-lime-400/10 border border-lime-400/20 rounded-xl flex items-center justify-center gap-3">
            <div class="w-1.5 h-1.5 rounded-full bg-lime-400"></div>
            <span class="text-white text-xs font-bold uppercase tracking-widest">Entry successfully logged</span>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { useStore } from 'vuex';

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits(['close']);
const store = useStore();
const elements = computed(() => store.state.elements);
const formData = reactive<Record<string, any>>({});
const submitted = ref(false);

const close = () => {
  emit('close');
};

const handleSubmit = () => {
  submitted.value = true;
  console.log('Form Data:', formData);
  setTimeout(() => {
    submitted.value = false;
  }, 2000);
};
</script>