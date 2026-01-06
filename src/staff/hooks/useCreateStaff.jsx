import { useDispatch } from "react-redux";
import { createStaff, fetchStaff } from "../../stores/staffSlice";
import { useForm } from "react-hook-form";
import { useState,useEffect } from "react";
import { fetchImage, fetchNrc, fileUpload } from "../../stores/fileUploadSlice";
import { getDateTime } from "../../utils/date";

export const useCreateStaff = (onSuccess) => {
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState(null);
  const [nrc, setNrc] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [nrcPreview, setNrcPreview] = useState(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
    reset,
  } = useForm({
    defaultValues: {
      birthDate:null,
      joinDate:null,
      
    },
  });
 
  useEffect(() => {
    return () => imagePreview && URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);
  useEffect(() => {
    return () => nrcPreview && URL.revokeObjectURL(nrcPreview);
  },[nrcPreview])
   const handleLogoChange = (event) => {
     const file = event.target.files[0];
    // console.log("file",file)
    if (file) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };
  const handleNRCChange = (e) => {
  const file = e.target.files[0];

  if (file) {
    setNrc(file);

    const previewUrl = URL.createObjectURL(file); 
    setNrcPreview(previewUrl);
  }
};

  //console.log("selected image",selectedImage)
// console.log("nrc",nrcPreview)
  const handleNewStaff = async (data) => {
  
    try {

   
          
      const newStaffPayload = {
        ...data,
          birthDate: data.birthDate
        ? new Date(data.birthDate).toISOString().split("T")[0]
        : null,
      joinDate: data.joinDate
        ? new Date(data.joinDate).toISOString().split("T")[0]
        : null,
   
      };
      const resData = await dispatch(createStaff(newStaffPayload)).unwrap();
      const id = resData.message.match(/\d+/)[0];
      // console.log("id",id)
      if (selectedImage) {
        const fileData = {
          key: selectedImage.name,
          contentType: selectedImage.type,
          file:selectedImage
        }
        const resImg = await dispatch(fileUpload({ data: fileData })).unwrap()
        // console.log("response image",resImg)
        await dispatch(fetchImage({id,photo:resImg.photo})).unwrap()
      }
      if (nrc) {
        const nrcData = {
          key: nrc.name,
          contentType: nrc.type,
          file:nrc
        }
        const resNrc = await dispatch(fileUpload({ data: nrcData })).unwrap();
        // console.log("nrc",resNrc)
        await dispatch(fetchNrc({ id, nrc:resNrc.photo})).unwrap();
      }
      
      reset();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };
  return {
    register,
    handleNewStaff,
    isSubmitting,
    errors,
    handleSubmit,
    control,
    selectedImage,
    imagePreview,
    handleLogoChange,
    handleNRCChange,
    nrcPreview
  };
};
