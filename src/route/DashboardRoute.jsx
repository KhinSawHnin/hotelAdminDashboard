import Dashboard from "../common/components/Dashboard";
import HomePage from "../common/pages/HomePage";
import bookingRoute from "./bookingRoute";
import financeRoute from "./financeRoute";
import guestsRoute from "./guestsRoute";
import roomRoute from "./roomRoute";
import staffRoute from "./staffRoute";
const DashboardRoute = [
  {
    path: "/dashboard",
    element: <HomePage />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      ...bookingRoute,
      ...roomRoute,
      ...guestsRoute,
      ...financeRoute,
      ...staffRoute
    ],
  },
];
export default DashboardRoute;
