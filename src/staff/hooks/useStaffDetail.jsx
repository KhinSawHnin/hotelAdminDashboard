import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchStaffById, toggleStaffEnabled } from "../../stores/staffSlice";
import toast from "react-hot-toast";

export const useStaffDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const currentStaff = useSelector((state) => state.staff?.currentStaff);

  useEffect(() => {
    dispatch(fetchStaffById(id));
  }, [dispatch, id]);

  // update toggled state after staff is fetched
  useEffect(() => {
    if (currentStaff) {
      setToggled(currentStaff.enabled);
    }
  }, [currentStaff]);

  const [toggled, setToggled] = useState(false);

  const handleToggleEnable = async () => {
    if (!currentStaff) return;
    try {
      const updatedStaffEnable = await dispatch(
        toggleStaffEnabled({
          id: currentStaff.id,
          enabled: currentStaff.enabled,
        })
      ).unwrap();
      setToggled(updatedStaffEnable.enabled);
      await dispatch(fetchStaffById(id));
      //  console.log("updatedStaffEnable",updatedStaffEnable)
      toast.success(updatedStaffEnable.message);
    } catch (err) {
      console.error("Error toggling enabled:", err);
    }
  };

  return {
    currentStaff,
    handleToggleEnable,
    toggled,
  };
};
