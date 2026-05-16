import "./App.css";
import { HashRouter as Router } from "react-router-dom";
import Layout from "./pages/Layout";
import { RestaurantProvider } from "./context/RestaurantContext";

function App() {
  return (
    <RestaurantProvider>
      <Router>
        <Layout />
      </Router>
    </RestaurantProvider>
  );
}

export default App;
