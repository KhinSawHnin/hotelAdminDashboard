import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchStaff,
  fetchStaffById,
  updateStaff,
} from "../../stores/staffSlice";
import { fetchNrc } from "../../stores/fileUploadSlice";
import { fileUpload } from "../../stores/fileUploadSlice";
import { fetchImage } from "../../stores/fileUploadSlice";
export const useEditStaff = () => {
  
  const dispatch = useDispatch();
  const { id } = useParams();
  const [preview, setPreview] = useState(null);
   const [nrcPreview, setNrcPreview] = useState(null);
  const navigate=useNavigate();
const [selectedImage, setSelectedImage] = useState(null);
    const [nrc, setNrc] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const currentStaff = useSelector((state) => state.staff.currentStaff);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { isSubmitting, errors },
  } = useForm({ defaultValues: { birthDate: null, joinDate: null } });

  useEffect(() => {
    if (currentStaff) {
      setValue(
        "birthDate",
        currentStaff.birthDate ? new Date(currentStaff.birthDate) : null
      );
      setValue(
        "joinDate",
        currentStaff.joinDate ? new Date(currentStaff.joinDate) : null
      );
    }
  }, [currentStaff, setValue]);
 useEffect(() => {
    if (currentStaff ) {
      reset(currentStaff );

      // Optional: Preview existing logo
      if (currentStaff.photoUrl) {
        setPreview(currentStaff.photoUrl);
      }
      if (currentStaff.nrcUrl) {
        setNrcPreview(currentStaff.nrcUrl);
      }
    }
 }, [currentStaff, reset]);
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

  // Fetch staff by ID on mount
  useEffect(() => {
    if (id) {
      dispatch(fetchStaffById(id));
    }
  }, [id, dispatch]);

  const handleUpdateStaff = async (data) => {
    try {
      setIsSending(true);
      const staffPayload = {
       ...data,
        birthDate: new Date(data.birthDate).toISOString().split("T")[0],
        joinDate: new Date(data.joinDate).toISOString().split("T")[0],
      };
      await dispatch(updateStaff({ id, staffData: staffPayload })).unwrap();
      if (selectedImage) {
                          const fileData = {
                            key: selectedImage.name,
                            contentType: selectedImage.type,
                            file:selectedImage
                          }
                          const resImg = await dispatch(fileUpload({ data: fileData })).unwrap()
                          console.log("response image",resImg)
                          await dispatch(fetchImage({id,photo:resImg.photo})).unwrap()
                        }
                        if (nrc) {
                          const nrcData = {
                            key: nrc.name,
                            contentType: nrc.type,
                            file:nrc
                          }
                          const resNrc = await dispatch(fileUpload({ data: nrcData })).unwrap();
                          console.log("nrc",resNrc)
                          await dispatch(fetchNrc({ id, nrc:resNrc.photo})).unwrap();
                        }
      await dispatch(fetchStaff({ page: 0, size: 10 })).unwrap();
      navigate("/dashboard/staff")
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
    handleUpdateStaff,
    errors,
    setValue,
    currentStaff,
    isSending,
    control,
    navigate,
    preview,
    nrcPreview,
    handleLogoChange,
    handleNRCChange
  };
};
