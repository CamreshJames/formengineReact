import React, { useState, useRef, useEffect } from 'react';
import type { FormField, SelectOption } from '../types';
import { BaseField } from './BaseField';

interface SelectRendererProps {
  field: FormField;
  value: any;
  error?: string;
  onChange: (value: any) => void;
  onBlur?: () => void;
}

export const SelectRenderer: React.FC<SelectRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const options = field.props?.data || [];
  const isSearchable = field.props?.searchable || false;
  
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

  const selectedOption = normalizedOptions.find(option => option.value === value);

  const handleSelect = (option: SelectOption) => {
    onChange(option.value);
    setIsOpen(false);
    setSearchTerm('');
    onBlur?.();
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
      <div ref={containerRef} className={`select-container ${error ? 'error' : ''}`}>
        <div 
          className="select-trigger"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={selectedOption ? 'selected' : 'placeholder'}>
            {selectedOption?.label || field.placeholder || 'Select...'}
          </span>
          <span className={`select-arrow ${isOpen ? 'open' : ''}`}>▼</span>
        </div>
        
        {isOpen && (
          <div className="select-dropdown">
            {isSearchable && (
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="select-search"
                autoFocus
              />
            )}
            <div className="select-options">
              {filteredOptions.map((option, index) => (
                <div
                  key={index}
                  className={`select-option ${option.value === value ? 'selected' : ''}`}
                  onClick={() => handleSelect(option)}
                >
                  {option.label}
                </div>
              ))}
              {filteredOptions.length === 0 && (
                <div className="select-option disabled">No options found</div>
              )}
            </div>
          </div>
        )}
      </div>
    </BaseField>
  );
};