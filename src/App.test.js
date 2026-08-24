import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the portfolio hero and featured projects", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", {
      name: /building scalable systems that solve real problems/i,
    })
  ).toBeInTheDocument();

  expect(screen.getByText("DigiSutra")).toBeInTheDocument();
  expect(screen.getByText("RouteForge")).toBeInTheDocument();
});
