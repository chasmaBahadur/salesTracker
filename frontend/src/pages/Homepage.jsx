import { useState } from "react";
import PageNav from "../components/PageNav";

const data = {
  "This week": {
    stats: [
      ["Total sales", "214", "+8%"],
      ["Revenue", "$8,420", "+12%"],
    ],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    sales: [820, 960, 1100, 1040, 1480, 1910, 1110],
  },
  "This month": {
    stats: [
      ["Total sales", "887", "+4%"],
      ["Revenue", "$34,180", "+6%"],
    ],
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    sales: [7600, 8350, 9810, 8420],
  },
};

const recentSales = [
  ["#1048", "Priya Shah", "$54.00", "Packing"],
  ["#1047", "Tom Becker", "$22.50", "Shipped"],
  ["#1046", "Mei Lin", "$81.00", "Shipped"],
  ["#1045", "Sam Okafor", "$36.00", "On hold"],
];

const badge = {
  Packing: "bg-amber-100 text-amber-800",
  Shipped: "bg-emerald-100 text-emerald-800",
  "On hold": "bg-rose-100 text-rose-800",
};

const Homepage = () => {
  const [range, setRange] = useState("This week");
  const { stats, labels, sales } = data[range];
  const max = Math.max(...sales);
  return (
    <div>
      <PageNav />

      <div className="min-h-screen bg-slate-100 text-slate-900 p-4 sm:p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-bold">Sales overview</h1>
            <div className="flex rounded-lg bg-white p-1 border border-slate-200">
              {Object.keys(data).map((key) => (
                <button
                  key={key}
                  onClick={() => setRange(key)}
                  aria-pressed={range === key}
                  className={`px-3 py-1 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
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

          <section className="grid sm:grid-cols-2 rounded-xl bg-indigo-950 text-white">
            {stats.map(([label, value, change]) => (
              <div key={label} className="p-5">
                <p className="text-sm text-indigo-200">{label}</p>
                <p className="text-3xl font-semibold mt-1">{value}</p>
                <p className="text-sm text-emerald-300 mt-1">
                  {change} on last
                </p>
              </div>
            ))}
          </section>

          <section className="rounded-xl bg-white border border-slate-200 p-5">
            <h2 className="font-semibold mb-4">Revenue over time</h2>
            <div className="flex items-end gap-2 sm:gap-4 h-48">
              {sales.map((v, i) => (
                <div
                  key={labels[i]}
                  className="flex-1 h-full flex flex-col justify-end items-center"
                >
                  <div
                    className="w-full rounded-t bg-indigo-500 hover:bg-indigo-700"
                    style={{ height: `${(v / max) * 85}%` }}
                    title={`$${v.toLocaleString()}`}
                  />
                  <span className="text-xs text-slate-500 mt-2">
                    {labels[i]}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl bg-white border border-slate-200 p-5 overflow-x-auto">
            <h2 className="font-semibold mb-2">Recent sales</h2>
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-slate-500">
                <tr>
                  {["Sale", "Customer", "Amount", "Status"].map((h) => (
                    <th key={h} className="py-2 pr-4 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentSales.map(([id, name, total, status]) => (
                  <tr key={id} className="border-t border-slate-100">
                    <td className="py-3 pr-4">{id}</td>
                    <td className="py-3 pr-4">{name}</td>
                    <td className="py-3 pr-4">{total}</td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${badge[status]}`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
