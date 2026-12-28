import Sale, { cellBorder } from "./Sale";

const SalesTable = ({ sales, onDelete, deletingId }) => {
  return (
    <div className="flex justify-center overflow-x-auto px-4">
      <table className="max-w-5xl border-collapse border border-slate-300 text-sm">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className={cellBorder}>Product</th>
            <th className={cellBorder}>Quantity</th>
            <th className={cellBorder}>Amount</th>
            <th className={cellBorder}>Date</th>
            <th className={cellBorder}>Customer</th>
            <th className={cellBorder}>Location</th>
            <th className={cellBorder}>Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {sales.map((sale) => (
            <Sale
              key={sale._id}
              sale={sale}
              onDelete={onDelete}
              isDeleting={deletingId === sale._id}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;
