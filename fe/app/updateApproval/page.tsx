"use client";

import { useEffect, useState } from "react";

import { API_URL } from "@/app/lib/api";
import axios from "axios";

export default function ImportHistoryPage() {

  const [histories, setHistories] = useState<any[]>([]);
  const [departments, setDepartments] = useState<
      {
        department_code: number;
        name: string;
      }[]
    >([]);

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

    const getDepartmentName =
  ( departmentCode: number | string) => {
    const department = departments.find((item) =>
      item.department_code.toString() ===departmentCode.toString());

    return (
      department?.name|| "Không xác định" );
};

  // LOAD 

  const fetchPending =
    async () => {
      try {
        const response = await axios.get( `${API_URL}/api/import_histories/pending` );
        const data = await response.data;
        setHistories(data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchAll =
    async () => {
      try {
        const response = await axios.get( `${API_URL}/api/import_histories` );
        const data = await response.data;
        setHistories(data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchApproved =
    async () => {
      try {
        const response = await axios.get( `${API_URL}/api/import_histories/approved` );
        const data = await response.data;
        setHistories(data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchRejected =
    async () => {
      try {
        const response = await axios.get( `${API_URL}/api/import_histories/rejected` );
        const data = await response.data;
        setHistories(data);
      } catch (error) {
        console.error(error);
      }
    };

  // APPROVE
const handleApprove =
  async (id: number) => {
    try {
      const response =
        await fetch(
           `${API_URL}/api/imports/${id}/approve`,
          {
            method: "PATCH",
          }
        );

      if (!response.ok) {
        throw new Error( "Phê duyệt thất bại", );
      }
      const data =  await response.json();
      alert(data.message);
      fetchPending();
    } catch (error) {
      console.error( "Approve error:",  error, );
      alert( "Có lỗi xảy ra khi phê duyệt",);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

   // REJECT
  const handleReject =
  async (id: number) => {
    try {
      const response =
        await fetch(
          `${API_URL}/api/imports/${id}/reject`,
          {
            method: "PATCH",
          }
        );

      if (!response.ok) {
        throw new Error("Từ chối thất bại", );
      }
      const data =await response.json();
      alert(data.message);
      fetchPending();

    } catch (error) {
      console.error(error);
      alert( "Có lỗi xảy ra", );
    }
  };

  const getStatus =(status: string) => {
    switch (status) {
      case "PENDING": return "Đang chờ duyệt";
      case "APPROVED": return "Đã duyệt";
      case "REJECTED": return "Đã từ chối";
      default: return "Không xác định";
    }
  };
  return (
    <div className="p-10 space-y-10">
      <h1 className="text-3xl font-bold">
        Danh sách yêu cầu cập nhật
      </h1>

      <div className="flex gap-4">
        <button className="bg-gray-300 w-30 h-10 rounded-lg hover:bg-gray-400" onClick={fetchAll}>
          Tất cả
        </button>
        <button className="bg-gray-300 w-30 h-10 rounded-lg hover:bg-gray-400" onClick={fetchPending}>
          Chờ duyệt
        </button>
        <button className="bg-gray-300 w-30 h-10 rounded-lg hover:bg-gray-400" onClick={fetchApproved}>
          Đã duyệt
        </button>
        <button className="bg-gray-300 w-30 h-10 rounded-lg hover:bg-gray-400" onClick={fetchRejected}>
          Đã từ chối
        </button>
      </div>
      
      {histories.map(
        (history) => {

          // PARSE JSON
          const oldEvaluations = JSON.parse( history.old_data_evaluations );
          const newEvaluations = JSON.parse( history.raw_data_evaluations );
          const oldIssues = JSON.parse(history.old_data_issues );
          const newIssues = JSON.parse( history.raw_data_issues );

          // MERGE OLD + NEW

          const evaluationCompare =
            oldEvaluations.map(
              (
                oldItem: any,
                index: number
              ) => ({
                oldData: oldItem,
                newData: newEvaluations[ index],
              })
            );

          const issueCompare =
            oldIssues.map(
              (
                oldItem: any,
                index: number
              ) => ({
                oldData: oldItem,
                newData: newIssues[index],
              })
            );

          return (

            <div
              key={history.id}
              className=" border rounded-xl p-6 shadow-lg bg-white space-y-8 " >

              {/* HEADER */}
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">
                  Request #{history.id}

                </h2>

                <p>
                  Tên File:
                  {" "}
                  {history.file_name}
                </p>

                <p> 
                  Trạng thái:
                  {" "}
                  <span className={`font-bold ${history.status === 'PENDING' ? 'text-orange-500' : history.status === 'APPROVED' ? 'text-green-500' : 'text-red-500'}`}>
                    {getStatus(history.status)}
                  </span>
                </p>
                <p> 
                  Thời điểm gửi yêu cầu:
                  {" "}
                  {new Date(history.created_at).toLocaleString()}
                </p>
                <p> 
                  Thời điểm duyệt yêu cầu:
                  {" "}
                  {history.approved_at ? new Date(history.approved_at).toLocaleString() : ""}
                </p>

              </div>

              {/* EVALUATIONS */}

              <div className="space-y-4">

                <h3 className="text-xl font-bold">
                  5S EVALUATION
                </h3>

                <table className="w-full border">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border p-2">
                        Khoa/Phòng
                      </th>

                      <th className="border p-2">
                        Tiêu chí 5S
                      </th>

                      <th className="border p-2">
                        Tiêu chí đạt cũ
                      </th>

                      <th className="border p-2">
                        Tiêu chí đạt mới
                      </th>
                    </tr>
                  </thead>
                  <tbody>

                    {evaluationCompare.map(
                      (
                        item: any,
                        index: number
                      ) => {
                        const changed = item.oldData.is_passed !==item.newData.is_passed;
                        return (
                          <tr key={index} >

                            <td className="border p-2">
                              {getDepartmentName(item.oldData.department_code)}
                            </td>

                            <td className="border p-2">
                              {item.oldData.criterion_name }
                            </td>

                            <td className="border p-2">
                              {item.oldData.is_passed
                                ? "Đạt"
                                : "Không đạt"}
                            </td>

                            <td
                              className={` border p-2 font-bold ${ changed ? "text-red-600" : ""}`}>
                              {item.newData
                                .is_passed
                                ? "Đạt"
                                : "Không đạt"}
                            </td>

                          </tr>
                        );
                      }
                    )}

                  </tbody>
                </table>

              </div>

              {/* ISSUES */}

              <div className="space-y-4">

                <h3 className="text-xl font-bold">
                  5S ISSUES
                </h3>

                <table className="w-full border">
                  <thead>

                    <tr className="bg-gray-200">

                      <th className="border p-2">
                        Khoa/Phòng
                      </th>

                      <th className="border p-2">
                        Tổng tồn tại cũ
                      </th>

                      <th className="border p-2">
                        Tổng tồn tại mới
                      </th>

                      <th className="border p-2">
                        Số lỗi đã khắc phục cũ
                      </th>

                      <th className="border p-2">
                        Số lỗi đã khắc phục mới
                      </th>
                    </tr>
                  </thead>
                  <tbody>

                    {issueCompare.map(
                      (
                        item: any,
                        index: number
                      ) => {
                        const changedTotal =item.oldData.total_issues !==item.newData.total_issues;
                        const changedResolved =item.oldData.resolved_issues !==item.newData.resolved_issues;
                        return (

                          <tr key={index}>
                            <td className="border p-2">
                              {getDepartmentName(item.oldData.department_code)}
                            </td>

                            <td className="border p-2">
                              {item.oldData.total_issues}
                            </td>

                            <td
                              className={`border p-2 font-bold ${changedTotal ? "text-red-600" : ""}`}>
                              {item.newData.total_issues}
                            </td>

                            <td className="border p-2">
                              {item.oldData.resolved_issues}
                            </td>

                            <td className={`border p-2 font-bold ${changedResolved ? "text-red-600" : ""}`}>
                              {item.newData.resolved_issues}
                            </td>
                          </tr>
                        );
                      }
                    )}
                  </tbody>
                </table>

              </div>

              {/* BUTTON */}
              <div className={`flex justify-between ${history.status === 'PENDING' ? '' : 'hidden'}`}>
                <button
                  onClick={() => handleApprove( history.id) }
                  className=" bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 " >
                  Phê duyệt
                </button>
                <button
                  onClick={() => handleReject( history.id) }
                  className=" bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 " >
                  Từ chối
                </button>
              </div>
              
            </div>
          );
        }
      )}

    </div>
  );
}