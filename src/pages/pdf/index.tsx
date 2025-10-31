import Footer from "./elements/Footer";
import Header from "./elements/Header";
import NumberCard from "./NumberCard";
import NumberCardRev from "./NumberCardRevStyle";
import { Page33, Page34 } from "./others/OthersPage";
import "./pdf.css";
import TestimonialCard from "./TestimonialCard";
import TriangleChart from "./TriangleChart";
import { QRCode } from "antd";
import jsPDF from "jspdf";
import html2canvas from 'html2canvas-oklch';
import { PDFDocument } from "pdf-lib";
import React, { useRef } from "react";

const name = "Phan Cao Huân"
const dob = "15/07/1987"
const PdfCustomPage = () => {
  const ref = useRef<HTMLDivElement>(null);

  const trimCanvas = (canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas;
    const imageData = ctx!.getImageData(0, 0, width, height);
    const pixels = imageData.data;

    let top = null;
    let bottom = null;

    // tìm vùng pixel thực sự có nội dung (alpha > 0)
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const alpha = pixels[(y * width + x) * 4 + 3];
        if (alpha > 0) {
          top = y;
          break;
        }
      }
      if (top !== null) break;
    }

    for (let y = height - 1; y >= 0; y--) {
      for (let x = 0; x < width; x++) {
        const alpha = pixels[(y * width + x) * 4 + 3];
        if (alpha > 0) {
          bottom = y;
          break;
        }
      }
      if (bottom !== null) break;
    }

    const trimmedHeight = bottom! - top! + 1;
    const newCanvas = document.createElement("canvas");
    newCanvas.width = width;
    newCanvas.height = trimmedHeight;

    newCanvas.getContext("2d")!.putImageData(
      ctx!.getImageData(0, top!, width, trimmedHeight),
      0,
      0
    );

    return newCanvas;
  };


  // nhóm 8 trang
  const generatePdfPart = async (pages: HTMLElement[], partIndex: number) => {
    const pdf = new jsPDF("p", "mm", "a4");

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      const canvas = await html2canvas(page, { scale: 1, useCORS: true });
      const imgData = trimCanvas(canvas).toDataURL("image/png");

      const imgWidth = 210; // A4 width
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    }

    const pdfBytes = pdf.output("arraybuffer");
    console.log(`Xuất xong phần ${partIndex + 1} (${pages.length} trang)`);
    return pdfBytes;
  };

  //  gộp tất cả PDF lại
  const mergePdfs = async (pdfBuffers: ArrayBuffer[]) => {
    const mergedPdf = await PDFDocument.create();

    for (const buffer of pdfBuffers) {
      const pdf = await PDFDocument.load(buffer);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((p) => mergedPdf.addPage(p));
    }

    const mergedBytes = await mergedPdf.save();
    // Ensure blob receives a proper ArrayBuffer/ArrayBufferView (not ArrayBufferLike)
    const arrayBuffer = new Uint8Array(mergedBytes).buffer;
    const blob = new Blob([arrayBuffer], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Final_Merged_PDF.pdf";
    a.click();
  };

  // tổng hợp (chia 8 trang / lần)
  const generatePdf = async () => {
    const container = ref.current;
    if (!container) return;

    const allPages = Array.from(container.children) as HTMLElement[];
    const chunkSize = 8;
    const pdfBuffers: ArrayBuffer[] = [];

    for (let i = 0; i < allPages.length; i += chunkSize) {
      const chunk = allPages.slice(i, i + chunkSize);
      const pdfPart = await generatePdfPart(chunk, i / chunkSize);
      pdfBuffers.push(pdfPart);
    }

    await mergePdfs(pdfBuffers);
  };

  return (
    <div style={{ textAlign: "start" }}>
      <div
        ref={ref}
        style={{
          backgroundColor: "white",
          color: "black",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontSize: "16px",
          fontWeight: 400,
        }}
      >
        <Page1 />
        <Page2 />
        <Page3 />
        <Page4 />
        <Page5 />
        <Page6 />
        <Page7 />
        <Page8 />
        <Page9 />
        <Page10 />
        <Page11 /> 
        <Page12 /> 
        <Page13 /> 
        <Page14 /> 
        <Page15 /> 
        <Page16 />
        <Page17 />
        <Page18 />
        <Page19 /> 
        <Page20 /> 
        <Page21 /> 
        <Page22 /> 
        <Page23 /> 
        <Page24 />
        <Page25 />
        <Page26 />
        <Page27 /> 
        <Page28 /> 
        <Page29 /> 
        <Page30 /> 
        <Page31 /> 
        <Page32 />
        <Page33 />
        <Page34 /> 

      </div>

      <button
        onClick={generatePdf}
        style={{
          padding: "10px 20px",
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Tải PDF
      </button>
    </div>
  );
};

export default PdfCustomPage;

const Page1 = () => {
  const img = "/pdf/fontpage.png"
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  }}>
    <img src={img} alt="cover-11zon" style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
    }} />
    <h1 className="" style={{
      position: "absolute",
      bottom: "38px",
      left: "50%",
      transform: "translate(-50%, -50%)",
      color: "#fff",
      fontSize: "1.75rem",
      fontWeight: "400",
      width: "100%",
      textAlign: "center",
    }}>
      {name.toUpperCase()} - {dob}
    </h1>
  </div>
}

const Page2 = () => {
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "8px",
    position: "relative",
  }}>
    <div style={{
      position: "absolute",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
    }}>
      <h3 style={{
        fontSize: "2rem",
        fontWeight: "600",
        textAlign: "center",
      }}>
        BẢN ĐỒ THÀNH CÔNG
      </h3>
      <h1 className="blueColorText michroma" style={{
        fontSize: "5rem",
        fontWeight: "700",
        textAlign: "center",
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center' }}
        > M
          <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="4.5rem" viewBox="2.281 6.162 64.301 68.07" enable-background="new 0 0 68 89">
            <path fill="#33348C" opacity="1.000000" stroke="none" d="M 36.199 9.846 C 45.845 30.484 55.348 50.783 64.833 71.091 C 64.916 71.268 66.643 74.159 64.849 72.944 C 57.663 69.232 50.535 66.237 44.171 62.075 C 37.34 57.608 31.532 57.834 24.769 62.149 C 18.147 66.374 10.856 69.552 2.958 73.658 C 13.502 51.172 23.54 29.761 33.589 8.355 C 33.796 7.913 34.129 7.53 34.544 6.908 C 35.099 7.864 35.577 8.686 36.199 9.846 M 34.717 28.878 C 34.717 27.188 34.717 25.498 34.717 23.808 C 34.353 23.77 33.989 23.731 33.625 23.693 C 28.352 34.987 23.08 46.281 17.215 58.845 C 22.549 56.102 26.407 53.824 30.5 52.105 C 33.993 50.637 35.026 48.427 34.792 44.78 C 34.473 39.801 34.715 34.786 34.717 28.878 Z"></path>
          </svg>
          P FOR </div> <br /> SUCCESS
      </h1>
      <h4 style={{
        fontSize: "1.25rem",
        fontWeight: "500",
        textAlign: "center",
      }}>
        THẤU HIỂU BẢN THÂN - LÀM CHỦ CUỘC ĐỜI
      </h4>
    </div>
    <div style={{
      position: "absolute",
      bottom: "42px",
      left: "50%",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "1rem",
      transform: "translate(-50%, -50%)",
    }}>
      <h2 className="blueColorText" style={{ margin: 0, fontSize: '2rem', letterSpacing: '3px', fontWeight: 400 }}>{name.toUpperCase()}</h2>
      <h3 className="blueColorText" style={{ margin: 0, fontSize: '1.85rem', letterSpacing: '3px', fontWeight: 400 }}>{dob}</h3>
    </div>
  </div>
};

const Page3 = () => {
  const name = "Phan Cao Huân"
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "8px",
    position: "relative",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={3} />
    <span className="blueColorText" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%", marginBottom: "32px" }}>
      <p className="style-script-italic" style={{ fontSize: "6rem", margin: 0, fontWeight: 500, lineHeight: 1.2 }}>
        Thư Gửi
      </p>
      <p style={{ display: "flex", width: "100%", justifyContent: "flex-end", fontSize: "2rem", paddingRight: '80px', margin: 0, fontWeight: 600, lineHeight: 1.2 }}>
        <i>Từ Những Nhà Sáng Lập</i>
      </p>
    </span>
    <span>
      Thân gửi bạn <span className="blueColorText" style={{ fontWeight: 600 }}>{name}</span>
    </span>
    <p style={{ "textIndent": "2em", textAlign: "justify" }}>
      Ngay lúc này, bạn đang cầm trên tay cuốn <strong>Map for Success - Bản đồ Thành công</strong> của riêng
      bạn. Bản đồ thành công sẽ giúp bạn tìm ra chìa khóa mở cánh cửa tương lai cũng như con
      đường để đi đúng với sứ mệnh mà cuộc đời trao cho bạn.
    </p>
    <p style={{ "textIndent": "2em", textAlign: "justify" }}>
      Người ta nói rằng: <i><strong>"Đừng bắt một con cá phải leo cây".</strong></i> Vì vậy, nếu bạn đang cảm thấy bế
      tắc với sự nghiệp của mình, rất có thể bạn đang là một chú cá loay hoay tìm cách leo lên cây.
      Không phải là bạn kém cỏi, chẳng qua bạn chưa khám phá ra tài năng, sứ mệnh và con đường
      thực sự của mình mà thôi. Cũng có khi, bạn còn chưa nhận ra mình là ai, liệu bạn là một chú cá
      vàng rực rỡ hay một chú chim sơn ca? Vậy thì bạn càng cần phải sở hữu tấm Bản đồ Thành
      công của chính mình. Đi đúng hướng, thành công sẽ rực rỡ ngay ở chặng tiếp theo. Đi sai
      hướng, bạn sẽ lạc đường và mất hàng năm trời lạc lối rồi quay lại vạch xuất phát.
    </p>
    <p style={{ "textIndent": "2em", textAlign: "justify" }}>
      Cũng vì lý do ấy, đội ngũ sáng lập đã dồn tâm sức và kinh nghiệm để phát triển công cụ Map
      for Success với mong muốn giúp bạn và hàng vạn người trên thế giới có thể thấu hiểu sâu sắc
      về chính mình, phát triển tối đa tiềm năng của bản thân, từ đó kiến tạo nên cuộc sống mà
      chúng ta luôn hằng mơ ước.
    </p>
    <p style={{ "textIndent": "2em", textAlign: "justify" }}>
      Chúng tôi hân hạnh được đồng hành cùng bạn trong từng bước khám phá và nuôi dưỡng
      bản thân này để có được hạnh phúc và thịnh vượng. Hãy cùng chung tay xây dựng một xã hội
      tốt đẹp, nơi tất cả mọi người đều hiểu mình, không ngừng học hỏi và chuyển hóa vươn tới
      thành công. Cảm ơn bạn đã tin tưởng và lựa chọn Map for Success trên hành trình thấu hiểu
      và bứt phá chính mình.
    </p>
    <span style={{ alignSelf: "flex-end", marginTop: "32px", marginRight: "5em" }}>
      <i><strong>Thân ái,</strong></i>
    </span>
  </div>;
};

const Page4 = () => {
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "16px",
    position: "relative",
  }}>

    <Header name={name} dob={dob} />
    <Footer pageNumber={4} />
    <h2 className="blueColorText" style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>LỜI GIỚI THIỆU</h2>
    <p style={{ "textIndent": "2em", marginBottom: "0px", textAlign: "justify" }}>
      Bản đồ Thành công Map for Success là một công cụ khoa học gồm 21 chỉ số giúp cho mỗi
      người có thể thấu hiểu bản thân, để từ đó phát triển sự nghiệp, gia đình và các khía cạnh khác
      nhau của cuộc sống.
    </p>
    <p style={{ "textIndent": "2em", marginBottom: "0px", textAlign: "justify" }}>
      Map for Success là kết quả của một công trình kết hợp giữa bộ môn khoa học về những con
      số Numerology với các công cụ thấu hiểu bản thân nổi tiếng trên thế giới như MBTI, DISC và
      NLP. Bên cạnh đó, chúng tôi cũng đã nghiên cứu bản đồ số của 500 người thành công trên thế
      giới, để đưa ra kết quả là những đặc điểm chung nhất dẫn lối họ đến thành công, tạo niềm tin
      và động lực chuyển hóa cho bất cứ ai sở hữu Map for Success.
    </p>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%" }}>
      <p style={{ "textIndent": "2em", marginBottom: "0px", textAlign: "justify" }}>
        Map for Success được tạo thành dựa trên nguyên tắc:
      </p>
      <ul style={{ display: "flex", flexDirection: "column", marginTop: "8px", listStyleType: "disc", paddingLeft: "20px", gap: "8px", textAlign: "justify" }}>
        <li><strong>Tự nhận thức:</strong> Bước đầu tiên để đạt thành công là phải hiểu mình. Bản đồ Thành công sẽ
          giúp bạn xác định điểm mạnh, điểm yếu, giá trị và mục tiêu của mình.</li>
        <li><strong>Đặt mục tiêu:</strong> Tiếp đó, bạn có thể biết cách đặt mục tiêu phù hợp với giá trị và thế mạnh
          của mình. Sản phẩm sẽ cung cấp cho bạn quy trình từng bước để thiết lập và đạt được mục
          tiêu.</li>
        <li><strong> Lập kế hoạch hành động: </strong> Mục tiêu thôi chưa đủ. Bạn cũng cần lập kế hoạch hành động để
          hiện thực hóa mục tiêu đó. Map for Success sẽ giúp bạn phát triển một kế hoạch hành động
          thực tế và khả thi. </li>
        <li><strong>Cam kết:</strong> Ngoài ra, bạn cũng cần duy trì tính trách nhiệm và cam kết của bản thân đối với
          các mục tiêu đã đề ra. Những chuyên gia coach/ nhà thực hành Map for Success sẽ đồng
          hành và hỗ trợ bạn tối đa trên hành trình chuyển hóa.</li>
      </ul>
    </div>
  </div>
};

