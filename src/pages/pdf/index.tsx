import NumberCard from "./NumberCard";
import NumberCardRev from "./NumberCardRevStyle";
import "./pdf.css";
import TestimonialCard from "./TestimonialCard";
import TriangleChart from "./TriangleChart";


const PdfCustomPage = () => {
  return <div
    style={{
      backgroundColor: "white",
      color: "black",
      display: "flex",
      flexDirection: "column",
      alignContent: "center",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: 1.35,
    }}
  >
    <Page3 />
    <Page4 />
    <Page5 />
    <Page7 />
    <Page9 />
    <Page10 />
    <Page11 />
    <Page12 />
    <Page13 />
  </div>;
};

export default PdfCustomPage;

const Page3 = () => {
  const name = "Phan Cao Huân"
  return <div style={{
    width: "794px",
    height: "1123px",
    display: "flex",
    flexDirection: "column",
    padding: "56px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "8px",

    borderBottom: "1px solid #000000",
  }}>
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
    padding: "56px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "16px",

    borderBottom: "1px solid #000000",
  }}>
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
    padding: "56px 42px",
    justifyContent: "start",
    alignItems: "flex-start",
    gap: "16px",

    borderBottom: "1px solid #000000",
  }}>
    <h2 className="blueColorText" style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>KHÁCH HÀNG NÓI GÌ VỀ MAP FOR SUCCESS</h2>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", gap: "64px" }}>
      <TestimonialCard
        avatarUrl="/images/alok.jpg"
        name="Dr. Alok Bharadwaj"
        title="Phó chủ tịch Canon Châu Á"
        reverse={false}
        content={content1}
      />
      <TestimonialCard
        avatarUrl="/images/Ms.SylviaFernandez.jpg"
        name="Ms. Sylvia Fernandez"
        title="Chuyên gia Coaching quốc tế"
        reverse={true}
        content={content2}
      />
    </div>
  </div>;
};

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
    padding: "56px 12px",
    justifyContent: "start",
    alignItems: "flex-start",
    borderBottom: "1px solid #000000",
    gap: "16px",
  }}>
    <div className="px-6 " style={{ width: "100%" }}>
      <h1 className="!text-4xl !text-[#33348B] font-extrabold mb-0">MỤC LỤC</h1>
      <div className="text-sm text-gray-700 mb-2 space-y-1">
        <p style={{ margin: 0 }}>Thư gửi từ nhà sáng lập</p>
        <p style={{ margin: 0 }}>Lời giới thiệu</p>
        <p style={{ margin: 0 }}>Khách hàng nói gì về Map for Success</p>
        <p style={{ margin: 0 }}>Tài khoản Change for Success</p>
      </div>

      {sections.map((section, index) => (
        <div key={index} className="mb-6">
          <div className="bg-[#F7C97F] text-[#33348B] font-bold px-4 py-2 rounded-md">
            {section.title}
          </div>

          {section.items.length > 0 && (
            <ol className="list-decimal ml-6 mt-3 space-y-1 text-black">
              {section.items.map((item, i) => (
                <li style={{ margin: '2px' }} key={i}>{item}</li>
              ))}
            </ol>
          )}
        </div>
      ))}
    </div>
  </div>;
};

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
    padding: "56px 12px",
    justifyContent: "start",
    alignItems: "flex-start",
    borderBottom: "1px solid #000000",
    gap: "16px",
  }}>
    <h2 className="blueColorText" style={{ alignSelf: "center", marginBottom: "32px", fontSize: "2rem", fontWeight: 600 }}>TỔNG HỢP CHỈ SỐ</h2>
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
    padding: "56px 12px",
    justifyContent: "start",
    alignItems: "flex-start",
    borderBottom: "1px solid #000000",
    gap: "16px",
  }}>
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
    padding: "56px 12px",
    justifyContent: "start",
    alignItems: "flex-start",
    borderBottom: "1px solid #000000",
    gap: "16px",
  }}>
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
    padding: "56px 42px",
    justifyContent: "start",
    alignItems: "center",
    borderBottom: "1px solid #000000",
    gap: "16px",
  }}>
    <div style={{
      width: "100%",
      display: "grid",
      gridTemplateColumns: "220px 1fr",
      gap: "24px",
    }}>
      <div style={{
        backgroundImage: "url('/Lighthouse.jpg')",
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
            width: "80  px",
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
    padding: "56px 42px",
    justifyContent: "start",
    alignItems: "center",
    borderBottom: "1px solid #000000",
    gap: "16px",
  }}>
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
      <ul style={{ width: '100%', listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start" }}>
        {content2.map((item, index) => (
          <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
        ))}
      </ul>
    </div>
    <h2 className="blueColorText" style={{ fontSize: "1.75rem", fontWeight: 600, margin: 0 }}>Trong Công Việc</h2>
    <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "24px", width: "100%" }}>
      <img src="assessment_11zon-768x512.jpg" alt="assessment_11zon" style={{
        width: "100%",
        borderRadius: "8px",
        objectFit: "cover",
      }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Đặc điểm</h3>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start" }}>
          {content3.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 200px", gap: "24px", width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start" }}>
        <h3 className="blueColorText bg-[#F7C97F] text-[#33348B] !font-bold px-3 py-2 !mb-0" style={{ width: '100%', borderRadius: '8px', fontSize: '18px' }}>Lời khuyên</h3>
        <ul style={{ listStyleType: "disc", paddingLeft: "20px", margin: 0, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "flex-start" }}>
          {content4.map((item, index) => (
            <li key={index} style={{ fontSize: "15px", lineHeight: 1.5, padding: "2px 8px" }}>{item}</li>
          ))}
        </ul>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <img src="p13_2.png" alt="business-meeting-11zon" style={{
          width: "150px",
          aspectRatio: "1 / 1",
          borderRadius: "8px",
          objectFit: "cover",
        }} />
      </div>
    </div>
  </div>;
};