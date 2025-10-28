import React, { useState } from 'react';
import { FormEngine } from '../Engine';
import type { FormValues } from '../Engine/types';
import {
  contactFormSchema,
  registrationFormSchema,
  agentUpdateSchema,
  productFormSchema,
  addressFormSchema,
  jobApplicationSchema,
  insuranceQuoteSchema
} from '../../formSchemas';

const schemas = [
  { name: 'Contact Form', schema: contactFormSchema },
  { name: 'User Registration', schema: registrationFormSchema },
  { name: 'Agent Update', schema: agentUpdateSchema },
  { name: 'Product Form', schema: productFormSchema },
  { name: 'Address Form', schema: addressFormSchema },
  { name: 'Job Application', schema: jobApplicationSchema },
  { name: 'Insurance Quote', schema: insuranceQuoteSchema }
];

export const FormDemo: React.FC = () => {
  const [selectedSchema, setSelectedSchema] = useState(0);
  const [formData, setFormData] = useState<FormValues>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const currentSchema = schemas[selectedSchema].schema;

  const handleFormChange = (values: FormValues) => {
    setFormData(values);
  };

  const handleFormSubmit = (values: FormValues) => {
    setSubmittedData(values);
    console.log('Form submitted:', values);
  };

  const resetForm = () => {
    setFormData({});
    setSubmittedData(null);
  };

  return (
    <div className="form-demo">
      <div className="demo-header">
        <h1>Dynamic Form Engine Demo</h1>
        <p>Select a form schema to see the engine in action</p>
      </div>

      <div className="demo-controls">
        <div className="schema-selector">
          <label htmlFor="schema-select">Choose Form Schema:</label>
          <select
            id="schema-select"
            value={selectedSchema}
            onChange={(e) => {
              setSelectedSchema(Number(e.target.value));
              resetForm();
            }}
          >
            {schemas.map((schema, index) => (
              <option key={index} value={index}>
                {schema.name}
              </option>
            ))}
          </select>
        </div>

        <button onClick={resetForm} className="reset-button">
          Reset Form
        </button>
      </div>

      <div className="demo-content">
        <div className="form-section">
          <FormEngine
            key={selectedSchema} // Force re-render when schema changes
            schema={currentSchema}
            onChange={handleFormChange}
            onSubmit={handleFormSubmit}
          />
        </div>

        <div className="data-section">
          <div className="data-panel">
            <h3>Current Form Data</h3>
            <pre className="data-display">
              {JSON.stringify(formData, null, 2)}
            </pre>
          </div>

          {submittedData && (
            <div className="data-panel">
              <h3>Submitted Data</h3>
              <pre className="data-display">
                {JSON.stringify(submittedData, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};