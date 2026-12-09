# Property list

> Label-and-value rows for one-entity-N-attributes panels.

## Contents

- [Examples](#examples)
  - [Basic](#basic)
  - [Striped](#striped)
  - [Copyable (React only)](#copyable-react-only)
  - [Numeric column](#numeric-column)
  - [Empty values](#empty-values)
  - [Rich value](#rich-value)
  - [Text with links and a second line](#text-with-links-and-a-second-line)
  - [Compact density](#compact-density)
  - [Composed row](#composed-row)
- [Reference](#reference)
  - [React](#react)
  - [Vanilla](#vanilla)

## Examples

### Basic

**Example**

```html
<section class="property-list">
  <h3 class="property-list-title">Status & ansvar</h3>
  <dl class="property-list-items">
    <dt class="property-list-label">Lifecyklus</dt>
    <dd class="property-list-value">A</dd>
    <dt class="property-list-label">Status</dt>
    <dd class="property-list-value">20</dd>
    <dt class="property-list-label">Auto-oprettet</dt>
    <dd class="property-list-value">Nej</dd>
    <dt class="property-list-label">Vareansvarlig</dt>
    <dd class="property-list-value">LUI</dd>
  </dl>
</section>
```

```tsx
<PropertyList title="Status & ansvar">
  <PropertyList.Item label="Lifecyklus" value="A" />
  <PropertyList.Item label="Status" value="20" />
  <PropertyList.Item label="Auto-oprettet" value="Nej" />
  <PropertyList.Item label="Vareansvarlig" value="LUI" />
</PropertyList>
```

### Striped

**Example**

```html
<section class="property-list property-list-striped">
  <dl class="property-list-items">
    <dt class="property-list-label">Varenummer</dt>
    <dd class="property-list-value">745325250</dd>
    <dt class="property-list-label">EAN-nummer</dt>
    <dd class="property-list-value">4005176923197</dd>
    <dt class="property-list-label">Leverandørnummer</dt>
    <dd class="property-list-value">SUP-00123</dd>
    <dt class="property-list-label">Lager (CL)</dt>
    <dd class="property-list-value">248</dd>
  </dl>
</section>
```

```tsx
<PropertyList striped>
  <PropertyList.Item label="Varenummer" value="745325250" />
  <PropertyList.Item label="EAN-nummer" value="4005176923197" />
  <PropertyList.Item label="Leverandørnummer" value="SUP-00123" />
  <PropertyList.Item label="Lager (CL)" value="248" />
</PropertyList>
```

### Copyable (React only)

**Example**

```tsx
<PropertyList>
  <PropertyList.Item label="Varenummer" value="745325250" copyable />
  <PropertyList.Item label="EAN-nummer" value="4005176923197" copyable />
  <PropertyList.Item label="Leverandørnummer" value="SUP-00123" copyable />
</PropertyList>
```

### Numeric column

**Example**

```html
<section class="property-list">
  <dl class="property-list-items">
    <dt class="property-list-label">Lager (CL)</dt>
    <dd class="property-list-value property-list-value-numeric">248</dd>
    <dt class="property-list-label">Indkøbspris</dt>
    <dd class="property-list-value property-list-value-numeric">42,50 kr</dd>
    <dt class="property-list-label">Vejl. udsalgspris</dt>
    <dd class="property-list-value property-list-value-numeric">129,00 kr</dd>
  </dl>
</section>
```

```tsx
<PropertyList>
  <PropertyList.Item label="Lager (CL)" value="248" numeric />
  <PropertyList.Item label="Indkøbspris" value="42,50 kr" numeric />
  <PropertyList.Item label="Vejl. udsalgspris" value="129,00 kr" numeric />
</PropertyList>
```

### Empty values

**Example**

```html
<section class="property-list">
  <dl class="property-list-items">
    <dt class="property-list-label">Leverandørnummer</dt>
    <dd class="property-list-value">SUP-00123</dd>
    <dt class="property-list-label">Reol</dt>
    <dd class="property-list-value property-list-value-empty">—</dd>
    <dt class="property-list-label">Hyldemeter</dt>
    <dd class="property-list-value property-list-value-empty">—</dd>
  </dl>
</section>
```

```tsx
<PropertyList>
  <PropertyList.Item label="Leverandørnummer" value="SUP-00123" />
  <PropertyList.Item label="Reol" value={null} />
  <PropertyList.Item label="Hyldemeter" value="" />
</PropertyList>
```

### Rich value

**Example**

```html
<section class="property-list">
  <dl class="property-list-items">
    <dt class="property-list-label">Status</dt>
    <dd class="property-list-value">
      <span class="badge badge-success">A — Active</span>
    </dd>
    <dt class="property-list-label">Leverandør</dt>
    <dd class="property-list-value"><a class="link" href="#">Acme A/S</a></dd>
    <dt class="property-list-label">Oprettet</dt>
    <dd class="property-list-value">
      <span>af <a class="link" href="#">Jane Doe</a> den <strong>12. maj</strong></span>
    </dd>
  </dl>
</section>
```

```tsx
<PropertyList>
  <PropertyList.Item label="Status" value={<Badge variant="success">A — Active</Badge>} />
  <PropertyList.Item label="Leverandør" value={<Link href="#">Acme A/S</Link>} />
  <PropertyList.Item
    label="Oprettet"
    value={
      <span>
        af <Link href="#">Jane Doe</Link> den <strong>12. maj</strong>
      </span>
    }
  />
</PropertyList>
```

### Text with links and a second line

A value that mixes text and inline elements flows as one paragraph and wraps as one, and the label stays on its first line. `property-list-description` (React `PropertyList.Description`) puts a muted second fact under the value.

**Example**

```html
<section class="property-list">
  <dl class="property-list-items">
    <dt class="property-list-label">Owner</dt>
    <dd class="property-list-value">
      <a class="link" href="#">Annelise Hansen-Christoffersen</a> (regional manager)
      <span class="property-list-description">Since 3 March 2024</span>
    </dd>
    <dt class="property-list-label">Address</dt>
    <dd class="property-list-value">Long Street 12<br />1000 Springfield</dd>
  </dl>
</section>
```

```tsx
<PropertyList>
  <PropertyList.Item
    label="Owner"
    value={
      <>
        <Link href="#">Annelise Hansen-Christoffersen</Link> (regional manager)
        <PropertyList.Description>Since 3 March 2024</PropertyList.Description>
      </>
    }
  />
  <PropertyList.Item
    label="Address"
    value={
      <>
        Long Street 12
        <br />
        1000 Springfield
      </>
    }
  />
</PropertyList>
```

### Compact density

**Example**

```html
<section class="property-list property-list-compact">
  <dl class="property-list-items">
    <dt class="property-list-label">Lifecyklus</dt>
    <dd class="property-list-value">A</dd>
    <dt class="property-list-label">Status</dt>
    <dd class="property-list-value">20</dd>
    <dt class="property-list-label">Auto-oprettet</dt>
    <dd class="property-list-value">Nej</dd>
    <dt class="property-list-label">Vareansvarlig</dt>
    <dd class="property-list-value">LUI</dd>
  </dl>
</section>
```

```tsx
<PropertyList compact>
  <PropertyList.Item label="Lifecyklus" value="A" />
  <PropertyList.Item label="Status" value="20" />
  <PropertyList.Item label="Auto-oprettet" value="Nej" />
  <PropertyList.Item label="Vareansvarlig" value="LUI" />
</PropertyList>
```

### Composed row

**Example**

```html
<section class="property-list">
  <dl class="property-list-items">
    <dt class="property-list-label">EAN <small>(GTIN-13)</small></dt>
    <dd class="property-list-value"><code>4005176923197</code></dd>
  </dl>
</section>
```

```tsx
<PropertyList>
  <PropertyList.Item>
    <PropertyList.Label>
      EAN <small>(GTIN-13)</small>
    </PropertyList.Label>
    <PropertyList.Value>
      <code>4005176923197</code>
    </PropertyList.Value>
  </PropertyList.Item>
</PropertyList>
```

## Reference

### React

| Part                       | Renders              | Class                                        |
| -------------------------- | -------------------- | -------------------------------------------- |
| `PropertyList`             | `<section>`          | `property-list`                              |
| `PropertyList.Item`        | `<dt>` + `<dd>` pair | `property-list-label`, `property-list-value` |
| `PropertyList.Label`       | `<dt>`               | `property-list-label`                        |
| `PropertyList.Value`       | `<dd>`               | `property-list-value`                        |
| `PropertyList.Description` | `<span>`             | `property-list-description`                  |

| Part                | Prop             | Type                                          | Default |
| ------------------- | ---------------- | --------------------------------------------- | ------- |
| `PropertyList`      | `title`          | `ReactNode`                                   | —       |
| `PropertyList`      | `striped`        | `boolean`                                     | `false` |
| `PropertyList`      | `compact`        | `boolean`                                     | `false` |
| `PropertyList`      | `hideIfAllEmpty` | `boolean`                                     | `false` |
| `PropertyList`      | `classNames`     | [slots](../basics/conventions.md#classnames) | —       |
| `PropertyList.Item` | `label`          | `ReactNode`                                   | —       |
| `PropertyList.Item` | `value`          | `ReactNode`                                   | —       |
| `PropertyList.Item` | `numeric`        | `boolean`                                     | `false` |
| `PropertyList.Item` | `copyable`       | `boolean`                                     | `false` |
| `PropertyList.Item` | `copyValue`      | `string`                                      | —       |
| `PropertyList.Item` | `classNames`     | [slots](../basics/conventions.md#classnames) | —       |

`Item` with `label` / `value` is the ordinary row; passing children instead lets you compose `Label` and `Value` yourself, as a label with a tooltip or a custom value layout requires. `value` takes JSX, so badges, links and inline icons need no escape hatch. Text in the value cell, links and `<strong>` included, flows as one paragraph. A value with a leading icon, a badge, a button or an avatar is a flex row with a `0.5rem` gap, as is a `numeric` or `copyable` one. The list's `classNames` covers `title` and `items`, an item's covers `label` and `copy`.

A `value` that is `null`, `undefined` or empty renders an em-dash and marks the cell empty; rows never hide themselves, but `hideIfAllEmpty` collapses a section in which _every_ value fell back to the dash. `numeric` right-aligns and tabularises, matching `Table.Cell`'s `numeric`, and puts a copy button before the figure.

`copyable` is React-only: the button writes `copyValue` — or the cell's text — to the clipboard and flips to a check for about 1.2 seconds. The whole value cell is the click target, while text selection and links inside it keep working. Opt in per row. The classes ship in both bundles, so vanilla can wire its own `navigator.clipboard` call and toggle `[data-copied]`.

`PropertyList.Value` also takes `empty` and `copyValue` when composed by hand. Plus the native attributes of each part's element.

### Vanilla

| Class                            | Effect                                                                                                                                                            |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `property-list`                  | Section wrapper, `text-sm`                                                                                                                                        |
| `property-list-title`            | `text-sm` semibold heading with `0.5rem` of space beneath                                                                                                         |
| `property-list-items`            | The `<dl>`: two-column grid, label track sized to its widest label                                                                                                |
| `property-list-label`            | `<dt>` cell: muted block, `0.75rem`/`0.375rem` padding, `2rem` min-height                                                                                         |
| `property-list-value`            | `<dd>` cell, same metrics; text flows as a paragraph, and a value with an icon, badge, button or avatar is a flex row with a `0.5rem` gap; long IDs and URLs wrap |
| `property-list-description`      | Muted second line in a value                                                                                                                                      |
| `property-list-striped`          | Bands every second row with a translucent wash, keeping the `<dt>`/`<dd>` pair together                                                                           |
| `property-list-compact`          | `0.5rem`/`0.125rem` padding, `1.5rem` min-height                                                                                                                  |
| `property-list-value-numeric`    | Right-aligns the value, tabular figures                                                                                                                           |
| `property-list-value-empty`      | Mutes the dash and marks the cell so `property-list-hide-if-empty` can count it                                                                                   |
| `property-list-hide-if-empty`    | Hides the whole section when no value cell lacks `-empty`                                                                                                         |
| `property-list-copy`             | Copy button, pushed to the cell end; hidden until the row is hovered or focused                                                                                   |
| `property-list-copy-icon`        | The copy glyph, hidden while `[data-copied]` is set                                                                                                               |
| `property-list-copy-icon-copied` | The confirmation glyph, shown only while `[data-copied]` is set                                                                                                   |
| `property-list-value-copyable`   | Opts a value cell into showing its copy button                                                                                                                    |

The `<dl>` is the grid and `<dt>`/`<dd>` auto-flow into its two tracks, so rows need no wrapper element and the label column aligns across rows without a fixed width. A label sits on the first line of the value, and centres on the row when the value is only badges, buttons, avatars or indicators. Without `property-list-striped`, labels start and values end flush with the list's edges, in line with `property-list-title`; striped rows keep the inset to pad their bands.

For tabular, multi-row data use a [Table](tables.md); for a single metric, a [stat card](stat-cards.md).
