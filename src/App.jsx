import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddTrade from "./pages/AddTrade";
import TradeHistory from "./pages/TradeHistory";
import CalendarView from "./pages/CalendarView";

import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/add"
          element={<AddTrade />}
        />

        <Route
          path="/history"
          element={<TradeHistory />}
        />

        <Route
          path="/calendar"
          element={<CalendarView />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;