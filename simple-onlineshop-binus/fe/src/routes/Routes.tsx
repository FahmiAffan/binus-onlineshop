import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import HomePage from "../pages/home/HomePage";
import ProductOverview from "../pages/product/ProductOverview";
import ProductDetailOverview from "../pages/product/ProductDetailOverview";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        element: <HomePage />,
        index: true,
      },
      {
        element: <ProductOverview />,
        path: "product",
      },
      {
        element: <ProductDetailOverview />,
        path: "product/:id",
      }
    ]
  },
]);