const Page5 = () => {
  const content1 = [
    "Khi nhìn vào Bản đồ Thành công này, tôi đã rất ngạc nhiên bởi đó cũng chính là những gì tôi đã trải qua. Mang trong mình Đường đời số 1 luôn thôi thúc tôi trở thành một người lãnh đạo giỏi và giúp đỡ những người lãnh đạo khác cũng trở nên tốt hơn. Thật sự tất cả những thứ mà tôi đã và đang theo đuổi đều được viết trên bản đồ này.",
    "Thông tin mà Map for Success đem lại không chỉ dừng ở lại một khía cạnh mà từ rất nhiều góc độ để dẫn đến thành công. Điều khiến tôi kinh ngạc nhất là Map for Success đã thực sự chỉ ra được những gì tôi đã có, những điều tôi đã làm và cả những bước ngoặt trong cuộc đời tôi. Trong bản đồ, ở độ tuổi 36, chỉ số của tôi là số 9 - biểu thị sự vươn ra thế giới. Và thật tuyệt vời, cũng chính thời điểm đó là lúc mà tôi vươn ra hơn 50 quốc gia trên thế giới.",
    "Công cụ Map for Success thật sự hữu ích, đặc biệt là dành cho giới trẻ trong giai đoạn định hướng công việc hoặc đưa ra quyết định quan trọng trong cuộc sống."
  ];
  const content2 = [
    "Map for Success là một công cụ rất đơn giản để ta có thể thấu hiểu được bản thân mình. Tôi đã từng không hiểu tại sao mình lại làm nhiều dự án về cộng đồng như vậy cho đến khi tôi biết rằng Đường đời 9 của tôi luôn thôi thúc mình làm những điều đó.",
    "Chỉ số Đường đời rất chính xác với cuộc sống của tôi. Nó mô tả chính xác con người của tôi và những gì tôi đã làm từ trước tới giờ. Tôi là một người có niềm tin mạnh mẽ và tôi tin rằng Map for Success chính là khởi đầu tốt nhất trên con đường đi đến thành công của các bạn.",
    "Nếu bạn không biết được tính cách của mình, không biết mình là ai thì bạn không thể đi tiếp được trên con đường thành công ấy cũng như không thể đạt được những điều mà mình mong muốn. Map for Success cho bạn biết rằng hiện tại bạn đang ở đâu, những điểm mạnh, điểm yếu và những gì bạn phải cải thiện. Từ đó đưa cho bạn những giải pháp để có thể kéo gần khoảng cách giữa hiện tại và ước mơ mà bạn đang theo đuổi."
  ];
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "4px",
    position: "relative",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={5} />
    <h2 className="blueColorText" style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>KHÁCH HÀNG NÓI GÌ VỀ MAP FOR SUCCESS</h2>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", gap: "64px" }}>
      <TestimonialCard
        avatarUrl="/channels4_profile.jpg"
        name="Dr. Alok Bharadwaj"
        title="Phó chủ tịch Canon Châu Á"
        reverse={false}
        content={content1}
      />
      <TestimonialCard
        avatarUrl="/channels4_profile.jpg"
        name="Ms. Sylvia Fernandez"
        title="Chuyên gia Coaching quốc tế"
        reverse={true}
        content={content2}
      />
    </div>
  </div>;
};

const Page6 = () => {
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "16px",
    position: "relative",
    backgroundColor: "#fff",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={6} />
    <h1 className="blueColorText" style={{ alignSelf: "center", marginBottom: "0", fontSize: "2rem", fontWeight: 600 }}>TÀI KHOẢN HỌC ONLINE <br /> CHANGE FOR SUCCESS</h1>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "750px",
        gap: "8px",
        padding: "16px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      <h2 style={{
        fontSize: "1.25rem",
        fontWeight: "600",
      }}>
        TRUY CẬP NGAY
      </h2>
      <img src="/pdf/qrBg.png" alt="qr-codeBG" style={{
        width: "794px",
        height: "auto",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 10,
        pointerEvents: "none",
      }} />
      <div style={{
        padding: "16px",
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        top: "50%",
        left: "50%",
        zIndex: 100,
        transform: "translate(-50%, -50%)",
      }}>
        <h3 style={{
          fontSize: "1.5rem",
          fontWeight: "600",
          textAlign: "center",
          marginBottom: "8px",
          zIndex: 100,
        }}>
          TRUY CẬP NGAY
        </h3>
        <QRCode
          style={{
            zIndex: 100,
          }}
          value={
            "https://changeforsuccess.com/login/19890115LV9M5X"
          } />
        <h3 style={{
          fontSize: "1.5rem",
          fontWeight: "600",
          textAlign: "center",
          marginTop: "8px",
          zIndex: 100,
        }}>
          Nhập Mã
        </h3>
        <p style={{
          fontSize: "1.25rem",
          fontWeight: "600",
          textAlign: "center",
          marginTop: "0px",
          zIndex: 100,
        }}>
          19890115LV9M5X
        </p>
      </div>
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        bottom: "32px",
        textAlign: "center",
        padding: "0 16px",
        gap: "4px",
        zIndex: 100,
      }}>
        <p className="blueColorText" style={{ margin: 0, fontSize: "1rem", fontWeight: 400 }}>
          Chúc bạn mọi điều tốt đẹp nhất trên chặng đường <br /> phát triển bản thân phía trước
        </p>
      </div>
    </div>
  </div>
}

const sections = [
  {
    title: "PHẦN 1. TÓM TẮT NĂNG LƯỢNG CÁC CON SỐ",
    items: [],
  },
  {
    title: "PHẦN 2. TAM GIÁC VÀNG CUỘC ĐỜI",
    items: [
      "Chỉ số Đường đời",
      "Chỉ số Sứ mệnh",
      "Chỉ số Liên kết Đường đời – Sứ mệnh",
      "Chỉ số Linh hồn",
    ],
  },
  {
    title: "PHẦN 3. CÁC CHỈ SỐ QUAN TRỌNG KHÁC",
    items: [
      "Chỉ số Cân bằng",
      "Chỉ số Ngày sinh",
      "Chỉ số Nhân cách",
      "Chỉ số Liên kết Linh hồn – Nhân cách",
      "Chỉ số Trưởng thành",
      "Chỉ số Thái độ",
      "Chỉ số Thiếu",
      "Chỉ số Bài học",
      "Chỉ số Tư duy lý trí",
      "Chỉ số Sức mạnh tiềm thức",
      "Chỉ số Thế hệ",
      "Chỉ số Đam mê",
    ],
  },
  {
    title: "PHẦN 4. KIM TỰ THÁP VÀ CÁC GIAI ĐOẠN CUỘC ĐỜI",
    items: [
      "Chỉ số Chặng",
      "Chỉ số Thách thức",
      "Chỉ số Năm cá nhân",
      "Chỉ số Tháng cá nhân",
      "Chỉ số Ngày cá nhân",
    ],
  },
  {
    title: "PHẦN 5. KẾ HOẠCH CHUYỂN HÓA",
    items: [],
  },
];

