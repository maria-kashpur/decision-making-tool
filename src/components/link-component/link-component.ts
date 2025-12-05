import { goTo } from "../../router";
import linkStyles from "./link-component.scss?inline";

class LinkComponent extends HTMLElement {
  static sheet = new CSSStyleSheet();
  link: HTMLAnchorElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    LinkComponent.sheet.replaceSync(linkStyles);
    shadow.adoptedStyleSheets = [LinkComponent.sheet];

    this.link = document.createElement("a");
    this.link.addEventListener("click", this.onClick);
    this.link.setAttribute("part", "a");
    shadow.appendChild(this.link);
  }

  updateStyle() {
    const classes = this.getAttribute("style");
    this.link.setAttribute("style", classes ?? "");
    this.setAttribute("style", "");
  }

  connectedCallback() {
    this.updateStyle();
    this.link.href = this.getAttribute("href") ?? "#";
    this.link.textContent = this.getAttribute("text") ?? "";
  }

  onClick = (e: Event) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLAnchorElement;
    const { pathname: path } = new URL(target.href);
    goTo(path);
  };

  static get observedAttributes() {
    return [ "href", "text", "selected"];
  }

  attributeChangedCallback(name: string, _oldValue: string, newValue: string) {
    
    if (name === "href") this.link.href = newValue;
    if (name === "text") this.link.textContent = newValue;
  }
}

customElements.define("link-to", LinkComponent);
