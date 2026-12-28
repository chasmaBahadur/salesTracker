import Loader from "./../components/Loader";
import SalesTable from "../components/SalesTable";

import { useDeleteSale } from "../hooks/useDeleteSale";
import { useSales } from "../hooks/useSales";
import { useEffect, useState } from "react";

function Sales() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const { data, isLoading, isError, refetch } = useSales(debouncedSearch);
  const deleteMutation = useDeleteSale();

  const sales = data?.data?.data?.sales ?? [];

  const handleDelete = (id) => {
    if (window.confirm("Delete this sale? This action cannot be undone.")) {
      deleteMutation.mutate(id);
    }
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [search]);

  return (
    <div>
      <div className="mx-auto mb-5 max-w-2xl px-4">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search product, customer, or location..."
          className="w-full rounded-md border border-slate-300 px-4 py-2"
        />
      </div>
      {isLoading ? (
        <Loader />
      ) : isError ? (
        <div role="alert" className="mt-10 text-center">
          <p className="mb-3">Could not load sales.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </div>
      ) : sales.length === 0 ? (
        <p className="mt-10 text-center">
          {debouncedSearch ? "No matching sales found" : "NO DATA"}
        </p>
      ) : (
        <>
          {deleteMutation.isError && (
            <p
              role="alert"
              className="mx-auto mb-4 max-w-5xl rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              Could not delete this sale. Please try again.
            </p>
          )}
          <SalesTable
            sales={sales}
            onDelete={handleDelete}
            deletingId={
              deleteMutation.isPending ? deleteMutation.variables : null
            }
          />
        </>
      )}
    </div>
  );
}

export default Sales;
