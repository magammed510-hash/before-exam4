import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Todos from "./Todos";
import Login from "./Login";
import Auth from "./Auth";
import ProductDetail from "./ProductDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Auth>
        <Todos />
      </Auth>
    ),
  },
  {
    path: "/products/:id",
    element: (
      <Auth>
        <ProductDetail />
      </Auth>
    ),
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: <h1>NOT FOUND</h1>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;