const Page7 = () => {
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "0 12px",
    justifyContent: "start",
    alignItems: "flex-start",
    borderBottom: "1px solid #000000",
    gap: "16px",
    position: "relative",
  }}>

    <Header name={name} dob={dob} />
    <Footer pageNumber={7} />
    <div style={{ width: "100%", paddingLeft: "1.5rem", paddingRight: "1.5rem" }}>
      <h1 style={{ fontSize: "2.25rem", color: "#33348B", fontWeight: 800, margin: 0 }}>
        MỤC LỤC
      </h1>

      <div style={{ fontSize: "0.875rem", color: "#4a5568", marginTop: "0.5rem", marginBottom: "0.5rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        <p style={{ margin: 0 }}>Thư gửi từ nhà sáng lập</p>
        <p style={{ margin: 0 }}>Lời giới thiệu</p>
        <p style={{ margin: 0 }}>Khách hàng nói gì về Map for Success</p>
        <p style={{ margin: 0 }}>Tài khoản Change for Success</p>
      </div>

      {sections.map((section, index) => (
        <div key={index} style={{ marginBottom: "1rem", width: "100%" }}>
          <div style={{ backgroundColor: "#F7C97F", width: '100%', color: "#33348B", fontWeight: 700, padding: "0.25rem 1rem", borderRadius: "6px", display: "inline-block" }}>
            {section.title}
          </div>

          {section.items.length > 0 && (
            <ol style={{ listStyleType: "decimal", marginLeft: "4rem", marginTop: "0.75rem", color: "#000", paddingLeft: 0, textAlign: "start" }}>
              {section.items.map((item, i) => (
                <li key={i} style={{ margin: "2px 0" }}>{item}</li>
              ))}
            </ol>
          )}
        </div>
      ))}
    </div>
  </div>;
};
const Page8 = () => {
  const data = [
    {
      number: 1,
      label: "Nhà lãnh đạo",
      detail: [
        "Lãnh đạo",
        "Chủ động",
        "Dẫn đầu",
        "Độc lập",
        "Quyết liệt"
      ]
    },
    {
      number: 2,
      label: "Nhà ngoại giao",
      detail: [
        "Lắng nghe",
        "Kết nối",
        "Yêu thương",
        "Đồng cảm",
        "Hòa hợp"
      ]
    },
    {
      number: 3,
      label: "Nhà diễn thuyết",
      detail: [
        "Hoạt ngôn",
        "Tự tin",
        "Thu hút",
        "Hài hước",
        "Khôn khéo"
      ]
    },
    {
      number: 4,
      label: "Chuyên gia",
      detail: [
        "Logic",
        "Chắc chắn",
        "Kỷ luật",
        "Bền bỉ",
        "Chi tiết"
      ]
    },
    {
      number: 5,
      label: "Nhà cải cách",
      detail: [
        "Sáng tạo",
        "Trải nghiệm",
        "Linh hoạt",
        "Đột phá",
        "Mạo hiểm"
      ]
    },
    {
      number: 6,
      label: "Nhà bác ái",
      detail: [
        "Gia đình",
        "Tình yêu",
        "Chăm sóc",
        "Bao dung",
        "Trách nhiệm"
      ]
    },
    {
      number: 7,
      label: "Chiến lược gia",
      detail: [
        "Trí tuệ",
        "Tâm linh",
        "Chiến lược",
        "Niềm tin",
        "Nội tâm"
      ]
    },
    {
      number: 8,
      label: "Nhà kinh doanh",
      detail: [
        "Nhạy bén",
        "Vật chất",
        "Có gu thẩm mỹ",
        "Tận tâm",
        "Thực tế"
      ]
    },
    {
      number: 9,
      label: "Thủ lĩnh tinh thần",
      detail: [
        "Từ bi",
        "Hào phóng",
        "Khai sáng",
        "Thủ lĩnh",
        "Chín chắn"
      ]
    },
    {
      number: 11,
      label: "Bậc thầy đào tạo",
      detail: [
        "Kết nối",
        "Tầm nhìn",
        "Ngoại giao",
        "Trực giác tốt",
        "Công tâm"
      ]
    },
    {
      number: 22,
      label: "Nhà kiến tạo",
      detail: [
        "Tận tụy",
        "Tập trung",
        "Tư duy cấp tiến",
        "Thực thi",
        "Độc đáo"
      ]
    },
    {
      number: 33,
      label: "Nhà chữa lành",
      detail: [
        "Giàu lòng trắc ẩn",
        "Giàu lòng yêu thương",
        "Quan tâm",
        "Phụng sự",
        "Giao tiếp"
      ]
    }
  ];
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    borderBottom: "1px solid #000000",
    position: "relative",
    gap: "8px",
    backgroundColor: "#fefefe",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={8} />
    <h2 className="blueColorText" style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>TÓM TẮT NĂNG LƯỢNG CÁC CON SỐ</h2>
    <div style={{ display: "flex", width: "100%", height: "750px", justifyContent: "center", alignItems: "center" }}>
      <img
        src="/pdf/numberSummary.jpg"
        alt="number-summary"
        style={{
          width: "80%",
          height: "auto",
          maxHeight: "800px",
          objectFit: "contain",

        }}
      />
    </div>
  </div>

}

const Page9 = () => {
  const data = [
    {
      number: "7",
      title: "ĐƯỜNG ĐỜI",
      description: "Số phận, sức mạnh và nét đặc biệt trong tính cách của bạn. Những trở ngại mà bạn có thể gặp phải để hoàn thành bài học."
    },
    {
      number: "9",
      title: "CÂN BẰNG",
      description: "Cách bạn đối diện với vấn đề và nghịch cảnh."
    },
    {
      number: "3",
      title: "SỨ MỆNH",
      description: "Là bản dẫn lối giúp bạn hoàn thành sứ mệnh và mang lại những giá trị to lớn cho cuộc đời."
    },
    {
      number: "4",
      title: "LIÊN KẾT<br/> ĐƯỜNG ĐỜI - SỨ MỆNH",
      description: "Việc bạn cần làm để tốt nghiệp bài học cuộc đời và thực hiện sứ mệnh."
    },
    {
      number: "3",
      title: "LINH HỒN",
      description: "Khao khát ẩn giấu trong tâm hồn, lý do phía sau mọi hành động của bạn."
    },
    {
      number: "6",
      title: "NGÀY SINH",
      description: "Những đặc điểm, lĩnh vực chuyên môn hoặc kỹ năng bạn cần phát triển và sẽ thành công nếu muốn gắn bó cả đời với chúng."
    },
    {
      number: "9",
      title: "NHÂN CÁCH",
      description: "Cá tính, thế giới quan, các mối quan hệ và các vấn đề trong cách bạn đối nhân xử thế."
    },
    {
      number: "6",
      title: "LIÊN KẾT<br/> LINH HỒN - NHÂN CÁCH",
      description: "Cấu nối liên kết cách nhìn của bạn về bản thân và hình ảnh của bạn trong mắt người khác."
    },
    {
      number: "1",
      title: "TRƯỞNG THÀNH",
      description: "Con người, giá trị, khả năng, mục tiêu của bạn trong thời kỳ 'vàng son' từ 30 - 40 tuổi."
    },
    {
      number: "7",
      title: "THÁI ĐỘ",
      description: "Mô tả thái độ và cách bạn nhìn nhận các tình huống hằng ngày."
    },
    {
      number: "2,4,9",
      title: "THIẾU",
      description: "Điểm yếu bạn cần khắc phục."
    },
    {
      number: "16/7",
      title: "BÀI HỌC",
      description: "Những bài học bạn cần chinh phục để hoàn thiện bản thân."
    }
  ]

  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={9} />
    <h2 className="blueColorText" style={{ alignSelf: "center", marginBottom: "12px", fontSize: "2rem", fontWeight: 600 }}>TỔNG HỢP CHỈ SỐ</h2>
    <div style={{ display: "grid", gridTemplateColumns: "220px 220px 220px", justifyContent: "center", gap: "24px", width: "100%" }}>
      {data.map((item, index) => (
        <NumberCard
          key={index}
          number={item.number}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>

  </div>;
};

const Page10 = () => {
  const data = [
    {
      number: "5",
      title: "TƯ DUY LÝ TRÍ",
      description: "Lối tư duy và hướng ra quyết định của bạn."
    },
    {
      number: "6",
      title: "SỨC MẠNH TIỀM THỨC",
      description: "Đặc điểm tính cách mà bạn cần phát triển để ứng phó và giải quyết vấn đề."
    },
    {
      number: "1",
      title: "ĐAM MÊ",
      description: "Kỹ năng đặc biệt, sở thích, những hoạt động mang đến sự nhận thức và niềm vui cho bạn."
    },
    {
      number: "5,6,7,8,9",
      title: "NĂM CÁ NHÂN",
      description: "Những thay đổi sẽ xảy ra trong những năm tới và cách bạn ứng xử."
    },
    {
      number: "5,6,7,8,9",
      title: "THÁNG CÁ NHÂN",
      description: "Những thay đổi sẽ xảy ra trong những tháng tới và cách bạn ứng xử."
    },
    {
      number: "7,6,4,1",
      title: "CHẶNG",
      description: "Mức độ trưởng thành, trách nhiệm, khả năng linh hoạt, các sự kiện quan trọng trong mỗi giai đoạn cuộc đời."
    },
    {
      number: "6,7,8",
      title: "NGÀY CÁ NHÂN",
      description: "Gợi ý những hành động phù hợp cho một ngày hiệu quả của bạn."
    },
    {
      number: "9",
      title: "THẾ HỆ",
      description: "Giúp bạn nhận biết những yêu cầu và kỳ vọng bạn cần làm để phù hợp với thời đại của mình."
    },
    {
      number: "5,3,2,8",
      title: "THÁCH THỨC",
      description: "Vấn đề lớn bạn sẽ đối mặt trong các giai đoạn và cách bạn nên làm để vượt qua."
    }
  ]

  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    borderBottom: "1px solid #000000",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={10} />
    <h2 className="blueColorText" style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>TỔNG HỢP CHỈ SỐ</h2>
    <div style={{ display: "grid", gridTemplateColumns: "220px 220px 220px", justifyContent: "center", gap: "24px", width: "100%" }}>
      {data.map((item, index) => (
        <NumberCardRev
          key={index}
          number={item.number}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  </div>;
};

const Page11 = () => {
  const data = [
    {
      number: "1",
      title: "ĐƯỜNG ĐỜI",
    },
    {
      number: "3",
      title: "SỨ MỆNH",
    },
    {
      number: "4",
      title: "LIÊN KẾT",
      subtitle: "ĐƯỜNG ĐỜI - SỨ MỆNH",
    },
    {
      number: "3",
      title: "LINH HỒN",
    }
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 12px",
    justifyContent: "start",
    alignItems: "flex-start",
    position: "relative",
    gap: "8px",
  }}>
    <div style={{ display: "flex", flexDirection: "column", padding: "0 30px", width: "100%" }}>
      <Header name={name} dob={dob} />
      <Footer pageNumber={11} />
      <h2 className="blueColorText " style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>TAM GIÁC VÀNG CUỘC ĐỜI</h2>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
        <p>Tam giác vàng cuộc đời bao gồm 04 chỉ số, trong đó: </p>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px', marginBottom: '16px' }}>
          <li><strong>Đường đời</strong> là chỉ số quan trọng nhất, là viên ngọc bên trong của mỗi người cần được kích hoạt để phát sáng.</li>
          <li><strong>Sứ mệnh</strong>  là chỉ số hướng nghiệp. Bạn cần tận dụng năng lực Đường đời để hoàn thành Sứ mệnh của mình.</li>
          <li><strong>Liên kết Đường đời - Sứ mệnh</strong>  là chỉ số giúp bạn nhận thức được mình cần làm gì để phát huy năng lực Đường đời và thực hiện Sứ mệnh.</li>
          <li><strong>Linh hồn</strong> là chỉ số tiết lộ những khát khao và ước mơ sâu thẳm trong con người bạn. Từ đó, bạn sẽ tìm kiếm được công việc phù hợp, thỏa mãn được linh hồn của mình một cách trọn vẹn</li>
        </ul>
      </div>
    </div>
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', position: 'relative' }}>
      {/* Biểu đồ tam giác */}
      <TriangleChart />
      <div style={{
        position: 'absolute',
        top: '25%',
        left: '51%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: '#33348B',
        fontWeight: 'bold',
        fontSize: '24px',
        zIndex: 100,
      }}>
        <h3 style={{
          marginBottom: '12px', fontSize: '48px',
          lineHeight: 1,
          color: '#FFF',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[0].number} </h3>
        <p style={{
          margin: 0, fontSize: '22px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[0].title} </p>
        <p style={{
          margin: 0, fontSize: '14px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[0].subtitle} </p>
      </div>
      <div style={{
        position: 'absolute',
        top: '69%',
        left: '30%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: '#33348B',
        fontWeight: 'bold',
        fontSize: '24px',
        zIndex: 100,
      }}>
        <h3 style={{
          marginBottom: '12px', fontSize: '48px',
          lineHeight: 1,
          color: '#FFF',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[1].number} </h3>
        <p style={{
          margin: 0, fontSize: '22px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[1].title} </p>
        <p style={{
          margin: 0, fontSize: '14px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[1].subtitle} </p>
      </div>
      <div style={{
        position: 'absolute',
        top: '69%',
        left: '69%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: '#33348B',
        fontWeight: 'bold',
        fontSize: '24px',
        zIndex: 100,
      }}>
        <h3 style={{
          marginBottom: '12px', fontSize: '48px',
          lineHeight: 1,
          color: '#FFF',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[2].number} </h3>
        <p style={{
          margin: 0, fontSize: '22px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[2].title} </p>
        <p style={{
          margin: 0, fontSize: '14px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[2].subtitle} </p>
      </div>
      <div style={{
        position: 'absolute',
        marginTop: '8px',
        top: '50%',
        left: '51%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: '#33348B',
        fontWeight: 'bold',
        fontSize: '24px',
        zIndex: 100,
      }}>
        <h3 style={{
          marginBottom: '12px', fontSize: '48px',
          lineHeight: 1,
          color: '#FFF',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[3].number} </h3>
        <p style={{
          margin: 0, fontSize: '22px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[3].title} </p>
        <p style={{
          margin: 0, fontSize: '14px', lineHeight: 1,
          color: '#FFF',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
          fontWeight: 'bold',
        }}> {data[3].subtitle} </p>
      </div>
    </div>
  </div>;
};

const Page12 = () => {
  const keyWord = [
    "Khả năng phân tích và tư duy logic",
    "Trách nhiệm cao với công việc",
    "Kỹ tính, tiêu chuẩn cao",
    "Giỏi chiến lược, tầm nhìn",
    "Tinh thần học hỏi, phát triển bản thân",
    "Trực giác tốt, giỏi nắm bắt các quy luật vũ trụ",
    "Hiểu biết sâu rộng",
    "Chịu áp lực tốt",
    "Khả năng tập trung cao độ",
    "Lời nói có sức ảnh hưởng và thuyết phục"
  ]
  const energy = [
    "Mang năng lượng số 7, bạn sinh ra để trở thành một triết gia thông tuệ, một nhà phân tích sâu sắc và luôn tìm kiếm một đức tin. Bạn luôn mong muốn tìm hiểu những bí ẩn của cuộc đời. Bạn rất nhạy cảm và có trực giác tốt. ",
    "Số 7 đại diện cho thế giới trí tuệ, sự khai sáng và đức tin đúng đắn. Để đạt được điều đó, bạn tập trung vào phát triển bản thân và học tập liên tục, nhìn sâu để tìm ra bản chất của sự vật, sự việc. Năng lượng của số 7 là năng lượng của sự phân tích sâu sắc và trực giác nhạy bén.",
  ]
  const selectedNumber = 7;
  const numberList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "center",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={12} />
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "220px 1fr",
      gap: "24px",
    }}>
      <div style={{
        backgroundImage: "url('/pdf/Lighthouse.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        height: "910px",
        borderRadius: "8px",
        position: "relative",
      }}>
        <div style={{
          position: "absolute",
          top: "20px",
          width: "100%"
        }}>
          <div style={{
            backgroundColor: "#33348B",
            padding: "8px 16px",
            borderRadius: "8px",
            textAlign: "center",
            justifyContent: "center",
            fontWeight: "bold",
            width: "80px",
            aspectRatio: "1 / 1",
            margin: "16px auto 0 auto",
            fontSize: "48px",
            color: "#FFF",
          }}>
            {selectedNumber}
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 50px)",
            justifyContent: "center",
            gap: "6px",
            marginTop: "16px",
          }}>
            {numberList.map((number) => (
              <div
                key={number}
                style={{
                  maxWidth: "50px",
                  backgroundColor: number === selectedNumber ? "transparent" : "rgba(255, 255, 255, 0.8)",
                  color: "#000000",
                  padding: "8px 8px",
                  borderRadius: "8px",
                  textAlign: "center",
                  fontWeight: "bold",
                  width: "50px",
                  aspectRatio: "1 / 1",
                  fontSize: "24px",
                }}
              >
                {number === selectedNumber ? "" : number}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h2 className="blueColorText" style={{ fontSize: "2rem", fontWeight: 600, margin: 0 }}>ĐƯỜNG ĐỜI</h2>
        <div style={{
          border: "1px solid #33348B",
        }} />
        <div className="text-justify blueColorText" style={{ fontSize: "16px", lineHeight: 1.5, paddingLeft: '8px', borderBottom: "2px solid #33348B" }}>
          <p style={{ marginBottom: "8px" }}>
            Chỉ số Đường đời là chỉ số quan trọng nhất trong Bản đồ
            thành công. Chỉ số cho bạn một cái nhìn toàn diện về bản
            thân bao gồm mục đích sống, những đặc điểm nổi bật
            cũng như những trở ngại có thể gặp phải và bài học lớn
            nhất mà bạn cần tốt nghiệp trong cuộc đời.
          </p>
          <p style={{ marginBottom: "8px" }}>
            Đi đúng con đường của cuộc đời, bạn sẽ đạt được thành
            công và hạnh phúc viên mãn.
          </p>
        </div>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Các từ khóa</h3>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: "8px", columnGap: "16px" }}>
          {keyWord.map((item, index) => (
            <li className="!font-bold blueColorText" key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Năng lượng chung</h3>
        {energy.map((item, index) => (
          <p key={index} className="text-justify" style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, paddingLeft: '8px' }}>{item}</p>
        ))}
      </div>
    </div>
  </div>;
};

const Page13 = () => {
  const content1 = [
    "Thông minh và lý trí trước mọi vấn đề của cuộc sống",
    "Chủ động học hỏi và gia tăng kiến thức",
    "Phân tích và nghiên cứu kỹ trước khi đưa ra kết luận",
    "Giỏi chiêm nghiệm và rút ra các bài học giá trị",
    "Kỹ tính, hướng đến sự chắc chắn",
    "Thích một mình để tập trung phát triển trí tuệ và kết nối với tâm hồn",
  ]
  const content2 = [
    "Cẩn trọng để không trở nên tự phụ và tự tin thái quá vào bản thân",
    "Quản trị cảm xúc để không trở nên mất bình tĩnh",
    "Việc chỉ sống trong thế giới của riêng mình có thể tước đi rất nhiều cơ hội",
    "Học cách giao tiếp và hợp tác với mọi người"
  ]
  const content3 = [
    "Luôn nghiên cứu, phân tích kỹ càng để đưa ra được phương án thực hiện tốt nhất",
    "Khi đã phát triển chuyên môn tốt, bạn sẽ là người đề ra được những tầm nhìn và chiến lược phát triển cho đội nhóm của mình",
    "Không ngại học tập và phát triển bản thân liên tục để làm tốt nhất các nhiệm vụ",
    "Cầu toàn, có tiêu chuẩn cao trong công việc",
  ]
  const content4 = [
    "Nhanh nhạy hơn trong việc đưa ra quyết định",
    "Cầu toàn nhưng đừng trở nên độc đoán và áp đặt",
    "Chia sẻ và hướng dẫn để giúp cho đồng nghiệp phát triển hơn",
    "Các công việc yêu cầu cao ở khả năng làm việc nhóm. Hãy chủ động và tích cực hơn trong việc đóng góp cho tập thể",
    "Hình mẫu lãnh đạo: chiến lược và tầm nhìn"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "center",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={13} />
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "4px" }}>
      <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Ưu điểm trong tính cách của bạn</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "4px" }}>
      <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Những điểm có thể cải thiện</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start" }}>
        {content2.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <h2 className="blueColorText" style={{ fontSize: "1.75rem", fontWeight: 600, margin: 0 }}>Trong Công Việc</h2>
    <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "24px", width: "100%" }}>
      <img src="/pdf/assessment_11zon-768x512.jpg" alt="assessment_11zon" style={{
        width: "100%",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Đặc điểm</h3>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start" }}>
          {content3.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 200px", gap: "24px", width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Lời khuyên</h3>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "4px", justifyContent: "flex-start" }}>
          {content4.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <img src="/pdf/p13_2.png" alt="business-meeting-11zon" style={{
          width: "150px",
          aspectRatio: "1 / 1",
          borderRadius: "8px",
          objectFit: "cover",
        }} />
      </div>
    </div>
  </div>;
};

const Page14 = () => {
  const number = 7;
  const content1 = [
    "Nhận được sự tin tưởng vì trí tuệ uyên bác",
    "Có khả năng đưa lời khuyên và chiến lược cho người khác",
    "Phát huy trực giác trong việc thấu hiểu và xây dựng mối quan hệ"
  ]
  const content2 = [
    "Bạn hướng nội, kín đáo và không chủ động giao tiếp, vô hình chung hạn chế việc bạn có được những mối quan hệ chất lượng. Hãy biết rằng bạn cần người khác cũng nhiều như họ cần bạn. Ngoài kia vẫn có những người bạn tốt và đôi khi bạn bỏ lỡ nhiều điều khi quá tập trung đánh giá người khác. Bên cạnh đó, bạn cũng đừng quá đa nghi, hãy thử mở lòng để tin tưởng người khác",
  ]
  const content3 = [
    "Hãy tin vào năng lực của mình và đón nhận mọi cơ hội để trở thành một người có khả năng chia sẻ, cố vấn và giúp cho những người xung quanh phát triển cả về tri thức và các giá trị tâm linh.",
    "Với năng lượng số 7, bạn hãy sống với niềm tin rằng khi bạn làm việc tốt và sống tốt những điều kì diệu sẽ đến với cuộc đời của bạn. Đôi khi sống với thái độ luôn cố gắng phân tích và nghi ngờ mọi thứ sẽ rất mệt mỏi và làm bạn cạn năng lượng.",
    "Hãy đến với thiên nhiên và dành thời gian yên lặng để khám phá năng lực nội tại của bản thân. Những bộ môn như thiền hay yoga đặc biệt hợp với người số 7."
  ]
  const content4 = "Trong một vài trường hợp, năng lượng trái ngược của số 7 được thể hiện dưới sự lười biếng, tiêu chuẩn thấp, vô kỷ luật và thiếu khả năng đào sâu vấn đề. Nếu nhận thấy bản thân rơi vào trường hợp này, bạn hãy tập trung lập kế hoạch học tập và nghiêm túc phát triển chuyên môn. Có như vậy, bạn mới có thể tự tin bước trên con đường chinh phục thành công và sự trọn vẹn trên cuộc đời."
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "center",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={14} />
    <h2 className="blueColorText" style={{ fontSize: "1.75rem", fontWeight: 600, margin: 0 }}>Trong Các Mối Quan Hệ</h2>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "24px", width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Ưu điểm trong tính cách của bạn</h3>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start" }}>
          {content1.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Lời khuyên</h3>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "start" }}>
        <img src="/pdf/assessment_11zon-768x512.jpg" alt="business-meeting-11zon" style={{
          width: "300px",
          borderRadius: "8px",
          objectFit: "cover",
        }} />
      </div>
    </div>
    <div style={{ width: "100%", justifyContent: "flex-start", display: "flex", flexDirection: "column", gap: "16px" }}>
      {content2.map((item, index) => (
        <p key={index} className="text-justify" style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, paddingLeft: '8px' }}>{item}</p>
      ))}
    </div>
    <h2 className="blueColorText" style={{ fontSize: "1.75rem", fontWeight: 600, margin: 0 }}>THÔNG ĐIỆP DÀNH CHO SỐ {number} </h2>
    <div style={{ width: "100%", justifyContent: "flex-start", display: "flex", flexDirection: "column", gap: "16px" }}>
      <ul style={{ paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start" }}>
        {content3.map((item, index) => (
          <li key={index} style={{ textAlign: "justify", fontSize: "16px", lineHeight: 1.25 }}><span style={{
            paddingRight: "6px",
            fontSize: "18px",
          }}>{"\u27A2"} </span>  {item}</li>
        ))}
      </ul>
    </div>
    <p className="text-justify" style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, paddingLeft: '8px' }}><strong>Lưu ý: </strong>{content4}</p>
  </div>;
};

const Page15 = () => {
  const content = [
    "Sự nghiệp phù hợp dành cho người số 7 bao gồm nghiên cứu khoa học, khảo cổ học, chuyên gia phân tích, nhà phân tích tâm lý, bác sĩ phẫu thuật, nhà sử học, nhà sinh học, cảnh sát điều tra, nhà báo, bác sĩ tâm lý, …",
    "Với tâm hồn hướng đến những giá trị nhân văn, bạn cũng hợp làm giảng viên, người làm trong lĩnh vực nhân đạo, tu sĩ, …"
  ]
  const finalNote = "Trở thành một chiến lược gia, một ngọn hải đăng khai sáng trí tuệ cho mọi người với một trái tim đủ lớn, nỗ lực đủ nhiều và cái tôi đủ nhỏ"
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "center",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={15} />
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "4px" }}>
      <p style={{
        fontSize: "16px", color: "#33348B", fontWeight: "bold", margin: 0, paddingLeft: '8px'
      }}>Định hướng nghề nghiệp</p>
      {content.map((item, index) => (
        <p key={index} className="text-justify" style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, paddingLeft: '8px' }}>{item}</p>
      ))}
    </div>
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "4px", justifyContent: "center", alignItems: "center" }}>
      <img src="/pdf/p15_2.png" alt="career-path-11zon" style={{
        width: "550px",
        borderRadius: "8px",
        objectFit: "cover",
        marginBottom: "8px",
      }} />
      <div
        style={{
          width: "40%",
          height: "8px",
          backgroundColor: "#fed595",
          border: "1px solid #feebce",
          borderRadius: "8px",
        }}
      />
      <h3 className="blueColorText px-3 py-2 !mb-0" style={{ fontWeight: 300, width: '100%', borderRadius: '8px', fontSize: '1.5rem', textAlign: 'center' }}>BÀI HỌC TỐT NGHIỆP</h3>
      <p className="blueColorText" style={{ fontSize: "1.8rem", fontWeight: 600, lineHeight: 1.5, margin: 0, padding: '8px 12px', textAlign: 'center' }}><i>{finalNote}</i></p>
    </div>
  </div>;
};

const Page16 = () => {
  const number = 6;
  const person = "NGƯỜI TRUYỀN CẢM HỨNG"
  const content1 = [
    "Luôn có thái độ lạc quan và tích cực trong cuộc sống",
    "Sử dụng từ ngữ khéo léo, linh hoạt và thông minh",
    "Trí tưởng tượng phong phú và óc sáng tạo đỉnh cao",
    "Nhanh nhạy, hài hước và mang lại tiếng cười cho mọi người",
    "Có khả năng truyền động lực và thay đổi cuộc đời người khác bằng ngôn từ"
  ]
  const content2 = [
    "Trước khi có thể truyền cảm hứng cho người khác, bạn cần chạm được đến con người thật đầy tiềm năng, dám thể hiện hình ảnh cá nhân và theo đuổi sứ mệnh của chính mình. Bạn sẽ đạt được mục đích cao nhất khi sống với sự lạc quan, nhiệt huyết, lòng trắc ẩn và niềm vui. Hãy luôn tập trung vào những điều tích cực, tin tưởng vào những điều tốt đẹp ở phía trước và kiên trì theo đuổi mục tiêu đến cùng."
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "flex-start",
    alignItems: "center",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={16} />
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "200px 1fr",
      gap: "24px",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px" }}>
        <h2 className="blueColorText" style={{ fontSize: "2rem", fontWeight: 600, margin: 0 }}>SỨ MỆNH</h2>
        <p style={{
          fontSize: "3.5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center'
        }}
        >{number}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <p className="blueColorText">Chỉ số Sứ mệnh cho biết vai trò, trách nhiệm lớn lao của bạn khi đến với cuộc đời này. Khi hoàn thành sứ mệnh, bạn sẽ chạm tay đến thành công, hạnh phúc và tạo ra những giá trị vô cùng to lớn cho xã hội và cộng đồng. </p>
        <div className="borderGradent">
          <div className="blueColorText">
            <p style={{ fontSize: "18px", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>
              Sứ mệnh của bạn là <br /> Trở thành <span style={{ fontSize: "22px", fontWeight: 600, margin: 0 }}>{person}</span></p>
          </div>
        </div>
      </div>
    </div>
    <img src="/pdf/p16.jpg" alt="mission-11zon" style={{
      width: "100%",
      height: "200px",
      borderRadius: "8px",
      objectFit: "cover",
      marginTop: "16px",
    }} />
    <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Những năng lực nổi trội bạn có để đạt được sứ mệnh:</h3>
    <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
      {content1.map((item, index) => (
        <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
      ))}
    </ul>
    <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Thông điệp dành cho bạn</h3>
    {content2.map((item, index) => (
      <p key={index} className="text-justify" style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, paddingLeft: '8px' }}>{item}</p>
    ))}
  </div>;
};

const Page17 = () => {
  const number = 4;
  const content = [
    "Làm việc chăm chỉ và bám đuổi mục tiêu đến cùng",
    "Học cách tư duy thực tế cũng như quản trị thời gian và kế hoạch của bản thân",
    "Kiên định với mục tiêu đã đặt ra",
    "Trui rèn bản thân để trở thành một người đáng tin cậy"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>

    <Header name={name} dob={dob} />
    <Footer pageNumber={17} />
    <h2 className="blueColorText" style={{ textAlign: "start", fontSize: "36px", fontWeight: 600, marginBottom: 48 }}>LIÊN KẾT ĐƯỜNG ĐỜI - SỨ MỆNH</h2>
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "200px 1fr",
      gap: "24px",
      marginBottom: "46px"
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px" }}>
        <p className="blueColorText" style={{
          fontSize: "4.5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center'
        }}
        >{number}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        <p className="blueColorText" style={{
          fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px'
        }}>Chỉ số Liên kết Đường đời - Sứ mệnh cho bạn biết bạn cần làm gì để bạn tốt nghiệp được bài học đường đời và hoàn thành sứ mệnh. </p>
        <div
          style={{
            border: "1px solid #33348B",
          }}
        />
      </div>
    </div>
    <img src="/pdf/p17.png" alt="linking-path-mission-11zon" style={{
      width: "100%",
      borderRadius: "24px",
      objectFit: "cover",
      marginTop: "16px",
      marginBottom: "28px",
    }} />
    <div style={{
      border: "1.5px solid gold",
      borderRadius: "8px",
      padding: "16px",
      marginTop: "28px",
      width: "100%",
      justifyContent: "flex-start",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      position: "relative"
    }}>
      <div style={{
        position: "absolute",
        width: "95%",
        top: "-12px",
        left: "16px",
        backgroundColor: "#33348B",
        padding: "6px 12px",
        fontWeight: "bold",
        borderRadius: "8px",
        color: "#fff"
      }}>
        Để hoàn thành bài học cuộc đời và thực hiện sứ mệnh, bạn cần:
      </div>
      <ul style={{
        paddingLeft: "20px", margin: 0, paddingTop: '16px', display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", listStyleType: "disc"
      }}>
        {content.map((item, index) => (
          <li key={index} style={{ fontSize: "16px", lineHeight: 1.25 }}>  {item}</li>
        ))}
      </ul>
    </div>
  </div>;
}

const Page18 = () => {
  const number = 3;
  const content1 = [
    "Bạn thích thể hiện bản thân và tỏa sáng trong mọi khoảnh khắc.",
    "Bạn thích chia sẻ và tạo ra tiếng cười cho mọi người xung quanh.",
    "Sự ghi nhận và tán dương sẽ tiếp thêm năng lượng, niềm vui cho bạn.",
    "Bạn muốn trở thành nguồn năng lượng tích cực có thể truyền cảm hứng cho mọi người."
  ]
  const content2 = [
    "Tạo sân chơi cho các cá nhân được thể hiện bản thân",
    "Có bầu không khí tích cực và tràn đầy năng lượng",
    "Kích thích sự sáng tạo và tương tác giữa mọi người",
  ]
  const content3 = [
    "Tràn ngập niềm vui, tiếng cười và cảm giác thoải mái",
    "Bị thu hút bởi những người cởi mở và có khiếu hài hước",
    "Chia sẻ cảm xúc trung thực và giao tiếp chân tình"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "center",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={18} />
    <div style={{
      width: "100%",
      height: "80%",
      display: "grid",
      gridTemplateColumns: "250px 1fr"
    }}
    >
      <div style={{
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        gap: "16px",
        borderRight: "2px solid #33348B",
        paddingRight: "16px"
      }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "24px 16px 28px", justifyContent: "start", alignItems: "center" }}>
          <h2 className="blueColorText" style={{ fontSize: "2.5rem", fontWeight: 600, marginBottom: 32 }}>LINH HỒN</h2>
          <p className="lexend-deca-bold blueColorText" style={{
            fontSize: "6.5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center'
          }}
          >{number}</p>
        </div>
        <img src="/pdf/p18.png" alt="soul-11zon" style={{
          width: "250px",
          height: "70%",
          borderRadius: "8px",
          objectFit: "cover",
        }} />
      </div>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        paddingLeft: "24px",
        justifyContent: "start",
        alignItems: "flex-start"
      }}>
        <p className="blueColorText" style={{
          textAlign: "justify",
          fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px'
        }}>
          Chỉ số Linh hồn tiết lộ những khát khao sâu thẳm bên trong mỗi người. Chỉ số này giúp bạn tìm ra nguyên nhân đằng sau mọi quyết định và cách bạn phản ứng với thế giới xung quanh. Nhờ đó, bạn có thể lựa chọn môi trường làm việc, các mối quan hệ phù hợp để khơi dậy năng lượng và cảm hứng trong mọi việc bạn làm.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start", width: "100%" }}>
          <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '16px' }}>Linh hồn khao khát được thể hiện và thu hút sự chú ý</h3>
          <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
            {content1.map((item, index) => (
              <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
            ))}
          </ul>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start", width: "100%" }}>
          <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '16px' }}>Môi trường làm việc yêu thích</h3>
          <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
            {content2.map((item, index) => (
              <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
            ))}
          </ul>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start", width: "100%" }}>
          <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '16px' }}>Mối quan hệ phù hợp</h3>
          <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
            {content3.map((item, index) => (
              <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>;
};

const Page19 = () => {
  const content = [
    "Chỉ số Cân bằng",
    "Chỉ số Ngày sinh",
    "Chỉ số Nhân cách",
    "Chỉ số Liên kết Linh hồn - Nhân cách",
    "Chỉ số Trưởng thành",
    "Chỉ số Thái độ",
    "Chỉ số Thiếu",
    "Chỉ số Bài học",
    "Chỉ số Tư duy lý trí",
    "Chỉ số Sức mạnh tiềm thức",
    "Chỉ số Thế hệ",
    "Chỉ số Đam mê"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    backgroundColor: "#FFF8E7",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <div style={{ position: "relative", padding: "128px 32px 24px", display: "flex", background: "#fff", flexDirection: "column", gap: "4px", justifyContent: "start", alignItems: "center", width: '80%', height: '80%', borderRadius: "32px" }}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 65" fill="none" style={{
        width: "168px",
        height: "64px",
        position: "absolute",
        top: "50px", left: "18px",
        transform: "scaleY(-1)",
        zIndex: 10,
      }}>
        <path d="M0 0 30 0 30 30 12 30C12 36 12 52 30 52L30 64C5 62 0 50 0 30L0 0" fill="#33348B" />
        <path d="M50 0 80 0 80 30 62 30C62 36 62 52 80 52L80 64C55 62 50 50 50 30L50 0" fill="#33348B" />
      </svg>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 65" fill="none" style={{
        width: "168px",
        height: "64px",
        position: "absolute",
        bottom: "50px", right: "18px",
        transform: "scaleX(-1)",
        zIndex: 10,
      }}>
        <path d="M0 0 30 0 30 30 12 30C12 36 12 52 30 52L30 64C5 62 0 50 0 30L0 0" fill="#33348B" />
        <path d="M50 0 80 0 80 30 62 30C62 36 62 52 80 52L80 64C55 62 50 50 50 30L50 0" fill="#33348B" />
      </svg>
      <h2 className="blueColorText" style={{ fontSize: "3.25rem", fontWeight: 600, marginBottom: 32, textAlign: 'center' }}>CÁC CHỈ SỐ</h2>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "16px", justifyContent: "center", alignItems: "center" }}>
        <ul style={{ width: '80%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>;
};

const Page20 = () => {
  const number = 9;
  const content1 = [
    "Sẵn sàng gánh vác trách nhiệm, luôn suy nghĩ cho đồng đội, có tinh thần của một thủ lĩnh",
    "Giữ vững tinh thần tích cực và lòng nhiệt tình để đối diện với khó khăn",
    "Hành động dựa trên giá trị nhân văn cao đẹp, hướng tới xây dựng cộng đồng",
  ]
  const content2 = [
    "Tránh để suy nghĩ phải chu toàn trong mọi việc trở thành gánh nặng khi hành động",
    "Nên nhìn nhận thực tế, tránh lý tưởng hóa mọi thứ",
    "Cần quản trị cảm xúc để không xảy ra những hành động bộc phát"
  ]
  const content3 = [
    "Để có thể xử lý vấn đề và đưa ra quyết định một cách tốt nhất, hãy học cách quản trị cảm xúc, sẵn sàng cho đi và phụng sự lý tưởng cộng đồng.",
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "22px 42px",
    justifyContent: "start",
    alignItems: "center",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={20} />
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "200px 1fr",
      gap: "24px",
    }}>
      <div style={{ display: "flex", justifyContent: "start", alignItems: "center", flexDirection: "column", gap: "36px" }}>
        <h2 className="blueColorText" style={{ fontSize: "2.5rem", fontWeight: 600, margin: 0 }}>Cân Bằng</h2>
        <p className="blueColorText" style={{
          fontSize: "4.5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center'
        }}
        >{number}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start", paddingTop: "25px" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        <p className="blueColorText" style={{
          fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px'
        }}>
          Chỉ số Cân bằng tiết lộ cách bạn đối mặt với những khó khăn và thách thức trong cuộc sống. Từ đó bạn sẽ biết cách phân tích và cải thiện để có hành động đúng đắn, giúp hành trình phát triển và chuyển hóa vươn tới thành công của bạn thuận lợi hơn
        </p>
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "1fr 290px",
      gap: "24px",
      marginTop: "24px"
    }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Khi đứng trước vấn đề, bạn có xu hướng:</h3>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content1.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <img src="/pdf/p20_1.png" alt="balance-11zon" style={{
          width: "290px",
          borderRadius: "8px",
          objectFit: "cover",
          zIndex: 100,
        }} />
      </div>
    </div>
    <div
      style={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: "290px 1fr",
        gap: "24px",
        marginTop: "24px"
      }}
    >
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <img src="/pdf/p20_2.png" alt="thinking-11zon" style={{
          width: "290px",
          borderRadius: "8px",
          objectFit: "cover",
          zIndex: 100,
        }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Lời khuyên dành cho bạn:</h3>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content2.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
    <div style={{ width: "100%", textAlign: "center", justifyContent: "flex-start", display: "flex", flexDirection: "column", gap: "4px", border: "1px solid gold", padding: "16px", borderRadius: "8px", marginTop: "24px" }}>
      <h3 className="blueColorText !mb-0" style={{ fontWeight: 600, width: '100%', borderRadius: '8px', fontSize: '16px', textAlign: 'center' }}>Thông điệp dành cho bạn</h3>
      {content3.map((item, index) => (
        <p key={index} style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, paddingLeft: '8px', textAlign: "center" }}>{item}</p>
      ))}
    </div>
  </div>;
};

