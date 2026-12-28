import { FaEdit } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import { Link } from "react-router";
import DateFormatter from "../utils/DateFormatter";

export const cellBorder = "border border-slate-300 px-4 py-3";

const Sale = ({ sale, onDelete, isDeleting }) => {
  return (
    <tr key={sale._id}>
      <td className={cellBorder}>{sale.productName}</td>
      <td className={cellBorder}>{sale.quantity}</td>
      <td className={cellBorder}>Nrs.{sale.amount}</td>
      <td className={cellBorder}>{DateFormatter(sale.date)}</td>
      <td className={cellBorder}>{sale.customer}</td>
      <td className={cellBorder}>{sale.location}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3 whitespace-nowrap">
          <Link
            to={`/sales/${sale._id}/edit`}
            className="flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <FaEdit className="h-4 w-4" aria-hidden="true" />
            <span>Edit</span>
          </Link>

          <button
            type="button"
            className="flex items-center gap-2 rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => onDelete(sale._id)}
            disabled={isDeleting}
          >
            <TiDelete className="h-5 w-5" aria-hidden="true" />
            <span>{isDeleting ? "Deleting..." : "Delete"}</span>
          </button>
        </div>
      </td>
    </tr>
  );
};

export default Sale;
