import { useState } from "react";
import Loader from "../components/Loader";
import { useSales } from "../hooks/useSales";

const formatCurrency = (value) =>
  `Nrs.${Number(value).toLocaleString("en-IN")}`;

const Homepage = () => {
  const [range, setRange] = useState("This week");
  const { data, isLoading, isError, refetch } = useSales();
  const sales = data?.data?.data?.sales ?? [];

  const now = new Date();
  const periodDays = range === "This week" ? 7 : 30;
  const periodStart = new Date(now);
  periodStart.setDate(now.getDate() - periodDays);

  const periodSales = sales.filter((sale) => {
    const saleDate = new Date(sale.date);
    return !Number.isNaN(saleDate.getTime()) && saleDate >= periodStart;
  });

  const revenue = periodSales.reduce(
    (total, sale) =>
      total + Number(sale.amount || 0) * Number(sale.quantity || 1),
    0,
  );

  const labels =
    range === "This week"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["Week 1", "Week 2", "Week 3", "Week 4"];
  const periodLength = range === "This week" ? 1 : 7;

  const chartValues = labels.map((_, index) => {
    const start = new Date(now);
    start.setDate(now.getDate() - (labels.length - index) * periodLength);
    const end = new Date(start);
    end.setDate(start.getDate() + periodLength);

    return periodSales
      .filter((sale) => {
        const saleDate = new Date(sale.date);
        return saleDate >= start && saleDate < end;
      })
      .reduce(
        (total, sale) =>
          total + Number(sale.amount || 0) * Number(sale.quantity || 1),
        0,
      );
  });

  const max = Math.max(...chartValues, 1);
  const recentSales = [...periodSales]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="p-4 sm:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">Sales overview</h1>
          <div className="flex rounded-lg border border-slate-200 bg-white p-1">
            {["This week", "This month"].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setRange(key)}
                aria-pressed={range === key}
                className={`rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  range === key
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600"
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </header>

        {isLoading ? (
          <Loader />
        ) : isError ? (
          <div role="alert" className="text-center">
            <p className="mb-3">Could not load dashboard data.</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <section className="grid sm:grid-cols-2 rounded-xl bg-indigo-950 text-white">
              <div className="p-5">
                <p className="text-sm text-indigo-200">Total sales</p>
                <p className="mt-1 text-3xl font-semibold">
                  {periodSales.length}
                </p>
              </div>
              <div className="p-5">
                <p className="text-sm text-indigo-200">Revenue</p>
                <p className="mt-1 text-3xl font-semibold">
                  {formatCurrency(revenue)}
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-4 font-semibold">Revenue over time</h2>
              <div className="flex h-48 items-end gap-2 sm:gap-4">
                {chartValues.map((value, index) => (
                  <div
                    key={labels[index]}
                    className="flex h-full flex-1 flex-col items-center justify-end"
                  >
                    <div
                      className="w-full rounded-t bg-indigo-500 hover:bg-indigo-700"
                      style={{ height: `${(value / max) * 85}%` }}
                      title={formatCurrency(value)}
                    />
                    <span className="mt-2 text-xs text-slate-500">
                      {labels[index]}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="mb-2 font-semibold">Recent sales</h2>
              <table className="w-full whitespace-nowrap text-left text-sm">
                <thead className="text-slate-500">
                  <tr>
                    {["Sale", "Customer", "Amount", "Date"].map((heading) => (
                      <th key={heading} className="py-2 pr-4 font-medium">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentSales.map((sale) => (
                    <tr key={sale._id} className="border-t border-slate-100">
                      <td className="py-3 pr-4">{sale.productName}</td>
                      <td className="py-3 pr-4">{sale.customer}</td>
                      <td className="py-3 pr-4">
                        {formatCurrency(
                          Number(sale.amount) *
                            Number(sale.quantity || 1),
                        )}
                      </td>
                      <td className="py-3 pr-4">
                        {new Date(sale.date).toLocaleDateString("en-AU")}
                      </td>
                    </tr>
                  ))}
                  {recentSales.length === 0 && (
                    <tr>
                      <td colSpan="4" className="py-4 text-slate-500">
                        No sales in this period.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default Homepage;
