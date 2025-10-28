# Dynamic Form Engine

A powerful, flexible form engine that generates dynamic forms from JSON schema configurations. The engine supports complex layouts, validation, conditional visibility, and various field types with a clean, modern UI.

## Architecture Overview

The Form Engine processes configuration objects through a hierarchical system where each component has a specific `kind` that determines how it's rendered and behaves. The engine consists of three main processing layers:

### 1. Schema Processing Layer
The engine starts by parsing a `FormSchema` object that contains metadata, field definitions, and layout instructions. Each schema defines the complete structure and behavior of a form through declarative configuration.

### 2. Layout Processing Layer
The layout system uses a recursive tree structure where each node has a `kind` property that determines its rendering behavior. The `LayoutRenderer` component processes these nodes and delegates rendering to appropriate handlers based on the `kind` value.

### 3. Field Processing Layer
Individual form fields are processed through specialized renderers that handle user interaction, validation, and state management. Each field type has its own renderer optimized for specific input patterns.

## Configuration System

### Layout Node Kinds

The `kind` property in layout nodes determines how each section of the form is structured and rendered:

#### `field` Kind
When a layout node has `kind: 'field'`, the engine renders a single form field. The `fieldId` property references a field definition from the schema's `fields` object. The engine looks up the field configuration, applies validation rules, handles user input, and manages the field's state including touched/untouched status for error display.

```typescript
{
  kind: 'field',
  fieldId: 'email'  // References fields.email in the schema
}
```

#### `stack` Kind
The `stack` kind creates a vertical layout container where child elements are arranged in a column. The engine processes each child node recursively, applying consistent spacing defined by the `spacing` property. This is ideal for grouping related fields or creating sections with vertical flow.

```typescript
{
  kind: 'stack',
  spacing: 'md',  // xs, sm, md, lg, xl
  children: [
    { kind: 'field', fieldId: 'firstName' },
    { kind: 'field', fieldId: 'lastName' }
  ]
}
```

#### `grid` Kind
When processing a `grid` kind, the engine creates a CSS Grid layout with the specified number of columns. Child nodes can span multiple columns using the `colSpan` property. The engine automatically handles responsive behavior, collapsing to single column on mobile devices.

```typescript
{
  kind: 'grid',
  cols: 2,
  spacing: 'lg',
  children: [
    { kind: 'field', fieldId: 'firstName', colSpan: 1 },
    { kind: 'field', fieldId: 'lastName', colSpan: 1 },
    { kind: 'field', fieldId: 'address', colSpan: 2 }  // Spans full width
  ]
}
```

#### `section` Kind
The `section` kind creates a logical grouping with optional title, divider, and collapsible functionality. The engine renders section headers, manages collapse/expand state, and processes child nodes within the section context. Sections can be nested to create complex hierarchical forms.

```typescript
{
  kind: 'section',
  title: 'Personal Information',
  withDivider: true,
  collapsible: true,
  children: [
    // Child nodes processed within section context
  ]
}
```

## Field Processing System

### Field Renderers
Each field type has a dedicated renderer that handles specific input patterns and validation requirements. The engine selects the appropriate renderer based on the field's `renderer` property:

- **TextRenderer**: Processes text inputs with support for different input types (email, password, tel, url)
- **SelectRenderer**: Handles dropdown selections with search functionality and click-outside detection
- **MultiselectRenderer**: Manages multiple selections with tag display and maximum value limits
- **FileRenderer**: Processes file uploads with drag-and-drop support and file size validation
- **NumberRenderer**: Handles numeric inputs with formatting, precision, and range validation
- **DateRenderer**: Manages date inputs with min/max date constraints
- **TextareaRenderer**: Processes multi-line text with configurable row limits
- **CheckboxRenderer**: Handles boolean inputs with custom styling
- **RadioRenderer**: Manages single selection from multiple options
- **SwitchRenderer**: Provides toggle functionality with smooth animations

### Validation Processing
The validation system processes rules defined in field configurations and applies them based on user interaction patterns. Validation errors are only displayed for fields that have been "touched" (focused and then blurred), preventing overwhelming users with errors on initial form load.

The engine supports multiple validation types:
- **Required validation**: Ensures fields have values when mandatory
- **Length validation**: Validates string and array lengths with custom messages
- **Pattern validation**: Uses regular expressions for format validation
- **Range validation**: Validates numeric ranges with min/max constraints
- **Custom validation**: Allows complex validation logic with access to all form values

### Conditional Visibility
The engine processes `visibleWhen` conditions to show/hide fields based on other field values. The visibility system supports multiple operators (equals, notEquals, in, notIn) and can handle complex conditional logic with multiple conditions.

## State Management

The engine maintains several state layers:

### Form Values State
Tracks the current value of each field, initialized with default values from field configurations and updated through user interactions.

### Validation State
Maintains validation errors for each field, computed in real-time as values change but only displayed for touched fields.

### Touched Fields State
Tracks which fields have been interacted with (focused and blurred) to control error display timing and improve user experience.

### UI State
Manages component-specific state like dropdown open/closed status, section collapse state, and drag-over indicators for file uploads.

## Usage Example

```typescript
const schema: FormSchema = {
  id: 'user-profile',
  meta: {
    title: 'User Profile',
    subtitle: 'Update your information'
  },
  fields: {
    name: {
      id: 'name',
      label: 'Full Name',
      renderer: 'text',
      rules: { required: 'Name is required' }
    },
    email: {
      id: 'email',
      label: 'Email',
      renderer: 'text',
      inputType: 'email',
      rules: { required: 'Email is required' }
    }
  },
  layout: [
    {
      kind: 'section',
      title: 'Basic Information',
      children: [
        {
          kind: 'grid',
          cols: 2,
          children: [
            { kind: 'field', fieldId: 'name' },
            { kind: 'field', fieldId: 'email' }
          ]
        }
      ]
    }
  ]
};

<FormEngine
  schema={schema}
  onSubmit={(values) => console.log(values)}
  onChange={(values, errors) => console.log({ values, errors })}
/>
```

## Recent Enhancements

### Improved Error Handling
Fields now only show validation errors after being touched (focused and unfocused), providing a better user experience by not overwhelming users with errors on initial page load.

### Enhanced File Upload
The FileRenderer now supports drag-and-drop functionality with visual feedback, making file uploads more intuitive and user-friendly.

### Better State Management
The engine now properly tracks field interaction state and manages validation display timing for optimal user experience.