import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom";
import { fetchGuest, fetchGuestById, updateGuest } from "../../stores/guestSlice";

export const useEditGuest=()=>{

    const{id}=useParams();
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const [isSending,setIsSending]=useState(false);

    const currentGuest=useSelector((state)=>state.guest.currentGuest);

      const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { isSubmitting, errors },
      } = useForm({ defaultValues: { birthDate: null } });

      useEffect(()=>{
        if(currentGuest){
            setValue(
        "birthDate",
        currentGuest.birthDate ? new Date(currentGuest.birthDate) : null
      );
        }
      },[currentGuest, setValue])

      //fetch staff by id
      useEffect(()=>{
        if(id){
            dispatch(fetchGuestById(id))
        }
      },[id,dispatch])

      const handleUpdateGuest=async(data)=>{
         try {
           setIsSending(true);
           const guestPayload = {
            ...data,
             birthDate: new Date(data.birthDate).toISOString().split("T")[0],
           };
           await dispatch(updateGuest({ id, guestData: guestPayload })).unwrap();
           await dispatch(fetchGuest({ page: 0, size: 10 })).unwrap();
           navigate("/dashboard/guests")
         } catch (error) {
           console.error("Error:", error);
         } finally {
           setIsSending(false);
         }
       };

       return {
    register,
    handleSubmit,
    isSubmitting,
    handleUpdateGuest,
    errors,
    setValue,
    currentGuest,
    isSending,
    control,
    navigate
  };
}