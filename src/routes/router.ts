import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        index: true,
        lazy: async () => {
          const Component = await import("../pages/movies/auth/signup/SignUp.tsx")
          return { Component: Component.default }
        }
      },

      {
        path: "signin",
        lazy: async () => {
          const Component = await import("../pages/movies/auth/signin/Signin.tsx")
          return { Component: Component.default }
        }
      }
    ]
  },

  {
    path: "/list-movies",
    children: [
      {
        index: true,
        lazy: async () => {
          const Component = await import(
            "../pages/movies/Movies.tsx"
          );
          return { Component: Component.default };
        },
      },
      {
        path: "add-movie",
        lazy: async () => {
          const Component = await import(
            "../pages/movies/AddMovie.tsx"
          );
          return { Component: Component.default };
        },
      },
    ],
  },
]);

export default router;