const Page21 = () => {
  const number = 6;
  const content_h1 = "Món quà trong tính cách";
  const content1 = [
    "Tính cách nhẹ nhàng, ôn hòa, coi trọng gia đình",
    "Sống tình cảm, giàu lòng trắc ẩn, luôn xúc động trước những hoàn cảnh khó khăn",
    "Tinh thần trách nhiệm cao cùng tính sáng tạo mang hơi hướng nghệ thuật"
  ]
  const content1_img = "/pdf/21_1.svg"
  const content_h2 = "Năng lực tự nhiên";
  const content2 = [
    "Khả năng giao tiếp và thuyết phục người khác",
    "Năng khiếu nghệ thuật, thẩm mỹ và sáng tạo",
    "Khả năng tổ chức, quản lý và chăm sóc người khác"
  ]
  const content2_img = "/pdf/21_2.svg"
  const content_h3 = "Tính cách và năng lực của bạn sẽ được phát huy trong các môi trường ";
  const content3 = [
    "Được cống hiến và sáng tạo",
    "Chăm sóc sắc đẹp, tinh thần",
    "Được lắng nghe, động viên và coi trọng"
  ]
  const content3_img = [
    "/pdf/21_3.svg",
    "/pdf/21_4.svg",
    "/pdf/21_5.svg"
  ]

  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "center",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={21} />
    <h3 className="blueColorText" style={{ fontSize: "2rem", fontWeight: 600, margin: 0, textAlign: "start", width: '100%' }}>NGÀY SINH {number}</h3>
    <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
      Chỉ số Ngày sinh được coi như một món quà mà vũ trụ trao gửi tới bạn, hé lộ những tài năng đặc biệt cũng như năng lực tự nhiên mà bạn sở hữu. Từ chỉ số Ngày sinh, bạn sẽ hình dung được môi trường nào sẽ giúp bản thân phát triển tối đa những khía cạnh tuyệt vời của mình.
    </p>
    <div style={{
      width: "100%",
      height: "200px",
      display: "grid",
      gridTemplateColumns: "200px 1fr",
      gap: "24px",
      marginTop: "24px",
      borderRadius: "16px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)",
    }}>
      <div style={{
        display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#F7C97F",
        borderRadius: "16px 8px 8px 16px"
      }}>
        <img src={content1_img} alt="gift-11zon" style={{
          width: "120px",
          borderRadius: "16px",
          objectFit: "cover",
        }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start", padding: "16px" }}>
        <h3 className="blueColorText text-[#33348B] !font-bold !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content_h1}</h3>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content1.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
    <div style={{
      width: "100%",
      height: "200px",
      display: "grid",
      gridTemplateColumns: "200px 1fr",
      gap: "24px",
      marginTop: "24px",
      borderRadius: "16px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)",
    }}>
      <div style={{
        display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#F7C97F",
        borderRadius: "16px 8px 8px 16px "
      }}>
        <img src={content2_img} alt="ability-11zon" style={{
          width: "120px",
          borderRadius: "16px",
          objectFit: "cover",
        }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start", padding: "16px" }}>
        <h3 className="blueColorText text-[#33348B] !font-bold !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content_h2}</h3>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content2.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>

    </div>
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: "24px",
      marginTop: "24px",
      borderRadius: "16px",
      border: "2px solid gold",
      padding: "16px"
    }}>
      <h3 className="blueColorText text-[#33348B] !font-bold !mb-0 col-span-3" style={{ width: '100%', borderRadius: '8px', fontSize: '18px', textAlign: 'center' }}>{content_h3}</h3>
      {content3.map((item, index) => (
        <div key={index} style={{ display: "flex", flexDirection: "column", gap: "4px", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ width: "200px", fontSize: "15px", lineHeight: 1.5, padding: "2px 8px", textAlign: 'center' }}>{item}</p>
          <div style={{
            display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "#F7C97F",
            borderRadius: "9999px",
            width: "150px",
            height: "150px",
          }}>
            <img src={content3_img[index]} alt={`environment-${index + 1}-11zon`} style={{
              width: "100px",
              objectFit: "cover",
            }} />
          </div>

        </div>
      ))}
    </div>
  </div>;
};

