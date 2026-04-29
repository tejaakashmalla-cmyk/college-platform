"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [compare, setCompare] = useState<any[]>([]);

  // Fetch data
  useEffect(() => {
    axios
      .get(`http://localhost:5000/colleges?search=${search}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, [search]);

  // Select toggle
  const toggleSelect = (id: number) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((i) => i !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  // Compare API
  const handleCompare = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/compare",
        selected
      );
      setCompare(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      
      {/* 🔐 LOGIN LINK (ADDED HERE) */}
      <a href="/login" style={{ color: "blue" }}>
        Go to Login
      </a>

      <h1 style={{ fontSize: 32 }}>🎓 College Finder</h1>

      {/* SEARCH */}
      <input
        placeholder="Search colleges..."
        style={{
          padding: 10,
          marginTop: 20,
          width: "100%",
          borderRadius: 8,
          border: "1px solid gray",
        }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LIST */}
      {data.map((c) => (
        <div
          key={c.id}
          style={{
            marginTop: 20,
            padding: 15,
            borderRadius: 10,
            background: "#111",
            color: "white",
          }}
        >
          <input
            type="checkbox"
            onChange={() => toggleSelect(c.id)}
          />

          <Link href={`/college/${c.id}`}>
            <h3 style={{ color: "#60a5fa" }}>{c.name}</h3>
          </Link>

          <p>{c.location}</p>
        </div>
      ))}

      {/* COMPARE BUTTON */}
      <button
        onClick={handleCompare}
        style={{
          marginTop: 20,
          padding: 10,
          borderRadius: 8,
          background: "#2563eb",
          color: "white",
          border: "none",
        }}
      >
        Compare Selected
      </button>

      {/* COMPARE RESULT */}
      {compare.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <h2>⚖️ Comparison Result</h2>

          {compare.map((c) => (
            <div
              key={c.id}
              style={{
                padding: 15,
                marginTop: 10,
                background: "#222",
                color: "white",
                borderRadius: 8,
              }}
            >
              <h3>{c.name}</h3>
              <p>📍 {c.location}</p>
              <p>💰 ₹{c.fees}</p>
              <p>⭐ {c.rating}</p>
              <p>📊 {c.placement}%</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}