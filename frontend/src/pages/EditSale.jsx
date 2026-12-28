import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import SaleForm from "../components/SaleForm";
import { useSale } from "../hooks/useSale";
import { useUpdateSale } from "../hooks/useUpdateSale";

const EditSale = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const { data: saleResponse, isLoading, isError, refetch } = useSale(id);
  const updateMutation = useUpdateSale(id);

  const sale = saleResponse?.data?.data?.sales;
  const initialValues = useMemo(
    () =>
      sale
        ? {
            productName: sale.productName ?? "",
            amount: sale.amount,
            quantity: sale.quantity,
            customer: sale.customer ?? "",
            location: sale.location ?? "",
          }
        : undefined,
    [sale],
  );

  async function onSubmit(formData) {
    setSubmitError("");
    setSuccessMessage("");

    try {
      await updateMutation.mutateAsync(formData);
      setSuccessMessage("Sale updated successfully.");
      navigate("/sales");
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ??
          "Could not update the sale. Please try again.",
      );
    }
  }

  return (
    <div>
      {isLoading && <p role="status">Loading sale...</p>}
      {isError && (
        <div role="alert">
          <p>Could not load this sale.</p>
          <button type="button" onClick={() => refetch()}>
            Try again
          </button>
        </div>
      )}
      {!isLoading && !isError && !sale && <p role="alert">Sale not found.</p>}

      {sale && (
        <SaleForm
          initialValues={initialValues}
          onSubmit={onSubmit}
          submitError={submitError}
          successMessage={successMessage}
          submitLabel="Save changes"
          pendingLabel="Saving..."
          isPending={updateMutation.isPending}
          onCancel={() => navigate("/sales")}
        />
      )}
    </div>
  );
};

export default EditSale;
