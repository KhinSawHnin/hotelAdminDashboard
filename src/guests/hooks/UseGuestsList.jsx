import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchGuest } from "../../stores/guestSlice";


export const useGuestList=()=>{
    const dispatch=useDispatch();

    const {guestData, loading, error, totalPages, totalItems}=useSelector(state=>state.guest);

    const [isDeleting,setIsDeleting]=useState(false);


    useEffect(()=>{
        dispatch(fetchGuest({}))
    },[dispatch]);

    return{
        guestData, 
        loading, 
        error, 
        totalPages,
         totalItems
    }
}