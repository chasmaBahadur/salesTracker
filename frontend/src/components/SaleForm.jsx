import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Error from "./Error";

const emptySale = {
  productName: "",
  amount: 1,
  quantity: 1,
  customer: "",
  location: "",
};

const SaleForm = ({
  initialValues,
  onSubmit,
  submitError,
  successMessage,
  submitLabel,
  pendingLabel,
  isPending,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm({
    defaultValues: initialValues ?? emptySale,
  });

  const isUnchangedEdit = Boolean(initialValues) && !isDirty;

  useEffect(() => {
    if (initialValues) {
      reset(initialValues);
    }
  }, [initialValues, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="max-w-md mx-auto space-y-4 rounded-xl border border-slate-200 bg-white p-6 text-slate-900"
    >
      <label htmlFor="productName" className="block text-sm font-medium mb-1">
        Product Name
      </label>
      <input
        id="productName"
        type="text"
        aria-invalid={Boolean(errors.productName)}
        {...register("productName", { required: "Product is required" })}
        className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
          errors.productName
            ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
        }`}
      />
      {errors.productName && <Error message={errors.productName.message} />}

      <label htmlFor="quantity" className="block text-sm font-medium mb-1">
        Quantity
      </label>
      <input
        id="quantity"
        type="number"
        min="1"
        step="1"
        aria-invalid={Boolean(errors.quantity)}
        {...register("quantity", {
          required: "Quantity is required",
          valueAsNumber: true,
          validate: (value) =>
            (Number.isInteger(value) && value > 0) ||
            "Quantity must be a positive whole number",
        })}
        className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
          errors.quantity
            ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
        }`}
      />
      {errors.quantity && <Error message={errors.quantity.message} />}

      <label htmlFor="amount" className="block text-sm font-medium mb-1">
        Amount
      </label>
      <input
        id="amount"
        type="number"
        min="0.01"
        step="0.01"
        aria-invalid={Boolean(errors.amount)}
        {...register("amount", {
          required: "Amount is required",
          valueAsNumber: true,
          validate: (value) =>
            (Number.isFinite(value) && value > 0) ||
            "Amount must be greater than 0",
        })}
        className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
          errors.amount
            ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
        }`}
      />
      {errors.amount && <Error message={errors.amount.message} />}

      <label htmlFor="customer" className="block text-sm font-medium mb-1">
        Customer
      </label>
      <input
        id="customer"
        type="text"
        aria-invalid={Boolean(errors.customer)}
        {...register("customer", { required: "Customer is required" })}
        className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
          errors.customer
            ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
        }`}
      />
      {errors.customer && <Error message={errors.customer.message} />}

      <label htmlFor="location" className="block text-sm font-medium mb-1">
        Location
      </label>
      <input
        id="location"
        type="text"
        aria-invalid={Boolean(errors.location)}
        {...register("location", { required: "Location is required" })}
        className={`w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 ${
          errors.location
            ? "border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200"
            : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
        }`}
      />
      {errors.location && <Error message={errors.location.message} />}

      {submitError && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {submitError}
        </p>
      )}
      {successMessage && (
        <p
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
        >
          {successMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || isPending || isUnchangedEdit}
        className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {isPending ? pendingLabel : submitLabel}
      </button>

      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="w-full rounded-lg border border-slate-300 py-2 font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
      )}
    </form>
  );
};

export default SaleForm;
