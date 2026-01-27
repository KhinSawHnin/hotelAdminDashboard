import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchPricingById,
  fetchPricingRuleList,
  updatePricingList,
} from "../../stores/financeSlice";

export const usePricingEdit = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);
  const { currentPricingList } = useSelector((state) => state.finance);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { hours: null,noOfGuests: null } });

  useEffect(() => {
    if (id) {
      dispatch(fetchPricingById(id));
    }
  }, [id, dispatch]);

    useEffect(() => {
    if (currentPricingList) {
      reset({
       
        roomTypeId: currentPricingList.roomTypeId ?? "",
      roomTypeName: currentPricingList.roomTypeName ?? "",
      stayType: currentPricingList.stayType ?? "",
      noOfGuests: currentPricingList.noOfGuests ?? null,
      price: currentPricingList.price ?? null,
      hours: currentPricingList.hours ?? null,
   
       
      });
    }
  }, [currentPricingList, reset]);

  const handleUpdatePricing = async (data) => {
    console.log("data", data);

    try {
      setIsSending(true);
      const payload = {
        id: currentPricingList?.id,
        ...data,
         hours: data.hours|| null,
         noOfGuests:data.noOfGuests || null
      };
      await dispatch(updatePricingList({ id, pricingData: payload })).unwrap();

      await dispatch(fetchPricingRuleList()).unwrap();
      navigate("/dashboard/pricing_list");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSending(false);
    }
  };
  return {
    currentPricingList,
    handleUpdatePricing,
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    isSubmitting,
    errors,
    isSending,
   navigate

  };
};
