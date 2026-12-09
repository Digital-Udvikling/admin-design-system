import { IconCircleCheck } from "@tabler/icons-react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusIcon } from "./StatusIcon";

describe("StatusIcon", () => {
  it("with a label, is a named image with the words in its title", () => {
    render(<StatusIcon icon={IconCircleCheck} variant="success" label="Valid" />);
    const icon = screen.getByRole("img", { name: "Valid" });
    expect(icon).toHaveAdminClass("indicator-icon", "indicator-icon-success");
    expect(icon).toHaveAttribute("title", "Valid");
    expect(icon.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("without a label, is hidden from assistive tech", () => {
    const { container } = render(<StatusIcon icon={IconCircleCheck} />);
    const icon = container.firstElementChild;
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).not.toHaveAttribute("role");
    expect(icon).not.toHaveAttribute("title");
  });

  it("neutral emits no variant class", () => {
    const { container } = render(<StatusIcon icon={IconCircleCheck} className="ml-1" />);
    expect(container.firstElementChild?.className).toBe("_ao-indicator-icon ml-1");
  });
});
