import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import CounterPage from "./pages/CounterPage";
import APIDataPage from "./pages/APIDataPage";

// Main app with navigation and routing
function App() {
  return (
    <Router>
      <nav>
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Product</NavLink>
        <NavLink to="/counter" className={({ isActive }) => isActive ? 'active' : ''}>Counter</NavLink>
        <NavLink to="/api-data" className={({ isActive }) => isActive ? 'active' : ''}>API Data</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route path="/counter" element={<CounterPage />} />
        <Route path="/api-data" element={<APIDataPage />} />
      </Routes>
    </Router>
  );
}

export default App;
