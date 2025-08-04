import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import * as XLSX from "xlsx";
import { Geist, Geist_Mono } from "next/font/google";
// import styles from "@/styles/Home.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const bankCodeMap = {
  "Agricultural Development Bank Ltd.": "0301",
  "Best Finance Company Ltd.": "7516",
  "Central Finance Ltd": "9906",
  "Citizens Bank International Ltd.": "2001",
  "Everest Bank Ltd.": "1001",
  "Excel Development Bank Ltd.": "7502",
  "Garima Bikas Bank Ltd.": "6601",
  "Global IME Bank Ltd.": "1901",
  "Goodwill Finance Ltd.": "9001",
  "Green Development Bank Ltd.": "7517",
  "Guheswori Merchant Banking and Finance Ltd.": "9915",
  "Gurkhas Finance Ltd.": "8301",
  "Himalayan Bank Ltd.": "0701",
  "ICFC Finance Ltd.": "9919",
  "Jyoti Bikash Bank Ltd": "6001",
  "Kamana Sewa Bikas Bank Ltd.": "6801",
  "Kumari Bank Ltd.": "1601",
  "Laxmi Sunrise Bank Ltd.": "2201",
  "Lumbini Bikas Bank Ltd.": "5401",
  "Machhapuchchhre Bank Ltd.": "1501",
  "Mahalaxmi Bikas Bank Ltd.": "9931",
  "Manjushree Finance Ltd.": "9935",
  "Miteri Development Bank Ltd.": "7509",
  "Muktinath Bikas Bank Ltd.": "7201",
  "Nabil Bank Ltd.": "0401",
  "NIC Asia Bank Ltd.":"2301",
  "Nepal Bank Ltd.": "0101",
  "Nepal Investment Mega Bank Ltd.": "0501",
  "Nepal SBI Bank Ltd.": "0801",
  "NMB Bank Ltd.": "2501",
  "Pokhara Finance Ltd.": "9905",
  "Prabhu Bank Ltd.": "2601",
  "Prime Commercial Bank Ltd.": "2101",
  "Progressive Finance Co. Ltd.": "9902",
  "Rastriya Banijya Bank Ltd.": "0201",
  "Reliance Finance Ltd.": "9939",
  "Samriddhi Finance Company Ltd.": "9911",
  "Sanima Bank Ltd.": "4501",
  "Saptakoshi Development Bank Ltd.": "5901",
  "Shangrila Development Bank Ltd.": "7301",
  "Shine Resunga Development Bank Ltd.": "8101",
  "Shree Investment & Finance Co. Ltd.": "9201",
  "Siddhartha Bank Ltd.": "1801",
  "Standard Chartered Bank Nepal Ltd.": "0601",
};

export default function Home() {
  const [fileName, setFileName] = useState("");
  const [khaltiData, setKhaltiData] = useState([]);
  const [bankData, setBankData] = useState([]);
  const [missingBankData, setMissingBankData] = useState([]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data, { type: "array" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const json = XLSX.utils.sheet_to_json(sheet);

    const today = new Date().toISOString().split("T")[0];

    const transformed = json.map((row) => ({
      transactionAmount: row["Net payout"] || 0,
      bankName: row["Bank name"]?.trim() || "",
      accountNumber: row["Bank account number"] || "",
      accountHolder: row["Name of bank account holder"] || "",
      remarks1: `Settlement till ${today}`,
      remarks2: row["ID"] || "",
    }));

    const khalti = transformed.filter((row) =>
      row.bankName.toLowerCase().includes("khalti")
    );
    const missing = transformed.filter((row) => row.bankName === "");
    const bank = transformed.filter(
      (row) => row.bankName !== "" && !row.bankName.toLowerCase().includes("khalti")
    );

    setKhaltiData(khalti);
    setBankData(bank);
    setMissingBankData(missing);
  };

const exportToExcel = (data, filename, isBankFile = false) => {
  const headers = [
    "Transaction Amount (*)",
    isBankFile
      ? "Creditor Bank Code (Max 4 Digits*)"
      : "Creditor Bank Name",
    "Creditor Account Number (Max 20 Characters*)",
    "Creditor Account Name (Max 140 Characters*)",
    "Remarks 1/End to end Id (Max 30 Characters*)",
    "Remarks 2",
  ];

  const aoa = [headers, ...data.map((row) => [
    row.transactionAmount,
    row.bankName,
    row.accountNumber,
    row.accountHolder,
    row.remarks1,
    row.remarks2,
  ])];

  const sheet = XLSX.utils.aoa_to_sheet(aoa);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, sheet, "Sheet1");
  XLSX.writeFile(workbook, filename);
};


  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <Head>
        <title>Excel Split & Download</title>
        <meta name="description" content="Excel file split and export" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div
        // className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}
      >
        <main >
          <h1
        
          > VeloNepa Financial File Formatting
            </h1>

          <h2>Upload Excel File</h2>
          <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
          {fileName && <p>Uploaded: {fileName}</p>}

          {(khaltiData.length > 0 ||
            bankData.length > 0 ||
            missingBankData.length > 0) && (
            <div style={{ marginTop: "1.5rem" }}>
              {khaltiData.length > 0 && (
                <button
                  onClick={() =>
                    exportToExcel(khaltiData, `khalti-${today}.xlsx`)
                  }
                  style={{ marginRight: "1rem" }}
                >
                  Download Khalti File
                </button>
              )}
              {bankData.length > 0 && (
         <button
  onClick={() => {
    const bankDataWithCodes = bankData.map((row) => {
      const code = bankCodeMap[row.bankName] || row.bankName;
      return { ...row, bankName: code };
    });
    exportToExcel(bankDataWithCodes, `bank-${today}.xlsx`, true);
  }}
  style={{ marginRight: "1rem" }}
>
  Download Bank File
</button>

              )}
              {missingBankData.length > 0 && (
                <button
                  onClick={() =>
                    exportToExcel(missingBankData, `missing-bank-${today}.xlsx`)
                  }
                >
                  Download Missing Bank File
                </button>
              )}
            </div>
          )}
        </main>

        <footer >
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Built By Gaurab Aryal
          </a>
        </footer>
      </div>
    </>
  );
}