const Page22 = () => {
  const number = 9;
  const img = "/pdf/p22.png"
  const content1 = [
    "Bạn trách nhiệm, có lý tưởng cao đẹp và luôn sẵn sàng hy sinh vì người khác",
    "Mọi người cảm thấy rất an toàn, ấm áp khi chia sẻ nỗi lòng và giải tỏa cảm xúc tiêu cực với bạn",
    "Bạn tỏa ra một vẻ đẹp của trí tuệ giống như một nhà hiền triết thông thái luôn hướng tới sự thánh thiện trong tâm hồn",
    "Bạn tích cực tham gia các hoạt động cộng đồng và những điều mang lại giá trị nhân văn.",
    "Đôi khi, bạn có thể không dễ dàng tha thứ cho người khác. Học cách bao dung và buông bỏ sẽ giúp tâm bạn cảm thấy nhẹ nhõm hơn",
  ]
  const lable_1 = "giáo dục, vị nhân sinh"
  const content2 = [
    'Từ bi là vũ khí tốt nhất của chính bạn.'
  ]
  const content2_auth = " Phật học Trung Hoa -"
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={22} />
    <h2 className="blueColorText" style={{ fontSize: "3.25rem", fontWeight: 600, marginBottom: 32 }}>NHÂN CÁCH {number}</h2>
    <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
      Chỉ số Nhân cách tiết lộ ấn tượng của người khác về bạn. Chỉ số này mô tả trường năng lượng hay những đặc điểm tính cách mà bạn đang gửi ra thế giới bên ngoài.
    </p>
    <img src={img} alt="personality-11zon" style={{
      width: "100%",
      height: "200px",
      borderRadius: "8px",
      objectFit: "cover",
      marginTop: "16px",
    }} />
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "center", width: "100%", alignItems: "center", border: "2px solid gold", padding: "16px", borderRadius: "8px", position: "relative", marginTop: "64px" }}>
      <h3 className="bg-[#33348B] !font-bold px-3 py-2 !mb-0 " style={{
        top: "-32px", left: "16px",
        color: "#fff", width: '95%', borderRadius: '8px', fontSize: '18px', position: "absolute"
      }}>
        <p style={{
          width: '100%', textAlign: 'center', fontWeight: 600, margin: 0
        }}>Bạn đang gửi ra thế giới năng lượng của một nhà <br /> {
            lable_1
          }</p>
      </h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", marginTop: 24 }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      marginTop: "32px",
      textAlign: "center",
      border: "1px solid #000",
      borderRadius: "0 16px 0 16px",
      position: "relative",
    }}>
      <div style={{
        backgroundColor: "#fff",
        position: "absolute",
        top: "-25px", left: "-2px",
        padding: "6px 12px",
        width: "100px",
        height: "48px",
        fontWeight: "bold",
        borderRadius: "20px",
        color: "#33348B"
      }}>
        <img src="/pdf/q_rounded.svg" alt="quote-11zon" style={{ width: "48px", marginRight: "8px", verticalAlign: "middle" }} />
      </div>
      <div style={{
        backgroundColor: "#fff",
        position: "absolute",
        bottom: "-25px", right: "-2px",
        width: "100px",
        height: "48px",
        fontWeight: "bold",
        borderRadius: "20px",
        color: "#33348B",
        display: "flex",
        justifyContent: "flex-end",
      }}>
        <img src="/pdf/q_rounded.svg" alt="quote-11zon" style={{
          width: "48px", marginRight: "8px", verticalAlign: "middle", transform: "scaleY(-1) scaleX(-1)"
        }} />
      </div>
      {content2.map((item, index) => (
        <p key={index} style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, padding: "16px 8px", fontStyle: "italic" }}>
          {item}
        </p>
      ))}
      <span style={{ fontWeight: 600 }}>{content2_auth}</span>
    </div>
  </div>;
};

