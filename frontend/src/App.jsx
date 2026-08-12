import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ActivityLogs from "./pages/ActivityLogs.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Contacts from "./pages/Contacts.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default */}
        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

        {/* Public Routes */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />


        {/* Protected Routes */}

<Route element={<ProtectedRoute />}>

  <Route
    path="/contacts"
    element={<Contacts />}
  />

  <Route
    path="/activities"
    element={<ActivityLogs />}
  />

</Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;