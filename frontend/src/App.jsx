import { Routes, Route, BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import Homepage from "./pages/Homepage";
import CreateSale from "./pages/CreateSale";
import EditSale from "./pages/EditSale";
import { PageNotFound } from "./pages/PageNotFound";
import Sales from "./pages/Sales";

const queryClient = new QueryClient();

export default function App() {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <BrowserRouter>
          <Routes>
            <Route index path="/" element={<Homepage />}></Route>
            <Route path="/sales/new" element={<CreateSale />}></Route>
            <Route path="/sales" element={<Sales />}></Route>
            <Route path="/editSale/:id" element={<EditSale />}></Route>
            <Route path="*" element={<PageNotFound />}></Route>
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </div>
  );
}