const Page23 = () => {
  const number = 6;
  const content_lable = "Cách đồng nhất con người bên trong và bên ngoài:";
  const content = [
    "Để tránh việc khiến người khác nghĩ rằng bạn là một người ngây thơ và dễ trao lòng tin, đừng chia sẻ quá nhiều hay quá chi tiết về kế hoạch riêng của mình cho người khác",
    "Bạn hãy học cách lắng nghe và tiếp thu một cách có chọn lọc.",
    "Bên cạnh đó, bạn cũng nên dành sự quan tâm cho những người thân yêu, xây dựng các mối quan hệ bền vững."
  ];

  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={23} />
    <h2 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, marginBottom: 32 }}>LIÊN KẾT LINH HỒN - NHÂN CÁCH</h2>
    <div style={{
      display: "grid",
      gridTemplateColumns: "150px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px", width: "100%" }}>
        <h2 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
          Chỉ số Liên kết Linh hồn – Nhân cách là cầu nối liên kết cách nhìn
          của bạn về bản thân và hình ảnh của bạn trong mắt người khác.
          Chỉ số này có thể đưa ra lời khuyên để bạn điều chỉnh bản thân
          mình, từ đó tránh những hiểu nhầm từ người khác về mình
        </p>
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      textAlign: "center"
    }}>
      <img src="/pdf/p23.png" alt="linking-soul-personality-11zon" style={{
        width: "100%",
        borderRadius: "8px",
        objectFit: "cover",
        marginTop: "16px",
        marginBottom: "28px",
      }} />
    </div>
    <div style={{
      border: "2px solid gold",
      borderRadius: "8px",
      padding: "16px",
      marginTop: "28px",
      width: "100%",
      justifyContent: "flex-start",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      position: "relative"
    }}>
      <div style={{
        position: "absolute",
        width: "95%",
        top: "-12px",
        left: "16px",
        backgroundColor: "#33348B",
        padding: "6px 12px",
        fontWeight: "bold",
        borderRadius: "8px",
        color: "#fff"
      }}>
        {content_lable}
      </div>
      <ul style={{
        paddingLeft: "20px", margin: 0, paddingTop: '16px', display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start", listStyleType: "disc"
      }}>
        {content.map((item, index) => (
          <li key={index} style={{ fontSize: "16px", lineHeight: 1.25 }}>  {item}</li>
        ))}
      </ul>
    </div>
  </div>;
};

