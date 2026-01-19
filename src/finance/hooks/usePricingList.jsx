import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPricingRuleList } from "../../stores/financeSlice";

const usePricingList = () => {
  const dispatch = useDispatch();

  const { pricingData, loading } = useSelector((state) => state.finance);
 const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  useEffect(() => {
    dispatch(fetchPricingRuleList());
  }, [dispatch]);

  return {
    pricingData,
    loading,
    authData
  };
};

export default usePricingList;
