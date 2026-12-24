import { useState } from "react";
import { useNavigate } from "react-router";
import SaleForm from "../components/SaleForm";

import { useCreateSale } from "../hooks/useCreateSale";

const CreateSale = () => {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const createMutation = useCreateSale();

  async function onSubmit(formData) {
    setSubmitError("");
    setSuccessMessage("");

    try {
      await createMutation.mutateAsync(formData);
      setSuccessMessage("Sale created successfully.");
      navigate("/sales");
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ??
          "Could not create the sale. Please try again.",
      );
    }
  }

  return (
    <div>
      <SaleForm
        onSubmit={onSubmit}
        submitError={submitError}
        successMessage={successMessage}
        submitLabel="Submit"
        pendingLabel="Creating..."
        isPending={createMutation.isPending}
      />
    </div>
  );
};

export default CreateSale;
