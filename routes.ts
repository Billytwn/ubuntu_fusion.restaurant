import { createBrowserRouter } from "react-router";
import { Root } from "D:/Ubuntu Fusion/src/app/Root.tsx";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { OrderPage } from "./pages/OrderPage";
import { ReservationPage } from "./pages/ReservationPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "menu", Component: MenuPage },
      { path: "commander", Component: OrderPage },
      { path: "reservation", Component: ReservationPage },
    ],
  },
]);
