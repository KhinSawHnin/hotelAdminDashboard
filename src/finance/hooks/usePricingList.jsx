import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deletePricingRule,
  fetchPricingRuleList,
} from "../../stores/financeSlice";
import { usePopup } from "../../common/hooks/usePopup";

const usePricingList = () => {
  const dispatch = useDispatch();
  const deletePopup = usePopup();
  const [isDeleting, setIsDeleting] = useState(false);

  const { pricingData, loading } = useSelector((state) => state.finance);
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  useEffect(() => {
    dispatch(fetchPricingRuleList());
  }, [dispatch]);

  const handleDeletePopup = (id) => {
    console.log("Opening delete popup for id:", id);
    deletePopup.open(id);
  };
  const handleDeleteCancel = () => {
    deletePopup.close();
  };

  const handleDelete = async (id) => {
    if (!id) return;
    try {
      setIsDeleting(true);
      await dispatch(deletePricingRule(id)).unwrap();
      // handleDeleteCancel();
      await dispatch(fetchPricingRuleList()).unwrap();
    } catch (err) {
      console.log(err);
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    pricingData,
    loading,
    authData,
    isDeleting,
    handleDelete,
    handleDeletePopup,
    handleDeleteCancel,
    deletePopup,
  };
};

export default usePricingList;
