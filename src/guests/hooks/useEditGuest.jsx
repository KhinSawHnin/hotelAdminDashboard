import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
 
  fetchGuest,
  fetchGuestById,
  updateGuest,
} from "../../stores/guestSlice";
 import { fileUpload } from "../../stores/fileUploadSlice";
import { fetchGuestImage } from "../../stores/guestSlice";
import { fetchGuestNrc } from "../../stores/guestSlice";
export const useEditGuest = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
    const [nrc, setNrc] = useState(null);
  const [isSending, setIsSending] = useState(false);
   const [preview, setPreview] = useState(null);
   const [nrcPreview, setNrcPreview] = useState(null);
  const currentGuest = useSelector((state) => state.guest.currentGuest);
  
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { birthDate: null } });

  useEffect(() => {
    if (currentGuest) {
      setValue(
        "birthDate",
        currentGuest.birthDate ? new Date(currentGuest.birthDate) : null
      );
    }
  }, [currentGuest, setValue]);
 useEffect(() => {
    if (currentGuest ) {
      reset(currentGuest );

      // Optional: Preview existing logo
      if (currentGuest.photoUrl) {
        setPreview(currentGuest.photoUrl);
      }
      if (currentGuest.nrcUrl) {
        setNrcPreview(currentGuest.nrcUrl);
      }
    }
 }, [currentGuest, reset]);
  useEffect(() => {
    return () => {
      if (preview && typeof preview === "string") {
        URL.revokeObjectURL(preview);
      }
       if (nrcPreview && typeof nrcPreview === "string") {
        URL.revokeObjectURL(nrcPreview);
      }
    };
  }, [preview,nrcPreview]);
  const handleLogoChange = (event) => {
     const file = event.target.files[0];
    // console.log("file",file)
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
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

  //fetch staff by id
  useEffect(() => {
    if (id) {
      dispatch(fetchGuestById(id));
    }
  }, [id, dispatch]);

  const handleUpdateGuest = async (data) => {
    try {
      setIsSending(true);
      const guestPayload = {
        ...data,
        birthDate: new Date(data.birthDate).toISOString().split("T")[0],
      };
      const resData = await dispatch(updateGuest({ id, guestData: guestPayload })).unwrap();
      //const id = resData.message.match(/\d+/)[0];
       if (selectedImage) {
                    const fileData = {
                      key: selectedImage.name,
                      contentType: selectedImage.type,
                      file:selectedImage
                    }
                    const resImg = await dispatch(fileUpload({ data: fileData })).unwrap()
                    console.log("response image",resImg)
                    await dispatch(fetchGuestImage({id,photo:resImg.photo})).unwrap()
                  }
                  if (nrc) {
                    const nrcData = {
                      key: nrc.name,
                      contentType: nrc.type,
                      file:nrc
                    }
                    const resNrc = await dispatch(fileUpload({ data: nrcData })).unwrap();
                    console.log("nrc",resNrc)
                    await dispatch(fetchGuestNrc({ id, nrc:resNrc.photo})).unwrap();
                  }
      await dispatch(fetchGuest({ page: 0, size: 10 })).unwrap();
      navigate("/dashboard/guests");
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
    navigate,
    preview,
    nrcPreview,
    handleLogoChange,
   handleNRCChange
  };
};
