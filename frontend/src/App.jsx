import {
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";

import ProtectedAdminRoute from
  "./components/admin/ProtectedAdminRoute";


function App() {

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Home />
        }
      />


      <Route
        path="/admin/login"
        element={
          <AdminLogin />
        }
      />


      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <Admin />
          </ProtectedAdminRoute>
        }
      />

    </Routes>
  );
}


export default App;
