import { Routes, Route, BrowserRouter } from "react-router";

import Homepage from "./pages/Homepage";
import CreateSale from "./pages/CreateSale";
import EditSale from "./pages/EditSale";
import Sales from "./pages/Sales";
import { PageNotFound } from "./pages/PageNotFound";
import AppLayout from "./ui/AppLayout";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Homepage />}></Route>
            <Route path="/sales/new" element={<CreateSale />}></Route>
            <Route path="/sales" element={<Sales />}></Route>
            <Route path="/sales/:id/edit" element={<EditSale />}></Route>
            <Route path="*" element={<PageNotFound />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
