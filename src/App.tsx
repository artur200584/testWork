import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/shared/Layout";
import UserPage from "./components/shared/pages/UsersPage";
import EditUserPage from "./components/shared/pages/EditUserPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<UserPage />} />
          <Route path="/edit-user" element={<EditUserPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
