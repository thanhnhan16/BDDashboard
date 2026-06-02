"use client";
import { export5STemplate } from "@/app/utils/export5STemplate";
import { useEffect, useRef, useState } from "react";
import { API_URL } from "@/app/lib/api";


export default function Dashboard() {

  const fileInputRef =useRef<HTMLInputElement>(null);

  const [fileName, setFileName] =useState("");

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const [isUploading,  setIsUploading] = useState(false);
   const [isUploadingUpdate,  setIsUploadingUpdate] = useState(false);

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

     setIsUploading(true);

    setFileName(file.name);
    const formData = new FormData();
    formData.append("file", file);

    try{
      const response = await fetch(
          `${API_URL}/api/imports/5s`,
          {
          method: "POST",
          body: formData,
          }
      );

      const data = await response.json();
      alert(data.message);
    }catch(error){
        console.error("Upload error:", error);
        alert("Có lỗi xảy ra khi upload file");
        return;
    }finally {
      setIsUploading(false);
    e.target.value = "";
   }
  };

  //Chỉnh sửa
   const fileUpdateRef =
    useRef<HTMLInputElement>(null);

  const [fileNameUpdate, setFileNameUpdate] =
    useState("");

  const handleChooseFileUpdate = () => {
    fileUpdateRef.current?.click();
    
  };
   const handleUpdate = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;
     setIsUploadingUpdate(true);

    setFileNameUpdate(file.name);
    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch(
          `${API_URL}/api/imports/update-5s`,
          {
          method: "POST",
          body: formData,
          }
      );

      const data = await response.json();
      alert(data.message);
    
    } catch (error) {
        console.error("Update error:", error);
        alert("Có lỗi xảy ra khi cập nhật file");
        return;
    }
    finally {
      setIsUploadingUpdate(false);
        e.target.value = "";
    }
  };
  
    
    return (
        <div className="flex items-center justify-center mt-6 gap-10">
            <button
                onClick={export5STemplate}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700" >
                Tải file mẫu 5S
            </button>

            
            {/* Nút upload file */}
            <div className={`border border-cyan-500 w-80 rounded flex items-center gap-5
            ${ isUploading ? "border-gray-400 cursor-not-allowed": ` border-cyan-500 ` }
              `}>     
                <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx"
                onChange={handleUpload}
                className="hidden"
                disabled={isUploading}
                />
                <button
                    type="button"
                    onClick={handleChooseFile}
                    className={` bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-700 
                    ${ isUploading ? "bg-gray-400 cursor-not-allowed": ` bg-cyan-500 hover:bg-cyan-700 ` }
                    `} >
                    Chọn file lưu
                </button>
                <span>
                    {fileName || "Chưa chọn file"}
                </span>
             </div>

             {/* Nút upload file chỉnh sửa */}
              <div className={`border w-80 rounded flex items-center gap-5
              ${ isUploadingUpdate ? "border-gray-400 cursor-not-allowed": ` border-orange-500 ` }
                `}>     
                <input
                ref={fileUpdateRef}
                type="file"
                accept=".xlsx"
                onChange={handleUpdate}
                className="hidden"
                disabled={isUploadingUpdate}
                />
                <button
                    type="button"
                    onClick={handleChooseFileUpdate}
                    className={ ` text-white px-4 py-2 rounded
                      ${ isUploadingUpdate? "bg-gray-400 cursor-not-allowed" : ` bg-orange-500 hover:bg-orange-700 `}` }
                >
                    Chọn file chỉnh sửa
                </button>
                <span>
                    {fileNameUpdate || "Chưa chọn file"}
                </span>
             </div> 
        </div>
    )
}