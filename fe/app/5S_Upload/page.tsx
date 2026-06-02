"use client";
import { export5STemplate } from "@/app/utils/export5STemplate";
import { useEffect, useRef, useState } from "react";
import { API_URL } from "@/app/lib/api";


export default function Dashboard() {

    const fileInputRef =
    useRef<HTMLInputElement>(null);

  const [fileName, setFileName] =
    useState("");

  const handleChooseFile = () => {
    fileInputRef.current?.click();
    
  };

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    setFileName(file.name);
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(
        `${API_URL}/api/imports/5s`,
        {
        method: "POST",
        body: formData,
        }
    );

    const data = await response.json();
    // console.log(data);
  };
  
    
    return (
        <div className="flex items-center justify-center mt-2 gap-10">
            <button
                onClick={export5STemplate}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                Tải file mẫu 5S
            </button>

            
            {/* Nút upload file */}
            <div className="border border-cyan-500 w-80 rounded flex items-center gap-5">     
                <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx"
                onChange={handleUpload}
                className="hidden"
                />
                <button
                    type="button"
                    onClick={handleChooseFile}
                    className="
                    bg-cyan-500
                    text-white
                    px-4
                    py-2
                    rounded
                    hover:bg-cyan-700
                    "
                >
                    Chọn file Upload
                </button>
                <span>
                    {fileName || "Chưa chọn file"}
                </span>
             </div>

             {/* Nút upload file chỉnh sửa */}
              <div className="border border-orange-500 w-80 rounded flex items-center gap-5">     
                <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx"
                onChange={handleUpload}
                className="hidden"
                />
                <button
                    type="button"
                    onClick={handleChooseFile}
                    className="
                    bg-orange-500
                    text-white
                    px-4
                    py-2
                    rounded
                    hover:bg-orange-700
                    "
                >
                    Chọn file chỉnh sửa
                </button>
                <span>
                    {fileName || "Chưa chọn file"}
                </span>
             </div>
        </div>
    )
}