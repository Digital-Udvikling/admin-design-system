# Record page

> A page for one record and the records that belong to it.

## Contents

- [Examples](#examples)
  - [A record with two lists](#a-record-with-two-lists)
- [The choices in it](#the-choices-in-it)
- [Built from](#built-from)

## Examples

### A record with two lists

**Example**

```html
<div class="flex w-full flex-col gap-6">
  <header class="flex w-full flex-col gap-3">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a class="breadcrumb-item" href="#">Partners</a></li>
        <li class="breadcrumb-separator" role="presentation" aria-hidden="true"></li>
        <li>
          <span class="breadcrumb-item" aria-current="page"
            >Nordic Fittings &amp; Heat Pump Installations AB</span
          >
        </li>
      </ol>
    </nav>
    <div class="flex flex-wrap items-start justify-between gap-3">
      <h1>Nordic Fittings &amp; Heat Pump Installations AB</h1>
      <a class="btn btn-sm" href="#">
        <i class="ti ti-pencil" aria-hidden="true"></i>
        Edit
      </a>
    </div>
  </header>
  <section class="property-list">
    <dl class="property-list-items">
      <dt class="property-list-label">Registration number</dt>
      <dd class="property-list-value">556036-0793</dd>
      <dt class="property-list-label">Address</dt>
      <dd class="property-list-value">Avenyn 14, 411 36 Göteborg</dd>
      <dt class="property-list-label">Country</dt>
      <dd class="property-list-value">Sweden</dd>
    </dl>
  </section>
  <section class="flex w-full flex-col gap-3">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2">
        <h2>Installers</h2>
        <span class="badge">2</span>
      </div>
      <a class="btn btn-primary btn-sm" href="#">
        <i class="ti ti-plus" aria-hidden="true"></i>
        New installer
      </a>
    </div>
    <section class="table-scroll" tabindex="0" aria-label="Installers">
      <table class="table table-nowrap">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Skills</th>
            <th data-align="end">Postcodes</th>
            <th>Login</th>
            <th aria-label="Actions"></th>
          </tr>
        </thead>
        <tbody>
          <tr class="table-row-link">
            <th scope="row"><a href="#annelise">Annelise Hansen-Christoffersen</a></th>
            <td><span class="badge badge-warning badge-soft">Awaiting approval</span></td>
            <td>Heat pumps, gas fittings, mixer taps</td>
            <td class="table-cell-numeric">151</td>
            <td>
              <span class="indicator-dot indicator-dot-warning" aria-hidden="true"></span>Invited
            </td>
            <td class="table-cell-actions">
              <div class="menu">
                <button
                  type="button"
                  class="menu-trigger btn btn-ghost btn-sm btn-square"
                  aria-label="Actions for Annelise Hansen-Christoffersen"
                  popovertarget="record-page-menu-annelise"
                >
                  <i class="ti ti-dots-vertical" aria-hidden="true"></i>
                </button>
                <div class="menu-popup" id="record-page-menu-annelise" popover>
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
            <td><span class="badge badge-success badge-soft">Active</span></td>
            <td>Mixer taps</td>
            <td class="table-cell-numeric">98</td>
            <td>
              <span class="indicator-dot indicator-dot-success" aria-hidden="true"></span>Can sign
              in
            </td>
            <td class="table-cell-actions">
              <div class="menu">
                <button
                  type="button"
                  class="menu-trigger btn btn-ghost btn-sm btn-square"
                  aria-label="Actions for Grace Hopper"
                  popovertarget="record-page-menu-grace"
                >
                  <i class="ti ti-dots-vertical" aria-hidden="true"></i>
                </button>
                <div class="menu-popup" id="record-page-menu-grace" popover>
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
    </section>
  </section>
  <section class="flex w-full flex-col gap-3">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="flex flex-col gap-2">
        <div class="flex items-center gap-2">
          <h2>Office logins</h2>
          <span class="badge">0</span>
        </div>
        <p class="text-text-muted">
          Accounts the partner's office staff sign in with. An installer has a login of its own.
        </p>
      </div>
      <a class="btn btn-primary btn-sm" href="#">
        <i class="ti ti-plus" aria-hidden="true"></i>
        New login
      </a>
    </div>
    <table class="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Login</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="table-empty" colspan="3">The partner has no office logins yet.</td>
        </tr>
      </tbody>
    </table>
  </section>
</div>
```

```tsx
<div className="flex w-full flex-col gap-6">
  <header className="flex w-full flex-col gap-3">
    <Breadcrumbs>
      <Breadcrumbs.Item href="#">Partners</Breadcrumbs.Item>
      <Breadcrumbs.Item current>Nordic Fittings &amp; Heat Pump Installations AB</Breadcrumbs.Item>
    </Breadcrumbs>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <h1>Nordic Fittings &amp; Heat Pump Installations AB</h1>
      <Button size="sm" icon={IconPencil} render={<a href="#" />} nativeButton={false}>
        Edit
      </Button>
    </div>
  </header>
  <PropertyList>
    <PropertyList.Item label="Registration number" value="556036-0793" />
    <PropertyList.Item label="Address" value="Avenyn 14, 411 36 Göteborg" />
    <PropertyList.Item label="Country" value="Sweden" />
  </PropertyList>
  <section className="flex w-full flex-col gap-3">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <h2>Installers</h2>
        <Badge>2</Badge>
      </div>
      <Button
        variant="primary"
        size="sm"
        icon={IconPlus}
        render={<a href="#" />}
        nativeButton={false}
      >
        New installer
      </Button>
    </div>
    <Table.Scroll aria-label="Installers">
      <Table nowrap>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Name</Table.HeaderCell>
            <Table.HeaderCell>Status</Table.HeaderCell>
            <Table.HeaderCell>Skills</Table.HeaderCell>
            <Table.HeaderCell align="end">Postcodes</Table.HeaderCell>
            <Table.HeaderCell>Login</Table.HeaderCell>
            <Table.HeaderCell aria-label="Actions" />
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row asLink>
            <Table.HeaderCell scope="row">
              <a href="#annelise">Annelise Hansen-Christoffersen</a>
            </Table.HeaderCell>
            <Table.Cell>
              <Badge variant="warning" soft>
                Awaiting approval
              </Badge>
            </Table.Cell>
            <Table.Cell>Heat pumps, gas fittings, mixer taps</Table.Cell>
            <Table.Cell numeric>151</Table.Cell>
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
                  aria-label="Actions for Annelise Hansen-Christoffersen"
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
            <Table.Cell>
              <Badge variant="success" soft>
                Active
              </Badge>
            </Table.Cell>
            <Table.Cell>Mixer taps</Table.Cell>
            <Table.Cell numeric>98</Table.Cell>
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
    </Table.Scroll>
  </section>
  <section className="flex w-full flex-col gap-3">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h2>Office logins</h2>
          <Badge>0</Badge>
        </div>
        <p className="text-text-muted">
          Accounts the partner's office staff sign in with. An installer has a login of its own.
        </p>
      </div>
      <Button
        variant="primary"
        size="sm"
        icon={IconPlus}
        render={<a href="#" />}
        nativeButton={false}
      >
        New login
      </Button>
    </div>
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Name</Table.HeaderCell>
          <Table.HeaderCell>Email</Table.HeaderCell>
          <Table.HeaderCell>Login</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Empty colSpan={3}>The partner has no office logins yet.</Table.Empty>
      </Table.Body>
    </Table>
  </section>
</div>
```

## The choices in it

The page title is the record's name, and the breadcrumbs lead back to the list it came from. The one action on the record itself, editing it, is a plain button beside the title: the primary button belongs to what the page is used for most, adding to its first list.

Facts about the record are a [property list](../components/property-list.md), not a card of sentences and not a disabled form.

Each list of records that belong to it is a section with its own [header](../patterns/section-header.md): the count, the action that adds to it and, where two lists could be confused, one line that tells them apart. A list with nothing in it keeps its header and columns and says so in a row.

The tables follow the [list page](list-page.md): the name is the row header and the row's link, the status the list is about is a badge and the other a dot, and rare actions are in a row menu.

A record whose changes are logged shows its [change history](../patterns/change-history.md) on the page that edits it.

## Built from

[Page header](../patterns/page-header.md), [Section header](../patterns/section-header.md), [Property list](../components/property-list.md), [Table](../components/tables.md), [Badge](../components/badges.md), [Indicator](../components/indicator.md) and [Menu](../components/menus.md), with the [empty table state](../patterns/states.md#empty-table).
