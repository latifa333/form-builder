import { createStore } from 'vuex';
import type { FormElement, FormState } from '../types/form';

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substring(2, 6);
}

const defaultElements: FormElement[] = [
  {
    id: generateId(),
    type: 'text',
    label: 'Full Name',
    placeholder: 'Enter your full name',
    required: true,
  },
  {
    id: generateId(),
    type: 'email',
    label: 'Email Address',
    placeholder: 'you@example.com',
    required: true,
  },
  {
    id: generateId(),
    type: 'select',
    label: 'Country',
    placeholder: 'Select your country',
    required: false,
    options: ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'],
  },
];

export default createStore<FormState>({
  state: {
    elements: defaultElements,
    selectedElementId: null,
    previewMode: false,
    jsonOutput: false,
  },

  getters: {
    selectedElement: (state) => {
      if (!state.selectedElementId) return null;
      return state.elements.find(el => el.id === state.selectedElementId) || null;
    },

    formSchema: (state) => {
      return JSON.stringify(state.elements, null, 2);
    },
  },

  mutations: {
    ADD_ELEMENT(state, element: Omit<FormElement, 'id'>) {
      const newElement: FormElement = {
        ...element,
        id: generateId(),
      };
      state.elements.push(newElement);
    },

    UPDATE_ELEMENT(state, { id, updates }: { id: string; updates: Partial<FormElement> }) {
      const index = state.elements.findIndex(el => el.id === id);
      if (index !== -1) {
        state.elements[index] = { ...state.elements[index], ...updates };
      }
    },

    DELETE_ELEMENT(state, id: string) {
      const index = state.elements.findIndex(el => el.id === id);
      if (index !== -1) {
        state.elements.splice(index, 1);
      }
      if (state.selectedElementId === id) {
        state.selectedElementId = null;
      }
    },

    MOVE_ELEMENT(state, { oldIndex, newIndex }: { oldIndex: number; newIndex: number }) {
  const element = state.elements[oldIndex];
  state.elements.splice(oldIndex, 1);
  state.elements.splice(newIndex, 0, element);
},

    SELECT_ELEMENT(state, id: string | null) {
      state.selectedElementId = id;
    },

    SET_PREVIEW_MODE(state, mode: boolean) {
      state.previewMode = mode;
    },

    SET_JSON_OUTPUT(state, show: boolean) {
      state.jsonOutput = show;
    },

    CLEAR_FORM(state) {
      state.elements = [];
      state.selectedElementId = null;
    },

    LOAD_FORM(state, elements: FormElement[]) {
      state.elements = elements;
      state.selectedElementId = null;
    },
  },

  actions: {
    addTextElement({ commit }) {
      commit('ADD_ELEMENT', {
        type: 'text',
        label: 'Text Field',
        placeholder: 'Enter text',
        required: false,
      });
    },

    addEmailElement({ commit }) {
      commit('ADD_ELEMENT', {
        type: 'email',
        label: 'Email Field',
        placeholder: 'Enter email',
        required: false,
      });
    },

    addNumberElement({ commit }) {
      commit('ADD_ELEMENT', {
        type: 'number',
        label: 'Number Field',
        placeholder: 'Enter number',
        required: false,
      });
    },

    addTextareaElement({ commit }) {
      commit('ADD_ELEMENT', {
        type: 'textarea',
        label: 'Textarea',
        placeholder: 'Enter long text',
        required: false,
      });
    },

    addSelectElement({ commit }) {
      commit('ADD_ELEMENT', {
        type: 'select',
        label: 'Select Dropdown',
        placeholder: 'Select an option',
        required: false,
        options: ['Option 1', 'Option 2', 'Option 3'],
      });
    },

    addCheckboxElement({ commit }) {
      commit('ADD_ELEMENT', {
        type: 'checkbox',
        label: 'Checkbox',
        required: false,
      });
    },

    addDateElement({ commit }) {
      commit('ADD_ELEMENT', {
        type: 'date',
        label: 'Date Picker',
        required: false,
      });
    },

    duplicateElement({ state, commit }, id: string) {
      const element = state.elements.find(el => el.id === id);
      if (element) {
        const newElement = { ...element, id: generateId(), label: `${element.label} (Copy)` };
        commit('ADD_ELEMENT', newElement);
      }
    },

    exportToJson({ getters }) {
      const json = getters.formSchema;
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `form-schema-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    },

    importFromJson({ commit }, jsonString: string) {
      try {
        const elements = JSON.parse(jsonString);
        if (Array.isArray(elements)) {
          commit('LOAD_FORM', elements);
        }
      } catch (error) {
        console.error('Invalid JSON', error);
      }
    },
  },
});