const Page24 = () => {
  const number = 1;
  const content1Label = "Những gợi ý cho giai đoạn trưởng thành:";
  const content1 = [
    "Kiên định bám đuổi mục tiêu đến cùng để bước lên một tầm cao mới",
    "Trau dồi kiến thức đổi mới sáng tạo để chứng minh khả năng của bản thân",
    "Học cách quản trị và lãnh đạo dựa trên cả kết quả và nhân tâm",
    "Cởi mở hơn với ý kiến và thông tin mới để mở rộng kết nối với mọi người xung quanh"
  ]
  const content2Label = "THÔNG ĐIỆP DÀNH CHO BẠN";
  const content2 = [
    "Hãy tự bước đi trên đôi chân của mình, sẽ có những vất vả, chông gai nhưng quả ngọt sẽ tới sau những nỗ lực kiên trì."
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={24} />
    <h2 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, marginBottom: 32 }}>TRƯỞNG THÀNH</h2>
    <div style={{
      display: "grid",
      gridTemplateColumns: "150px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px", width: "100%" }}>
        <h2 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
          Chỉ số Trưởng thành là chỉ số cho bạn biết trong giai đoạn
          sung sức nhất của cuộc đời, từ 30 - 40 tuổi bạn nên làm gì,
          tập trung vào đâu để phát triển tốt nhất cho cuộc sống
          của mình.
        </p>
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px', marginTop: '24px' }}>{content1Label}</h3>
    <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
      {content1.map((item, index) => (
        <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
      ))}
    </ul>
    <div style={{
      width: "100%",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      justifyContent: "center",
      alignItems: "center",
    }}
    >
      <div style={{
        width: "80%",
        justifyContent: "center",
        textAlign: "center",
        border: "1px solid #F7C97F",
        borderRadius: "6px",
        marginTop: "32px",
        position: "relative"
      }}>
        <div style={{
          backgroundColor: "#F7C97F",
          padding: "6px 12px",
          fontWeight: "bold",
          borderRadius: "4px",
          color: "#33348B",
          position: "absolute",
          width: "95%",
          top: "-12px",
          left: "16px",
          textAlign: "center",
        }}>
          {content2Label}
        </div>
        <div style={{ padding: "16px 32px 8px" }}>
          {content2.map((item, index) => (
            <p key={index} style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, padding: "16px 8px", fontStyle: "italic" }}>
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
    <img src="/pdf/p24.png" alt="maturity-11zon" style={{
      width: "100%",
      height: "250px",
      borderRadius: "8px",
      objectFit: "cover",
      marginTop: "16px",
    }} />
  </div>
};

const Page25 = () => {
  const number = 7;
  const content1Label = "Thái độ của bạn trong cuộc sống:";
  const content1 = [
    "Bạn hiểu rằng có bản chất và sự thật đằng sau mỗi sự vật, hiện tượng",
    "Bạn có cái nhìn trực quan và xâu chuỗi được nhiều sự kiện với nhau",
    "Bạn quan sát có trí tuệ và luôn tìm câu trả lời cho những câu hỏi về cuộc đời mình",
    "Bạn tinh ý, dễ dàng nhận ra sự khác biệt và không bỏ sót bất kỳ chi tiết nào trong mọi vấn đề",
    "Bạn trân trọng từng trải nghiệm trong cuộc sống để rút ra bài học và phát triển bản thân."
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={25} />
    <h3 className="blueColorText" style={{ fontSize: "2rem", fontWeight: 600, marginBottom: 32 }}>THÁI ĐỘ {number}</h3>
    <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
      Chỉ số Thái độ mô tả thái độ và cách bạn nhìn nhận các tình huống hằng ngày. Từ đó, bạn
      có thể lựa chọn thái độ phù hợp để phát triển bản thân và đón nhận những điều tốt đẹp từ
      cuộc sống
    </p>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginTop: "24px"
    }}>
      <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content1Label}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "32px"
    }}>
      <img src="/pdf/p25.png" alt="attitude-11zon" style={{
        width: "100%",
        height: "300px",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
    </div>
  </div>
};

const Page26 = () => {
  const number = 2;
  const missingContent = [
    "Chỉ số Thiếu nói đến những đặc điểm và năng lực mà bẩm sinh chúng ta chưa có khi đến với cuộc đời này. Biết được chỉ số này sẽ giúp bạn rèn luyện và phát triển những phẩm chất đó, góp phần cải thiện chất lượng cuộc sống cũng như sự nghiệp của bạn."
  ]
  const content1Label = "Những năng lực bạn cần trau dồi:";
  const content1 = [
    "Khả năng lắng nghe, đồng cảm và chia sẻ",
    "Kết nối sâu sắc và chân thành với người khác",
    "Tôn trọng sự khác biệt của mỗi người",
    "Giao tiếp khéo léo và tinh tế",
    "Công bằng và hòa giải mâu thuẫn"
  ]
  const content2Label = "Cách bạn rèn luyện những kỹ năng này:";
  const content2 = [
    "Yêu thương, bao dung và thấu hiểu bản thân",
    "Rèn luyện khả năng lắng nghe và phân tích vấn đề khách quan, đa chiều",
    "Đặt bản thân vào tình thế của mọi người để cảm thông và kết nối",
    "Học cách xây dựng mối quan hệ với người khác dựa trên sự tin tưởng và chân thật",
    "Phát triển khả năng truyền đạt và tư duy hướng đến lợi ích chung"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={26} />
    <div style={{
      display: "grid",
      gridTemplateColumns: "150px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px", width: "100%" }}>
        <h1 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, margin: 0 }}>THIẾU</h1>
        <h2 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        {missingContent.map((item, index) => (
          <p key={index} style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
            {item}
          </p>
        ))}
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginTop: "24px"
    }}>
      <h3 className="bg-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ color: "#fff", width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content1Label}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginTop: "24px"
    }}>
      <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content2Label}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content2.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "32px"
    }}>
      <img src="/pdf/p26.png" alt="missing-11zon" style={{
        width: "100%",
        height: "200px",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
    </div>
  </div>;
}

const Page27 = () => {
  const number = 4;
  const missingContent = [
    "Chỉ số Thiếu nói đến những đặc điểm và năng lực mà bẩm sinh chúng ta chưa có khi đến với cuộc đời này. Biết được chỉ số này sẽ giúp bạn rèn luyện và phát triển những phẩm chất đó, góp phần cải thiện chất lượng cuộc sống cũng như sự nghiệp của bạn."
  ]
  const content1Label = "Những năng lực bạn cần trau dồi:";
  const content1 = [
    "Kỷ luật và theo đuổi mục tiêu đến cùng",
    "Chăm chỉ, cẩn thận và tỉ mỉ",
    "Ổn định, chắc chắn và đáng tin cậy ",
    "Khả năng lập kế hoạch rõ ràng và khả thi",
    "Tinh thần học hỏi và phát triển không ngừng"
  ]
  const content2Label = "Cách bạn rèn luyện những kỹ năng này:";
  const content2 = [
    "Đặt ra kế hoạch rõ ràng và có đầu mục công việc cụ thể ",
    "Rèn luyện bản thân trong một môi trường mang tính kỷ luật",
    "Làm mọi việc với sự cam kết và chỉn chu",
    "Tăng cường kiến thức và các kỹ năng chuyên môn",
    "Nâng cao khả năng ra quyết định và kiên định với mục tiêu của mình"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={27} />
    <div style={{
      display: "grid",
      gridTemplateColumns: "150px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px", width: "100%" }}>
        <h1 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, margin: 0 }}>THIẾU</h1>
        <h2 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        {missingContent.map((item, index) => (
          <p key={index} style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
            {item}
          </p>
        ))}
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginTop: "24px"
    }}>
      <h3 className="bg-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ color: "#fff", width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content1Label}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginTop: "24px"
    }}>
      <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content2Label}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content2.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "32px"
    }}>
      <img src="/pdf/p27.png" alt="missing-11zon" style={{
        width: "100%",
        height: "200px",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
    </div>
  </div>;
}
const Page28 = () => {
  const number = 9;
  const missingContent = [
    "Chỉ số Thiếu nói đến những đặc điểm và năng lực mà bẩm sinh chúng ta chưa có khi đến với cuộc đời này. Biết được chỉ số này sẽ giúp bạn rèn luyện và phát triển những phẩm chất đó, góp phần cải thiện chất lượng cuộc sống cũng như sự nghiệp của bạn."
  ]
  const content1Label = "Những năng lực bạn cần trau dồi:";
  const content1 = [
    "Lòng từ bi, trắc ẩn và yêu thương người khác",
    "Cảm thông với những hoàn cảnh khó khăn",
    "Giúp đỡ và cho đi vô điều kiện",
    "Trách nhiệm và có lý tưởng sống cao đẹp",
    "Khả năng chia sẻ và đào tạo kiến thức"
  ]
  const content2Label = "Cách bạn rèn luyện những kỹ năng này:";
  const content2 = [
    "Mở rộng tấm lòng bao dung, độ lượng và phát triển khả năng nhìn xa trông rộng ",
    "Tăng cường sức mạnh cả về mặt thể chất lẫn tinh thần",
    "Nhiệt tình tham gia các hoạt động thiện nguyện trên tinh thần lan tỏa các giá trị nhân văn",
    "Trau dồi những đức tính tốt đẹp và nhân rộng ra với mọi người",
    "Dũng cảm bước ra khỏi vùng an toàn, dám làm những việc bạn mơ ước nhưng chưa bao giờ hành động"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={28} />
    <div style={{
      display: "grid",
      gridTemplateColumns: "150px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px", width: "100%" }}>
        <h1 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, margin: 0 }}>THIẾU</h1>
        <h2 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        {missingContent.map((item, index) => (
          <p key={index} style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
            {item}
          </p>
        ))}
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginTop: "24px"
    }}>
      <h3 className="bg-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ color: "#fff", width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content1Label}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      marginTop: "24px"
    }}>
      <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content2Label}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content2.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "32px"
    }}>
      <img src="/pdf/p28.png" alt="missing-11zon" style={{
        width: "100%",
        height: "200px",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
    </div>
  </div>;
};

const Page29 = () => {
  const number = "16/7";
  const content_lable1 = "Bạn cần tránh:";
  const content1 = [
    "Xu hướng tự cao, tự đại và coi mình là người hiểu biết nhất do vậy thường gạt bỏ ý kiến của những người xung quanh",
    "Tỏ ra cao ngạo nên thường bị xa lánh bởi những người xung quanh",
    "Thiếu đi sự chung thủy và trân trọng những mối quan hệ hay những thứ mình đang có",
    "Đấu tranh tư tưởng quá nhiều và do dự nhiều nên thường đưa ra quyết định sai hoặc quá muộn"
  ]
  const content_lable2 = "Bài học dành cho bạn:";
  const content2 = [
    "Đánh giá và hiểu được những giá trị cốt lõi của bản thân để gạt đi những thứ phù phiếm không phù hợp với mình",
    "Học cách vượt qua rào cản của sự tự cao, kiêu ngạo từ đó tập đối xử với mọi người trên tinh thần tôn trọng, tin tưởng",
    "Cởi mở và sẵn sàng đón nhận những điều không ngờ tới trong cuộc sống",
    "Thành thật và chung thủy trong tình yêu"
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={29} />
    <h2 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, marginBottom: 32 }}>BÀI HỌC {number}</h2>
    <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
      Chỉ số Bài học là chỉ số thể hiện những thử thách khó khăn, đòi hỏi sự kiên trì và quyết tâm
      tới cùng thì mới có thể vượt qua. Nếu bạn vượt qua được những thách thức này, bạn sẽ trở
      nên vững vàng và trưởng thành hơn trong cuộc sống.
    </p>

    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "32px"
    }}>
      <img src="/pdf/p29.png" alt="lesson-11zon" style={{
        width: "100%",
        height: "250px",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      marginTop: "8px"
    }}>
      <h3 className="bg-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ color: "#fff", width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content_lable1}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      marginTop: "8px"
    }}>
      <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content_lable2}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
        {content2.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
  </div>;
};

