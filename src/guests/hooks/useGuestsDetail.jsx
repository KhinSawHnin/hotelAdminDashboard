import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom"
import { fetchGuestById } from "../../stores/guestSlice";


export const useGuestDetail=()=>{
    const {id}=useParams();

    const dispatch=useDispatch();

    const currentGuest=useSelector((state)=> state.guest?.currentGuest);

    useEffect(()=>{
        dispatch(fetchGuestById(id))
    },[dispatch,id]);

    return{
    currentGuest

    }
}