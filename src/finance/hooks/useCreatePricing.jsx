import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {
  createPricingRule,
  fetchPricingRuleList,
} from "../../stores/financeSlice";

export const useCreatePricing = (onSuccess) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting,errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchPricingRuleList());
  }, [dispatch]);

  const handleNewPricing = async (data) => {
    console.log("data", data);
    try {
        const payload={
            ...data,
            price: parseInt(data.price || 0, 10),
            noOfGuests: parseInt(data.noOfGuests || 1, 10),
        }
      await dispatch(createPricingRule(payload)).unwrap();
      reset();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };
  return {
    register,
    handleSubmit,
    isSubmitting,
    handleNewPricing,
    errors
  };
};
