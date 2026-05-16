import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Namma Dakshin restaurant heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/Namma Dakshin Kitchen/i);
  expect(headingElement).toBeInTheDocument();
});
