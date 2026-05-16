import {
  HomeIcon,
  CalendarIcon,
  HeartIcon,
  ClipboardListIcon,
  CogIcon,
  CashIcon,
} from "@heroicons/react/outline";
import {
  FoodDetails,
  Home,
  Orders,
  Favorites,
  Reservations,
  Wallet,
  Settings,
  Login,
  ErrorPage,
} from "../pages";

const iconStyle = "h-5 w-5";

export const LeftBarRoutes = [
  {
    id: 1,
    name: "Menu",
    route: "/",
    icon: <HomeIcon className={iconStyle} />,
  },
  {
    id: 2,
    name: "Orders",
    route: "/orders",
    icon: <ClipboardListIcon className={iconStyle} />,
  },
  {
    id: 3,
    name: "Saved",
    route: "/favorite",
    icon: <HeartIcon className={iconStyle} />,
  },
  {
    id: 4,
    name: "Reserve",
    route: "/reservations",
    icon: <CalendarIcon className={iconStyle} />,
  },
  {
    id: 5,
    name: "Wallet",
    route: "/wallet",
    icon: <CashIcon className={iconStyle} />,
  },
  {
    id: 6,
    name: "Branches",
    route: "/settings",
    icon: <CogIcon className={iconStyle} />,
  },
];

export const ChildRoutes = [
  {
    path: "/",
    name: "Home",
    element: Home,
    permission: false,
  },
  {
    path: "/food/:id",
    name: "FoodDetails",
    element: FoodDetails,
    permission: false,
  },
  {
    path: "/foodDetails",
    name: "FoodDetailsLegacy",
    element: FoodDetails,
    permission: false,
  },
  {
    path: "/orders",
    name: "Orders",
    element: Orders,
    permission: false,
  },
  {
    path: "/favorite",
    name: "Favorites",
    element: Favorites,
    permission: false,
  },
  {
    path: "/reservations",
    name: "Reservations",
    element: Reservations,
    permission: false,
  },
  {
    path: "/chat",
    name: "ReservationsAlias",
    element: Reservations,
    permission: false,
  },
  {
    path: "/wallet",
    name: "Wallet",
    element: Wallet,
    permission: false,
  },
  {
    path: "/settings",
    name: "Settings",
    element: Settings,
    permission: false,
  },
  {
    path: "/login",
    name: "Login",
    element: Login,
    permission: false,
  },
  {
    path: "*",
    name: "ErrorPage",
    element: ErrorPage,
    permission: false,
  },
];

const routes = {
  LeftBarRoutes,
  ChildRoutes,
};

export default routes;
