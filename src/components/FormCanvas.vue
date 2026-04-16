<template>
  <div
    class="bg-neutral-950/80 backdrop-blur-xl rounded-3xl p-6 border-2 border-dashed border-neutral-800 hover:border-lime-400/20 transition-colors duration-500 min-h-[600px] relative overflow-hidden"
    @dragover.prevent
    @drop="onDrop"
  >
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(163,230,71,0.03),transparent)] pointer-events-none"></div>

    <div v-if="elements.length === 0" class="flex flex-col items-center justify-center py-32 text-center relative z-10">
      <div class="mb-4 p-4 rounded-full bg-neutral-900 border border-neutral-800 shadow-xl">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a3e635" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-80">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      </div>
      <p class="text-white font-bold text-sm tracking-widest uppercase mb-2">
        Ready for creation
      </p>
      <p class="text-neutral-400 text-xs mt-1">
        Drag elements from the sidebar to begin building
      </p>
    </div>
    
    <div
      v-for="(element, index) in elements"
      :key="element.id"
      draggable="true"
      @dragstart="onDragStart($event, index)"
      @dragover.prevent="onDragOver($event, index)"
      @dragend="onDragEnd"
      class="mb-3 relative z-10 group"
    >
      <DraggableElement
        :element="element"
        :is-selected="selectedElementId === element.id"
        @select="selectElement"
        @delete="deleteElement"
        @duplicate="duplicateElement"
        class="transition-transform duration-200 active:scale-[0.98]"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import DraggableElement from './DraggableElement.vue';

const store = useStore();
const elements = computed(() => store.state.elements);
const selectedElementId = computed(() => store.state.selectedElementId);
const dragIndex = ref<number | null>(null);

const selectElement = (id: string) => {
  store.commit('SELECT_ELEMENT', id);
};

const deleteElement = (id: string) => {
  store.commit('DELETE_ELEMENT', id);
};

const duplicateElement = (id: string) => {
  store.dispatch('duplicateElement', id);
};

const onDragStart = (event: DragEvent, index: number) => {
  dragIndex.value = index;
  event.dataTransfer?.setData('text/plain', String(index));
  event.dataTransfer!.effectAllowed = 'move';
};

const onDragOver = (event: DragEvent, index: number) => {
  event.preventDefault();
  if (dragIndex.value === null || dragIndex.value === index) return;
  
  const oldIndex = dragIndex.value;
  const newIndex = index;
  
  store.commit('MOVE_ELEMENT', { oldIndex, newIndex });
  dragIndex.value = newIndex;
};

const onDragEnd = () => {
  dragIndex.value = null;
};

const onDrop = (event: DragEvent) => {
  event.preventDefault();
  const rawData = event.dataTransfer?.getData('text/plain');
  
  if (rawData) {
    try {
      const data = JSON.parse(rawData);
      if (data.from === 'palette') {
        const actions: Record<string, () => void> = {
          text: () => store.dispatch('addTextElement'),
          email: () => store.dispatch('addEmailElement'),
          number: () => store.dispatch('addNumberElement'),
          textarea: () => store.dispatch('addTextareaElement'),
          select: () => store.dispatch('addSelectElement'),
          checkbox: () => store.dispatch('addCheckboxElement'),
          date: () => store.dispatch('addDateElement'),
        };
        actions[data.type]?.();
      }
    } catch (e) {
      console.error(e);
    }
  }
  
  dragIndex.value = null;
};
</script>