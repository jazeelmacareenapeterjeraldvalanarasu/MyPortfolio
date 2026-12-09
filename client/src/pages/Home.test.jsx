
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

describe("Home Page", () => {
  it("renders the homepage introduction", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/I design and build/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/WEB DEVELOPER · TORONTO/i)
    ).toBeInTheDocument();
  });

  it("displays navigation links to projects and about", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: /Explore my work/i })
    ).toHaveAttribute("href", "/projects");

    expect(
      screen.getByRole("link", { name: /More about me/i })
    ).toHaveAttribute("href", "/about");
  });
});
