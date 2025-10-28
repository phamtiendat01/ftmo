import { StarNameMap } from "pages/Numerology/DetailStar";
import { mixGetV1 } from "services/mixin";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-oklch";
import { PDFDocument } from "pdf-lib";
import { useEffect, useRef, useState } from "react";
// @ts-ignore
import './../pdf.css';
import { useTranslation } from "react-i18next";

const FreePDF = () => {
    const [data, setData] = useState<any>("");
    const [loading, setLoading] = useState(false);
    const { i18n } = useTranslation();
    const currentLang = i18n.language;
    const contentRef = useRef<HTMLDivElement>(null);

    const documentMap = [
        {
            section: "Core Indices",
            section_id: "core_indices",
            section_full_name: {
                en: "Core Indices",
                vi: "Chỉ số cốt lõi"
            },
            items: [
                {
                    name: "Path-Potential Alignment (PPA)",
                    slug: "PPA",
                    id: ["5"]
                },
                {
                    name: "Skill Potential Index (SPI)",
                    slug: "SPI",
                    id: ["11"]
                },
                {
                    name: "Path-Potential Alignment Index (PPAI)",
                    slug: "PPAI",
                    id: ["5"]
                },
                {
                    name: "Emotional Drive Index (EDI)",
                    slug: "EDI",
                    id: ["3"]
                }
            ]
        },
        {
            section: "Indicators of behavior, emotions, and personal discipline",
            section_id: "supplementary_indices",
            section_full_name: {
                en: "Indicators of behavior, emotions, and personal discipline",
                vi: "Chỉ số về hành vi, cảm xúc, kỷ luật cá nhân"
            },
            items: [
                {
                    name: "Crisis Management Index (CMI)",
                    slug: "CMI",
                    id: ["9"]
                },
                {
                    name: "Inner-Outer Coherence Index (IOCI)",
                    slug: "IOCI",
                    id: ["5"]
                },
                {
                    name: "Market Persona Index (MPI)",
                    slug: "MPI",
                    id: ["6"]
                },
                {
                    name: "Resilience Index (RI)",
                    slug: "RI",
                    id: ["8"]
                },
                {
                    name: "Trading Attitude Index (TAI)",
                    slug: "TAI",
                    id: ["7"]
                }
            ]
        },
        {
            section: "MINDSET INDEX",
            section_id: "mindset_index",
            section_full_name: {
                en: "MINDSET INDEX",
                vi: "CHỈ SỐ VỀ TƯ DUY, RA QUYẾT ĐỊNH, MINDSET"
            },
            items: [
                {
                    name: "Natural Edge Index (NEI)",
                    slug: "NEI",
                    id: ["4"]
                },
                {
                    name: "Strength Amplifier Index (SAI)",
                    slug: "SAI",
                    id: ["4"]
                },
                {
                    name: "Analytical Reasoning Index (ARI)",
                    slug: "ARI",
                    id: ["4"]
                },
                {
                    name: "Behavioral Liability Index (BLI)",
                    slug: "BLI",
                    id: ["4"]
                },
                {
                    name: "Weakness Map Index (WMI)",
                    slug: "WMI",
                    id: ["4"]
                },
                {
                    name: "Subconscious Stability Index (SSI)",
                    slug: "SSI",
                    id: ["4"]
                },
            ]
        },
        {
            section: "Time and sentiment index",
            section_id: "time_sentiment_index",
            section_full_name: {
                en: "Time and sentiment index",
                vi: "Chỉ số về thời gian và biến động tâm lý "
            },
            items: [
                {
                    name: "Cohort Influence Index (CII)",
                    slug: "CII",
                    id: ["8"]
                },
                {
                    name: "TRADING CYCLE INDEX (TCI)",
                    slug: "TCI",
                    id: ["5"]
                },
                {
                    name: "Behavioral Challenge Index (BCI)",
                    slug: "BCI",
                    id: ["3"]
                },
                {
                    name: "Annual Momentum Index (AMI)",
                    slug: "AMI",
                    id: ["5"]
                },
            ]
        }
    ]

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const allRequests: Promise<string | null>[] = [];
                let sectionIndex = 0;
                for (const section of documentMap) {
                    const sectionIntro = `
                        <section 
                            class="section-intro exclude-list" 
                            data-section="${section.section_id}" 
                            style=""
                        >
                            <h1 style="text-align: center; font-size: 38px;">
                            ${((section.section_full_name as Record<string, string>)[currentLang] || section.section_full_name['en'])}
                            </h1>
                            <ul style="padding-left: 58px; color: #00B050; font-weight: bold;">
                            ${section.items
                            .map((item, idx) => `
                                <li style="font-size: 24px; line-height: 1.6;">${idx + 1}. ${item.name}</li>
                                `)
                            .join("")}
                            </ul>
                        </section>
                        `;
                    allRequests.push(Promise.resolve(sectionIntro));
                    sectionIndex++;

                    for (const item of section.items) {
                        for (const id of item.id) {
                            const slugFormat = StarNameMap.find((x) => x.code === item.slug);
                            if (!slugFormat) continue;

                            const req = mixGetV1(
                                `/api/v1/be/numerology_indices?key=${slugFormat.key}&number=${id}&page=1&limit=1`
                            )
                                .then((res) => {
                                    if (res.status && res.data?.items?.[0]?.description) {
                                        const descRaw = res.data.items[0].description;
                                        let html = "";
                                        try {
                                            const parsed = typeof descRaw === "string" ? JSON.parse(descRaw) : descRaw;
                                            if (typeof parsed === "string") {
                                                html = parsed;
                                            } else if (parsed && typeof parsed === "object") {
                                                // prefer currentLang, fallback to en, then vi, then whole object
                                                html = (parsed as Record<string, any>)[currentLang] ?? parsed.en ?? parsed.vi ?? JSON.stringify(parsed);
                                            } else {
                                                html = "";
                                            }
                                        } catch (err) {
                                            console.warn("Failed to parse description JSON:", err);
                                            html = String(descRaw || "");
                                        }
                                        return `<h2 class="section-heading" data-section="${section.section_id}" style="page-break-before: always; break-before: page;"></h2>${html}<div style="page-break-after: always; break-after: page;"></div>`;
                                    }
                                    return null;
                                })
                                .catch((err) => {
                                    console.error(`Error fetching ${item.slug}:`, err);
                                    return null;
                                });

                            allRequests.push(req);
                        }
                    }
                }

                // Chờ tất cả API hoàn tất
                const results = await Promise.all(allRequests);

                // Gộp kết quả hợp lệ
                const mergedHTML = results.filter(Boolean).join("");

                setData(mergedHTML);
            } catch (error) {
                console.error("Fetch all data failed:", error);
            }
        };

        fetchAllData();
    }, []);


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

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = 210;
        const pdfHeight = 297;

        const pageMargin = 0; // lề
        const usableHeight = pdfHeight - pageMargin * 2;

        const topLevelBlocks = Array.from(container.children) as HTMLElement[];

        // container tạm để đo chiều cao từng trang
        const tempPage = document.createElement("div");
        tempPage.style.width = "794px";
        tempPage.style.padding = "80px 42px";
        tempPage.style.boxSizing = "border-box";
        tempPage.style.background = "white";
        tempPage.style.position = "relative";
        tempPage.style.left = "-9999px";
        tempPage.className = "pdfPage";
        document.body.appendChild(tempPage);

        let currentHeight = 0;
        let currentGroup: HTMLElement[] = [];
        const groupedPages: HTMLElement[][] = [];

        for (const block of topLevelBlocks) {
            const clone = block.cloneNode(true) as HTMLElement;
            tempPage.appendChild(clone);

            const blockHeight = clone.offsetHeight;

            // if this block is a section heading, force a new page start
            const isSectionIntro = clone.classList?.contains?.("section-intro");
            if (isSectionIntro) {
                if (currentGroup.length > 0) {
                    groupedPages.push(currentGroup);
                }
                // make the section intro a standalone page
                groupedPages.push([block]);
                currentGroup = [];
                currentHeight = 0;
                tempPage.innerHTML = "";
                continue;
            }
            const isSectionHeading =
                (clone.matches && clone.matches("h2.section-heading")) ||
                !!clone.querySelector?.("h2.section-heading");

            if (isSectionHeading) {
                if (currentGroup.length > 0) {
                    groupedPages.push(currentGroup);
                }
                currentGroup = [block];
                currentHeight = blockHeight;

                tempPage.innerHTML = "";
                tempPage.appendChild(clone);
                continue;
            }

            if (currentHeight + blockHeight > 1122 - 300) {
                const tag = block.tagName?.toLowerCase();
                const blockStyles = window.getComputedStyle(block);

                if (tag === "ul" || tag === "ol") {
                    const prev = currentGroup.pop();
                    if (prev) {
                        const prevClone = prev.cloneNode(true) as HTMLElement;
                        tempPage.innerHTML = "";
                        tempPage.appendChild(prevClone);
                        const prevHeight = prevClone.offsetHeight;

                        // ✅ chỉ push 1 lần
                        groupedPages.push(currentGroup);
                        currentGroup = [prev, block];
                        currentHeight = prevHeight + blockHeight;
                    } else {
                        groupedPages.push(currentGroup);
                        currentGroup = [block];
                        currentHeight = block.offsetHeight;
                    }
                } else {
                    groupedPages.push(currentGroup);
                    currentGroup = [block];
                    currentHeight = block.offsetHeight;
                }

                tempPage.innerHTML = "";
                tempPage.appendChild(block.cloneNode(true));
            } else {
                currentGroup.push(block);
                currentHeight += blockHeight;
            }
        }

        // cuối vòng lặp nhớ push trang cuối
        if (currentGroup.length > 0) groupedPages.push(currentGroup);

        document.body.removeChild(tempPage);

        const pdfBlobs: Blob[] = [];

        for (let pageIndex = 0; pageIndex < groupedPages.length; pageIndex++) {
            const pageBlocks = groupedPages[pageIndex];

            const pageContainer = document.createElement("div");
            pageContainer.style.width = "794px";
            pageContainer.style.minHeight = "1122px";
            pageContainer.style.background = "white";
            // top padding should account for header height, bottom padding for footer height
            pageContainer.style.padding = "48px 32px 60px 32px";
            pageContainer.style.boxSizing = "border-box";
            pageContainer.style.position = "relative";

            // append content blocks
            pageBlocks.forEach((b) => pageContainer.appendChild(b.cloneNode(true)));

            // add header and footer (use the factory functions)
            if (typeof createHeaderElement === "function") {
                const headerEl = createHeaderElement();
                pageContainer.appendChild(headerEl);
            }
            if (typeof createFooterElement === "function") {
                const footerEl = createFooterElement(pageIndex + 1);
                pageContainer.appendChild(footerEl);
            }

            document.body.appendChild(pageContainer);

            const canvas = await html2canvas(pageContainer, {
                scale: 1,
                useCORS: true,
                backgroundColor: "#ffffff",
            });

            document.body.removeChild(pageContainer);

            const imgData = canvas.toDataURL("image/jpg");
            const imgProps = pdf.getImageProperties(imgData);
            const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

            const pagePdf = new jsPDF("p", "mm", "a4");
            pagePdf.addImage(imgData, "jpg", 0, 0, pdfWidth, imgHeight);
            const blob = pagePdf.output("blob");
            pdfBlobs.push(blob);
        }

        // Gộp lại
        const mergedPdf = await PDFDocument.create();
        for (const blob of pdfBlobs) {
            const pdfBytes = await blob.arrayBuffer();
            const pdf = await PDFDocument.load(pdfBytes);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }

        const mergedPdfFile = await mergedPdf.save();
        const final8Array = new Uint8Array(mergedPdfFile);
        const finalBlob = new Blob([final8Array], { type: "application/pdf" });
        const url = URL.createObjectURL(finalBlob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "FreePDF_Result.pdf";
        link.click();

        setLoading(false);
    };

    return (
        <div style={{ padding: 20 }}>
            <button
                onClick={handleExportPdf}
                disabled={loading}
                style={{
                    padding: "8px 16px",
                    background: "#2563eb",
                    color: "white",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    marginBottom: "16px",
                }}
            >
                {loading ? "Đang tạo PDF..." : "Tải PDF"}
            </button>

            <div
                ref={contentRef}
                className="pdfPage"
                style={{
                    width: "794px",
                    margin: "0 auto",
                    padding: "20px",
                    background: "white",
                }}
                dangerouslySetInnerHTML={{ __html: data }}
            />
        </div>
    );
};

