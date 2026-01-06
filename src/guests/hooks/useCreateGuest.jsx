import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {
  createGuest,
  fetchGuestImage,
  fetchGuestNrc,
} from "../../stores/guestSlice";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { fileUpload } from "../../stores/fileUploadSlice";
export const useCreateGuest = (onSuccess) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
    defaultValues:{birthDate:null}
  });
  useEffect(() => {
    return () => imagePreview && URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);
  useEffect(() => {
    return () => nrcPreview && URL.revokeObjectURL(nrcPreview);
  }, [nrcPreview]);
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
  // console.log("guest img", selectedImage)
  // console.log("nrc",nrc)
  const handleNewGuest = async (data) => {
    // console.log("email", data);
    try {
      const newGuestPayload = {
        ...data,
        birthDate: data.birthDate
          ? new Date(data.birthDate).toISOString().split("T")[0]
          : null,
      };
      const resData = await dispatch(createGuest(newGuestPayload)).unwrap();
      // console.log("res", resData);
      const id = resData.message.match(/\d+/)[0];
      if (selectedImage) {
        const fileData = {
          key: selectedImage.name,
          contentType: selectedImage.type,
          file: selectedImage,
        };
        const resImg = await dispatch(fileUpload({ data: fileData })).unwrap();
        // console.log("response image",resImg)
        await dispatch(fetchGuestImage({ id, photo: resImg.photo })).unwrap();
      }
      if (nrc) {
        const nrcData = {
          key: nrc.name,
          contentType: nrc.type,
          file: nrc,
        };
        const resNrc = await dispatch(fileUpload({ data: nrcData })).unwrap();
        // console.log("nrc",resNrc)
        await dispatch(fetchGuestNrc({ id, nrc: resNrc.photo })).unwrap();
      }
      navigate("/dashboard/guests");

      reset();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Registration error:", error);
    }
  };
  return {
    register,
    handleNewGuest,
    isSubmitting,
    errors,
    handleSubmit,
    control,
    navigate,
    selectedImage,
    imagePreview,
    nrcPreview,
    handleLogoChange,
    handleNRCChange,
  };
};
