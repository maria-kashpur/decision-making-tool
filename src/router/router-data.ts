import type { Route_data } from "./types";
import MainPage from "../pages/mainPage.template";
import TestPage from "../pages/testPage.template"
import Header from "../pages/layout/header.template"
import Footer from "../pages/layout/footer.template"

import notFoundTemplate from "../pages/notFound.template"
import { generatePage } from "./generatePage";

const DATA_ROUTER: Route_data[] = [
  {
    name: "Main",
    path: "/",
    page: generatePage(MainPage, { header: Header, footer: Footer}),
  },
  {
    name: "Test",
    path: "/test",
    page: generatePage(TestPage, { header: Header}),
  },
];

export const notFoundPage = notFoundTemplate;

export default DATA_ROUTER;
