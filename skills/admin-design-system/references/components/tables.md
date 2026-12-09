# Tables

> Native table with row selection, sticky headers, and row links.

## Contents

- [Examples](#examples)
  - [Basic](#basic)
  - [Filter toolbar](#filter-toolbar)
  - [Sortable columns](#sortable-columns)
  - [Modifiers](#modifiers)
  - [Sticky header](#sticky-header)
  - [Sticky first column](#sticky-first-column)
  - [Matrix](#matrix)
  - [Wide table](#wide-table)
  - [Fixed columns](#fixed-columns)
  - [Second line](#second-line)
  - [List in a cell](#list-in-a-cell)
  - [Cell alignment](#cell-alignment)
  - [Status gutter](#status-gutter)
  - [Row selection](#row-selection)
  - [Whole-row link](#whole-row-link)
  - [Row actions](#row-actions)
  - [Footer row](#footer-row)
  - [Empty state](#empty-state)
- [Reference](#reference)
  - [React](#react)
  - [Vanilla](#vanilla)

## Examples

### Basic

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ada Lovelace</td>
      <td>ada@example.com</td>
      <td>Admin</td>
    </tr>
    <tr>
      <td>Grace Hopper</td>
      <td>grace@example.com</td>
      <td>Editor</td>
    </tr>
    <tr>
      <td>Alan Turing</td>
      <td>alan@example.com</td>
      <td>Viewer</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Name</Table.HeaderCell>
      <Table.HeaderCell>Email</Table.HeaderCell>
      <Table.HeaderCell>Role</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Ada Lovelace</Table.Cell>
      <Table.Cell>ada@example.com</Table.Cell>
      <Table.Cell>Admin</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Grace Hopper</Table.Cell>
      <Table.Cell>grace@example.com</Table.Cell>
      <Table.Cell>Editor</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Alan Turing</Table.Cell>
      <Table.Cell>alan@example.com</Table.Cell>
      <Table.Cell>Viewer</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Filter toolbar

Markup only; wire the filtering logic yourself. The layout is a flex [toolbar](row.md#toolbar) above the table.

**Example**

```html
<div class="flex w-full flex-col gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <input class="input input-sm flex-1" type="search" placeholder="Search orders" />
    <button type="button" class="btn btn-sm" commandfor="orders-filters" command="show-modal">
      <i class="ti ti-filter" aria-hidden="true"></i> Filters
    </button>
    <button type="button" class="btn btn-primary btn-sm">
      <i class="ti ti-plus" aria-hidden="true"></i> New order
    </button>
  </div>
  <table class="table table-striped">
    <thead>
      <tr>
        <th>Order</th>
        <th>Customer</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>#1001</td>
        <td>Ada Lovelace</td>
        <td>Shipped</td>
      </tr>
      <tr>
        <td>#1002</td>
        <td>Grace Hopper</td>
        <td>Processing</td>
      </tr>
      <tr>
        <td>#1003</td>
        <td>Alan Turing</td>
        <td>Shipped</td>
      </tr>
    </tbody>
  </table>
</div>

<dialog id="orders-filters" class="dialog drawer" closedby="any">
  <form method="dialog">
    <div class="dialog-header">
      <h2 class="dialog-title">Filters</h2>
    </div>
    <div class="dialog-body flex flex-col gap-4">
      <div class="field">
        <label class="field-label" for="filter-customer">Customer</label>
        <input class="input" id="filter-customer" type="search" placeholder="Any" />
      </div>
      <div class="field">
        <label class="field-label">
          <input type="checkbox" class="checkbox" /> Unfulfilled only
        </label>
      </div>
    </div>
    <div class="dialog-footer">
      <button type="submit" class="btn btn-ghost" value="reset" formnovalidate>Reset</button>
      <button type="submit" class="btn btn-primary" value="apply">Apply</button>
    </div>
  </form>
</dialog>
```

```tsx
<div className="flex w-full flex-col gap-3">
  <div className="flex flex-wrap items-center gap-2">
    <Input type="search" placeholder="Search orders" size="sm" className="flex-1" />
    <Button size="sm" icon={IconFilter} commandfor="orders-filters-r" command="show-modal">
      Filters
    </Button>
    <Button variant="primary" size="sm" icon={IconPlus}>
      New order
    </Button>
  </div>
  <Table striped>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Order</Table.HeaderCell>
        <Table.HeaderCell>Customer</Table.HeaderCell>
        <Table.HeaderCell>Status</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>#1001</Table.Cell>
        <Table.Cell>Ada Lovelace</Table.Cell>
        <Table.Cell>Shipped</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>#1002</Table.Cell>
        <Table.Cell>Grace Hopper</Table.Cell>
        <Table.Cell>Processing</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>#1003</Table.Cell>
        <Table.Cell>Alan Turing</Table.Cell>
        <Table.Cell>Shipped</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</div>

<Drawer.Container id="orders-filters-r">
  <form method="dialog">
    <Drawer.Header>
      <Drawer.Title>Filters</Drawer.Title>
    </Drawer.Header>
    <Drawer.Body className="flex flex-col gap-4">
      <Field>
        <Field.Label>Customer</Field.Label>
        <Input type="search" placeholder="Any" />
      </Field>
      <Field>
        <Field.Label>
          <Checkbox /> Unfulfilled only
        </Field.Label>
      </Field>
    </Drawer.Body>
    <Drawer.Footer>
      <Button variant="ghost" value="reset" type="submit" formNoValidate>
        Reset
      </Button>
      <Button variant="primary" value="apply" type="submit">
        Apply
      </Button>
    </Drawer.Footer>
  </form>
</Drawer.Container>
```

### Sortable columns

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th aria-sort="ascending">
        <button type="button" class="table-sort">Name</button>
      </th>
      <th>
        <button type="button" class="table-sort">Created</button>
      </th>
      <th data-align="end">
        <button type="button" class="table-sort">Total</button>
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ada Lovelace</td>
      <td>2024-01-12</td>
      <td class="table-cell-numeric">$129.00</td>
    </tr>
    <tr>
      <td>Alan Turing</td>
      <td>2024-03-04</td>
      <td class="table-cell-numeric">$310.00</td>
    </tr>
    <tr>
      <td>Grace Hopper</td>
      <td>2024-05-21</td>
      <td class="table-cell-numeric">$72.50</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell sort="ascending">Name</Table.HeaderCell>
      <Table.HeaderCell sort="none">Created</Table.HeaderCell>
      <Table.HeaderCell sort="none" align="end">
        Total
      </Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Ada Lovelace</Table.Cell>
      <Table.Cell>2024-01-12</Table.Cell>
      <Table.Cell numeric>$129.00</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Alan Turing</Table.Cell>
      <Table.Cell>2024-03-04</Table.Cell>
      <Table.Cell numeric>$310.00</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Grace Hopper</Table.Cell>
      <Table.Cell>2024-05-21</Table.Cell>
      <Table.Cell numeric>$72.50</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

**Caution** — `table-sort` draws the indicator from the cell's `aria-sort`; the click handler and ordering are yours. Set `aria-sort` to `ascending` or `descending` on the sorted column **only**; leaving it on every column tells a screen reader they are all sorted. React's `sort` prop sets it for you and omits it for `"none"`.

### Modifiers

**Example**

```html
<table class="table table-striped">
  <thead>
    <tr>
      <th>Order</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>#1001</td>
      <td>Shipped</td>
    </tr>
    <tr>
      <td>#1002</td>
      <td>Processing</td>
    </tr>
    <tr>
      <td>#1003</td>
      <td>Shipped</td>
    </tr>
    <tr>
      <td>#1004</td>
      <td>Processing</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table striped>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Order</Table.HeaderCell>
      <Table.HeaderCell>Status</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>#1001</Table.Cell>
      <Table.Cell>Shipped</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>#1002</Table.Cell>
      <Table.Cell>Processing</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>#1003</Table.Cell>
      <Table.Cell>Shipped</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>#1004</Table.Cell>
      <Table.Cell>Processing</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

**Example**

```html
<table class="table table-bordered table-relaxed">
  <thead>
    <tr>
      <th>SKU</th>
      <th>Name</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>A-001</td>
      <td>Widget</td>
    </tr>
    <tr>
      <td>A-002</td>
      <td>Gadget</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table bordered density="relaxed">
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>SKU</Table.HeaderCell>
      <Table.HeaderCell>Name</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>A-001</Table.Cell>
      <Table.Cell>Widget</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>A-002</Table.Cell>
      <Table.Cell>Gadget</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

**Example**

```html
<table class="table table-compact table-striped">
  <thead>
    <tr>
      <th>SKU</th>
      <th>Name</th>
      <th data-align="end">Qty</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>A-001</td>
      <td>Widget</td>
      <td class="table-cell-numeric">128</td>
    </tr>
    <tr>
      <td>A-002</td>
      <td>Gadget</td>
      <td class="table-cell-numeric">64</td>
    </tr>
    <tr>
      <td>A-003</td>
      <td>Sprocket</td>
      <td class="table-cell-numeric">32</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table density="compact" striped>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>SKU</Table.HeaderCell>
      <Table.HeaderCell>Name</Table.HeaderCell>
      <Table.HeaderCell align="end">Qty</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>A-001</Table.Cell>
      <Table.Cell>Widget</Table.Cell>
      <Table.Cell numeric>128</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>A-002</Table.Cell>
      <Table.Cell>Gadget</Table.Cell>
      <Table.Cell numeric>64</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>A-003</Table.Cell>
      <Table.Cell>Sprocket</Table.Cell>
      <Table.Cell numeric>32</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Sticky header

**Example**

```html
<section class="table-scroll" tabindex="0" aria-label="Orders" style="max-height: 240px">
  <table class="table table-sticky">
    <thead>
      <tr>
        <th>ID</th>
        <th>Customer</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>#1001</td>
        <td>Ada</td>
      </tr>
      <tr>
        <td>#1002</td>
        <td>Grace</td>
      </tr>
      <tr>
        <td>#1003</td>
        <td>Alan</td>
      </tr>
      <tr>
        <td>#1004</td>
        <td>Donald</td>
      </tr>
      <tr>
        <td>#1005</td>
        <td>Edsger</td>
      </tr>
      <tr>
        <td>#1006</td>
        <td>Linus</td>
      </tr>
      <tr>
        <td>#1007</td>
        <td>Tony</td>
      </tr>
      <tr>
        <td>#1008</td>
        <td>Margaret</td>
      </tr>
      <tr>
        <td>#1009</td>
        <td>Barbara</td>
      </tr>
      <tr>
        <td>#1010</td>
        <td>Frances</td>
      </tr>
    </tbody>
  </table>
</section>
```

```tsx
<Table.Scroll aria-label="Orders" style={{ maxHeight: 240 }}>
  <Table sticky>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>ID</Table.HeaderCell>
        <Table.HeaderCell>Customer</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      {[
        ["#1001", "Ada"],
        ["#1002", "Grace"],
        ["#1003", "Alan"],
        ["#1004", "Donald"],
        ["#1005", "Edsger"],
        ["#1006", "Linus"],
        ["#1007", "Tony"],
        ["#1008", "Margaret"],
        ["#1009", "Barbara"],
        ["#1010", "Frances"],
      ].map(([id, name]) => (
        <Table.Row key={id}>
          <Table.Cell>{id}</Table.Cell>
          <Table.Cell>{name}</Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </Table>
</Table.Scroll>
```

A row that a fragment link or `scrollIntoView()` scrolls to stops below the sticky header.

### Sticky first column

`table-sticky-start` keeps the first cell of every row in view when the table scrolls sideways in a `table-scroll`. The cell paints the row's background in every row state, and a shadow on its edge fades in once a column scrolls under it.

**Example**

```html
<section class="table-scroll" tabindex="0" aria-label="Customers" style="max-width: 360px">
  <table class="table table-sticky-start">
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Team</th>
        <th>Role</th>
        <th>Joined</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ada Lovelace</td>
        <td>ada@example.com</td>
        <td>Platform</td>
        <td>Admin</td>
        <td>2021-04-02</td>
      </tr>
      <tr>
        <td>Grace Hopper</td>
        <td>grace@example.com</td>
        <td>Compilers</td>
        <td>Editor</td>
        <td>2020-11-18</td>
      </tr>
    </tbody>
  </table>
</section>
```

```tsx
<Table.Scroll aria-label="Customers" style={{ maxWidth: 360 }}>
  <Table stickyStart>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Name</Table.HeaderCell>
        <Table.HeaderCell>Email</Table.HeaderCell>
        <Table.HeaderCell>Team</Table.HeaderCell>
        <Table.HeaderCell>Role</Table.HeaderCell>
        <Table.HeaderCell>Joined</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Ada Lovelace</Table.Cell>
        <Table.Cell>ada@example.com</Table.Cell>
        <Table.Cell>Platform</Table.Cell>
        <Table.Cell>Admin</Table.Cell>
        <Table.Cell>2021-04-02</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Grace Hopper</Table.Cell>
        <Table.Cell>grace@example.com</Table.Cell>
        <Table.Cell>Compilers</Table.Cell>
        <Table.Cell>Editor</Table.Cell>
        <Table.Cell>2020-11-18</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</Table.Scroll>
```

### Matrix

One row per person and one column per item, each cell one of a few known states. `table-matrix` aligns the header cells to the bottom and wraps them between words, never inside one; centre the item columns with `data-align="center"`. Each state is an [`indicator-icon`](indicator.md#status-icon) with its words as the accessible name and the `title`, and the legend names each icon. With `table-sticky-start` the names stay in view while the items scroll, and `table-nowrap` keeps a name on one line.

**Example**

```html
<div class="flex w-full min-w-0 flex-col gap-2">
  <section class="table-scroll" tabindex="0" aria-label="Certifications">
    <table class="table table-sticky-start table-matrix table-nowrap">
      <thead>
        <tr>
          <th>Person</th>
          <th data-align="center">Electrical safety</th>
          <th data-align="center">Working at height</th>
          <th data-align="center">Gas fitting</th>
          <th data-align="center">Refrigerants</th>
          <th data-align="center">First aid</th>
          <th data-align="center">Asbestos awareness</th>
          <th data-align="center">Confined spaces</th>
          <th data-align="center">Forklift</th>
          <th data-align="center">Water hygiene</th>
          <th data-align="center">Fire safety</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Ada Lovelace</th>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-alert-triangle indicator-icon indicator-icon-warning"
              role="img"
              aria-label="Expires soon"
              title="Expires soon"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-x indicator-icon indicator-icon-danger"
              role="img"
              aria-label="Expired"
              title="Expired"
            ></i>
          </td>
        </tr>
        <tr>
          <th scope="row">Grace Hopper</th>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-x indicator-icon indicator-icon-danger"
              role="img"
              aria-label="Expired"
              title="Expired"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-alert-triangle indicator-icon indicator-icon-warning"
              role="img"
              aria-label="Expires soon"
              title="Expires soon"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
        </tr>
        <tr>
          <th scope="row">Alan Turing</th>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-clock indicator-icon"
              role="img"
              aria-label="Awaiting review"
              title="Awaiting review"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
        </tr>
        <tr>
          <th scope="row">Katherine Johnson</th>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-alert-triangle indicator-icon indicator-icon-warning"
              role="img"
              aria-label="Expires soon"
              title="Expires soon"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-clock indicator-icon"
              role="img"
              aria-label="Awaiting review"
              title="Awaiting review"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
        </tr>
        <tr>
          <th scope="row">Edsger Dijkstra</th>
          <td data-align="center">
            <i
              class="ti ti-alert-triangle indicator-icon indicator-icon-warning"
              role="img"
              aria-label="Expires soon"
              title="Expires soon"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-x indicator-icon indicator-icon-danger"
              role="img"
              aria-label="Expired"
              title="Expired"
            ></i>
          </td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
          <td data-align="center">–</td>
          <td data-align="center">
            <i
              class="ti ti-circle-check indicator-icon indicator-icon-success"
              role="img"
              aria-label="Valid"
              title="Valid"
            ></i>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
  <ul class="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs text-text-muted">
    <li>
      <i class="ti ti-circle-check indicator-icon indicator-icon-success" aria-hidden="true"></i>
      Valid
    </li>
    <li>
      <i class="ti ti-alert-triangle indicator-icon indicator-icon-warning" aria-hidden="true"></i>
      Expires soon
    </li>
    <li>
      <i class="ti ti-circle-x indicator-icon indicator-icon-danger" aria-hidden="true"></i> Expired
    </li>
    <li><i class="ti ti-clock indicator-icon" aria-hidden="true"></i> Awaiting review</li>
    <li>– Not held</li>
  </ul>
</div>
```

```tsx
<div className="flex w-full min-w-0 flex-col gap-2">
  <Table.Scroll aria-label="Certifications">
    <Table stickyStart matrix nowrap>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Person</Table.HeaderCell>
          <Table.HeaderCell align="center">Electrical safety</Table.HeaderCell>
          <Table.HeaderCell align="center">Working at height</Table.HeaderCell>
          <Table.HeaderCell align="center">Gas fitting</Table.HeaderCell>
          <Table.HeaderCell align="center">Refrigerants</Table.HeaderCell>
          <Table.HeaderCell align="center">First aid</Table.HeaderCell>
          <Table.HeaderCell align="center">Asbestos awareness</Table.HeaderCell>
          <Table.HeaderCell align="center">Confined spaces</Table.HeaderCell>
          <Table.HeaderCell align="center">Forklift</Table.HeaderCell>
          <Table.HeaderCell align="center">Water hygiene</Table.HeaderCell>
          <Table.HeaderCell align="center">Fire safety</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.HeaderCell scope="row">Ada Lovelace</Table.HeaderCell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconAlertTriangle} variant="warning" label="Expires soon" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleX} variant="danger" label="Expired" />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Grace Hopper</Table.HeaderCell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleX} variant="danger" label="Expired" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconAlertTriangle} variant="warning" label="Expires soon" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Alan Turing</Table.HeaderCell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconClock} label="Awaiting review" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Katherine Johnson</Table.HeaderCell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconAlertTriangle} variant="warning" label="Expires soon" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconClock} label="Awaiting review" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Edsger Dijkstra</Table.HeaderCell>
          <Table.Cell align="center">
            <StatusIcon icon={IconAlertTriangle} variant="warning" label="Expires soon" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleX} variant="danger" label="Expired" />
          </Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
          <Table.Cell align="center">–</Table.Cell>
          <Table.Cell align="center">
            <StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  </Table.Scroll>
  <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs text-text-muted">
    <li>
      <StatusIcon icon={IconCircleCheck} variant="success" /> Valid
    </li>
    <li>
      <StatusIcon icon={IconAlertTriangle} variant="warning" /> Expires soon
    </li>
    <li>
      <StatusIcon icon={IconCircleX} variant="danger" /> Expired
    </li>
    <li>
      <StatusIcon icon={IconClock} /> Awaiting review
    </li>
    <li>– Not held</li>
  </ul>
</div>
```

### Wide table

An auto-layout table that is too wide for its container first narrows its text columns to their longest word, and only then overflows. `table-nowrap` keeps every cell on one line, so the scroll region takes the overflow. The region shows a shadow on each side that has more to scroll to.

**Example**

```html
<section class="table-scroll" tabindex="0" aria-label="Installers" style="max-width: 420px">
  <table class="table table-nowrap">
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Skills</th>
        <th data-align="end">Postcodes</th>
        <th>Joined</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ada Lovelace</td>
        <td>ada@example.com</td>
        <td>Heat pumps, gas fittings</td>
        <td class="table-cell-numeric">151</td>
        <td>2 April 2021</td>
      </tr>
      <tr>
        <td>Grace Hopper</td>
        <td>grace@example.com</td>
        <td>Mixer taps</td>
        <td class="table-cell-numeric">98</td>
        <td>18 November 2020</td>
      </tr>
    </tbody>
  </table>
</section>
```

```tsx
<Table.Scroll aria-label="Installers" style={{ maxWidth: 420 }}>
  <Table nowrap>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Name</Table.HeaderCell>
        <Table.HeaderCell>Email</Table.HeaderCell>
        <Table.HeaderCell>Skills</Table.HeaderCell>
        <Table.HeaderCell align="end">Postcodes</Table.HeaderCell>
        <Table.HeaderCell>Joined</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Ada Lovelace</Table.Cell>
        <Table.Cell>ada@example.com</Table.Cell>
        <Table.Cell>Heat pumps, gas fittings</Table.Cell>
        <Table.Cell numeric>151</Table.Cell>
        <Table.Cell>2 April 2021</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Grace Hopper</Table.Cell>
        <Table.Cell>grace@example.com</Table.Cell>
        <Table.Cell>Mixer taps</Table.Cell>
        <Table.Cell numeric>98</Table.Cell>
        <Table.Cell>18 November 2020</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</Table.Scroll>
```

A cell that holds running text can wrap again with `whitespace-normal` and a minimum width of its own.

### Fixed columns

An auto-layout table sizes its columns to the rows it holds, so they move when a filter or a page changes the rows. `table-fixed` takes the widths from the `<col>` elements instead, and long text wraps inside its column. A column without a width shares what the others leave. Body rows align to the top, so a cell that wraps does not centre its neighbours against it, and a long unbroken value such as an address or an id breaks inside its column. When the fixed table is a direct child of a `table-scroll`, it is at least as wide as the larger of its summed `<col>` widths and `--table-min-width` (`40rem` by default), and scrolls below that. Set `--table-min-width` lower to let a table with few columns shrink, or higher to raise the floor. Outside a `table-scroll`, or nested deeper, no floor applies.

**Example**

```html
<section class="table-scroll" tabindex="0" aria-label="Orders">
  <table class="table table-fixed">
    <colgroup>
      <col style="width: 35%" />
      <col />
      <col style="width: 9rem" />
      <col style="width: 7rem" />
    </colgroup>
    <thead>
      <tr>
        <th>Customer</th>
        <th>Product</th>
        <th>Status</th>
        <th data-align="end">Total</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ada Lovelace</td>
        <td>Desk lamp</td>
        <td>
          <span class="indicator-dot indicator-dot-success" aria-hidden="true"></span>Delivered
        </td>
        <td class="table-cell-numeric">24.00</td>
      </tr>
      <tr>
        <td>Annelise Hansen-Christoffersen</td>
        <td>Adjustable standing desk with cable tray and two drawers</td>
        <td>
          <span class="indicator-dot indicator-dot-warning" aria-hidden="true"></span>Awaiting
          payment
        </td>
        <td class="table-cell-numeric">1,204.50</td>
      </tr>
    </tbody>
  </table>
</section>
```

```tsx
<Table.Scroll aria-label="Orders">
  <Table fixed>
    <colgroup>
      <col style={{ width: "35%" }} />
      <col />
      <col style={{ width: "9rem" }} />
      <col style={{ width: "7rem" }} />
    </colgroup>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Customer</Table.HeaderCell>
        <Table.HeaderCell>Product</Table.HeaderCell>
        <Table.HeaderCell>Status</Table.HeaderCell>
        <Table.HeaderCell align="end">Total</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Ada Lovelace</Table.Cell>
        <Table.Cell>Desk lamp</Table.Cell>
        <Table.Cell>
          <StatusDot variant="success" />
          Delivered
        </Table.Cell>
        <Table.Cell numeric>24.00</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Annelise Hansen-Christoffersen</Table.Cell>
        <Table.Cell>Adjustable standing desk with cable tray and two drawers</Table.Cell>
        <Table.Cell>
          <StatusDot variant="warning" />
          Awaiting payment
        </Table.Cell>
        <Table.Cell numeric>1,204.50</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</Table.Scroll>
```

A fixed table needs no `table-nowrap`: its text wraps inside the column, and with `table-nowrap` it would spill into the next one.

#### Actions in a fixed table

Body rows align to the top, so the actions cell keeps a block padding that centres a `btn-sm` (square or not) on the first line of the row's text, at every density. In `table-compact` the row is shorter than a `btn-sm`, so the button there is 24px tall. Text in the actions cell starts where it does in the other cells. A status whose words can wrap goes in an [`indicator-status`](indicator.md#status-that-wraps) (React `StatusDot` with children), so its second line starts under the words.

**Example**

```html
<table class="table table-fixed">
  <colgroup>
    <col style="width: 30%" />
    <col />
    <col style="width: 8rem" />
    <col style="width: 9rem" />
  </colgroup>
  <thead>
    <tr>
      <th>Customer</th>
      <th>Product</th>
      <th>Status</th>
      <th aria-label="Actions"></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ada Lovelace</td>
      <td>Desk lamp</td>
      <td>
        <span class="indicator-status"
          ><span class="indicator-dot indicator-dot-success" aria-hidden="true"></span
          >Delivered</span
        >
      </td>
      <td class="table-cell-actions">
        <button type="button" class="btn btn-sm">Edit</button>
        <button
          type="button"
          class="btn btn-ghost btn-sm btn-square"
          aria-label="More for Ada Lovelace"
        >
          <i class="ti ti-dots-vertical" aria-hidden="true"></i>
        </button>
      </td>
    </tr>
    <tr>
      <td>Annelise Hansen-Christoffersen</td>
      <td>Adjustable standing desk with cable tray and two drawers</td>
      <td>
        <span class="indicator-status"
          ><span class="indicator-dot indicator-dot-warning" aria-hidden="true"></span>Awaiting
          payment</span
        >
      </td>
      <td class="table-cell-actions">
        <button type="button" class="btn btn-sm">Edit</button>
        <button
          type="button"
          class="btn btn-ghost btn-sm btn-square"
          aria-label="More for Annelise Hansen-Christoffersen"
        >
          <i class="ti ti-dots-vertical" aria-hidden="true"></i>
        </button>
      </td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table fixed>
  <colgroup>
    <col style={{ width: "30%" }} />
    <col />
    <col style={{ width: "8rem" }} />
    <col style={{ width: "9rem" }} />
  </colgroup>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Customer</Table.HeaderCell>
      <Table.HeaderCell>Product</Table.HeaderCell>
      <Table.HeaderCell>Status</Table.HeaderCell>
      <Table.HeaderCell aria-label="Actions" />
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Ada Lovelace</Table.Cell>
      <Table.Cell>Desk lamp</Table.Cell>
      <Table.Cell>
        <StatusDot variant="success">Delivered</StatusDot>
      </Table.Cell>
      <Table.Cell actions>
        <Button size="sm">Edit</Button>
        <Button
          variant="ghost"
          size="sm"
          icon={IconDotsVertical}
          aria-label="More for Ada Lovelace"
        />
      </Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Annelise Hansen-Christoffersen</Table.Cell>
      <Table.Cell>Adjustable standing desk with cable tray and two drawers</Table.Cell>
      <Table.Cell>
        <StatusDot variant="warning">Awaiting payment</StatusDot>
      </Table.Cell>
      <Table.Cell actions>
        <Button size="sm">Edit</Button>
        <Button
          variant="ghost"
          size="sm"
          icon={IconDotsVertical}
          aria-label="More for Annelise Hansen-Christoffersen"
        />
      </Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Second line

`table-description` (React `Table.Description`) puts a second fact under a cell's main value, muted, so the main values read down the column.

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Customer</th>
      <th data-align="end">Orders</th>
      <th>Last order</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">
        Ada Lovelace
        <span class="table-description">ada@example.com</span>
      </th>
      <td class="table-cell-numeric">12</td>
      <td>
        2 April 2026
        <span class="table-description">Order 10432</span>
      </td>
    </tr>
    <tr>
      <th scope="row">
        Grace Hopper
        <span class="table-description">grace@example.com</span>
      </th>
      <td class="table-cell-numeric">3</td>
      <td>
        18 November 2025
        <span class="table-description">Order 9876</span>
      </td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Customer</Table.HeaderCell>
      <Table.HeaderCell align="end">Orders</Table.HeaderCell>
      <Table.HeaderCell>Last order</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.HeaderCell scope="row">
        Ada Lovelace
        <Table.Description>ada@example.com</Table.Description>
      </Table.HeaderCell>
      <Table.Cell numeric>12</Table.Cell>
      <Table.Cell>
        2 April 2026
        <Table.Description>Order 10432</Table.Description>
      </Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.HeaderCell scope="row">
        Grace Hopper
        <Table.Description>grace@example.com</Table.Description>
      </Table.HeaderCell>
      <Table.Cell numeric>3</Table.Cell>
      <Table.Cell>
        18 November 2025
        <Table.Description>Order 9876</Table.Description>
      </Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### List in a cell

`table-list` (React `Table.List`) is a `<ul>` with one item per line. An item may lead with an [`indicator-dot`](indicator.md) when the words beside it state the same fact; a wrapped line of that item starts under its words. `table-list-indent` (React `indent`) puts the items without a dot on the same indent.

**Example**

```html
<table class="table table-fixed">
  <colgroup>
    <col style="width: 9rem" />
    <col style="width: 11rem" />
    <col />
  </colgroup>
  <thead>
    <tr>
      <th>Product</th>
      <th>Stock</th>
      <th>Tags</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Desk lamp</th>
      <td>
        <ul class="table-list table-list-indent">
          <li>
            <span class="indicator-dot indicator-dot-success" aria-hidden="true"></span>Copenhagen:
            24
          </li>
          <li>
            <span class="indicator-dot indicator-dot-warning" aria-hidden="true"></span>Oslo: 3,
            more arriving on 14 May
          </li>
          <li>Stockholm: not stocked</li>
        </ul>
      </td>
      <td>
        <ul class="table-list">
          <li>Lighting</li>
          <li>Home office</li>
        </ul>
      </td>
    </tr>
    <tr>
      <th scope="row">Office chair</th>
      <td>
        <ul class="table-list">
          <li>
            <span class="indicator-dot indicator-dot-success" aria-hidden="true"></span>Copenhagen:
            8
          </li>
        </ul>
      </td>
      <td>
        <ul class="table-list">
          <li>Furniture</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table fixed>
  <colgroup>
    <col style={{ width: "9rem" }} />
    <col style={{ width: "11rem" }} />
    <col />
  </colgroup>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Product</Table.HeaderCell>
      <Table.HeaderCell>Stock</Table.HeaderCell>
      <Table.HeaderCell>Tags</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.HeaderCell scope="row">Desk lamp</Table.HeaderCell>
      <Table.Cell>
        <Table.List indent>
          <li>
            <StatusDot variant="success" />
            Copenhagen: 24
          </li>
          <li>
            <StatusDot variant="warning" />
            Oslo: 3, more arriving on 14 May
          </li>
          <li>Stockholm: not stocked</li>
        </Table.List>
      </Table.Cell>
      <Table.Cell>
        <Table.List>
          <li>Lighting</li>
          <li>Home office</li>
        </Table.List>
      </Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.HeaderCell scope="row">Office chair</Table.HeaderCell>
      <Table.Cell>
        <Table.List>
          <li>
            <StatusDot variant="success" />
            Copenhagen: 8
          </li>
        </Table.List>
      </Table.Cell>
      <Table.Cell>
        <Table.List>
          <li>Furniture</li>
        </Table.List>
      </Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Cell alignment

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Item</th>
      <th data-align="end">Qty</th>
      <th data-align="end">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Widget</td>
      <td class="table-cell-numeric">3</td>
      <td class="table-cell-numeric">$129.00</td>
    </tr>
    <tr>
      <td>Gadget</td>
      <td class="table-cell-numeric">12</td>
      <td class="table-cell-numeric">$1,344.50</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Item</Table.HeaderCell>
      <Table.HeaderCell align="end">Qty</Table.HeaderCell>
      <Table.HeaderCell align="end">Total</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Widget</Table.Cell>
      <Table.Cell numeric>3</Table.Cell>
      <Table.Cell numeric>$129.00</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Gadget</Table.Cell>
      <Table.Cell numeric>12</Table.Cell>
      <Table.Cell numeric>$1,344.50</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Status gutter

When the icon is the only carrier of status, give it `role="img"` and an `aria-label`, and label the header cell.

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th class="table-cell-gutter" aria-label="Status"></th>
      <th>Order</th>
      <th>Customer</th>
      <th data-align="end">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="table-cell-gutter">
        <i
          class="ti ti-circle-check"
          style="color: var(--color-success)"
          role="img"
          aria-label="Shipped"
        ></i>
      </td>
      <td>#1001</td>
      <td>Ada Lovelace</td>
      <td class="table-cell-numeric">$129.00</td>
    </tr>
    <tr>
      <td class="table-cell-gutter">
        <i class="ti ti-clock" role="img" aria-label="Processing"></i>
      </td>
      <td>#1002</td>
      <td>Grace Hopper</td>
      <td class="table-cell-numeric">$72.50</td>
    </tr>
    <tr>
      <td class="table-cell-gutter">
        <i
          class="ti ti-circle-x"
          style="color: var(--color-danger)"
          role="img"
          aria-label="Cancelled"
        ></i>
      </td>
      <td>#1003</td>
      <td>Alan Turing</td>
      <td class="table-cell-numeric">$310.00</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell gutter aria-label="Status" />
      <Table.HeaderCell>Order</Table.HeaderCell>
      <Table.HeaderCell>Customer</Table.HeaderCell>
      <Table.HeaderCell align="end">Total</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell gutter>
        <IconCircleCheck
          size={16}
          style={{ color: "var(--color-success)" }}
          role="img"
          aria-label="Shipped"
        />
      </Table.Cell>
      <Table.Cell>#1001</Table.Cell>
      <Table.Cell>Ada Lovelace</Table.Cell>
      <Table.Cell numeric>$129.00</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell gutter>
        <IconClock size={16} role="img" aria-label="Processing" />
      </Table.Cell>
      <Table.Cell>#1002</Table.Cell>
      <Table.Cell>Grace Hopper</Table.Cell>
      <Table.Cell numeric>$72.50</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell gutter>
        <IconCircleX
          size={16}
          style={{ color: "var(--color-danger)" }}
          role="img"
          aria-label="Cancelled"
        />
      </Table.Cell>
      <Table.Cell>#1003</Table.Cell>
      <Table.Cell>Alan Turing</Table.Cell>
      <Table.Cell numeric>$310.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Row selection

Put a [Checkbox](forms/checkboxes.md) in the first cell. Wire the select-all header checkbox yourself.

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th class="table-cell-gutter">
        <input type="checkbox" class="checkbox" aria-label="Select all" />
      </th>
      <th>Order</th>
      <th>Customer</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="table-cell-gutter">
        <input type="checkbox" class="checkbox" aria-label="Select #1001" />
      </td>
      <td>#1001</td>
      <td>Ada Lovelace</td>
    </tr>
    <tr>
      <td class="table-cell-gutter">
        <input type="checkbox" class="checkbox" aria-label="Select #1002" checked />
      </td>
      <td>#1002</td>
      <td>Grace Hopper</td>
    </tr>
    <tr>
      <td class="table-cell-gutter">
        <input type="checkbox" class="checkbox" aria-label="Select #1003" />
      </td>
      <td>#1003</td>
      <td>Alan Turing</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell gutter>
        <Checkbox aria-label="Select all" />
      </Table.HeaderCell>
      <Table.HeaderCell>Order</Table.HeaderCell>
      <Table.HeaderCell>Customer</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell gutter>
        <Checkbox aria-label="Select #1001" />
      </Table.Cell>
      <Table.Cell>#1001</Table.Cell>
      <Table.Cell>Ada Lovelace</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell gutter>
        <Checkbox aria-label="Select #1002" defaultChecked />
      </Table.Cell>
      <Table.Cell>#1002</Table.Cell>
      <Table.Cell>Grace Hopper</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell gutter>
        <Checkbox aria-label="Select #1003" />
      </Table.Cell>
      <Table.Cell>#1003</Table.Cell>
      <Table.Cell>Alan Turing</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

**Example**

```html
<table class="table">
  <tbody>
    <tr>
      <td>#1001</td>
      <td>Ada</td>
    </tr>
    <tr data-selected>
      <td>#1002</td>
      <td>Grace</td>
    </tr>
    <tr>
      <td>#1003</td>
      <td>Alan</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Body>
    <Table.Row>
      <Table.Cell>#1001</Table.Cell>
      <Table.Cell>Ada</Table.Cell>
    </Table.Row>
    <Table.Row selected>
      <Table.Cell>#1002</Table.Cell>
      <Table.Cell>Grace</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>#1003</Table.Cell>
      <Table.Cell>Alan</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Whole-row link

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Order</th>
      <th>Customer</th>
      <th data-align="end">Total</th>
      <th aria-label="Actions"></th>
    </tr>
  </thead>
  <tbody>
    <tr class="table-row-link">
      <th scope="row"><a href="#1001">#1001</a></th>
      <td>Ada Lovelace</td>
      <td class="table-cell-numeric">$129.00</td>
      <td class="table-cell-actions">
        <button type="button" class="btn btn-sm">Approve</button>
      </td>
    </tr>
    <tr class="table-row-link">
      <th scope="row"><a href="#1002">#1002</a></th>
      <td>Grace Hopper</td>
      <td class="table-cell-numeric">$72.50</td>
      <td class="table-cell-actions">
        <button type="button" class="btn btn-sm">Approve</button>
      </td>
    </tr>
    <tr class="table-row-link">
      <th scope="row"><a href="#1003">#1003</a></th>
      <td>Alan Turing</td>
      <td class="table-cell-numeric">$310.00</td>
      <td class="table-cell-actions">
        <button type="button" class="btn btn-sm">Approve</button>
      </td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Order</Table.HeaderCell>
      <Table.HeaderCell>Customer</Table.HeaderCell>
      <Table.HeaderCell align="end">Total</Table.HeaderCell>
      <Table.HeaderCell aria-label="Actions" />
    </Table.Row>
  </Table.Head>
  <Table.Body>
    {[
      ["#1001", "Ada Lovelace", "$129.00"],
      ["#1002", "Grace Hopper", "$72.50"],
      ["#1003", "Alan Turing", "$310.00"],
    ].map(([id, name, total]) => (
      <Table.Row key={id} asLink>
        <Table.HeaderCell scope="row">
          <a href={id}>{id}</a>
        </Table.HeaderCell>
        <Table.Cell>{name}</Table.Cell>
        <Table.Cell numeric>{total}</Table.Cell>
        <Table.Cell actions>
          <Button size="sm">Approve</Button>
        </Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table>
```

**Caution** — The row-filling hit area is a `::before` on the row's first `<a>` in document order, so a row-actions menu or other control with links goes after the row link. Buttons, form controls and later links in the row sit above it and stay clickable. Keyboard focus on that link rings the row. With `table-sticky-start`, put the link in a later column; the sticky cell stays outside the row's hit area, and a link in it covers only that cell.

The cell that names the row is its header, a `<th scope="row">`, and holds the link. A screen reader then announces that name with every other cell of the row.

### Row actions

One action on a row is a button in the actions cell, as above. Two or more go in a menu: text buttons side by side take the width the other columns need.

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Login</th>
      <th aria-label="Actions"></th>
    </tr>
  </thead>
  <tbody>
    <tr class="table-row-link">
      <th scope="row"><a href="#ada">Ada Lovelace</a></th>
      <td>ada@example.com</td>
      <td><span class="indicator-dot indicator-dot-warning" aria-hidden="true"></span>Invited</td>
      <td class="table-cell-actions">
        <div class="menu">
          <button
            type="button"
            class="menu-trigger btn btn-ghost btn-sm btn-square"
            aria-label="Actions for Ada Lovelace"
            popovertarget="row-menu-ada"
          >
            <i class="ti ti-dots-vertical" aria-hidden="true"></i>
          </button>
          <div class="menu-popup" id="row-menu-ada" popover>
            <button class="menu-item" type="button">
              <i class="ti ti-send" aria-hidden="true"></i>
              Send invitation again
            </button>
            <button class="menu-item" type="button">
              <i class="ti ti-eye" aria-hidden="true"></i>
              View as this user
            </button>
          </div>
        </div>
      </td>
    </tr>
    <tr class="table-row-link">
      <th scope="row"><a href="#grace">Grace Hopper</a></th>
      <td>grace@example.com</td>
      <td>
        <span class="indicator-dot indicator-dot-success" aria-hidden="true"></span>Can sign in
      </td>
      <td class="table-cell-actions">
        <div class="menu">
          <button
            type="button"
            class="menu-trigger btn btn-ghost btn-sm btn-square"
            aria-label="Actions for Grace Hopper"
            popovertarget="row-menu-grace"
          >
            <i class="ti ti-dots-vertical" aria-hidden="true"></i>
          </button>
          <div class="menu-popup" id="row-menu-grace" popover>
            <button class="menu-item" type="button">
              <i class="ti ti-eye" aria-hidden="true"></i>
              View as this user
            </button>
          </div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Name</Table.HeaderCell>
      <Table.HeaderCell>Email</Table.HeaderCell>
      <Table.HeaderCell>Login</Table.HeaderCell>
      <Table.HeaderCell aria-label="Actions" />
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row asLink>
      <Table.HeaderCell scope="row">
        <a href="#ada">Ada Lovelace</a>
      </Table.HeaderCell>
      <Table.Cell>ada@example.com</Table.Cell>
      <Table.Cell>
        <StatusDot variant="warning" />
        Invited
      </Table.Cell>
      <Table.Cell actions>
        <Menu>
          <Menu.Trigger
            variant="ghost"
            size="sm"
            icon={IconDotsVertical}
            aria-label="Actions for Ada Lovelace"
          />
          <Menu.Popup>
            <Menu.Item icon={IconSend}>Send invitation again</Menu.Item>
            <Menu.Item icon={IconEye}>View as this user</Menu.Item>
          </Menu.Popup>
        </Menu>
      </Table.Cell>
    </Table.Row>
    <Table.Row asLink>
      <Table.HeaderCell scope="row">
        <a href="#grace">Grace Hopper</a>
      </Table.HeaderCell>
      <Table.Cell>grace@example.com</Table.Cell>
      <Table.Cell>
        <StatusDot variant="success" />
        Can sign in
      </Table.Cell>
      <Table.Cell actions>
        <Menu>
          <Menu.Trigger
            variant="ghost"
            size="sm"
            icon={IconDotsVertical}
            aria-label="Actions for Grace Hopper"
          />
          <Menu.Popup>
            <Menu.Item icon={IconEye}>View as this user</Menu.Item>
          </Menu.Popup>
        </Menu>
      </Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

Name the trigger after its row (`Actions for Ada Lovelace`), since a screen reader meets every trigger out of its row. A row with nothing to do gets no trigger. In vanilla, an item that changes something is a `<button>` that submits a form through its `form` attribute, so the form can sit outside the popup; see [Menus](menus.md).

### Footer row

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Item</th>
      <th data-align="end">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Widget</td>
      <td class="table-cell-numeric">$129.00</td>
    </tr>
    <tr>
      <td>Gadget</td>
      <td class="table-cell-numeric">$72.50</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Total</td>
      <td class="table-cell-numeric">$201.50</td>
    </tr>
  </tfoot>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Item</Table.HeaderCell>
      <Table.HeaderCell align="end">Total</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Widget</Table.Cell>
      <Table.Cell numeric>$129.00</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Gadget</Table.Cell>
      <Table.Cell numeric>$72.50</Table.Cell>
    </Table.Row>
  </Table.Body>
  <Table.Foot>
    <Table.Row>
      <Table.Cell>Total</Table.Cell>
      <Table.Cell numeric>$201.50</Table.Cell>
    </Table.Row>
  </Table.Foot>
</Table>
```

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Item</th>
      <th data-align="end">Amount</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Widget</td>
      <td class="table-cell-numeric">$129.00</td>
    </tr>
    <tr>
      <td>Gadget</td>
      <td class="table-cell-numeric">$72.50</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Subtotal</td>
      <td class="table-cell-numeric">$201.50</td>
    </tr>
    <tr>
      <td>Tax</td>
      <td class="table-cell-numeric">$20.15</td>
    </tr>
    <tr>
      <td>
        Total
        <span class="badge badge-success badge-soft">
          <i class="ti ti-trending-up" aria-hidden="true"></i>
          +12%
        </span>
      </td>
      <td class="table-cell-numeric">$221.65</td>
    </tr>
  </tfoot>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Item</Table.HeaderCell>
      <Table.HeaderCell align="end">Amount</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Widget</Table.Cell>
      <Table.Cell numeric>$129.00</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Gadget</Table.Cell>
      <Table.Cell numeric>$72.50</Table.Cell>
    </Table.Row>
  </Table.Body>
  <Table.Foot>
    <Table.Row>
      <Table.Cell>Subtotal</Table.Cell>
      <Table.Cell numeric>$201.50</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Tax</Table.Cell>
      <Table.Cell numeric>$20.15</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>
        Total{" "}
        <Badge variant="success" soft icon={IconTrendingUp}>
          +12%
        </Badge>
      </Table.Cell>
      <Table.Cell numeric>$221.65</Table.Cell>
    </Table.Row>
  </Table.Foot>
</Table>
```

### Empty state

**Example**

```html
<table class="table">
  <thead>
    <tr>
      <th>Order</th>
      <th>Customer</th>
      <th data-align="end">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="table-empty" colspan="3">No orders match your filters.</td>
    </tr>
  </tbody>
</table>
```

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Order</Table.HeaderCell>
      <Table.HeaderCell>Customer</Table.HeaderCell>
      <Table.HeaderCell align="end">Total</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Empty colSpan={3}>No orders match your filters.</Table.Empty>
  </Table.Body>
</Table>
```

**Caution** — A table never owns a scroll region. `sticky`, `stickyStart`, and horizontal overflow on narrow viewports all need a scrolling ancestor. Wrap the table in `table-scroll` (React `Table.Scroll`) and give it a `max-height` for `sticky`. Make the wrapper a named `<section>` with `tabindex="0"` so it scrolls by keyboard; `Table.Scroll` renders the `<section>` and `tabIndex` and requires `aria-label` or `aria-labelledby`:

```html
<section class="table-scroll" tabindex="0" aria-label="Orders" style="max-height: 240px">
  <table class="table table-sticky">
    …
  </table>
</section>
```

## Reference

### React

| Part                | Renders                 | Class                                                |
| ------------------- | ----------------------- | ---------------------------------------------------- |
| `Table`             | `<table>`               | `table`                                              |
| `Table.Head`        | `<thead>`               | —                                                    |
| `Table.Body`        | `<tbody>`               | —                                                    |
| `Table.Foot`        | `<tfoot>`               | —                                                    |
| `Table.Row`         | `<tr>`                  | `table-row-link` when `asLink`                       |
| `Table.HeaderCell`  | `<th scope="col">`      | `table-header-cell`; `table-cell` when `scope="row"` |
| `Table.Cell`        | `<td>`                  | `table-cell`                                         |
| `Table.Empty`       | its own `<tr>` + `<td>` | `table-empty`                                        |
| `Table.Description` | `<span>`                | `table-description`                                  |
| `Table.List`        | `<ul>`                  | `table-list`; `table-list-indent` when `indent`      |
| `Table.Scroll`      | `<section>`             | `table-scroll`                                       |

| Part                             | Prop          | Type                                    | Default     |
| -------------------------------- | ------------- | --------------------------------------- | ----------- |
| `Table`                          | `striped`     | `boolean`                               | `false`     |
| `Table`                          | `bordered`    | `boolean`                               | `false`     |
| `Table`                          | `density`     | `"compact" \| "default" \| "relaxed"`   | `"default"` |
| `Table`                          | `sticky`      | `boolean`                               | `false`     |
| `Table`                          | `stickyStart` | `boolean`                               | `false`     |
| `Table`                          | `matrix`      | `boolean`                               | `false`     |
| `Table`                          | `pinCol`      | `boolean`                               | `false`     |
| `Table`                          | `nowrap`      | `boolean`                               | `false`     |
| `Table`                          | `fixed`       | `boolean`                               | `false`     |
| `Table.List`                     | `indent`      | `boolean`                               | `false`     |
| `Table.Row`                      | `selected`    | `boolean`                               | `false`     |
| `Table.Row`                      | `asLink`      | `boolean`                               | `false`     |
| `Table.Cell`, `Table.HeaderCell` | `align`       | `"start" \| "center" \| "end"`          | `"start"`   |
| `Table.Cell`, `Table.HeaderCell` | `gutter`      | `boolean`                               | `false`     |
| `Table.Cell`                     | `numeric`     | `boolean`                               | `false`     |
| `Table.Cell`                     | `actions`     | `boolean`                               | `false`     |
| `Table.HeaderCell`               | `sort`        | `"ascending" \| "descending" \| "none"` | —           |
| `Table.HeaderCell`               | `onSort`      | `MouseEventHandler<HTMLButtonElement>`  | —           |

`sticky` and `stickyStart` need a scrolling ancestor such as `Table.Scroll`, a `<section>` with `tabIndex={0}` that requires `aria-label` or `aria-labelledby`. `sort` wraps the header's children in a `table-sort` button that calls `onSort`; any value but `"none"` also sets `aria-sort`. `selected` sets `[data-selected]` for checkbox-less selection; `asLink` styles the row but you still supply the `<a>`. `fixed` takes the column widths from `<col>` elements you put in the table; set `--table-min-width` in your stylesheet to change its floor in a `Table.Scroll`. `pinCol` is the deprecated name of `stickyStart`. `align="start"` and `density="default"` emit nothing. Set `gutter` on the header cell too so the column lines up, and `Table.Empty` takes a `colSpan` — set it to the column count.

Plus each element's native attributes. `Table` takes no `classNames` — every part accepts `className`. `Table.Empty` renders its own `<tr>`, so drop it straight into `Table.Body`.

### Vanilla

| Class / var          | Effect                                                                                                                                                                |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `table`              | Full width, `text-sm`, collapsed borders; cells get `0.75rem`/`0.375rem` padding and a bottom divider (~32px rows)                                                    |
| `table-striped`      | Tints even `<tbody>` rows                                                                                                                                             |
| `table-bordered`     | Border around the table and between columns                                                                                                                           |
| `table-compact`      | `0.5rem`/`0.25rem` padding, `text-xs`                                                                                                                                 |
| `table-relaxed`      | `1rem`/`0.75rem` padding                                                                                                                                              |
| `table-sticky`       | Pins `<thead>` cells to the top of the scroll region; body and footer rows scroll into view below them                                                                |
| `table-sticky-start` | Keeps the first cell of every row in view against horizontal scroll, on the row's background, with a hairline on its edge and a shadow once a column scrolls under it |
| `table-pin-col`      | Deprecated name of `table-sticky-start`                                                                                                                               |
| `table-matrix`       | Header cells align to the bottom and wrap between words, never inside one                                                                                             |
| `table-nowrap`       | Keeps every cell on one line, so a table too wide for its `table-scroll` overflows instead of narrowing its text                                                      |
| `table-fixed`        | `table-layout: fixed`: columns take their `<col>` widths whatever the rows hold, and text wraps inside them; headers wrap too                                         |
| `--table-min-width`  | Floor of a `table-fixed` in a `table-scroll`, which scrolls below it. Default `40rem`                                                                                 |
| `table-description`  | Muted second line in a cell, under its main value; normal weight in a row header                                                                                      |
| `table-list`         | Unstyled `<ul>` in a cell, one `<li>` per line; an item may lead with an `indicator-dot`, which hangs so a wrapped line starts under the words                        |
| `table-list-indent`  | On a `table-list`: items without a leading dot start under the words of those with one                                                                                |
| `table-header-cell`  | Header styling for a cell outside `<thead>`                                                                                                                           |
| `table-cell`         | Cell styling for markup that isn't a real `<td>`                                                                                                                      |
| `table-cell-numeric` | Right-aligns, uses tabular figures and doesn't wrap                                                                                                                   |
| `table-cell-gutter`  | `1.5rem` centered status column with muted text — colour the icon yourself when status carries meaning                                                                |
| `table-cell-actions` | Trailing row-actions column: shrinks to its controls, right-aligned, no block padding; in `table-fixed`, padding that centres a `btn-sm` on the first line            |
| `table-empty`        | Centered muted message cell; set `colspan` to the column count                                                                                                        |
| `table-row-link`     | Row-filling hit area taken from the row's first `<a>`, which is set in medium weight                                                                                  |
| `table-sort`         | Text button for a sortable header; its indicator follows the cell's `aria-sort`                                                                                       |
| `table-scroll`       | Scroll region for wide tables, with a shadow on each inline edge that has more to scroll to; the scrolling ancestor `table-sticky` and `table-sticky-start` need      |
| `--surface-current`  | Fill painted under the sticky first column and sticky header; containers such as `card` set it. Defaults to `--color-surface`                                         |

Modifiers compose — `striped` with `sticky` with `relaxed` is fine.

A `table` that is a direct child of a `card` (in React, a `Card.Container`), or of a `table-scroll` there, pads its first and last cells to the card's `1rem` inset, `0.75rem` under `card-compact`, so the columns line up with the card title.

Plain `<th>` and `<td>` need no class: descendant selectors style them, and `<tfoot>` rows are semibold with a strong top divider on the first automatically. `[data-align="end"]` or `[data-align="center"]` on a cell aligns it; start is the default. The row tint responds to `input[type="checkbox"]:checked`, `.checkbox[data-checked]`, `[data-selected]` on the `<tr>`, or a link with `aria-current` in the row; a switch in the row doesn't tint it. A `<th scope="row">` in `<tbody>` styles as a body cell in medium weight.

Striping, hover and selection are scoped to `<tbody>`, and `table-sticky-start` holds `:first-child` — so the sticky column must literally be first, and a loose `<tr>` outside `<tbody>` won't stripe.
