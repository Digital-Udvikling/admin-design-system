# List page

> A page that lists records, sized for real data.

## Contents

- [Examples](#examples)
  - [Records with a status, a link and actions](#records-with-a-status-a-link-and-actions)
- [The choices in it](#the-choices-in-it)
- [Built from](#built-from)

## Examples

### Records with a status, a link and actions

The rows hold what real rows hold: a long name, a long company, eight columns. Check a list at that size and on a phone before it ships; three short rows hide every problem below.

**Example**

```html
<div class="flex w-full flex-col gap-6">
  <header class="flex w-full flex-wrap items-start justify-between gap-3">
    <div class="flex flex-col gap-2">
      <h1>Installers</h1>
      <p class="text-text-muted">Everyone who can be booked for a job, across all partners.</p>
    </div>
    <a class="btn btn-primary btn-sm" href="#">
      <i class="ti ti-plus" aria-hidden="true"></i>
      New installer
    </a>
  </header>
  <form class="flex flex-wrap items-end gap-2" method="get">
    <div class="field">
      <label class="field-label" for="list-page-q">Search</label>
      <input id="list-page-q" class="input" type="search" name="q" placeholder="Name or email" />
    </div>
    <button class="btn" type="submit">Search</button>
  </form>
  <section class="table-scroll" tabindex="0" aria-label="Installers">
    <table class="table table-nowrap">
      <thead>
        <tr>
          <th>Name</th>
          <th>Partner</th>
          <th>Status</th>
          <th>Skills</th>
          <th data-align="end">Postcodes</th>
          <th>Login</th>
          <th>Joined</th>
          <th aria-label="Actions"></th>
        </tr>
      </thead>
      <tbody>
        <tr class="table-row-link">
          <th scope="row"><a href="#annelise">Annelise Hansen-Christoffersen</a></th>
          <td>
            <a class="link" href="#nordic">Nordic Fittings &amp; Heat Pump Installations AB</a>
          </td>
          <td><span class="badge badge-warning badge-soft">Awaiting approval</span></td>
          <td class="min-w-32 whitespace-normal">Heat pumps, gas fittings, mixer taps</td>
          <td class="table-cell-numeric">151</td>
          <td>
            <span class="indicator-dot indicator-dot-warning" aria-hidden="true"></span>Invited
          </td>
          <td>2 April 2026</td>
          <td class="table-cell-actions">
            <div class="menu">
              <button
                type="button"
                class="menu-trigger btn btn-ghost btn-sm btn-square"
                aria-label="Actions for Annelise Hansen-Christoffersen"
                popovertarget="list-page-menu-annelise"
              >
                <i class="ti ti-dots-vertical" aria-hidden="true"></i>
              </button>
              <div class="menu-popup" id="list-page-menu-annelise" popover>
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
          <td><a class="link" href="#fjord">Fjord Pipes AS</a></td>
          <td><span class="badge badge-success badge-soft">Active</span></td>
          <td class="min-w-32 whitespace-normal">Mixer taps</td>
          <td class="table-cell-numeric">98</td>
          <td>
            <span class="indicator-dot indicator-dot-success" aria-hidden="true"></span>Can sign in
          </td>
          <td>18 November 2025</td>
          <td class="table-cell-actions">
            <div class="menu">
              <button
                type="button"
                class="menu-trigger btn btn-ghost btn-sm btn-square"
                aria-label="Actions for Grace Hopper"
                popovertarget="list-page-menu-grace"
              >
                <i class="ti ti-dots-vertical" aria-hidden="true"></i>
              </button>
              <div class="menu-popup" id="list-page-menu-grace" popover>
                <button class="menu-item" type="button">
                  <i class="ti ti-eye" aria-hidden="true"></i>
                  View as this user
                </button>
              </div>
            </div>
          </td>
        </tr>
        <tr class="table-row-link">
          <th scope="row"><a href="#alan">Alan Turing</a></th>
          <td><a class="link" href="#fjord">Fjord Pipes AS</a></td>
          <td><span class="badge badge-danger badge-soft">Suspended</span></td>
          <td class="min-w-32 whitespace-normal">–</td>
          <td class="table-cell-numeric">0</td>
          <td><span class="indicator-dot" aria-hidden="true"></span>Deactivated</td>
          <td>3 March 2025</td>
          <td class="table-cell-actions"></td>
        </tr>
      </tbody>
    </table>
  </section>
</div>
```

```tsx
<div className="flex w-full flex-col gap-6">
  <header className="flex w-full flex-wrap items-start justify-between gap-3">
    <div className="flex flex-col gap-2">
      <h1>Installers</h1>
      <p className="text-text-muted">Everyone who can be booked for a job, across all partners.</p>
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
  </header>
  <form className="flex flex-wrap items-end gap-2" method="get">
    <Field name="q" label="Search">
      <Input type="search" placeholder="Name or email" />
    </Field>
    <Button type="submit">Search</Button>
  </form>
  <Table.Scroll aria-label="Installers">
    <Table nowrap>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Name</Table.HeaderCell>
          <Table.HeaderCell>Partner</Table.HeaderCell>
          <Table.HeaderCell>Status</Table.HeaderCell>
          <Table.HeaderCell>Skills</Table.HeaderCell>
          <Table.HeaderCell align="end">Postcodes</Table.HeaderCell>
          <Table.HeaderCell>Login</Table.HeaderCell>
          <Table.HeaderCell>Joined</Table.HeaderCell>
          <Table.HeaderCell aria-label="Actions" />
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row asLink>
          <Table.HeaderCell scope="row">
            <a href="#annelise">Annelise Hansen-Christoffersen</a>
          </Table.HeaderCell>
          <Table.Cell>
            <Link href="#nordic">Nordic Fittings &amp; Heat Pump Installations AB</Link>
          </Table.Cell>
          <Table.Cell>
            <Badge variant="warning" soft>
              Awaiting approval
            </Badge>
          </Table.Cell>
          <Table.Cell className="min-w-32 whitespace-normal">
            Heat pumps, gas fittings, mixer taps
          </Table.Cell>
          <Table.Cell numeric>151</Table.Cell>
          <Table.Cell>
            <StatusDot variant="warning" />
            Invited
          </Table.Cell>
          <Table.Cell>2 April 2026</Table.Cell>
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
            <Link href="#fjord">Fjord Pipes AS</Link>
          </Table.Cell>
          <Table.Cell>
            <Badge variant="success" soft>
              Active
            </Badge>
          </Table.Cell>
          <Table.Cell className="min-w-32 whitespace-normal">Mixer taps</Table.Cell>
          <Table.Cell numeric>98</Table.Cell>
          <Table.Cell>
            <StatusDot variant="success" />
            Can sign in
          </Table.Cell>
          <Table.Cell>18 November 2025</Table.Cell>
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
        <Table.Row asLink>
          <Table.HeaderCell scope="row">
            <a href="#alan">Alan Turing</a>
          </Table.HeaderCell>
          <Table.Cell>
            <Link href="#fjord">Fjord Pipes AS</Link>
          </Table.Cell>
          <Table.Cell>
            <Badge variant="danger" soft>
              Suspended
            </Badge>
          </Table.Cell>
          <Table.Cell className="min-w-32 whitespace-normal">–</Table.Cell>
          <Table.Cell numeric>0</Table.Cell>
          <Table.Cell>
            <StatusDot />
            Deactivated
          </Table.Cell>
          <Table.Cell>3 March 2025</Table.Cell>
          <Table.Cell actions />
        </Table.Row>
      </Table.Body>
    </Table>
  </Table.Scroll>
</div>
```

## The choices in it

The table sits in a `table-scroll` and takes `table-nowrap`. It is wider than a phone and wider than many laptops' content area, and without `table-nowrap` it would narrow its text columns to one word per line before it scrolled.

One column is let off: the skills, a list of free length, wrap again with `whitespace-normal` above a `min-w-32` floor. With every cell on one line the table can end up a little wider than a laptop's content area, which scrolls the row menus out of view. Giving the one column of running text room to wrap keeps the table inside the page for as long as it can be.

The name is the row's header, a `<th scope="row">`, and its link fills the row. A second link in the row, here the partner, takes `link`, so it reads as a link and stays clickable above the row's own.

A row has two kinds of status. The one the list is about is a [badge](../components/badges.md); the other is a [status dot](../components/indicator.md) with words of its own. Two badge columns that can both say "Active" read as one fact stated twice.

Actions that are rare go in a row menu, named after its row. A row with nothing to do has an empty actions cell. One frequent action would be a button in that cell instead.

A cell with no value shows a dash, and a list with no rows shows the [empty table state](../patterns/states.md#empty-table) with the header kept.

## Built from

[Page header](../patterns/page-header.md), [Field](../components/forms/fields.md), [Table](../components/tables.md), [Badge](../components/badges.md), [Indicator](../components/indicator.md), [Link](../components/links.md) and [Menu](../components/menus.md). A record's own page is the [record page](record-page.md); the page that edits it is the [form page](../patterns/form-page.md). For filters beyond a search field, see [Tables › Filter toolbar](../components/tables.md#filter-toolbar) and the [filter menu](../patterns/filter-menu.md).
