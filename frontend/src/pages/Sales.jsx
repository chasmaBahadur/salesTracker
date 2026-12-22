import { FaEdit } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import { Link } from "react-router";
import PageNav from "./../components/PageNav";
import DateFormatter from "../utils/DateFormatter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const cellBorder = "border-2 border-zinc-950 p-10";

function Sales() {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ["sales"],
    queryFn: () => {
      return axios.get("http://localhost:3000/api/v1/sales");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) =>
      axios.delete(`http://localhost:3000/api/v1/sales/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sales"] });
    },
  });

  return (
    <div>
      <PageNav />

      <div className="flex justify-center px-4">
        <table className={`${cellBorder} `}>
          <thead className={cellBorder}>
            <tr className=" bg-indigo-400 text-white">
              <th className={cellBorder}>Product</th>
              <th className={cellBorder}>Amount</th>
              <th className={cellBorder}>Date</th>
              <th className={cellBorder}>Customer</th>
              <th className={cellBorder}>Location</th>
              <th className={cellBorder}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.data?.data?.sales.map((item) => (
              <tr key={item._id}>
                <td className={cellBorder}>{item.productName}</td>
                <td className={cellBorder}>Nrs.{item.amount}</td>
                <td className={cellBorder}>{DateFormatter(item.date)}</td>
                <td className={cellBorder}>{item.customer}</td>
                <td className={cellBorder}>{item.location}</td>
                <td className="p-6">
                  <div className="flex flex-col gap-2">
                    <Link
                      to={`/editSale/${item._id}`}
                      className="flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                      <FaEdit className="h-4 w-4" aria-hidden="true" />
                      <span>Edit</span>
                  </Link>

                  <button
                      className="flex items-center gap-2 rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    onClick={() => deleteMutation.mutate(item._id)}
                  >
                      <TiDelete className="h-5 w-5" aria-hidden="true" />
                      <span>Delete</span>
                  </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Sales;
