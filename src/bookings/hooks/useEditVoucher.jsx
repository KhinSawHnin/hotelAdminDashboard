import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchReservationVoucherById,
  updateVoucher,
} from "../../stores/financeSlice";
import { useReservationVoucherList } from "./useReservationVoucherList";
import { usePopup } from "../../common/hooks/usePopup";

export const useEditVoucher = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();

  const updateVoucherPopup = usePopup();

  const [isSending, setIsSending] = useState(false);

  const currentVoucher = useSelector((state) => state.finance.currentVoucher);
 

  const { activeStatus, page, size } = useReservationVoucherList();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm({
    defaultValues: { price: 0, notes: "", type: "", isPaid: false },
  });

  useEffect(() => {
    if (currentVoucher) {
      setValue("price", currentVoucher.price);
      setValue("notes", currentVoucher.notes);
      setValue("type", currentVoucher.type);
      setValue("isPaid", currentVoucher.isPaid);
    }
  }, [currentVoucher, setValue]);

  // const handleUpdateVoucherPopup = (voucher) => {
  //   updateVoucherPopup.open(voucher.voucherNo);
  // };
  const handleUpdateVoucherPopup = (voucher) => {
// console.log("voucherNo ", voucher);
  updateVoucherPopup.open(voucher);
};


  const handleUpdateVoucherCancel = () => {
    updateVoucherPopup.close();
  };

  const handleUpdateVoucher = async (data) => {

    console.log("dta",data)
    const voucher = updateVoucherPopup.popupData; 
  const voucherNo = voucher.voucherNo;
    // console.log("voucherNo",voucherNo)

    try {
      setIsSending(true);

      const voucherPayload = {
        ...data,
        price: parseInt(data.price || 0, 10),
      };

      await dispatch(
        updateVoucher({ voucherNo, voucherData: voucherPayload })
      ).unwrap();
        dispatch(fetchReservationVoucherById({  id, page, size }));
      updateVoucherPopup.close();
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSending(false);
    }
  };

  return {
    register,
    handleSubmit,
    isSubmitting,
    errors,
    setValue,
    currentVoucher,
    isSending,
    navigate,
    handleUpdateVoucher,
    handleUpdateVoucherPopup,
    handleUpdateVoucherCancel,
    updateVoucherPopup,
  };
};
