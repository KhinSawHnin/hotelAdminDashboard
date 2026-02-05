import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteExpense, fetchExpense, storeExpense } from '../../stores/expenseSlice';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { usePopup } from '../../common/hooks/usePopup';
const useExpense = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate =useNavigate();
  const [size, setSize] = useState(10); 
  const [page, setPage] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const expenses = useSelector((state) => state.expense.expenseList || []);
  const loading = useSelector((state) => state.expense.loading);
  const error = useSelector((state) => state.expense.error);
  const totalPages =useSelector((state)=>state.expense.totalPages);
  const totalItems =useSelector((state)=>state.expense.totalItems);
   const deletePopup=usePopup();
   const [type,setType]=useState(null);
const [query,setQuery]=useState(null);
  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm();
  const [selected,setSelected]=useState(null);
const [selectToDate,setSelectedToDate]=useState(null);
const today = new Date();

// Start of current month
const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0];

// End of current month
const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split("T")[0];
  // console.log("total pages expense",totalPages)
  const handleInputChange=(e)=>{
    const userInput=e.target.value;
    setQuery(userInput)
  }
  useEffect(() => {
    if(selected || selectToDate){
      dispatch(fetchExpense({page:page,size: 10 ,from:selected,to:selectToDate,type,query}));
    }else{
      dispatch(fetchExpense({page:page,size: 10 ,from:startOfMonth,to:endOfMonth,type,query}));
    }
    
  },[dispatch,page,size,selectToDate,selected,startOfMonth,endOfMonth,type,query])

  const handleDelete=async(id)=>{
    try{
      setIsDeleting(true);
      await dispatch(deleteExpense(id)).unwrap();
      dispatch(fetchExpense({page:page,size:10}))
    }catch(err){
      console.log(err)
    }

  }
   const handleDeletePopup=()=>{
    deletePopup.open();
  }
   const handleDeleteCancel=()=>{
    deletePopup.close();
  }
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
    onSubmit,
    totalItems,
    totalPages,
    handleDelete,
    size,
    page,setPage,
    isDeleting,
    handleDeletePopup,
    deletePopup,
    handleDeleteCancel,
    setSelected,
    setSelectedToDate,
    setType,setQuery,
    handleInputChange,
    startOfMonth,
    endOfMonth

  }
}

export default useExpense