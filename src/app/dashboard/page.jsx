'use client'
// import HeavyLoading from "@/components/HeavyLoading";
import dynamic from "next/dynamic";
import React, { useState } from "react";


const HeavyLoading = dynamic(()=> import('@/components/HeavyLoading'),{
    loading: () => <p>Loading...</p>,
  })
const Dashboard = () => {
    const [showChart, setShowChart] = useState(false);
  return (
    <div className="p-5">
      <h2>Dashboard</h2>

      <div>
            <button onClick={()=>setShowChart(true)}>Show Barchart</button>
      </div>
      {
        showChart && <HeavyLoading></HeavyLoading>
      }
    </div>
  );
};

export default Dashboard;
