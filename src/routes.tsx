import { createBrowserRouter } from "react-router"
import Layout from "./components/Layout"
import Home from "./views/Home"
import Work from "./views/Work"
import Ethos from "./views/Ethos"
import ProjectDetail from "./views/ProjectDetail"

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        { index: true, Component: Home },
        { path: "work", Component: Work },
        { path: "work/:id", Component: ProjectDetail },
        { path: "ethos", Component: Ethos },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
)
