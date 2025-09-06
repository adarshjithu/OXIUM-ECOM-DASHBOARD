


import * as Yup from "yup";

export const couponSchema = Yup.object().shape({
  code: Yup.string()
    .trim()
    .required("Coupon code is required"),

  discountType: Yup.string()
    .oneOf(["percentage", "amount"], "Invalid discount type")
    .required("Discount type is required"),

  discountValue: Yup.number()
    .typeError("Discount value must be a number")
    .positive("Discount value must be greater than zero")
    .required("Discount value is required"),

  minCartValue: Yup.number()
    .typeError("Minimum cart value must be a number")
    .positive("Minimum cart value must be greater than zero")
    .required("Minimum cart value is required"),

  validTill: Yup.date()
    .typeError("Valid till must be a valid date")
    .required("Valid till date is required")
    .min(new Date(), "Valid till date must be in the future"),
});
