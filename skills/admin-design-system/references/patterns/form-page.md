# Form page

> Lay out a page that creates or edits one record.

## Contents

- [Examples](#examples)
  - [Sections and rows](#sections-and-rows)
  - [Failed save](#failed-save)
  - [Note with an action](#note-with-an-action)
- [Built from](#built-from)

## Examples

### Sections and rows

**Example**

```html
<form class="flex w-full max-w-xl flex-col gap-6">
  <div class="flex flex-col gap-4" role="group" aria-labelledby="form-login">
    <h2 id="form-login">Login</h2>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div class="field">
        <label class="field-label" for="form-first-name">First name</label>
        <input id="form-first-name" class="input" value="Ada" required />
      </div>
      <div class="field">
        <label class="field-label" for="form-last-name">Last name</label>
        <input id="form-last-name" class="input" value="Lovelace" />
      </div>
    </div>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div class="field">
        <label class="field-label" for="form-email">Email</label>
        <input
          id="form-email"
          type="email"
          class="input"
          value="ada@example.com"
          required
          aria-describedby="form-email-desc"
        />
        <p id="form-email-desc" class="field-description">What the installer signs in with.</p>
      </div>
      <div class="field">
        <label class="field-label" for="form-mobile">Mobile</label>
        <input id="form-mobile" type="tel" class="input" />
      </div>
    </div>
    <div class="field field-row">
      <input
        id="form-active"
        type="checkbox"
        class="checkbox"
        checked
        aria-describedby="form-active-desc"
      />
      <label class="field-label" for="form-active">Can sign in</label>
      <p id="form-active-desc" class="field-description">Without it the login is deactivated.</p>
    </div>
  </div>
  <div class="flex flex-col gap-4" role="group" aria-labelledby="form-work">
    <h2 id="form-work">Work</h2>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div class="field">
        <label class="field-label" for="form-rate-no">Hourly rate, Norway</label>
        <div class="input-group">
          <input id="form-rate-no" type="number" class="input" value="950" />
          <span class="input-group-addon">NOK</span>
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="form-rate-se">Hourly rate, Sweden</label>
        <div class="input-group">
          <input id="form-rate-se" type="number" class="input" value="980" />
          <span class="input-group-addon">SEK</span>
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="form-rate-dk">Hourly rate, Denmark</label>
        <div class="input-group">
          <input id="form-rate-dk" type="number" class="input" />
          <span class="input-group-addon">DKK</span>
        </div>
      </div>
    </div>
    <div class="field">
      <label class="field-label" for="form-postcodes">Postcodes</label>
      <textarea
        id="form-postcodes"
        class="textarea"
        rows="3"
        aria-describedby="form-postcodes-desc"
      >
0150-0299, 1601</textarea
      >
      <p id="form-postcodes-desc" class="field-description">
        Separate with commas. 0150-0299 covers every postcode from 0150 to 0299.
      </p>
    </div>
  </div>
  <div class="flex gap-2">
    <button class="btn btn-primary" type="submit">Save</button>
    <a class="btn" href="#">Cancel</a>
  </div>
</form>
```

```tsx
<form className="flex w-full max-w-xl flex-col gap-6">
  <div className="flex flex-col gap-4" role="group" aria-labelledby="form-login-react">
    <h2 id="form-login-react">Login</h2>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field name="firstName" label="First name">
        <Input defaultValue="Ada" required />
      </Field>
      <Field name="lastName" label="Last name">
        <Input defaultValue="Lovelace" />
      </Field>
    </div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field name="email" label="Email" description="What the installer signs in with.">
        <Input type="email" defaultValue="ada@example.com" required />
      </Field>
      <Field name="mobile" label="Mobile">
        <Input type="tel" />
      </Field>
    </div>
    <Field inline label="Can sign in" description="Without it the login is deactivated.">
      <Checkbox defaultChecked />
    </Field>
  </div>
  <div className="flex flex-col gap-4" role="group" aria-labelledby="form-work-react">
    <h2 id="form-work-react">Work</h2>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Field name="rateNo" label="Hourly rate, Norway">
        <InputGroup>
          <Input type="number" defaultValue="950" />
          <InputGroup.Addon>NOK</InputGroup.Addon>
        </InputGroup>
      </Field>
      <Field name="rateSe" label="Hourly rate, Sweden">
        <InputGroup>
          <Input type="number" defaultValue="980" />
          <InputGroup.Addon>SEK</InputGroup.Addon>
        </InputGroup>
      </Field>
      <Field name="rateDk" label="Hourly rate, Denmark">
        <InputGroup>
          <Input type="number" />
          <InputGroup.Addon>DKK</InputGroup.Addon>
        </InputGroup>
      </Field>
    </div>
    <Field
      name="postcodes"
      label="Postcodes"
      description="Separate with commas. 0150-0299 covers every postcode from 0150 to 0299."
    >
      <Textarea rows={3} defaultValue="0150-0299, 1601" />
    </Field>
  </div>
  <div className="flex gap-2">
    <Button variant="primary" type="submit">
      Save
    </Button>
    <Button render={<a href="#" />} nativeButton={false}>
      Cancel
    </Button>
  </div>
</form>
```

`max-w-xl` caps the form, so a field is never as wide as the page. A section is a `role="group"` named by its heading. Fields with short values share a row through `sm:grid-cols-2` or `sm:grid-cols-3`, and the row stacks below `sm`. A unit goes in an [input group](../components/forms/input-groups.md) addon. The addon is not part of the input's name, so keep what the number means in the label.

### Failed save

A server-rendered form that was not saved says so above the fields, because the field with the error can be below the fold. Each field still carries its own message.

**Example**

```html
<form class="flex w-full max-w-xl flex-col gap-6">
  <div class="alert alert-danger" role="alert">
    <i class="ti ti-alert-octagon" aria-hidden="true"></i>
    Fix the marked fields.
  </div>
  <div class="flex flex-col gap-4">
    <div class="field" data-invalid>
      <label class="field-label" for="form-failed-name">Name</label>
      <input
        id="form-failed-name"
        class="input"
        value="Gas"
        required
        aria-invalid="true"
        aria-describedby="form-failed-name-error"
      />
      <p id="form-failed-name-error" class="field-error">
        There is already a skill with this name.
      </p>
    </div>
    <div class="field">
      <label class="field-label" for="form-failed-description">Description</label>
      <textarea id="form-failed-description" class="textarea" rows="3"></textarea>
    </div>
  </div>
  <div class="flex gap-2">
    <button class="btn btn-primary" type="submit">Save</button>
    <a class="btn" href="#">Cancel</a>
  </div>
</form>
```

```tsx
<form className="flex w-full max-w-xl flex-col gap-6">
  <Alert variant="danger" icon={IconAlertOctagon}>
    Fix the marked fields.
  </Alert>
  <div className="flex flex-col gap-4">
    <Field name="name" label="Name" error="There is already a skill with this name.">
      <Input defaultValue="Gas" required />
    </Field>
    <Field name="description" label="Description">
      <Textarea rows={3} />
    </Field>
  </div>
  <div className="flex gap-2">
    <Button variant="primary" type="submit">
      Save
    </Button>
    <Button render={<a href="#" />} nativeButton={false}>
      Cancel
    </Button>
  </div>
</form>
```

### Note with an action

A record that waits for a decision shows a standing note between the page header and the form. The note's button posts its own form: it acts on the stored record, not on unsaved edits below it.

**Example**

```html
<div class="flex w-full max-w-xl flex-col gap-6">
  <div class="alert alert-info alert-soft" role="status">
    <i class="ti ti-user-check" aria-hidden="true"></i>
    <strong class="alert-title">Awaiting approval</strong>
    <p class="alert-description">
      Check the skills and postcodes. The installer cannot be booked before approval.
    </p>
    <form class="alert-action" method="post">
      <button class="btn btn-primary btn-sm" type="submit">Approve</button>
    </form>
  </div>
  <form class="flex flex-col gap-6">
    <div class="field">
      <label class="field-label" for="form-note-name">Name</label>
      <input id="form-note-name" class="input" value="Ada Lovelace" required />
    </div>
    <div class="flex gap-2">
      <button class="btn btn-primary" type="submit">Save</button>
      <a class="btn" href="#">Cancel</a>
    </div>
  </form>
</div>
```

```tsx
<div className="flex w-full max-w-xl flex-col gap-6">
  <Alert
    variant="info"
    soft
    icon={IconUserCheck}
    title="Awaiting approval"
    description="Check the skills and postcodes. The installer cannot be booked before approval."
    action={
      <form method="post">
        <Button variant="primary" size="sm" type="submit">
          Approve
        </Button>
      </form>
    }
  />
  <form className="flex flex-col gap-6">
    <Field name="name" label="Name">
      <Input defaultValue="Ada Lovelace" required />
    </Field>
    <div className="flex gap-2">
      <Button variant="primary" type="submit">
        Save
      </Button>
      <Button render={<a href="#" />} nativeButton={false}>
        Cancel
      </Button>
    </div>
  </form>
</div>
```

## Built from

[Field](../components/forms/fields.md), [Input](../components/forms/inputs.md), [Input group](../components/forms/input-groups.md), [Textarea](../components/forms/textareas.md), [Checkbox](../components/forms/checkboxes.md), [Alert](../components/alerts.md) and [Button](../components/buttons.md), laid out with [Grid](../components/grid.md) and [Row](../components/row.md) utilities, which vanilla pages load from the [utilities bundle](../getting-started/vanilla.md#utilities-optional). Above the form goes a [page header](page-header.md); a record's [change history](change-history.md) goes below or beside it.
