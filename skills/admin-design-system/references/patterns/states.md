# Empty, loading and error states

> Fill a panel or table while its data is missing.

## Contents

- [Examples](#examples)
  - [Empty panel](#empty-panel)
  - [Empty table](#empty-table)
  - [Empty page](#empty-page)
  - [Page not found](#page-not-found)
  - [Loading panel](#loading-panel)
  - [Loading table](#loading-table)
  - [Loading page](#loading-page)
  - [Loading value](#loading-value)
  - [Failed fetch](#failed-fetch)
- [Built from](#built-from)

## Examples

### Empty panel

**Example**

```html
<div class="card">
  <div class="card-body">
    <h3 class="card-title">Webhooks</h3>
    <p class="card-description">No webhooks yet. Add one to post order changes to your endpoint.</p>
    <div class="card-actions">
      <button class="btn btn-primary btn-sm" type="button">
        <i class="ti ti-plus" aria-hidden="true"></i>
        Add webhook
      </button>
    </div>
  </div>
</div>
```

```tsx
<Card
  title="Webhooks"
  description="No webhooks yet. Add one to post order changes to your endpoint."
  actions={
    <Button variant="primary" size="sm" icon={IconPlus}>
      Add webhook
    </Button>
  }
/>
```

### Empty table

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

### Empty page

For a page whose whole subject is empty, centre the message in the content area.

**Example**

```html
<div class="flex w-full flex-col items-center gap-2 py-12 text-center">
  <i class="ti ti-inbox text-2xl text-text-muted" aria-hidden="true"></i>
  <h2 class="text-base font-semibold">No purchase orders yet</h2>
  <p class="max-w-sm text-sm text-text-muted">
    Orders appear here once a buyer sends the first one to a supplier.
  </p>
  <button class="btn btn-primary btn-sm" type="button">
    <i class="ti ti-plus" aria-hidden="true"></i>
    New purchase order
  </button>
</div>
```

```tsx
<div className="flex w-full flex-col items-center gap-2 py-12 text-center">
  <IconInbox size="1em" className="text-2xl text-text-muted" aria-hidden />
  <h2 className="text-base font-semibold">No purchase orders yet</h2>
  <p className="max-w-sm text-sm text-text-muted">
    Orders appear here once a buyer sends the first one to a supplier.
  </p>
  <Button variant="primary" size="sm" icon={IconPlus}>
    New purchase order
  </Button>
</div>
```

### Page not found

For a signed-in user, show a missing page inside the app shell, so the navigation stays. Outside a login, use the [standalone error page](../modules/standalone-page.md#error-page).

**Example**

```html
<div class="flex w-full flex-col items-center gap-2 py-12 text-center">
  <i class="ti ti-file-unknown text-2xl text-text-muted" aria-hidden="true"></i>
  <h1 class="text-base font-semibold">Page not found</h1>
  <p class="max-w-sm text-sm text-text-muted">The page has moved, or the link is out of date.</p>
  <a class="btn btn-primary btn-sm" href="#">Back to the dashboard</a>
</div>
```

```tsx
<div className="flex w-full flex-col items-center gap-2 py-12 text-center">
  <IconFileUnknown size="1em" className="text-2xl text-text-muted" aria-hidden />
  <h1 className="text-base font-semibold">Page not found</h1>
  <p className="max-w-sm text-sm text-text-muted">
    The page has moved, or the link is out of date.
  </p>
  <Button variant="primary" size="sm" render={<a href="#" />} nativeButton={false}>
    Back to the dashboard
  </Button>
</div>
```

### Loading panel

**Example**

```html
<div class="card">
  <div class="card-body">
    <h3 class="card-title">Recent orders</h3>
    <output class="spinner" aria-label="Loading orders"></output>
  </div>
</div>
```

```tsx
<Card title="Recent orders">
  <Spinner aria-label="Loading orders" />
</Card>
```

### Loading table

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
      <td class="table-empty" colspan="3">
        <output class="spinner" aria-label="Loading orders"></output>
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
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Empty colSpan={3}>
      <Spinner aria-label="Loading orders" />
    </Table.Empty>
  </Table.Body>
</Table>
```

### Loading page

A route-level loading state, such as the body of a Next.js `loading.tsx`, keeps the page chrome and centres a spinner with visible text.

**Example**

```html
<div class="flex w-full items-center justify-center gap-2 py-12 text-sm text-text-muted">
  <output class="spinner" aria-label="Loading purchase orders"></output>
  Loading purchase orders…
</div>
```

```tsx
<div className="flex w-full items-center justify-center gap-2 py-12 text-sm text-text-muted">
  <Spinner aria-label="Loading purchase orders" />
  Loading purchase orders…
</div>
```

### Loading value

A value fetched separately from the rest of the record gets a small spinner in its place.

**Example**

```html
<section class="property-list">
  <dl class="property-list-items">
    <dt class="property-list-label">Item number</dt>
    <dd class="property-list-value">SUP-00123</dd>
    <dt class="property-list-label">Current price</dt>
    <dd class="property-list-value">
      <output class="spinner spinner-sm" aria-label="Loading current price"></output>
    </dd>
  </dl>
</section>
```

```tsx
<PropertyList>
  <PropertyList.Item label="Item number" value="SUP-00123" />
  <PropertyList.Item
    label="Current price"
    value={<Spinner size="sm" aria-label="Loading current price" />}
  />
</PropertyList>
```

### Failed fetch

**Example**

```html
<div class="card">
  <div class="card-body">
    <h3 class="card-title">Recent orders</h3>
    <div class="alert alert-danger" role="alert">
      <i class="ti ti-alert-octagon" aria-hidden="true"></i>
      <strong class="alert-title">Couldn't load orders</strong>
      <p class="alert-description">The server returned 503 Service Unavailable.</p>
      <div class="alert-action">
        <button class="btn btn-sm" type="button">
          <i class="ti ti-refresh" aria-hidden="true"></i>
          Retry
        </button>
      </div>
    </div>
  </div>
</div>
```

```tsx
<Card title="Recent orders">
  <Alert
    variant="danger"
    icon={IconAlertOctagon}
    title="Couldn't load orders"
    description="The server returned 503 Service Unavailable."
    action={
      <Button size="sm" icon={IconRefresh}>
        Retry
      </Button>
    }
  />
</Card>
```

## Built from

[Card](../components/cards.md), [Table](../components/tables.md), [PropertyList](../components/property-list.md), [Spinner](../components/spinners.md), [Alert](../components/alerts.md), [Button](../components/buttons.md) and the `flex` utilities from [Row](../components/row.md). Keep the panel title and table header in place across the states and swap only the body.
