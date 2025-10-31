import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { PDFDocument } from "pdf-lib";
import React, { useRef, useState } from "react";

export default function ExportPDFPage({ data }: { data: any }) {
    const [loading, setLoading] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    // ✅ Header mặc định cho mỗi trang
    const createHeaderElement = (title?: string) => {
        const header = document.createElement("div");
        header.style.position = "absolute";
        header.style.top = "20px";
        header.style.left = "0";
        header.style.right = "0";
        header.style.textAlign = "center";
        header.style.fontSize = "14px";
        header.style.fontWeight = "bold";
        header.textContent = title || "Lumir Psychological Report";
        return header;
    };

    // ✅ Footer mặc định cho mỗi trang
    const createFooterElement = (pageNumber: number) => {
        const footer = document.createElement("div");
        footer.style.position = "absolute";
        footer.style.bottom = "20px";
        footer.style.left = "0";
        footer.style.right = "0";
        footer.style.textAlign = "center";
        footer.style.fontSize = "12px";
        footer.textContent = `Trang ${pageNumber}`;
        return footer;
    };


    // ✅ Hàm chính export PDF
    const handleExportPdf = async () => {
        if (loading) return;
        setLoading(true);

        const container = contentRef.current;
        if (!container || !data) {
            alert("Dữ liệu chưa sẵn sàng");
            setLoading(false);
            return;
        }

        await new Promise((r) => setTimeout(r, 300));

        const pdfWidth = 210; // mm
        const pdfBlobs: Blob[] = [];
        const sections = container.querySelectorAll("section");

        if (sections.length === 0) {
            alert("Không tìm thấy section nào trong nội dung PDF!");
            setLoading(false);
            return;
        }

        // 🔹 Duyệt qua từng section
        for (let sectionIndex = 0; sectionIndex < sections.length; sectionIndex++) {
            const section = sections[sectionIndex] as HTMLElement;

            // Tạo khung riêng cho mỗi section
            const pageContainer = document.createElement("div");
            pageContainer.style.width = "794px"; // ~ A4
            pageContainer.style.minHeight = "1122px";
            pageContainer.style.background = "white";
            pageContainer.style.padding = "100px 42px 80px 42px";
            pageContainer.style.boxSizing = "border-box";
            pageContainer.style.position = "relative";

            // ✅ Header
            const title = section.dataset?.title || `Section ${sectionIndex + 1}`;
            const header = createHeaderElement(title);
            pageContainer.appendChild(header);

            // ✅ Nội dung chính
            const clonedSection = section.cloneNode(true) as HTMLElement;
            clonedSection.style.marginTop = "24px";
            pageContainer.appendChild(clonedSection);

            // ✅ Footer
            const footer = createFooterElement(sectionIndex + 1);
            pageContainer.appendChild(footer);

            document.body.appendChild(pageContainer);

            // ✅ Chụp thành ảnh
            const canvas = await html2canvas(pageContainer, {
                scale: 1,
                useCORS: true,
                backgroundColor: "#ffffff",
            });

            document.body.removeChild(pageContainer);

            const imgData = canvas.toDataURL("image/png", 0.9);
            const pagePdf = new jsPDF("p", "mm", "a4");
            const imgProps = pagePdf.getImageProperties(imgData);
            const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pagePdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);

            const blob = pagePdf.output("blob");
            pdfBlobs.push(blob);
        }

        // 🔹 Gộp tất cả PDF section lại
        const mergedPdf = await PDFDocument.create();
        for (const blob of pdfBlobs) {
            const pdfBytes = await blob.arrayBuffer();
            const pdf = await PDFDocument.load(pdfBytes);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }

        const mergedPdfFile = await mergedPdf.save({
            useObjectStreams: true,
            addDefaultPage: false,
        });
        const arrayBuffer = Uint8Array.from(mergedPdfFile);
        const finalBlob = new Blob([arrayBuffer], { type: "application/pdf" });
        const url = URL.createObjectURL(finalBlob);

        // ✅ Tải file
        const link = document.createElement("a");
        link.href = url;
        link.download = "Lumir_Report.pdf";
        link.click();

        setLoading(false);
    };


    return (
        <div style={{ padding: 32 }}>
            <style >
                {`
                    ul {
                    list-style: none;
                    padding-left: 12px;
                    }
                    li {
                    position: relative;
                    padding-left: 14px;
                    }
                    li::before {
                    content: "•";
                    position: absolute;
                    left: 0;
                    top: 0;
                    }
                `}
            </style>
            <button
                onClick={handleExportPdf}
                disabled={loading}
                style={{
                    background: "#007bff",
                    color: "white",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                {loading ? "Đang xuất PDF..." : "Xuất báo cáo PDF"}
            </button>

            {/* ✅ Nội dung hiển thị */}
            <div ref={contentRef} style={{ marginTop: 32 }}>
                {data && (<div className="pdfPage" dangerouslySetInnerHTML={{ __html: data }}></div>
                )}
            </div>
        </div>
    );
}
