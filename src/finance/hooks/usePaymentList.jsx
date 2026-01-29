import React, { useEffect,useState ,useRef} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPayment } from '../../stores/paymentSlice';
import { useSearchParams } from 'react-router-dom';
const usePaymentList = () => {
  const dispatch = useDispatch();
   const [size, setSize] = useState(10); 
    const [page, setPage] = useState(0);
    const [selected,setSelected]=useState(null);
const [selectToDate,setSelectedToDate]=useState(null);
const today = new Date();
const [type,setType]=useState(null);
const [query,setQuery]=useState(null);
// Start of current month
const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0];

// End of current month
const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split("T")[0];
  const paymentList = useSelector((state) => state.payment.paymentList || []);
 
  // console.log("payment ",paymentList)
  const totalItems=useSelector((state)=>state.payment.totalItems);
  const totalPages =useSelector((state)=>state.payment.totalPages);
  const loading = useSelector((state) => state.payment.loading);
  const error = useSelector((state) => state.payment.error);
  console.log("start of month payment",startOfMonth)
  useEffect(() => {
    if(selected || selectToDate){
      dispatch(fetchPayment({page:page,size:10,from:selected,to:selectToDate,type,query}));
    }else{
      dispatch(fetchPayment({page:page,size:10,from:startOfMonth,to:endOfMonth,type,query}));
    }
    
  },[dispatch,page,size,selectToDate,selected,type,query,startOfMonth,endOfMonth])

    
    const handleInputChange=(e)=>{
      const userInput=e.target.value;
      setQuery(userInput)
    }
  return {
    paymentList,
    loading,
    error,
    totalItems,
    totalPages,
    page,
    setPage,
    size,
    setSelected,
    setSelectedToDate,
    handleInputChange,
    setType,setQuery,
    startOfMonth,
    endOfMonth
  }
}

export default usePaymentList