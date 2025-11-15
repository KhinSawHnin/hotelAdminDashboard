import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchExpense } from '../../stores/expenseSlice';

const useExpense = () => {
  const dispatch = useDispatch();
  const expenses = useSelector((state) => state.expense.expenseList || []);
  const loading = useSelector((state) => state.expense.loading);
  const error = useSelector((state) => state.expense.error);
  useEffect(() => {
    dispatch(fetchExpense([]));
  },[dispatch])
  return {
    expenses,
    loading,
    error,
  }
}

export default useExpense