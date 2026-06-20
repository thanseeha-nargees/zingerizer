import { Route,Routes } from "react-router-dom";
import VerifyOtp from "./features/auth/VerifyOtp";
import Login from "./features/auth/Login";
import Home from "./Home";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/otp-verify" element={<VerifyOtp/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </div>
  );
}

export default App;
