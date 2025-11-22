import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { fetchExpense, fetchExpenseById, updateExpense } from '../../stores/expenseSlice';
import { useNavigate, useParams } from 'react-router-dom';
const useExpenseUpdate = () => {
    const navigate=useNavigate();
    const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm();
    const currentExpense=useSelector((state)=>state.expense?.currentExpense?.response);
    const {id}=useParams();
    const dispatch =useDispatch();
    useEffect(()=>{
        dispatch(fetchExpenseById(id)).unwrap();
    },[dispatch,id])
    const expenseType = [
    "BREAKFAST",
    "GENERAL",
    "TAXES",
    "SELF_EXPENSE",
    "SHARE",
    "STAFF_SALARY",
    "STAFF_BONUS",
    "FIXED_ACCESS",
    "FUND",
    "OTHER",
  ];
    const handleUpdate=async(data)=>{
        try{
            await dispatch(updateExpense({id,expenseData:data})).unwrap();
            await dispatch(fetchExpense({})).unwrap();
            navigate("/dashboard/balance_expenses")
        }catch(err){
            console.log(err)
        }
    }
  return {
    register,handleSubmit,
    errors,
    isSubmitting,
    handleUpdate,
    expenseType,
    currentExpense,
  }
}

export default useExpenseUpdate