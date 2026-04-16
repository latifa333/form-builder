export interface FormElement {
  id: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  value?: any;
}

export interface FormState {
  elements: FormElement[];
  selectedElementId: string | null;
  previewMode: boolean;
  jsonOutput: boolean;
}