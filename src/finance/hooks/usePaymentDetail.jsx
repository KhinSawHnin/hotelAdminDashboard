import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom';
import { fetchPaymentDetail } from '../../stores/paymentSlice';

const usePaymentDetail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const payment = useSelector((state) => state.payment.currentPayment || {})
  const loading =useSelector((state)=>state.payment.loading)
  useEffect(() => {
    dispatch(fetchPaymentDetail({id}))
  },[dispatch,id])
  return {
    payment,
    loading,
  }
}

export default usePaymentDetail