import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import AddJob from './pages/AddJob';
import EditJob from './pages/EditJob';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/add"
            element={<AddJob />}
          />

          <Route
            path="/edit/:id"
            element={<EditJob />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}