export default FreePDF;



// Header.tsx
export const createHeaderElement = () => {
    const el = document.createElement("div");
    el.style.width = "100%";
    el.style.textAlign = "center";
    el.style.fontSize = "14px";
    el.style.padding = "8px 0";
    el.style.borderBottom = "1px solid #ddd";
    el.style.color = "#333";
    el.style.position = "absolute";
    el.style.top = "0";
    el.style.left = "0";
    el.style.background = "white";
    el.style.zIndex = "10";
    el.textContent = `Lumir Free PDF Report`;
    return el;
}

// Footer.tsx
export const createFooterElement = (page: number) => {
    const el = document.createElement("div");
    el.style.width = "100%";
    el.style.textAlign = "center";
    el.style.fontSize = "12px";
    el.style.padding = "8px 0";
    el.style.borderTop = "1px solid #ddd";
    el.style.color = "#777";
    el.style.position = "absolute";
    el.style.bottom = "0";
    el.style.left = "0";
    el.style.background = "white";
    el.style.zIndex = "10";
    el.textContent = `Page ${page} — © 2025 Lumir`;
    return el;
};


// Header.tsx
export const Header = () => (
    <div
        style={{
            width: "100%",
            textAlign: "center",
            fontSize: "14px",
            padding: "8px 0",
            borderBottom: "1px solid #ddd",
            color: "#333",
            position: "absolute",
            top: 0,
            left: 0,
            background: "white",
            zIndex: 10,
        }}
    >
        Lumir Free PDF Report
    </div>
);

// Footer.tsx
export const Footer = ({ page }: { page: number }) => (
    <div
        style={{
            width: "100%",
            textAlign: "center",
            fontSize: "12px",
            padding: "8px 0",
            borderTop: "1px solid #ddd",
            color: "#777",
            position: "absolute",
            bottom: 0,
            left: 0,
            background: "white",
            zIndex: 10,
        }}
    >
        Page {page} — © 2025 Lumir
    </div>
);

export const SectionPage = ({ sectionTitle, sectionItem }: { sectionTitle: string; sectionItem: string[] }) => {
    return (
        <div style={{
            marginBottom: "20px",
            height: "1122px",
            width: "794px",
            boxSizing: "border-box",
            padding: "80px 42px",
            background: "white",
        }}>
            <h2>{sectionTitle}</h2>
            <ul>
                {sectionItem.map((item, index) => (
                    <li
                        style={{
                            listStyle: "decimal",
                        }}
                        key={index}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}
