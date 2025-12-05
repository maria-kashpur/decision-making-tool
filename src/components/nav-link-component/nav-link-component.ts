import { goTo } from "../../router";
import linkStyles from "./nav-link-component.scss?inline";

class NavLinkComponent extends HTMLElement {
  static sheet = new CSSStyleSheet();
  private link: HTMLAnchorElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    NavLinkComponent.sheet.replaceSync(linkStyles);
    shadow.adoptedStyleSheets = [NavLinkComponent.sheet];

    this.link = document.createElement("a");
    this.link.addEventListener("click", this.onClick);
    shadow.appendChild(this.link);
  }

  connectedCallback() {
    this.link.href = this.getAttribute("href") ?? "#";
    this.link.textContent = this.getAttribute("text") ?? "";

    // при монтировании сразу проверяем путь
    this.syncSelected();
  }

  onClick = (e: Event) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLAnchorElement;
    const { pathname: path } = new URL(target.href);
    goTo(path);

    // после перехода обновляем подсветку
    this.syncSelected();
  };

  static get observedAttributes() {
    return ["href", "text"];
  }

  attributeChangedCallback(
    name: string,
    _oldValue: string,
    newValue: string | null
  ) {
    if (name === "href") {
      this.link.href = newValue ?? "#";
      this.syncSelected();
    }
    if (name === "text") {
      this.link.textContent = newValue ?? "";
    }
  }

  /** проверка текущего пути и установка selected */
  private syncSelected() {
    const currentPath = window.location.pathname;
    const linkPath = this.link.getAttribute("href");
    const isActive = currentPath === linkPath;
    this.link.classList.toggle("selected", isActive);
  }
}

customElements.define("nav-link", NavLinkComponent);
