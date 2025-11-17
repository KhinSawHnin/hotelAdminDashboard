import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchExpense, storeExpense } from '../../stores/expenseSlice';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const useExpense = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate =useNavigate();
  const expenses = useSelector((state) => state.expense.expenseList || []);
  const loading = useSelector((state) => state.expense.loading);
  const error = useSelector((state) => state.expense.error);

  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm();
  useEffect(() => {
    dispatch(fetchExpense([]));
  },[dispatch])

  const onSubmit=async(data)=>{
    try{
        await dispatch(storeExpense(data)).unwrap();
        if (onSuccess) onSuccess();
    }
    catch(err){
      return err
    }
  }
  return {
    expenses,
    loading,
    error,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit
  }
}

export default useExpense