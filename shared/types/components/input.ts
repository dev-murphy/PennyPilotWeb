interface BaseInputComponent {
  id: string;
  label?: string;
  modelValue: string;
  placeholder?: string;
  required?: boolean;
  readonly?: boolean;
  variant: 'primary';
  size?: 'fixed' | 'extended';
  icon?: string;
  error?: string;
}

interface NumberInput extends BaseInputComponent {
  type: 'number',
  min?: number,
  max?: number,
  step?: number,
  value?: number
}

interface PasswordInput extends BaseInputComponent {
  type: 'password'
  initialShowPassword?: boolean;
  autocomplete?: string;
  maxLength?: number;
  minLength?: number;
}

interface TextInput extends BaseInputComponent {
  type: "email" | "text";
  autocomplete?: string;
  maxLength?: number;
  minLength?: number;
}

export type InputComponent = NumberInput | PasswordInput | TextInput;

export interface RadioComponent {
  id: string;
  text?: string;
  modelValue: boolean;
}