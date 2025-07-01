import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";
import PantryManager from "./components/PantryManager";
import FavoritesPage from "./pages/FavoritesPage";
import MealPlanner from "./components/MealPlanner";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside
          className={`fixed md:static top-0 left-0 h-full bg-white shadow-lg p-6 w-64 z-40 transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        >
          <h1 className="text-2xl font-bold text-green-700 mb-6">🍲 Recipe App</h1>
          <nav className="flex flex-col space-y-4 text-base">
            <Link to="/" onClick={() => setSidebarOpen(false)} className="text-gray-700 hover:text-green-700">
              🏠 Home
            </Link>
            <Link to="/favorites" onClick={() => setSidebarOpen(false)} className="text-gray-700 hover:text-green-700">
              ❤️ Favorites
            </Link>
            <Link to="/meal-plan" onClick={() => setSidebarOpen(false)} className="text-gray-700 hover:text-green-700">
              📅 Meal Planner
            </Link>
          </nav>
        </aside>

        {/* Backdrop for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 ml-0  p-4  transition-all duration-300 ease-in-out w-full">
          {/* Mobile Top Bar */}
          <div className="md:hidden flex items-center justify-between mb-4">
            <button onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <h2 className="text-lg font-semibold">Recipe App</h2>
          </div>

          <Routes>
            <Route path="/" element={<PantryManager />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/meal-plan" element={<MealPlanner />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
