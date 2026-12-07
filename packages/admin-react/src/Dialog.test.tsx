import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Dialog } from "./Dialog";

// happy-dom's HTMLDialogElement lacks the modal API; stub showModal/close so
// tests can observe `[open]` and the "close" event like a browser.
beforeEach(() => {
  vi.spyOn(HTMLDialogElement.prototype, "showModal").mockImplementation(
    function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    },
  );
  vi.spyOn(HTMLDialogElement.prototype, "close").mockImplementation(
    function (this: HTMLDialogElement) {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

function getDialog() {
  // happy-dom doesn't expose the `dialog` role unless `[open]` is set; query by tag.
  return document.querySelector("dialog") as HTMLDialogElement;
}

describe("Dialog", () => {
  it("renders the bare primitive via Dialog.Container", () => {
    render(
      <Dialog.Container open>
        <Dialog.Header>
          <Dialog.Title>Settings</Dialog.Title>
          <Dialog.CloseButton />
        </Dialog.Header>
        <Dialog.Body>Body content</Dialog.Body>
        <Dialog.Footer>Footer content</Dialog.Footer>
      </Dialog.Container>,
    );
    const el = getDialog();
    expect(el).toHaveAdminClass("dialog");
    expect(screen.getByRole("heading", { level: 2, name: "Settings" })).toHaveAdminClass(
      "dialog-title",
    );
    expect(screen.getByText("Body content")).toHaveAdminClass("dialog-body");
    expect(screen.getByText("Footer content")).toHaveAdminClass("dialog-footer");
  });

  it("renders title/description/actions shorthand props", () => {
    render(
      <Dialog
        open
        title="Delete project?"
        description="This cannot be undone."
        actions={<button type="button">Delete</button>}
      >
        Body
      </Dialog>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Delete project?" })).toHaveAdminClass(
      "dialog-title",
    );
    expect(screen.getByText("This cannot be undone.")).toHaveAdminClass("dialog-description");
    expect(screen.getByText("Body")).toHaveAdminClass("dialog-body");
    expect(screen.getByRole("button", { name: "Delete" }).parentElement).toHaveAdminClass(
      "dialog-footer",
    );
  });

  it("forwards classNames to slots", () => {
    render(
      <Dialog open title="Settings" description="Desc" classNames={{ description: "x-custom" }}>
        Body
      </Dialog>,
    );
    expect(screen.getByText("Desc")).toHaveClass("x-custom");
  });

  it("empty shorthand slots render nothing", () => {
    render(
      <Dialog open dismissible={false} icon={null} title="" description={null} actions={false}>
        {false}
      </Dialog>,
    );
    expect(getDialog().children).toHaveLength(0);
  });

  it("renders no title for an icon without a title", () => {
    function Warn(props: { size?: number | string }) {
      return <svg data-testid="warn" {...props} />;
    }
    render(<Dialog open icon={Warn} title={null} />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.queryByTestId("warn")).not.toBeInTheDocument();
    expect(getDialog()).not.toHaveAttribute("aria-labelledby");
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  describe("accessible name", () => {
    it("is labelled by the title and described by the description", () => {
      render(<Dialog open title="Invite teammate" description="They'll get an email." />);
      expect(
        screen.getByRole("dialog", {
          name: "Invite teammate",
          description: "They'll get an email.",
        }),
      ).toBe(getDialog());
    });

    it("omits aria-describedby without a description", () => {
      render(<Dialog open title="Invite teammate" />);
      expect(getDialog()).toHaveAttribute("aria-labelledby");
      expect(getDialog()).not.toHaveAttribute("aria-describedby");
    });

    it("omits aria-labelledby without a title", () => {
      render(<Dialog open />);
      expect(getDialog()).not.toHaveAttribute("aria-labelledby");
    });

    it("covers Dialog.Container compositions and a consumer title id", () => {
      render(
        <Dialog.Container open>
          <form method="dialog">
            <Dialog.Header>
              <Dialog.Title id="rename-title">Rename project</Dialog.Title>
            </Dialog.Header>
          </form>
        </Dialog.Container>,
      );
      expect(getDialog()).toHaveAttribute("aria-labelledby", "rename-title");
      expect(screen.getByRole("dialog", { name: "Rename project" })).toBe(getDialog());
    });

    it("lets aria-label and aria-labelledby win over the title", () => {
      const { rerender } = render(<Dialog open aria-label="Custom" title="Title" />);
      expect(getDialog()).not.toHaveAttribute("aria-labelledby");
      expect(screen.getByRole("dialog", { name: "Custom" })).toBe(getDialog());
      rerender(<Dialog open aria-labelledby="elsewhere" title="Title" />);
      expect(getDialog()).toHaveAttribute("aria-labelledby", "elsewhere");
    });
  });

  describe("interactions", () => {
    it("calls showModal when open transitions false -> true", () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, "showModal");
      const { rerender } = render(<Dialog open={false} title="x" />);
      expect(showModal).not.toHaveBeenCalled();
      rerender(<Dialog open={true} title="x" />);
      expect(showModal).toHaveBeenCalledTimes(1);
      expect(getDialog()).toHaveAttribute("open");
    });

    it("calls close when open transitions true -> false", () => {
      const close = vi.spyOn(HTMLDialogElement.prototype, "close");
      const { rerender } = render(<Dialog open={true} title="x" />);
      expect(getDialog()).toHaveAttribute("open");
      rerender(<Dialog open={false} title="x" />);
      expect(close).toHaveBeenCalledTimes(1);
      expect(getDialog()).not.toHaveAttribute("open");
    });

    it("native close event fires onOpenChange(false)", () => {
      const onOpenChange = vi.fn();
      render(<Dialog open={true} onOpenChange={onOpenChange} title="x" />);
      getDialog().close();
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it("an open the prop didn't make fires onOpenChange(true)", () => {
      const onOpenChange = vi.fn();
      render(<Dialog onOpenChange={onOpenChange} title="x" />);
      getDialog().showModal();
      getDialog().dispatchEvent(Object.assign(new Event("toggle"), { newState: "open" }));
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });

    it("an open driven by the prop doesn't echo onOpenChange(true)", () => {
      const onOpenChange = vi.fn();
      const { rerender } = render(<Dialog open={false} onOpenChange={onOpenChange} title="x" />);
      rerender(<Dialog open={true} onOpenChange={onOpenChange} title="x" />);
      getDialog().dispatchEvent(Object.assign(new Event("toggle"), { newState: "open" }));
      expect(onOpenChange).not.toHaveBeenCalledWith(true);
    });

    // Stays on happy-dom: Chromium has a native `closedBy`, so a story can't reach this
    // fallback. Dialog.stories.tsx covers the native path.
    describe("without native closedby", () => {
      const descriptor = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, "closedBy");
      beforeEach(() => {
        if (descriptor) delete (HTMLDialogElement.prototype as { closedBy?: string }).closedBy;
      });
      afterEach(() => {
        if (descriptor) Object.defineProperty(HTMLDialogElement.prototype, "closedBy", descriptor);
      });

      function clickAt(target: Element, clientX: number, clientY: number) {
        target.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX, clientY }));
        target.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX, clientY }));
      }

      it("closes on a backdrop click when closedby is any", () => {
        const onOpenChange = vi.fn();
        render(<Dialog open onOpenChange={onOpenChange} title="x" />);
        const dialog = getDialog();
        vi.spyOn(dialog, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 100, 200, 200));
        clickAt(dialog, 150, 150);
        expect(dialog).toHaveAttribute("open");
        clickAt(dialog, 10, 10);
        expect(dialog).not.toHaveAttribute("open");
        expect(onOpenChange).toHaveBeenCalledWith(false);
      });

      it("ignores backdrop clicks when closedby is closerequest", () => {
        render(<Dialog.Container open closedby="closerequest" aria-label="x" />);
        const dialog = getDialog();
        vi.spyOn(dialog, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 100, 200, 200));
        clickAt(dialog, 10, 10);
        expect(dialog).toHaveAttribute("open");
      });
    });

    it("CloseButton click closes the dialog and notifies onOpenChange", async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [open, setOpen] = useState(true);
        return <Dialog open={open} onOpenChange={setOpen} title="x" />;
      }
      render(<Controlled />);
      expect(getDialog()).toHaveAttribute("open");
      await user.click(screen.getByRole("button", { name: "Close" }));
      expect(getDialog()).not.toHaveAttribute("open");
    });

    it("applies size modifier classes", () => {
      const { rerender } = render(<Dialog size="sm" title="x" />);
      expect(getDialog()).toHaveAdminClass("dialog-sm");
      rerender(<Dialog size="lg" title="x" />);
      expect(getDialog()).toHaveAdminClass("dialog-lg");
      rerender(<Dialog size="auto" title="x" />);
      expect(getDialog()).toHaveAdminClass("dialog-auto");
      rerender(<Dialog size="metabase" title="x" />);
      expect(getDialog()).toHaveAdminClass("dialog-metabase");
      rerender(<Dialog size="md" title="x" />);
      const el = getDialog();
      expect(el).not.toHaveAdminClass("dialog-sm");
      expect(el).not.toHaveAdminClass("dialog-lg");
    });

    it("dismissible={false} omits the close button", () => {
      render(<Dialog open dismissible={false} title="x" />);
      expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
    });

    it("a title-less header holds only the close button (CSS pins it to the end)", () => {
      render(<Dialog open />);
      const close = screen.getByRole("button", { name: "Close" });
      expect(close.parentElement).toHaveAdminClass("dialog-header");
      expect(close.parentElement?.children).toHaveLength(1);
    });

    it("focuses the [data-autofocus] descendant when the dialog opens", async () => {
      const user = userEvent.setup();
      render(
        <Dialog open title="Rename project">
          <input aria-label="Name" data-autofocus />
        </Dialog>,
      );
      // Where the browser's dialog focusing steps put focus: the first focusable.
      await user.tab();
      const close = screen.getByRole("button", { name: "Close" });
      expect(close).toHaveFocus();
      // happy-dom has no ToggleEvent; the handler only reads `newState`.
      const toggle = (newState: string) =>
        getDialog().dispatchEvent(Object.assign(new Event("toggle"), { newState }));
      toggle("closed");
      expect(close).toHaveFocus();
      toggle("open");
      expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    });

    it("forwards closedby to the dialog element with 'any' as default", () => {
      const { rerender } = render(<Dialog title="x" />);
      expect(getDialog()).toHaveAttribute("closedby", "any");
      rerender(<Dialog closedby="closerequest" title="x" />);
      expect(getDialog()).toHaveAttribute("closedby", "closerequest");
    });

    it("ignores open prop when undefined (uncontrolled mode)", () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, "showModal");
      render(<Dialog title="x" />);
      expect(showModal).not.toHaveBeenCalled();
      expect(getDialog()).not.toHaveAttribute("open");
    });

    it("merges a consumer ref without breaking open/close", () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, "showModal");
      const consumerRef = { current: null as HTMLDialogElement | null };
      const { rerender } = render(<Dialog.Container ref={consumerRef} open={false} />);
      expect(consumerRef.current?.tagName).toBe("DIALOG");
      rerender(<Dialog.Container ref={consumerRef} open={true} />);
      expect(showModal).toHaveBeenCalledTimes(1);
      expect(getDialog()).toHaveAttribute("open");
    });
  });
});
