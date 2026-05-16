import React from "react";
import { Login } from "../pages";
import { useRestaurant } from "../context/RestaurantContext";

function PrivateRoute({ children, route }) {
  const { user } = useRestaurant();

  if (!route?.permission || user?.authenticated) {
    return children;
  }
  return <Login />;
}

export default PrivateRoute;
