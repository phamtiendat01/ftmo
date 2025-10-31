import Header from "../elements/Header";
import Footer from "../elements/Footer";
import TriangleChart4 from "../TriangleChart4";

const name = "Phan Cao Huân"
const dob = "15/07/1987"

export const Page33 = () => {
  const number = 1;
  const content1 = [
    "Bạn thích là người tiên phong và rất hứng thú khi bắt đầu những thứ mới mẻ.",
    "Bạn muốn đi thẳng vào vấn đề, chủ động giải quyết mọi thứ theo cách riêng của mình.",
    "Bạn thích khởi xướng những dự án tầm cỡ lớn, muốn bản thân trở thành người lãnh đạo.",
    "Bạn sẵn sàng chịu trách nhiệm và linh hoạt khi xử lý tình huống."
  ]
  const content1Label = "Những hoạt động mang lại niềm vui cho bạn:";
  const content2Label = "THÔNG ĐIỆP DÀNH CHO BẠN";
  const content2 = [
    "Để đạt được thành công với niềm đam mê của mình, bạn cần sáng tạo hơn và chú ý hơn đến quan điểm của người khác."
  ]
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "12px 12px",
    justifyContent: "start",
    alignItems: "start",
    position: "relative",
    gap: "16px",
  }}>
    <Header name={name} dob={dob} />
    <Footer pageNumber={33} />
    <div style={{
      display: "grid",
      gridTemplateColumns: "150px 1fr",
      gap: "24px",
      width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: "16px", width: "100%" }}>
        <h1 className="blueColorText" style={{ fontSize: "2.25rem", fontWeight: 600, margin: 0 }}>ĐAM MÊ</h1>
        <h2 className="blueColorText" style={{ fontSize: "5rem", fontWeight: 600, margin: 0, padding: '8px 12px', textAlign: 'center' }}>{number}</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <div style={{
          border: "0.5px solid #33348B",
        }} />
          <p style={{ fontSize: "20px", color: "#33348B", fontWeight: "normal", margin: 0, paddingLeft: '8px', textAlign: 'justify' }}>
            Chỉ số Đam mê phản ánh sở thích, kỹ năng đặc biệt cũng như
            những hoạt động có thể mang lại niềm vui cho bạn, là chìa khóa
            giúp bạn tăng cường sức mạnh tinh thần và năng lượng tích cực
            trong quá trình thấu hiểu và phát triển bản thân.
          </p>
        <div style={{
          border: "0.5px solid #33348B",
        }} />
      </div>
    </div>
    <h3 className="blueColorText bg-[#33348B] text-white !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px', marginTop: '0' }}>{content1Label}</h3>
    <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0 }}>
      {content1.map((item, index) => (
        <li key={index} style={{ fontSize: "18px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
      ))}
    </ul>
    <img src="/pdf/p33.png" alt="maturity-11zon" style={{
      width: "100%",
      height: "300px",
      borderRadius: "8px",
      objectFit: "cover",
      marginTop: "16px",
    }} />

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
            <p key={index} className="italic font-serif" style={{ fontSize: "18px", lineHeight: 1.5, margin: 0, padding: "16px 8px", fontStyle: "italic" }}>
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
    
  </div>
};

export const Page34 = () => {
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
  const content2 = [
    "Kim tự tháp là hình ảnh đại diện cho những đỉnh cao của mỗi con người trong bản đồ Map for Success. Mỗi kim tự tháp sẽ bao gồm 4 đỉnh cao tương ứng với 4 giai đoạn phát triển riêng biệt trong cuộc đời, gọi là chỉ số Chặng. Mỗi Chặng đại diện cho mức độ trưởng thành, khả năng lĩnh hội và đi kèm với những Thách thức tương đương. Bạn cần nắm bắt cơ hội, vượt qua khó khăn để phát triển tối đa trong mỗi Chặng."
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
    <Header name={name} dob={dob} />
    <Footer pageNumber={34} />
    <h2 className="blueColorText " style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>KIM TỰ THÁP VÀ CÁC GIAI ĐOẠN CUỘC ĐỜI</h2>
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', position: 'relative' }}>
      {/* Biểu đồ tam giác */}
      <TriangleChart4 />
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
    {content2.map((item, index) => (
      <p key={index} className="text-justify" style={{ fontSize: "20px", lineHeight: 1.5, margin: 0, paddingLeft: '8px' }}>{item}</p>
    ))}
  </div>;
};