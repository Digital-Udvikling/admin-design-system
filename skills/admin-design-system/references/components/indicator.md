# Indicator

> Place a badge, count, or dot on the corner of another element.

## Contents

- [Examples](#examples)
  - [Count on a button](#count-on-a-button)
  - [Count overflow](#count-overflow)
  - [Status dot](#status-dot)
  - [Standalone status dot](#standalone-status-dot)
  - [Status that wraps](#status-that-wraps)
  - [Status icon](#status-icon)
  - [Placements](#placements)
  - [Multiple items](#multiple-items)
- [Reference](#reference)
  - [React](#react)
  - [Vanilla](#vanilla)

## Examples

### Count on a button

**Example**

```html
<div class="indicator">
  <span class="indicator-item badge badge-danger badge-sm">3</span>
  <button class="btn btn-primary">
    <i class="ti ti-inbox" aria-hidden="true"></i>
    Inbox
  </button>
</div>
```

```tsx
<Indicator label="3" variant="danger">
  <Button variant="primary" icon={IconInbox}>
    Inbox
  </Button>
</Indicator>
```

### Count overflow

**Example**

```html
<div class="indicator">
  <span class="indicator-item badge badge-danger badge-sm" role="status" aria-label="128 unread">
    99+
  </span>
  <button class="btn btn-primary">
    <i class="ti ti-inbox" aria-hidden="true"></i>
    Inbox
  </button>
</div>
```

```tsx
<Indicator label={128} max={99} variant="danger" aria-label="128 unread">
  <Button variant="primary" icon={IconInbox}>
    Inbox
  </Button>
</Indicator>
```

### Status dot

**Example**

```html
<div class="indicator">
  <span
    class="indicator-item indicator-dot indicator-dot-success"
    role="status"
    aria-label="Online"
  ></span>
  <button class="btn btn-primary">
    <i class="ti ti-user" aria-hidden="true"></i>
    Account
  </button>
</div>
```

```tsx
<Indicator variant="success" aria-label="Online">
  <Button variant="primary" icon={IconUser}>
    Account
  </Button>
</Indicator>
```

### Standalone status dot

Next to its text label, the dot is decorative and takes `aria-hidden`.

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Worker</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>queue-eu-1</td>
      <td><span class="indicator-dot indicator-dot-success" aria-hidden="true"></span>Online</td>
    </tr>
    <tr>
      <td>queue-eu-2</td>
      <td><span class="indicator-dot indicator-dot-danger" aria-hidden="true"></span>Offline</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Worker</Table.HeaderCell>
      <Table.HeaderCell>Status</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>queue-eu-1</Table.Cell>
      <Table.Cell>
        <StatusDot variant="success" />
        Online
      </Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>queue-eu-2</Table.Cell>
      <Table.Cell>
        <StatusDot variant="danger" />
        Offline
      </Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Status that wraps

Where the words can wrap (a narrow column, a phone), wrap the dot and the words in `indicator-status` (React: pass the words as `StatusDot` children). The dot hangs in the indent, so the second line starts under the first word, and the dot stays on the first line.

**Example**

```html
<table class="table table-fixed">
  <colgroup>
    <col />
    <col style="width: 9rem" />
  </colgroup>
  <thead>
    <tr>
      <th>Order</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>10432</td>
      <td>
        <span class="indicator-status"
          ><span class="indicator-dot indicator-dot-success" aria-hidden="true"></span
          >Delivered</span
        >
      </td>
    </tr>
    <tr>
      <td>10433</td>
      <td>
        <span class="indicator-status"
          ><span class="indicator-dot indicator-dot-warning" aria-hidden="true"></span>Awaiting
          payment since Monday</span
        >
      </td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table fixed>
  <colgroup>
    <col />
    <col style={{ width: "9rem" }} />
  </colgroup>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Order</Table.HeaderCell>
      <Table.HeaderCell>Status</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>10432</Table.Cell>
      <Table.Cell>
        <StatusDot variant="success">Delivered</StatusDot>
      </Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>10433</Table.Cell>
      <Table.Cell>
        <StatusDot variant="warning">Awaiting payment since Monday</StatusDot>
      </Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

In a [`table-list`](tables.md#list-in-a-cell), an item that leads with a dot hangs it without the wrapper.

### Status icon

`indicator-icon` on an icon sets it at `1.125rem` and centres it on the cap height of the text beside it, as a standalone dot is. Use it where a glyph tells the states apart better than a colour, as in a [matrix](tables.md#matrix). On its own the icon carries the status: give it `role="img"`, the words as `aria-label`, and the same words as `title` for a pointer. Beside its words it is decorative and takes `aria-hidden`.

**Example**

```html
<p>
  <i
    class="ti ti-circle-check indicator-icon indicator-icon-success"
    role="img"
    aria-label="Valid"
    title="Valid"
  ></i>
  <i
    class="ti ti-alert-triangle indicator-icon indicator-icon-warning"
    role="img"
    aria-label="Expires soon"
    title="Expires soon"
  ></i>
  <i
    class="ti ti-circle-x indicator-icon indicator-icon-danger"
    role="img"
    aria-label="Expired"
    title="Expired"
  ></i>
  <i
    class="ti ti-info-circle indicator-icon indicator-icon-info"
    role="img"
    aria-label="Under review"
    title="Under review"
  ></i>
  <i
    class="ti ti-clock indicator-icon"
    role="img"
    aria-label="Awaiting review"
    title="Awaiting review"
  ></i>
</p>
```

```tsx
<p>
  <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
  <StatusIcon icon={IconAlertTriangle} variant="warning" label="Expires soon" />
  <StatusIcon icon={IconCircleX} variant="danger" label="Expired" />
  <StatusIcon icon={IconInfoCircle} variant="info" label="Under review" />
  <StatusIcon icon={IconClock} label="Awaiting review" />
</p>
```

### Placements

**Example**

```html
<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
  <div class="indicator">
    <span class="indicator-item indicator-start badge badge-primary badge-sm">TS</span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item indicator-center badge badge-primary badge-sm">TC</span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item badge badge-primary badge-sm">TE</span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item indicator-middle indicator-start badge badge-primary badge-sm">
      MS
    </span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item indicator-middle indicator-center badge badge-primary badge-sm">
      MC
    </span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item indicator-middle badge badge-primary badge-sm">ME</span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item indicator-bottom indicator-start badge badge-primary badge-sm">
      BS
    </span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item indicator-bottom indicator-center badge badge-primary badge-sm">
      BC
    </span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
  <div class="indicator">
    <span class="indicator-item indicator-bottom badge badge-primary badge-sm">BE</span>
    <div class="card card-bordered" style="width: 4.5rem; height: 3rem;"></div>
  </div>
</div>
```

```tsx
<div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem" }}>
  {(
    [
      "top-start",
      "top-center",
      "top-end",
      "middle-start",
      "middle-center",
      "middle-end",
      "bottom-start",
      "bottom-center",
      "bottom-end",
    ] as const
  ).map((placement) => (
    <Indicator
      key={placement}
      placement={placement}
      variant="primary"
      label={placement
        .split("-")
        .map((part) => part[0]!.toUpperCase())
        .join("")}
    >
      <Card.Container bordered style={{ width: "4.5rem", height: "3rem" }} />
    </Indicator>
  ))}
</div>
```

### Multiple items

**Example**

```html
<div class="indicator">
  <span class="indicator-item badge badge-danger badge-sm">12</span>
  <span
    class="indicator-item indicator-bottom indicator-end indicator-dot indicator-dot-success"
    role="status"
    aria-label="Online"
  ></span>
  <button class="btn btn-primary">
    <i class="ti ti-inbox" aria-hidden="true"></i>
    Inbox
  </button>
</div>
```

## Reference

### React

| Prop         | Type                                                                     | Default     |
| ------------ | ------------------------------------------------------------------------ | ----------- |
| `label`      | `ReactNode`                                                              | —           |
| `variant`    | `"neutral" \| "info" \| "success" \| "warning" \| "danger" \| "primary"` | `"neutral"` |
| `size`       | `"sm" \| "md" \| "lg"`                                                   | `"sm"`      |
| `icon`       | [`IconProp`](../basics/conventions.md#icons)                            | —           |
| `placement`  | `` `${"top" \| "middle" \| "bottom"}-${"start" \| "center" \| "end"}` `` | `"top-end"` |
| `offset`     | `number`                                                                 | auto        |
| `max`        | `number`                                                                 | —           |
| `aria-label` | `string`                                                                 | —           |

The anchor goes in `children`; the floating element is built from the props. With `label` or `icon` it is a [Badge](badges.md) and `size` applies; with neither it is a label-less dot and `size` is ignored. `max` clamps a numeric `label` to `${max}+`. `offset` replaces the auto-offset for corner placements; `*-center` and `middle-*` placements ignore it.

`aria-label` names the floating element, not the wrapper, and gives it `role="status"`. Without one, a dot is decorative and a badge is read as its text. One `Indicator` carries one item; for two on the same anchor, compose the classes as in the last example.

Plus native `<div>` attributes.

For a label inline with text, use a [Badge](badges.md).

#### StatusDot

| Prop         | Type                                                                     | Default     |
| ------------ | ------------------------------------------------------------------------ | ----------- |
| `variant`    | `"neutral" \| "info" \| "success" \| "warning" \| "danger" \| "primary"` | `"neutral"` |
| `aria-label` | `string`                                                                 | —           |
| `children`   | `ReactNode`                                                              | —           |

A standalone `indicator-dot`. With `aria-label` it renders `role="status"`, like a labelled `Indicator`. Without one it is `aria-hidden`, and adjacent text must carry the status. With children it renders an `indicator-status` holding the dot and the words.

Plus native `<span>` attributes.

#### StatusIcon

| Prop      | Type                                                        | Default     |
| --------- | ----------------------------------------------------------- | ----------- |
| `icon`    | [`IconProp`](../basics/conventions.md#icons)               | —           |
| `variant` | `"neutral" \| "info" \| "success" \| "warning" \| "danger"` | `"neutral"` |
| `label`   | `string`                                                    | —           |

An `indicator-icon` around the icon. With `label` it renders `role="img"` with the words as `aria-label` and `title`. Without one it is `aria-hidden`, and adjacent text must carry the status.

Plus native `<span>` attributes.

### Vanilla

| Class / var                                                                                                         | Effect                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `indicator`                                                                                                         | Wrapper: `position: relative`, inline, shrink-wrapped to the anchor up to the available width; a form-control anchor keeps its full field width                                     |
| `indicator-item`                                                                                                    | The floating child. Absolute, `z-index: 1`, half-overflowing the top-end corner                                                                                                     |
| `indicator-start`                                                                                                   | Pin to the inline start                                                                                                                                                             |
| `indicator-center`                                                                                                  | Centre on the inline axis                                                                                                                                                           |
| `indicator-end`                                                                                                     | Pin to the inline end (default)                                                                                                                                                     |
| `indicator-top`                                                                                                     | Pin to the top (default)                                                                                                                                                            |
| `indicator-middle`                                                                                                  | Centre on the block axis                                                                                                                                                            |
| `indicator-bottom`                                                                                                  | Pin to the bottom                                                                                                                                                                   |
| `indicator-dot`                                                                                                     | `0.5rem` round dot in `--color-dot-neutral` — an empty `badge` would still be a pill. Without `indicator-item` it centres on the cap height of the text, `0.25rem` before its label |
| `indicator-status`                                                                                                  | Dot + words: the dot hangs in the indent, so wrapped lines start under the first word                                                                                               |
| `indicator-dot-info` `indicator-dot-success` `indicator-dot-warning` `indicator-dot-danger` `indicator-dot-primary` | Status fill for the dot                                                                                                                                                             |
| `indicator-icon`                                                                                                    | Status glyph on an icon element: `1.125rem`, centred on the cap height of the text beside it, in `--color-dot-neutral`                                                              |
| `indicator-icon-info` `indicator-icon-success` `indicator-icon-warning` `indicator-icon-danger`                     | Status colour for the icon, 3:1 on the surface                                                                                                                                      |
| `--indicator-offset`                                                                                                | Pixels to pull the item back toward the anchor's centre                                                                                                                             |

One vertical and one horizontal modifier compose, so placement is nine combinations from six classes rather than a 3×3 selector grid. Both defaults are omitted: a bare `indicator-item` is top-end.

A form-control anchor (`input`, `input-icon`, `input-group`, `select`, `textarea`, `number-input`, `file-input`) makes the wrapper a block that fills the available width, like the bare control. For a narrower control, set the width on the `indicator` (React: `style` or `className` on `Indicator`), not on the control, since the item is placed against the wrapper's edge.

`--indicator-offset` aligns the item with the _visual_ corner of a rounded anchor, and `:has()` sets it from the direct child: `2px` for `btn`, `card`, form controls and `avatar-square`, `3px` for `avatar-sm`, `5px` for `avatar`, `6px` for `avatar-lg`. Any other anchor gets `0`, which centres the item exactly on the geometric corner — set the property (or React's `offset`) yourself for a rounded one. `indicator-center` and `indicator-middle` reset it to `0`, since they sit on a straight edge.
