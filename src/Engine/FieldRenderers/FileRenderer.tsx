import React, { useRef, useState } from 'react';
import type { FormField } from '../types';
import { BaseField } from './BaseField';

interface FileRendererProps {
  field: FormField;
  value: File | null;
  error?: string;
  onChange: (value: File | null) => void;
  onBlur?: () => void;
}

export const FileRenderer: React.FC<FileRendererProps> = ({
  field,
  value,
  error,
  onChange,
  onBlur
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const props = field.props || {};
  const { accept, maxSize } = props;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    processFile(file);
  };

  const processFile = (file: File | null) => {
    if (file && maxSize && file.size > maxSize) {
      // File too large - could show error
      return;
    }
    
    onChange(file);
  };

  const handleRemove = () => {
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <BaseField field={field} value={value} error={error} onChange={onChange} onBlur={onBlur}>
      <div className="file-input-container">
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          onBlur={onBlur}
          accept={accept}
          className="file-input-hidden"
          id={`file-${field.id}`}
        />
        
        {!value ? (
          <label 
            htmlFor={`file-${field.id}`} 
            className={`file-input-label ${error ? 'error' : ''} ${isDragOver ? 'drag-over' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <span className="file-input-text">
              {isDragOver 
                ? 'Drop file here...' 
                : field.placeholder || 'Choose file or drag and drop...'}
            </span>
            <span className="file-input-button">Browse</span>
          </label>
        ) : (
          <div className={`file-selected ${error ? 'error' : ''}`}>
            <div className="file-info">
              <span className="file-name">{value.name}</span>
              <span className="file-size">{formatFileSize(value.size)}</span>
            </div>
            <button
              type="button"
              onClick={handleRemove}
              className="file-remove"
            >
              Remove
            </button>
          </div>
        )}
        
        {maxSize && (
          <div className="file-hint">
            Max size: {formatFileSize(maxSize)}
          </div>
        )}
      </div>
    </BaseField>
  );
};