"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

export default function CollegeDetail() {
  const { id } = useParams();
  const [college, setCollege] = useState<any>(null);

  useEffect(() => {
    axios.get("http://localhost:5000/colleges")
      .then(res => {
        const found = res.data.find((c: any) => c.id == id);
        setCollege(found);
      })
      .catch(err => console.log(err));
  }, [id]);

  if (!college) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 30 }}>
      <h1>{college.name}</h1>
      <p>📍 Location: {college.location}</p>
      <p>💰 Fees: ₹{college.fees}</p>
      <p>⭐ Rating: {college.rating}</p>
      <p>📊 Placement: {college.placement}%</p>
    </div>
  );
}