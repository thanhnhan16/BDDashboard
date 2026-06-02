"use client";

import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

export const export5STemplate = async () => {
  const workbook = new ExcelJS.Workbook();

  // ===== SHEET1 =====
  const worksheet1 = workbook.addWorksheet("5S_EVALUATION");

  // ===== COLUMN WIDTH =====
  worksheet1.columns = [
    { width: 25 },
    { width: 20 },
    { width: 25 },
    { width: 25 },
    { width: 20 },
    { width: 20 },
  ];
  // ===== HEADER =====
  const headerRow = worksheet1.addRow([
    "Khoa/Phòng",
    "Tháng",
    "Tổng tiêu chí 5S (A)",
    "Số tiêu chí đạt (B)",
    "Tỷ lệ đạt (%)",
    "Ghi chú"
  ]);

  headerRow.eachCell((cell) => {
    cell.font = {
      bold: true,
    };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
  });

  // ===== DATA =====
  const departments = [
  "Phòng Tổ chức cán bộ", 
  "Phòng Hành chính quản trị",
   "Phòng Tài chính - Kế toán", 
  "Phòng Điều dưỡng", 
  "Phòng Kế hoạch tổng hợp", 
  "Phòng Vật tư, thiết bị y tế", 
  "Phòng Công nghệ thông tin",
  "Phòng Quản lý chất lượng", 
  "Phòng Công tác xã hội",
  "Phòng Chỉ đạo tuyến",
  "Khoa Cấp cứu",
  "Khoa Giác mạc", 
  "Khoa Glaucoma", 
  "Khoa Dịch kính võng mạc", 
  "Khoa Mắt Nhi",
  "Khoa Khúc xạ", 
  "Khoa Tạo hình thẩm mỹ - Thần kinh nhãn khoa", 
  "Khoa Tổng hợp",
  "Khoa khám mắt",
  "Khoa Gây mê hồi sức", 
  "Khoa Dinh dưỡng",
  "Khoa Dược", 
  "Khoa Kiểm soát nhiễm khuẩn", 
  "Khoa Xét nghiệm",
  "Khoa Chẩn đoán hình ảnh",  

];
    let currentRow = 2;
  departments.forEach((dept) => {
    
   
   const cellA = worksheet1.getCell(`A${currentRow}`)
   cellA.value = dept;
   cellA.alignment = {
    vertical: "middle",
    horizontal: "center",
    wrapText: true,
  };
  cellA.border = {
    top: { style: "thin" },
    left: { style: "thin" },
    bottom: { style: "thin" },
    right: { style: "thin" },
  };

    const criterias = [
      "Sàng lọc",
      "Sắp xếp",
      "Sạch sẽ",
      "Săn sóc",
      "Sẵn sàng"
    ];
    
    const ROWS_PER_MONTH = criterias.length;

    worksheet1.mergeCells(`B${currentRow}:B${currentRow + ROWS_PER_MONTH - 1}`);

    const cellB = worksheet1.getCell(`B${currentRow}`);
    cellB.alignment = {
      vertical: "middle",
      horizontal: "center",
      wrapText: true,
    };
    cellB.border = {
    top: { style: "thin" },
    bottom: { style: "thin" },
    right: { style: "thin" },
  };

    // ===== 4 TIÊU CHÍ =====
    criterias.forEach((criteria, index) => {

      const row = currentRow + index;
      const cellC = worksheet1.getCell(`C${row}`);
      cellC.value = criteria;
      cellC.border = {
            top: { style: "thin" },
            bottom: { style: "thin" },
        };

      // ===== DROPDOWN =====
    const cellD = worksheet1.getCell(`D${row}`);
    cellD.dataValidation = {
      type: "list",
      allowBlank: false,
      formulae: ['"Đạt,Không đạt"'],
    };
    cellD.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
    };

    // ===== AUTO CALCULATE =====
    const cellE = worksheet1.getCell(`E${row}`);
    cellE.value = {
      formula: `IF(D${row}="Đạt",20,0)`,
    };
    cellE.border = {
      top: { style: "thin" },
      bottom: { style: "thin" },
    };

    const cellF = worksheet1.getCell(`F${row}`);
    cellF.border = {
      top: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
    });

     worksheet1.mergeCells(`A${currentRow}:A${currentRow +  ROWS_PER_MONTH - 1}`);
    currentRow +=  ROWS_PER_MONTH;

});

 // ===== SHEET 2 =====
  const worksheet2 = workbook.addWorksheet("5S_ISSUE");
     worksheet2.columns = [
    { width: 25 },
    { width: 20 },
    { width: 25 },
    { width: 25 },
    { width: 20 },
    { width: 20 },
  ];
  // ===== HEADER =====
  const headerRow2 = worksheet2.addRow([
    "Khoa/Phòng",
    "Tháng",
    "Tổng tồn tại (A)",
    "Số đã khắc phục (B)",
    "Tỷ lệ khắc phục (%)",
    "Ghi chú"
  ]);

  headerRow2.eachCell((cell) => {
    cell.font = {
      bold: true,
    };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
  });

    let currentRow2 = 2;
  departments.forEach((dept) => { 
   const cellAs2 = worksheet2.getCell(`A${currentRow2}`)
   cellAs2.value = dept;
   cellAs2.alignment = {
    vertical: "middle",
    horizontal: "center",
    wrapText: true,
  };
  cellAs2.border = {
    top: { style: "thin" },
    left: { style: "thin" },
    bottom: { style: "thin" },
    right: { style: "thin" },
  };


    const cellBs2 = worksheet2.getCell(`B${currentRow2}`);
    cellBs2.alignment = {
      vertical: "middle",
      horizontal: "center",
      wrapText: true,
    };
    cellBs2.border = {
    top: { style: "thin" },
    bottom: { style: "thin" },
  };

    const cellCs2 = worksheet2.getCell(`C${currentRow2}`);
    cellCs2.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
    };
        
    const cellDs2 = worksheet2.getCell(`D${currentRow2}`);
    cellDs2.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
    };
    const cellEs2 = worksheet2.getCell(`E${currentRow2}`);
    cellEs2.value = {
      formula: `IF(C${currentRow2}=0,"",D${currentRow2}/C${currentRow2})`,
    };
    cellEs2.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
    };
    const cellFs2 = worksheet2.getCell(`F${currentRow2}`);
    cellFs2.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
    };
    currentRow2 += 1 ;

});

  // ===== EXPORT =====
  const buffer = await workbook.xlsx.writeBuffer();

  saveAs(
    new Blob([buffer]),
    "5S-template.xlsx"
  );
};