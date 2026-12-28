import { Routes, Route, BrowserRouter } from "react-router";
import Homepage from "./pages/Homepage";
import CreateSale from "./pages/CreateSale";
import EditSale from "./pages/EditSale";
import Sales from "./pages/Sales";
import { PageNotFound } from "./pages/PageNotFound";
import AppLayout from "./ui/AppLayout";
import LoginForm from "./components/LoginForm";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" index element={<LoginForm />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Homepage />} />
              <Route path="/sales/new" element={<CreateSale />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/sales/:id/edit" element={<EditSale />} />
            </Route>
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
