"use client";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import axios from "axios";
import { export5STemplate } from "@/app/utils/export5STemplate";
import { useEffect, useState } from "react";
import { API_URL } from "@/app/lib/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import FiveSUpload from "./5S_Upload";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);


export default function Dashboard() {

    const [failureRate, setFailureRate] = useState(0);
    const [resolvedRate, setResolvedRate] = useState(0);
    const [selectedDepartment, setSelectedDepartment] = useState("");
    const [departments, setDepartments] = useState<
      {
        department_code: number;
        name: string;
      }[]
    >([]);
     const [trendsData, setTrendsData] = useState<{
      resolved_rate: number;
    }[]>([]);

    useEffect(() => {
      const fetchDepartments = async () => {
        try {
          const response = await fetch(
            `${API_URL}/api/departments`
          );

          const data = await response.json();

          setDepartments(data);
        } catch (error) {
          console.error("Lỗi lấy departments:", error);
        }
      };

      fetchDepartments();
    }, []);

    useEffect(() => {
      if (selectedDepartment) {
        fetchFailureRate(selectedDepartment);
        fetchResolvedRate(selectedDepartment);
        fetchTrendsData(selectedDepartment);
      }
    }, [selectedDepartment]);

    //Tỉ lệ chưa đạt 5S
    const fetchFailureRate = async (departmentCode: string) => {
      try {
        const response = await axios.get(
          `${API_URL}/api/five_s_evaluations/latestFailureRate/${departmentCode}`
        );
        setFailureRate(response.data);
      }
      catch (error) {
        console.error("Lấy tỷ lệ chưa đạt không thành công:", error);
      }
    }

    //Tỉ lệ khắc phục tồn tại 5S
    const fetchResolvedRate = async (departmentCode: string) => {
      try {
        const response = await axios.get(
          `${API_URL}/api/five_s_issues/latestResolvedRate/${departmentCode}`
        );
        setResolvedRate(response.data);
      }
      catch (error) {
        console.error("Lấy tỷ lệ khắc phục tồn tại không thành công:", error);
      }
    }

    //Xu hướng 5S theo tháng
    const fetchTrendsData = async (departmentCode: string) => {
      try {
        const response = await axios.get(
          `${API_URL}/api/five_s_issues/trend/${departmentCode}`
        );
        setTrendsData(response.data);
      }
      catch (error) {
        console.error("Lấy xu hướng 5S theo tháng không thành công:", error);
      }
    }

    //Chart

    const dataValues = trendsData.map(
      (item) => item.resolved_rate
    );

    const data = {
        labels: [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
        ],
        datasets: [
        {
            label: "2025",
            data: dataValues,
            backgroundColor: "#8B7CF6",
            borderRadius: 4,
            barThickness: 24,
        },
        ],
    };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",
      },
    },

    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          callback: (value: number) => value + "%",
        },
        grid: {
          color: "#E5E7EB",
        },
      },

      x: {
        grid: {
          color: "#F1F5F9",
        },
      },
    },
  };

    
    return (
        <div>
            <div className="bg-blue-500 w-full h-22 flex items-center justify-center text-white font-bold ">
                <img src="/LOGO_bvm_(vientrang)_(1).png" alt="Logo" className="h-18 mr-4" />
                <h1 className="text-5xl">Dashboard 5S</h1>
            </div>
            <FiveSUpload />
            <div className="flex items-center justify-center mt-4">
                 <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="border border-gray-300 px-4 py-2 mt-4 w-1/2 rounded-lg"
                >
                <option value="">Chọn phòng ban</option>

               {departments.map((dept) => (
                  <option
                    key={dept.department_code}
                    value={dept.department_code}
                  >
                    {dept.name}
                  </option>
                ))}
            </select>
            </div>

            <div className="flex flex-wrap justify-center gap-20 mt-4 ">
                <div className="w-90 h-40 border border-blue-500 mt-2 rounded-2xl">
                    <div className="bg-blue-500 w-full h-10 flex items-center justify-center rounded-t-2xl">
                        <h2 className="text-white font-bold text-center text-2xl">Tỷ lệ không đạt 5S</h2>
                    </div>
                    <div className="h-30 flex items-center justify-center">
                        <p className="text-center font-semibold text-blue-500 text-6xl">{failureRate}%</p>
                    </div>
                </div>

                <div className="w-90 h-40 border border-blue-500 mt-2 rounded-2xl">
                    <div className="bg-blue-500 w-full h-10 flex items-center justify-center rounded-t-2xl">
                        <h2 className="text-white font-bold text-center text-2xl">Tỷ lệ khắc phục tồn tại 5S</h2>
                    </div>
                    <div className="h-30 flex items-center justify-center">
                        <p className="text-center font-semibold text-blue-500 text-6xl">{resolvedRate}%</p>
                    </div>
                </div>
            </div>

            <div className="w-full h-[450px] p-6 mt-6">
                <Bar data={data} options={options} />
                <p className="text-center text-blue-500 text-2xl font-semibold py-2">Biểu đồ xu hướng 5S theo tháng</p>
            </div>

        </div>
    )
}