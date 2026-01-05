import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom';
import { fetchPaymentDetail } from '../../stores/paymentSlice';
import { usePopup } from '../../common/hooks/usePopup';

const usePaymentDetail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const expediaPopup = usePopup();
  const handleExpediaPopup = async () => {
    expediaPopup.open()
  }
  const handleExpediaCancel = async () => {
    expediaPopup.close();
  }
  const payment = useSelector((state) => state.payment.currentPayment || {})
  const loading =useSelector((state)=>state.payment.loading)
  useEffect(() => {
    dispatch(fetchPaymentDetail({id}))
  },[dispatch,id])
  return {
    payment,
    loading,
    expediaPopup,
    handleExpediaCancel,
    handleExpediaPopup
  }
}

export default usePaymentDetail