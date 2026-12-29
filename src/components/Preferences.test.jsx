import { fireEvent, render, screen } from "@testing-library/react";
import LanguageProvider from "../i18n/LanguageProvider.jsx";
import ThemeProvider from "../theme/ThemeProvider.jsx";
import Home from "../pages/Home.jsx";
import Navbar from "./Navbar.jsx";

const renderWithProviders = (element) =>
  render(
    <ThemeProvider>
      <LanguageProvider>
        {element}
      </LanguageProvider>
    </ThemeProvider>,
  );

//tester le changement de langue et de thème, et leur mémorisation
describe("Preferences", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.head.innerHTML = '<link rel="icon" href="/favicon-dark.svg">';
  });

  it("should switch the interface to English and remember it", () => {
    renderWithProviders(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "en" }));

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem("portfolio-language")).toBe("en");
  });

  it("should toggle the theme, the favicon and remember it", () => {
    renderWithProviders(<Navbar />);
    const themeSwitch = screen.getByRole("switch");
    expect(themeSwitch).toHaveAttribute("aria-checked", "true");

    fireEvent.click(themeSwitch);

    expect(themeSwitch).toHaveAttribute("aria-checked", "false");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.querySelector('link[rel="icon"]')).toHaveAttribute(
      "href",
      "/favicon-light.svg",
    );
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light");
  });

  it("should offer the CV matching the language", () => {
    renderWithProviders(<Home />);
    const cvLink = () => screen.getByRole("link", { name: /CV/ });
    expect(cvLink()).toHaveAttribute("href", "cv/CV_Claudine.pdf");

    fireEvent.click(screen.getByRole("button", { name: "en" }));

    expect(cvLink()).toHaveAttribute("href", "cv/CV_Claudine_EN.pdf");
  });

  it("should restore the saved preferences", () => {
    window.localStorage.setItem("portfolio-language", "en");
    window.localStorage.setItem("portfolio-theme", "light");
    renderWithProviders(<Navbar />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
  });
});
