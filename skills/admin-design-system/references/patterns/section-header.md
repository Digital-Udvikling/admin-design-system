# Section header

> Title a list or table with a count and actions.

## Contents

- [Examples](#examples)
  - [Above a table](#above-a-table)
  - [With a description](#with-a-description)
  - [Above a list](#above-a-list)
  - [Inside a card](#inside-a-card)
- [Built from](#built-from)

## Examples

### Above a table

**Example**

```html
<section class="flex w-full flex-col gap-3">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-2">
      <h2>Orders</h2>
      <span class="badge">128</span>
    </div>
    <div class="flex gap-2">
      <button class="btn btn-sm" type="button">
        <i class="ti ti-download" aria-hidden="true"></i>
        Export
      </button>
      <button class="btn btn-primary btn-sm" type="button">
        <i class="ti ti-plus" aria-hidden="true"></i>
        New order
      </button>
    </div>
  </div>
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
        <td>#1001</td>
        <td>Ada Lovelace</td>
        <td data-align="end">$129.00</td>
      </tr>
      <tr>
        <td>#1002</td>
        <td>Grace Hopper</td>
        <td data-align="end">$72.50</td>
      </tr>
    </tbody>
  </table>
</section>
```

```tsx
<section className="flex w-full flex-col gap-3">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-2">
      <h2>Orders</h2>
      <Badge>128</Badge>
    </div>
    <div className="flex gap-2">
      <Button size="sm" icon={IconDownload}>
        Export
      </Button>
      <Button variant="primary" size="sm" icon={IconPlus}>
        New order
      </Button>
    </div>
  </div>
  <Table>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Order</Table.HeaderCell>
        <Table.HeaderCell>Customer</Table.HeaderCell>
        <Table.HeaderCell align="end">Total</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>#1001</Table.Cell>
        <Table.Cell>Ada Lovelace</Table.Cell>
        <Table.Cell align="end">$129.00</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>#1002</Table.Cell>
        <Table.Cell>Grace Hopper</Table.Cell>
        <Table.Cell align="end">$72.50</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</section>
```

### With a description

**Example**

```html
<section class="flex w-full flex-col gap-3">
  <div class="flex flex-wrap items-start justify-between gap-3">
    <div class="flex flex-col gap-2">
      <div class="flex items-center gap-2">
        <h2>Portal logins</h2>
        <span class="badge">2</span>
      </div>
      <p class="text-text-muted">Accounts the supplier's office staff sign in with.</p>
    </div>
    <button class="btn btn-primary btn-sm" type="button">
      <i class="ti ti-plus" aria-hidden="true"></i>
      New login
    </button>
  </div>
  <table class="table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ada Lovelace</td>
        <td>ada@example.com</td>
      </tr>
      <tr>
        <td>Grace Hopper</td>
        <td>grace@example.com</td>
      </tr>
    </tbody>
  </table>
</section>
```

```tsx
<section className="flex w-full flex-col gap-3">
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <h2>Portal logins</h2>
        <Badge>2</Badge>
      </div>
      <p className="text-text-muted">Accounts the supplier's office staff sign in with.</p>
    </div>
    <Button variant="primary" size="sm" icon={IconPlus}>
      New login
    </Button>
  </div>
  <Table>
    <Table.Head>
      <Table.Row>
        <Table.HeaderCell>Name</Table.HeaderCell>
        <Table.HeaderCell>Email</Table.HeaderCell>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.Cell>Ada Lovelace</Table.Cell>
        <Table.Cell>ada@example.com</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.Cell>Grace Hopper</Table.Cell>
        <Table.Cell>grace@example.com</Table.Cell>
      </Table.Row>
    </Table.Body>
  </Table>
</section>
```

`items-start` keeps the action on the title's line, as in the [page header](page-header.md).

### Above a list

**Example**

```html
<section class="flex w-full flex-col gap-3">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-2">
      <h2>Team members</h2>
      <span class="badge">2</span>
    </div>
    <button class="btn btn-primary btn-sm" type="button">
      <i class="ti ti-plus" aria-hidden="true"></i>
      Invite
    </button>
  </div>
  <div class="item-group item-group-bordered">
    <div class="item">
      <div class="item-media"><span class="avatar avatar-sm" aria-hidden="true">AL</span></div>
      <div class="item-content">
        <div class="item-title">Ada Lovelace</div>
        <div class="item-description">Admin · ada@example.com</div>
      </div>
    </div>
    <div class="item">
      <div class="item-media"><span class="avatar avatar-sm" aria-hidden="true">GH</span></div>
      <div class="item-content">
        <div class="item-title">Grace Hopper</div>
        <div class="item-description">Editor · grace@example.com</div>
      </div>
    </div>
  </div>
</section>
```

```tsx
<section className="flex w-full flex-col gap-3">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-2">
      <h2>Team members</h2>
      <Badge>2</Badge>
    </div>
    <Button variant="primary" size="sm" icon={IconPlus}>
      Invite
    </Button>
  </div>
  <ItemGroup bordered>
    <Item
      media={<Avatar initials="AL" size="sm" aria-hidden />}
      title="Ada Lovelace"
      description="Admin · ada@example.com"
    />
    <Item
      media={<Avatar initials="GH" size="sm" aria-hidden />}
      title="Grace Hopper"
      description="Editor · grace@example.com"
    />
  </ItemGroup>
</section>
```

### Inside a card

**Example**

```html
<div class="card">
  <div class="card-body">
    <div class="card-header">
      <h3 class="card-title">
        Webhooks
        <span class="badge">2</span>
      </h3>
      <div class="card-toolbar">
        <button class="btn btn-sm" type="button">Add webhook</button>
      </div>
    </div>
    <div class="item-group item-group-bordered">
      <div class="item">
        <div class="item-content">
          <div class="item-title">https://erp.example.com/hooks/orders</div>
          <div class="item-description">order.created, order.paid</div>
        </div>
      </div>
      <div class="item">
        <div class="item-content">
          <div class="item-title">https://chat.example.com/hooks/ops</div>
          <div class="item-description">order.failed</div>
        </div>
      </div>
    </div>
  </div>
</div>
```

```tsx
<Card
  title={
    <>
      Webhooks <Badge>2</Badge>
    </>
  }
  toolbar={<Button size="sm">Add webhook</Button>}
>
  <ItemGroup bordered>
    <Item title="https://erp.example.com/hooks/orders" description="order.created, order.paid" />
    <Item title="https://chat.example.com/hooks/ops" description="order.failed" />
  </ItemGroup>
</Card>
```

## Built from

[Badge](../components/badges.md), [Button](../components/buttons.md), [Table](../components/tables.md), [List](../components/list.md) and [Card](../components/cards.md). Outside a card the header row uses [Row](../components/row.md) flex utilities, which vanilla pages load from the [utilities bundle](../getting-started/vanilla.md#utilities-optional). On a paginated list the badge shows the total count.
