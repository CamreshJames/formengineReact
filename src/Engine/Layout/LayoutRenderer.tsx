import React, { useState } from 'react';
import type { LayoutNode, FormSchema, FormValues, FormErrors } from '../types';
import { FieldRenderer } from '../FieldRenderers';
import { FormValidator } from '../validation';

interface LayoutRendererProps {
  node: LayoutNode;
  schema: FormSchema;
  values: FormValues;
  errors: FormErrors;
  touchedFields: Set<string>;
  onChange: (fieldId: string, value: any) => void;
  onBlur?: (fieldId: string) => void;
}

export const LayoutRenderer: React.FC<LayoutRendererProps> = ({
  node,
  schema,
  values,
  errors,
  touchedFields,
  onChange,
  onBlur
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const getSpacingClass = (spacing?: string) => {
    switch (spacing) {
      case 'xs': return 'spacing-xs';
      case 'sm': return 'spacing-sm';
      case 'md': return 'spacing-md';
      case 'lg': return 'spacing-lg';
      case 'xl': return 'spacing-xl';
      default: return 'spacing-md';
    }
  };

  switch (node.kind) {
    case 'field': {
      if (!node.fieldId) return null;
      
      const field = schema.fields[node.fieldId];
      if (!field) return null;

      // Check if field should be visible
      if (!FormValidator.isFieldVisible(field, values)) {
        return null;
      }

      return (
        <div className="layout-field" style={{ gridColumn: node.colSpan ? `span ${node.colSpan}` : undefined }}>
          <FieldRenderer
            field={field}
            value={values[node.fieldId]}
            error={touchedFields.has(node.fieldId) ? errors[node.fieldId] : undefined}
            onChange={(value) => onChange(node.fieldId!, value)}
            onBlur={() => onBlur?.(node.fieldId!)}
          />
        </div>
      );
    }

    case 'stack': {
      return (
        <div className={`layout-stack ${getSpacingClass(node.spacing)}`}>
          {node.children?.map((child, index) => (
            <LayoutRenderer
              key={index}
              node={child}
              schema={schema}
              values={values}
              errors={errors}
              touchedFields={touchedFields}
              onChange={onChange}
              onBlur={onBlur}
            />
          ))}
        </div>
      );
    }

    case 'grid': {
      const cols = node.cols || 2;
      return (
        <div 
          className={`layout-grid ${getSpacingClass(node.spacing)}`}
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
        >
          {node.children?.map((child, index) => (
            <LayoutRenderer
              key={index}
              node={child}
              schema={schema}
              values={values}
              errors={errors}
              touchedFields={touchedFields}
              onChange={onChange}
              onBlur={onBlur}
            />
          ))}
        </div>
      );
    }

    case 'section': {
      return (
        <div className="layout-section">
          {node.title && (
            <div className="section-header">
              <h3 className="section-title">
                {node.title}
                {node.collapsible && (
                  <button
                    type="button"
                    className="section-toggle"
                    onClick={() => setCollapsed(!collapsed)}
                  >
                    {collapsed ? '▶' : '▼'}
                  </button>
                )}
              </h3>
              {node.withDivider && <hr className="section-divider" />}
            </div>
          )}
          
          {!collapsed && (
            <div className="section-content">
              {node.children?.map((child, index) => (
                <LayoutRenderer
                  key={index}
                  node={child}
                  schema={schema}
                  values={values}
                  errors={errors}
                  touchedFields={touchedFields}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    default:
      return null;
  }
};