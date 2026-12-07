# Change history

> Show who changed which values of a record, and when.

## Contents

- [Examples](#examples)
  - [Changed values](#changed-values)
  - [Beside a form](#beside-a-form)
- [Built from](#built-from)

## Examples

### Changed values

**Example**

```html
<ol class="timeline">
  <li class="timeline-item">
    <span class="timeline-indicator"><span class="timeline-dot"></span></span>
    <div class="timeline-content">
      <div class="timeline-title">Changed by Stine Thomsen</div>
      <div class="timeline-time">6 Dec 2026, 19:36</div>
      <div class="timeline-description">
        <div>
          Status:
          <del><span class="sr-only">from </span>Awaiting approval</del>
          <span aria-hidden="true">→</span>
          <ins class="font-medium text-text no-underline"
            ><span class="sr-only">to </span>Active</ins
          >
        </div>
        <div>
          Postcodes:
          <del><span class="sr-only">from </span>0150-0299</del>
          <span aria-hidden="true">→</span>
          <ins class="font-medium text-text no-underline"
            ><span class="sr-only">to </span>0150-0299, 1601</ins
          >
        </div>
      </div>
    </div>
  </li>
  <li class="timeline-item">
    <span class="timeline-indicator"><span class="timeline-dot"></span></span>
    <div class="timeline-content">
      <div class="timeline-title">Changed by Paula Berg</div>
      <div class="timeline-time">2 Dec 2026, 09:12</div>
      <div class="timeline-description">
        <div>
          Hourly rate, Sweden:
          <span><span class="sr-only">from </span>–</span>
          <span aria-hidden="true">→</span>
          <ins class="font-medium text-text no-underline"
            ><span class="sr-only">to </span>1,300.00 SEK</ins
          >
        </div>
      </div>
    </div>
  </li>
  <li class="timeline-item">
    <span class="timeline-indicator"><span class="timeline-dot"></span></span>
    <div class="timeline-content">
      <div class="timeline-title">Created by Stine Thomsen</div>
      <div class="timeline-time">30 Nov 2026, 14:05</div>
      <div class="timeline-description">
        <div>Status: <span class="font-medium text-text">Awaiting approval</span></div>
        <div>Postcodes: <span class="font-medium text-text">0150-0299</span></div>
      </div>
    </div>
  </li>
</ol>
```

```tsx
<Timeline>
  <Timeline.Item
    title="Changed by Stine Thomsen"
    time="6 Dec 2026, 19:36"
    description={
      <>
        <div>
          Status:{" "}
          <del>
            <span className="sr-only">from </span>Awaiting approval
          </del>{" "}
          <span aria-hidden="true">→</span>{" "}
          <ins className="font-medium text-text no-underline">
            <span className="sr-only">to </span>Active
          </ins>
        </div>
        <div>
          Postcodes:{" "}
          <del>
            <span className="sr-only">from </span>0150-0299
          </del>{" "}
          <span aria-hidden="true">→</span>{" "}
          <ins className="font-medium text-text no-underline">
            <span className="sr-only">to </span>0150-0299, 1601
          </ins>
        </div>
      </>
    }
  />
  <Timeline.Item
    title="Changed by Paula Berg"
    time="2 Dec 2026, 09:12"
    description={
      <div>
        Hourly rate, Sweden:{" "}
        <span>
          <span className="sr-only">from </span>–
        </span>{" "}
        <span aria-hidden="true">→</span>{" "}
        <ins className="font-medium text-text no-underline">
          <span className="sr-only">to </span>1,300.00 SEK
        </ins>
      </div>
    }
  />
  <Timeline.Item
    title="Created by Stine Thomsen"
    time="30 Nov 2026, 14:05"
    description={
      <>
        <div>
          Status: <span className="font-medium text-text">Awaiting approval</span>
        </div>
        <div>
          Postcodes: <span className="font-medium text-text">0150-0299</span>
        </div>
      </>
    }
  />
</Timeline>
```

One entry per save, newest first, with one line per changed value. The old value is a `<del>` and the new one an `<ins>`, set in the text colour so it stands out from the muted line. Screen readers do not reliably announce either element and the arrow is hidden from them, so each value carries a `sr-only` "from" or "to". A value that was empty is a dash with no `<del>`. The first entry lists the values the record started with.

Word a line with the field's label and the value as the form shows it: the option's label for a choice, the formatted number with its unit for an amount.

### Beside a form

On a [form page](form-page.md) the history goes below the form, and beside it where the page is wide enough for both:

```html
<div class="flex w-full flex-col gap-8 xl:flex-row xl:items-start xl:gap-x-12">
  <form class="flex w-full max-w-xl shrink-0 flex-col gap-6">…</form>
  <section class="flex w-full min-w-0 max-w-xl flex-col gap-3 xl:max-w-md">
    <h2>History</h2>
    <ol class="timeline">
      …
    </ol>
  </section>
</div>
```

## Built from

[Timeline](../components/timeline.md), with `sr-only` and the type utilities from the [utilities bundle](../getting-started/vanilla.md#utilities-optional).
