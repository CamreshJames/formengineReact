import type { FormField, FormValues, FormErrors } from './types';

export class FormValidator {
  static validateField(field: FormField, value: any, formValues: FormValues): string | null {
    const rules = field.rules;
    if (!rules) return null;

    // Required validation
    if (rules.required && this.isEmpty(value)) {
      return rules.required;
    }

    // Skip other validations if value is empty and not required
    if (this.isEmpty(value)) return null;

    // String length validations
    if (typeof value === 'string') {
      if (rules.minLength && value.length < rules.minLength.value) {
        return rules.minLength.message;
      }
      if (rules.maxLength && value.length > rules.maxLength.value) {
        return rules.maxLength.message;
      }
    }

    // Numeric validations
    if (typeof value === 'number') {
      if (rules.min && value < rules.min.value) {
        return rules.min.message;
      }
      if (rules.max && value > rules.max.value) {
        return rules.max.message;
      }
    }

    // Array length validations (for multiselect)
    if (Array.isArray(value)) {
      if (rules.minLength && value.length < rules.minLength.value) {
        return rules.minLength.message;
      }
      if (rules.maxLength && value.length > rules.maxLength.value) {
        return rules.maxLength.message;
      }
    }

    // Pattern validation
    if (rules.pattern && typeof value === 'string') {
      if (!rules.pattern.value.test(value)) {
        return rules.pattern.message;
      }
    }

    // Custom validation
    if (rules.validate) {
      const result = rules.validate(value, formValues);
      if (typeof result === 'string') {
        return result;
      }
      if (result === false) {
        return 'Validation failed';
      }
    }

    return null;
  }

  static validateForm(schema: any, values: FormValues): FormErrors {
    const errors: FormErrors = {};

    Object.keys(schema.fields).forEach(fieldId => {
      const field = schema.fields[fieldId];
      const value = values[fieldId];
      
      // Check if field is visible
      if (!this.isFieldVisible(field, values)) {
        return;
      }

      const error = this.validateField(field, value, values);
      if (error) {
        errors[fieldId] = error;
      }
    });

    return errors;
  }

  static isFieldVisible(field: FormField, formValues: FormValues): boolean {
    if (!field.visibleWhen) return true;

    const conditions = Array.isArray(field.visibleWhen) ? field.visibleWhen : [field.visibleWhen];
    
    return conditions.every(condition => {
      const fieldValue = formValues[condition.field];
      
      switch (condition.op) {
        case 'equals':
          return fieldValue === condition.value;
        case 'notEquals':
          return fieldValue !== condition.value;
        case 'in':
          return Array.isArray(condition.value) 
            ? condition.value.includes(fieldValue)
            : fieldValue === condition.value;
        case 'notIn':
          return Array.isArray(condition.value)
            ? !condition.value.includes(fieldValue)
            : fieldValue !== condition.value;
        default:
          return true;
      }
    });
  }

  private static isEmpty(value: any): boolean {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim() === '';
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'boolean') return false;
    if (typeof value === 'number') return false;
    return false;
  }
}