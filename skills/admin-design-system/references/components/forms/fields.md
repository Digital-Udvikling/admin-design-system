# Fields

> Accessibility wiring (label, description, validation) around inputs.

## Contents

- [Examples](#examples)
  - [Label + description](#label-description)
  - [Required](#required)
  - [Required checkbox group](#required-checkbox-group)
  - [With validation](#with-validation)
  - [Inline label](#inline-label)
  - [Inline with description](#inline-with-description)
  - [One error per validity key](#one-error-per-validity-key)
  - [Disabled](#disabled)
- [Reference](#reference)
  - [React](#react)
  - [Vanilla](#vanilla)

## Examples

### Label + description

**Example**

```html
<div class="field">
  <label class="field-label" for="email">Email</label>
  <input
    id="email"
    type="email"
    class="input"
    placeholder="you@example.com"
    aria-describedby="email-desc"
  />
  <p id="email-desc" class="field-description">We'll never share your email.</p>
</div>
```

```tsx
<Field name="email" label="Email" description="We'll never share your email.">
  <Input type="email" placeholder="you@example.com" />
</Field>
```

### Required

**Example**

```html
<div class="field">
  <label class="field-label" for="email-required">Email</label>
  <input id="email-required" type="email" class="input" required />
</div>
<div class="field">
  <label class="field-label" for="email-asterisk">
    Email <span class="asteriskField">*</span>
  </label>
  <input id="email-asterisk" type="email" class="input" required />
</div>
```

```tsx
<Field name="email" label="Email">
  <Input type="email" required />
</Field>
```

### Required checkbox group

**Example**

```html
<div class="field" role="group" aria-labelledby="notify-label">
  <span id="notify-label" class="field-label" data-required>Notify via</span>
  <label>
    <input type="checkbox" class="checkbox" name="notify" value="email" />
    Email
  </label>
  <label>
    <input type="checkbox" class="checkbox" name="notify" value="sms" />
    SMS
  </label>
</div>
```

**Caution** — `[data-required]` and `<Field required>` only mark the label; they validate nothing.

### With validation

`error` is a message you supply, such as a server or form-library error. It is always shown and marks the field invalid.

**Example**

```html
<div class="field" data-invalid>
  <label class="field-label" for="username">Username</label>
  <input
    id="username"
    class="input"
    value="admin"
    aria-invalid="true"
    aria-describedby="username-error"
  />
  <p id="username-error" class="field-error">This username is taken.</p>
</div>
```

```tsx
<Field name="username" label="Username" error="This username is taken.">
  <Input defaultValue="admin" />
</Field>
```

### Inline label

A checkbox or switch goes before its label, any other control after it; `reverse` swaps the order.

**Example**

```html
<div class="flex flex-col gap-4">
  <div class="field field-row">
    <input id="notify" type="checkbox" role="switch" class="switch" />
    <label class="field-label" for="notify">Email me about new orders</label>
  </div>
  <div class="field field-row">
    <input id="qty" class="input" value="12" />
    <label class="field-label" for="qty">Quantity</label>
  </div>
  <div class="field field-row field-row-reverse">
    <input id="notify-reverse" type="checkbox" role="switch" class="switch" />
    <label class="field-label" for="notify-reverse">Email me about new orders</label>
  </div>
  <div class="field field-row field-row-reverse">
    <input id="qty-reverse" class="input" value="12" />
    <label class="field-label" for="qty-reverse">Quantity</label>
  </div>
</div>
```

```tsx
<div className="flex flex-col gap-4">
  <Field inline label="Email me about new orders">
    <Switch />
  </Field>
  <Field inline label="Quantity">
    <Input defaultValue="12" />
  </Field>
  <Field inline reverse label="Email me about new orders">
    <Switch />
  </Field>
  <Field inline reverse label="Quantity">
    <Input defaultValue="12" />
  </Field>
</div>
```

### Inline with description

**Example**

```html
<div class="field field-row">
  <input id="digest" type="checkbox" role="switch" class="switch" aria-describedby="digest-desc" />
  <label class="field-label" for="digest">Weekly digest</label>
  <p id="digest-desc" class="field-description">Sent every Monday at 08:00.</p>
</div>
<div class="field field-row" data-invalid>
  <input
    id="terms"
    type="checkbox"
    class="checkbox"
    required
    aria-invalid="true"
    aria-describedby="terms-error"
  />
  <label class="field-label" for="terms">Accept the terms</label>
  <p id="terms-error" class="field-error">Accept the terms to continue.</p>
</div>
```

```tsx
<Field inline label="Weekly digest" description="Sent every Monday at 08:00.">
  <Switch />
</Field>
<Field inline label="Accept the terms" error="Accept the terms to continue.">
  <Checkbox required />
</Field>
```

### One error per validity key

Messages that follow the control's own validity go in `Field.Container`; each `Field.Error` renders once validation fails, so the React preview starts without one.

**Example**

```html
<div class="field" data-invalid>
  <label class="field-label" for="username-multi">Username</label>
  <input
    id="username-multi"
    class="input"
    value="ab"
    required
    minlength="3"
    aria-invalid="true"
    aria-describedby="username-multi-error"
  />
  <p id="username-multi-error" class="field-error">Must be at least 3 characters.</p>
</div>
```

```tsx
<Field.Container name="username" validationMode="onChange">
  <Field.Label>Username</Field.Label>
  <Input required minLength={3} placeholder="At least 3 characters" />
  <Field.Error match="valueMissing">Username is required.</Field.Error>
  <Field.Error match="tooShort">Must be at least 3 characters.</Field.Error>
</Field.Container>
```

### Disabled

**Example**

```html
<div class="flex flex-col gap-4">
  <div class="field">
    <label class="field-label" for="sku">SKU</label>
    <input id="sku" class="input" value="AO-10432" disabled />
  </div>
  <div class="field field-row">
    <input id="archive" type="checkbox" role="switch" class="switch" disabled />
    <label class="field-label" for="archive">Auto-archive</label>
  </div>
</div>
```

```tsx
<div className="flex flex-col gap-4">
  <Field label="SKU" disabled>
    <Input defaultValue="AO-10432" />
  </Field>
  <Field inline label="Auto-archive" disabled>
    <Switch />
  </Field>
</div>
```

## Reference

### React

| Part                | Renders                     | Class               |
| ------------------- | --------------------------- | ------------------- |
| `Field`             | `<div>`                     | `field`             |
| `Field.Container`   | `<div>`                     | `field`             |
| `Field.Label`       | `<label>`                   | `field-label`       |
| `Field.Description` | `<p>`                       | `field-description` |
| `Field.Error`       | `<div>`, only when matching | `field-error`       |

| Prop          | Type                                             | Default |
| ------------- | ------------------------------------------------ | ------- |
| `label`       | `ReactNode`                                      | —       |
| `description` | `ReactNode`                                      | —       |
| `error`       | `ReactNode`                                      | —       |
| `required`    | `boolean`                                        | —       |
| `inline`      | `boolean`                                        | `false` |
| `reverse`     | `boolean`                                        | `false` |
| `classNames`  | [slots](../../basics/conventions.md#classnames) | —       |

Wraps [Base UI Field](https://base-ui.com/react/components/field), which generates the control's `id`, points the label's `for` at it, wires `aria-describedby` to both the description and the error, and mirrors the browser's `ValidityState` onto the root as `[data-invalid]`, which turns every control inside danger. `name`, `invalid`, `disabled`, `validationMode` and `validate` come from there.

`Field` with `label` / `description` / `error` renders the parts in order around `children`; `null`, `false` and `""` render no part. `error` sets `invalid` unless you pass `invalid` yourself. `Field.Container` renders only the `.field` box and leaves you to place the parts, for an irregular layout or for messages that follow the control's own validity: `Field.Error` renders once validation fails, or for one `ValidityState` key through `match`. See the [`.Container` escape hatch](../../basics/conventions.md#container-escape-hatch).

`required` sets the label's asterisk and validates nothing. Left unset, the asterisk follows the control's own `required` while the control is enabled, on a label that is a direct child of the field. `true` adds it, for a control with no native `required` or a `Field.Label` wrapped in another element inside `Field.Container`; `false` removes it. `Field.Label` takes the same prop. `inline` puts the control and label on one row, with the description and error under the label. A lone checkbox or switch goes before its label; any other control goes after it. `reverse`, with `inline`, swaps that order. `classNames` covers `label`, `description`, `error`. Plus native `<div>` attributes.

### Vanilla

| Class                     | Effect                                                                                                                     |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `field`                   | Vertical stack, `0.375rem` gap; long tokens break rather than overflow                                                     |
| `field-row`               | Control beside its label, `0.75rem` gap (`0.5rem` beside a checkbox or radio); description and error stack under the label |
| `field-row-reverse`       | With `field-row`: swaps the order — label before a checkbox or switch, after any other control                             |
| `field-label`             | `text-sm` medium; red `*` appended when it is a direct child of a `field` holding an enabled `required` control            |
| `field-description`       | `text-xs` muted                                                                                                            |
| `field-error`             | `text-xs` in the danger colour                                                                                             |
| `asteriskField`           | Danger-coloured `*`, for template generators that emit their own; the label gets no appended one                           |
| `[data-required]`         | On `field-label`: appends the red `*` even when the field holds no `required` control                                      |
| `[data-required="false"]` | On `field-label`: no appended `*`, even with a `required` control in the field                                             |
| `[data-invalid]`          | On `field`: danger border and focus ring on the contained control                                                          |
| `[data-disabled]`         | On `field-label`: dims to 50%, as it does beside the field's own disabled control                                          |

In vanilla, write a `field-row` as the control, then the label; CSS puts the label after a checkbox or switch and before any other control, and `field-row-reverse` swaps that.

None of the wiring is automatic here: set `for` on the label, `id` on the control, and `aria-describedby` pointing at the description and the error. The asterisk is the exception. A `required` control marks the `field-label` that is a direct child of its own `field`, including a `field-row` label placed after it; a required control inside a nested `field` marks only that inner field, and a disabled one marks nothing. Set `[data-required]` for a control with no native `required` (such as a checkbox group), a label wrapped in another element, or a nested `field` holding both its own required control and a required sub-field. Set `[data-required="false"]` to leave a required field unmarked.

`[data-invalid]` on the `field` gives a contained `input`, `textarea`, `select`, `file-input` or `number-input` a danger border and focus ring, and an unchecked `checkbox`, `radio` or `switch` a danger border. React sets it from validation or the `error` prop. In vanilla, add it server-side with the `field-error` text, `aria-invalid="true"` on the control, and the error's `id` in the control's `aria-describedby`.

Controls that belong inside a field: [Inputs](inputs.md), [Textareas](textareas.md), [Selects](selects.md), [Checkboxes](checkboxes.md), [Radios](radios.md), [Switches](switches.md), [File inputs](file-inputs.md), [Number inputs](number-inputs.md).
