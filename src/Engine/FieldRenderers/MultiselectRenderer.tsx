import React, { useState, useRef, useEffect } from 'react';
import type { FormField, SelectOption } from '../types';
import { BaseField } from './BaseField';

interface MultiselectRendererProps {
  field: FormField;
  value: any[];
  error?: string;
  onChange: (value: any[]) => void;
  onBlur?: () => void;
}

export const MultiselectRenderer: React.FC<MultiselectRendererProps> = ({
  field,
  value = [],
  error,
  onChange,
  onBlur
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const options = field.props?.data || [];
  const isSearchable = field.props?.searchable || false;
  const maxValues = field.props?.maxValues;

  const normalizedOptions: SelectOption[] = options.map(option =>
    typeof option === 'string'
      ? { label: option, value: option }
      : option
  );

  const filteredOptions = isSearchable
    ? normalizedOptions.filter(option =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : normalizedOptions;

  const selectedOptions = normalizedOptions.filter(option =>
    value.includes(option.value)
  );

  const handleToggle = (option: SelectOption) => {
    const isSelected = value.includes(option.value);

    if (isSelected) {
      onChange(value.filter(v => v !== option.value));
    } else {
      if (!maxValues || value.length < maxValues) {
        onChange([...value, option.value]);
      }
    }
  };

  const removeValue = (valueToRemove: any) => {
    onChange(value.filter(v => v !== valueToRemove));
  };

  const handleClose = () => {
    setIsOpen(false);
    setSearchTerm('');
    onBlur?.();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <div ref={containerRef} className={`multiselect-container ${error ? 'error' : ''}`}>
        <div
          className="multiselect-trigger"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="multiselect-values">
            {selectedOptions.length === 0 ? (
              <span className="placeholder">{field.placeholder || 'Select...'}</span>
            ) : (
              selectedOptions.map((option, index) => (
                <span key={index} className="multiselect-tag">
                  {option.label}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeValue(option.value);
                    }}
                    className="multiselect-remove"
                  >
                    ×
                  </button>
                </span>
              ))
            )}
          </div>
          <span className={`multiselect-arrow ${isOpen ? 'open' : ''}`}>▼</span>
        </div>

        {isOpen && (
          <div className="multiselect-dropdown">
            {isSearchable && (
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="multiselect-search"
                autoFocus
              />
            )}
            <div className="multiselect-options">
              {filteredOptions.map((option, index) => {
                const isSelected = Boolean(value.includes(option.value));
                const isDisabled = Boolean(!isSelected && maxValues && value.length >= maxValues);

                return (
                  <div
                    key={index}
                    className={`multiselect-option ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                    onClick={() => !isDisabled && handleToggle(option)}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => { }}
                      disabled={isDisabled}
                    />
                    {option.label}
                  </div>
                );
              })}
              {filteredOptions.length === 0 && (
                <div className="multiselect-option disabled">No options found</div>
              )}
            </div>
            {maxValues && (
              <div className="multiselect-footer">
                {value.length}/{maxValues} selected
              </div>
            )}
          </div>
        )}
      </div>
    </BaseField>
  );
};