const Page30 = () => {
  const number = 5;
  const content_lable1 = "Lối tư duy và hướng ra quyết định của bạn:";
  const content1 = [
    "Bạn là người có tư duy sắc sảo, luôn mang tần số năng lượng cao",
    "Bạn thường có xu hướng giải quyết một cách dễ dàng, bộc phát và nhanh chóng.",
    "Bạn sẵn sàng đưa ra những quyết định mạo hiểm và không sợ thử thách."
  ]
  const content_lable2 = "Gợi ý dành cho bạn:";
  const content2 = [
    "Bạn nên cố gắng tiết chế cảm xúc, cân bằng giữa thực tế và tưởng tượng",
    "Trước khi đưa ra quyết định bạn nên cân nhắc và đánh giá cẩn thận để đảm bảo mọi thứ nằm trong tầm kiểm soát và giải quyết của bạn."
  ]

  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={30} />
    <div style={{
      display: "grid",
      gridTemplateColumns: "250px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px", width: "100%" }}>
        <h1 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, margin: 0 }}>TƯ DUY LÝ TRÍ</h1>
        <h2 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
          Tư duy Lý trí là chỉ số phản ánh lối tư duy và hướng ra quyết định của bạn. Về cơ bản, chỉ số này nói lên nhiều điều về cách suy nghĩ của bạn trong các tình huống áp lực.
        </p>
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
      marginTop: "24px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content_lable1}</h3>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content1.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}>
        <img src="/pdf/p30_1.png" alt="rational-thinking-11zon" style={{
          width: "100%",
          height: "100%",
          borderRadius: "8px",
          objectFit: "cover",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "24px",
      marginTop: "24px"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}>
        <img src="/pdf/p30_2.png" alt="rational-thinking-11zon" style={{
          width: "100%",
          height: "100%",
          borderRadius: "8px",
          objectFit: "cover",
        }} />
      </div>
      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content_lable2}</h3>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content2.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>;
};

const Page31 = () => {
  const number = 6;
  const content_lable1 = "Chìa khóa giúp bạn vượt qua trở ngại của bản thân và khôi phục năng lượng:";
  const content1 = [
    "Giữ được sự an tĩnh trong tâm hồn",
    "Tìm đến người hoặc nơi khiến bạn cảm thấy an toàn và thoải mái",
    "Những lời động viên và khích lệ từ gia đình có thể trở thành liều thuốc chữa lành tâm hồn tuyệt vời nhất của bạn"
  ]
  const content_lable2 = "THÔNG ĐIỆP DÀNH CHO BẠN";
  const content2 = [
    "Phát triển gốc rễ gia đình mạnh mẽ sẽ tiếp thêm sức mạnh giúp bạn vượt qua những trở ngại của bản thân và tiến lên phía trước",
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={31} />
    <h2 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, marginBottom: 32 }}>SỨC MẠNH TIỀM THỨC</h2>
    <div style={{
      display: "grid",
      gridTemplateColumns: "250px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <h1 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "1px solid #33348B",
        }} />
        <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
          Chỉ số Sức mạnh tiềm thức là chỉ số phản ánh sức mạnh nội tại bên trong bạn. Chỉ số này cho thấy bạn có khả năng vượt qua những trở ngại của bản thân và khôi phục năng lượng nhanh như thế nào.
        </p>
        <div style={{
          border: "1px solid #33348B",
        }} />
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "24px"
    }}
    >
      <h3 className=" bg-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ color: "#fff", width: '100%', borderRadius: '8px', fontSize: '18px' }}>{content_lable1}</h3>
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", marginLeft: '48px' }}>
        {content1.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <div style={{
      width: "100%",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "24px"
    }}
    >
      <div style={{
        border: "1px solid #F7C97F",
        borderRadius: "8px",
        padding: "16px 8px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "80%",
        position: "relative",
      }} >
        <h3 className="blueColorText bg-[#F7C97F] !font-bold px-3 py-2 !mb-0" style={{
          width: '80%',
          borderRadius: '8px',
          fontSize: '18px',
          position: "absolute",
          top: "-24px",
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#F7C97F"
        }}>{content_lable2}</h3>
        {content2.map((item, index) => (
          <p key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "12px 8px", margin: 0, textAlign: 'center' }}>{item}</p>
        ))}
      </div>
    </div>
    <div style={{
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "32px"
    }}>
      <img src="/pdf/p31.png" alt="subconscious-11zon" style={{
        width: "100%",
        height: "250px",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
    </div>
  </div>;
};

const Page32 = () => {
  const number = 9;
  const content_lable1 = "Lối tư duy và hướng ra quyết định của bạn:";
  const content1 = [
    "Khi bạn sở hữu chỉ số Thế hệ mang năng lượng của con số 9, điều này đồng nghĩa với việc bạn đến để tạo ra sự chuyển đổi tốt đẹp hơn cho thế giới cũng như gánh vác những trọng trách cao cả của xã hội",
    "Bạn dễ bỏ qua lợi ích của bản thân, hướng đến việc vun bồi lợi ích của tập thể.",
    "Việc bạn cần làm trước tiên nhất là kết nối với chính mình, hiểu rõ bản thân, yêu thương bản thân thật tốt thì mới lan tỏa những giá trị tốt đẹp ra bên ngoài.",
    "Thích hợp làm trong môi trường có yếu tố tôn giáo, xã hội, giáo dục, y tế, chữa lành tâm lý, nghệ thuật…"
  ]
  const content_lable2 = "Ưu thế nổi bật:";
  const content2 = [
    "Tấm lòng vị tha, bao dung lớn",
    "Luôn nhìn nhận mặt tích cực trong mọi tình huống",
    "Có nhiều lý tưởng cao đẹp, hướng về cộng đồng",
    "Có sự may mắn nhất định",
    "Khả năng khai tâm, khai tuệ cho người khác"
  ]
  const content_lable3 = "Thách thức đặt ra:";
  const content3 = [
    "Khó tiếp nhận sự thay đổi hoặc từ bỏ một thứ gì đó",
    "Có xu hướng ôm đồm và ám ảnh quá mức về việc phải giúp đỡ người khác tốt lên",
    "Khó buông bỏ quá khứ, dễ dằn vặt về những chuyện không thành"
  ]

  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 42px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "8px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={32} />
    <h1 className="blueColorText " style={{ fontSize: "2.25rem", fontWeight: 600, marginBottom: 6 }}>THẾ HỆ {number}</h1>
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      width: "100%",
    }}>
      <p style={{ fontSize: "16px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify', lineHeight: 1.2 }}>
        Chỉ số Thế hệ giúp bạn nhận biết những yêu cầu và kỳ vọng bạn cần làm để phù hợp với thời
        đại của mình. Khi bạn nhận thức được mối liên kết giữa bản thân với thế giới xung quanh, bạn
        sẽ có sự điều chỉnh hành vi của mình để giảm thiểu xung đột với những người khác.
      </p>
      <img src="/pdf/p32.png" alt="generation-11zon" style={{
        width: "100%",
        height: "200px",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
      <div style={{
        border: "1px solid gold",
        borderRadius: "8px",
        padding: "16px 8px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "start",
        width: "100%",
      }} >
        <p className="blueColorText" style={{ fontSize: "16px", color: "#33348B", fontWeight: "bold", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
          {content_lable1}
        </p>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content1.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.2, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
      <div style={{
        border: "1px solid gold",
        borderRadius: "8px",
        padding: "16px 8px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "start",
        width: "100%",
      }} >
        <p className="blueColorText" style={{ fontSize: "16px", color: "#33348B", fontWeight: "bold", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
          {content_lable2}
        </p>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content2.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.2, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
      <div style={{
        border: "1px solid gold",
        borderRadius: "8px",
        padding: "16px 8px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "start",
        width: "100%",
      }} >
        <p className="blueColorText" style={{ fontSize: "16px", color: "#33348B", fontWeight: "bold", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
          {content_lable3}
        </p>
        <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
          {content3.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.2, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>;
}


