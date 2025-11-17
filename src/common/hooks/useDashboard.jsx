import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react';
import { fetchDashboard } from '../../stores/dashboardSlice';

const useDashboard = () => {

  const data = {
    labels: ["Red", "Blue", "Yellow", "Green"],
    datasets: [
      {
        label: "Votes",
        data: [12, 19, 3, 5],
        backgroundColor: [
          "rgba(255, 99, 132, 0.7)",
          "rgba(54, 162, 235, 0.7)",
          "rgba(255, 206, 86, 0.7)",
          "rgba(75, 192, 192, 0.7)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    cutout: "50%", // This makes it a donut instead of a pie
    plugins: {
      legend: {
        position: "right",
      },
    },
  };
    const dispatch=useDispatch();
    const dashboardList =useSelector((state)=>state.dashboard.dashboardList);
    const loading=useSelector((state)=>state.dashboard.loading);
useEffect(()=>{
    dispatch(fetchDashboard({}))
},[dispatch])

  return{
    dashboardList,
    loading,
    data,options
  }
}

export default useDashboard