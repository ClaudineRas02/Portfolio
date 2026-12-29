import { render, screen } from "@testing-library/react";
import { socials } from "../data/socials.js";
import Icons from "./Icons.jsx";

//tester que chaque contact a son icône cliquable
describe("Icons", () => {
  it("should link every contact of the list", () => {
    render(<Icons icons={socials} />);

    socials.forEach(({ label, href }) => {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute(
        "href",
        href,
      );
    });
  });
});
