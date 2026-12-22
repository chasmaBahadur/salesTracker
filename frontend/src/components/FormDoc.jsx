import React from "react";

const Form = () => {
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="productName">Product</label>
      <input
        id="productName"
        aria-invalid={Boolean(errors.productName)}
        {...register("productName", {
          required: "Product name is required",
        })}
      />
      {errors.productName && <Error message={errors.productName.message} />}
      <br />

      <label htmlFor="quantity">Quantity</label>
      <input
        id="quantity"
        type="number"
        min="1"
        step="1"
        aria-invalid={Boolean(errors.quantity)}
        {...registe("quantity", {
          required: "Quantity is required",
          valueAsNumber: true,
          validate: (value) =>
            (Number.isInteger(value) && value > 0) ||
            "Quantity must be a positive whole number",
        })}
      />
      {errors.quantity && <Error message={errors.quantity.message} />}
      <br />

      <label htmlFor="amount">Amount</label>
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
      />
      {errors.amount && <Error message={errors.amount.message} />}
      <br />

      <label htmlFor="customer">Customer</label>
      <input
        id="customer"
        type="text"
        aria-invalid={Boolean(errors.customer)}
        {...register("customer", {
          required: "Customer is required",
        })}
      />
      {errors.customer && <Error message={errors.customer.message} />}
      <br />

      <label htmlFor="location">Location</label>
      <input
        id="location"
        type="text"
        aria-invalid={Boolean(errors.location)}
        {...register("location", {
          required: "Location is required",
        })}
      />
      {errors.location && <Error message={errors.location.message} />}
      <br />

      {submitError && <p role="alert">{submitError}</p>}
      {successMessage && <p role="status">{successMessage}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save changes"}
      </button>
      <button type="button" onClick={() => navigate("/sales")}>
        Cancel
      </button>
    </form>
  );
};

export default Form;
