<template>
  <Teleport to="body">
    <div v-if="isOpen" class="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4" @click="close">
      <div class="bg-neutral-950 rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col border border-lime-400/20 shadow-[0_0_50px_rgba(0,0,0,1)]" @click.stop>
        
        <div class="flex items-center justify-between px-6 py-5 border-b border-neutral-900">
          <div class="flex items-center gap-3">
            <div class="flex gap-1.5">
              <div class="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40"></div>
              <div class="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/40"></div>
              <div class="w-3 h-3 rounded-full bg-lime-500/20 border border-lime-500/40"></div>
            </div>
            <h3 class="text-neutral-400 font-bold text-[10px] uppercase tracking-[0.3em] ml-2">System.Export_Schema</h3>
          </div>
          <button @click="close" class="text-neutral-600 hover:text-lime-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        
        <div class="flex-1 overflow-auto p-6 bg-[radial-gradient(circle_at_top_right,rgba(163,230,71,0.03),transparent)]">
          <div class="relative group">
            <div class="absolute -inset-1 bg-lime-400/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <pre class="relative bg-black border border-neutral-800 rounded-xl p-5 text-lime-400/90 text-[13px] font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner">{{ schema }}</pre>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4 p-6 border-t border-neutral-900">
          <button @click="copyToClipboard" class="group relative px-4 py-3 bg-lime-400 hover:bg-lime-300 rounded-xl text-black font-black text-xs uppercase tracking-widest transition-all active:scale-[0.98]">
            <span class="flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              Copy Data
            </span>
          </button>
          
          <button @click="close" class="px-4 py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-xl text-neutral-400 font-bold text-xs uppercase tracking-widest transition-all">
            Exit
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
const props = defineProps<{
  isOpen: boolean;
  schema: string;
}>();

const emit = defineEmits(['close']);

const close = () => {
  emit('close');
};

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(props.schema);
    alert('Copied to clipboard!');
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};
</script>