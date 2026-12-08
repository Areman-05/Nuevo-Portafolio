import { createBrowserRouter, Navigate } from "react-router"
import Layout from "./components/Layout"
import Home from "./views/Home"
import Work from "./views/Work"
import About from "./views/About"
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
        { path: "about", Component: About },
        { path: "ethos", element: <Navigate to="/about" replace /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
)
