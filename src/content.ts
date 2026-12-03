import eventBanket from "./assets/photos/event-banket.webp";
import eventMuonsac from "./assets/photos/event-muonsac.webp";
import eventNguoilaodong from "./assets/photos/event-nguoilaodong.webp";
import eventSeminar from "./assets/photos/event-seminar.webp";
import eventTienghat from "./assets/photos/event-tienghat.webp";
import eventYearend from "./assets/photos/event-yearend.webp";
import heroLakeside from "./assets/photos/hero-lakeside.webp";
import tv1261 from "./assets/photos/tv-126-1.webp";
import tv1262 from "./assets/photos/tv-126-2.webp";
import tvThoisu1 from "./assets/photos/tv-thoisu-1.webp";
import tvThoisu2 from "./assets/photos/tv-thoisu-2.webp";
import tvWeather1 from "./assets/photos/tv-weather-1.webp";
import tvWeather2 from "./assets/photos/tv-weather-2.webp";

export const nav = [
  { label: "Trang chủ", href: "#home" },
  { label: "Giới thiệu", href: "#about" },
  { label: "Truyền hình", href: "#tv" },
  { label: "Sự kiện", href: "#events" },
  { label: "Học vấn", href: "#resume" },
  { label: "Liên hệ", href: "#contact" },
] as const;

export const hero = {
  image: heroLakeside,
  eyebrow: "MC · BIÊN TẬP VIÊN",
  name: "MINH HUYỀN",
  role: "TV PRESENTER & EVENT HOST",
  line: "5 năm kinh nghiệm dẫn chương trình",
  cta: "Kết nối cùng Huyền",
  facts: [
    { label: "Năm sinh", value: "1999" },
    { label: "Chiều cao", value: "165 cm" },
    { label: "Cân nặng", value: "55 kg" },
    { label: "Quê quán", value: "Ninh Bình" },
  ],
};

export const about = {
  image: tvWeather1,
  kicker: "Giới thiệu",
  heading: "Nguyễn Minh Huyền",
  paragraphs: [
    "Minh Huyền hiện là phát thanh viên kiêm người dẫn chương trình tại Đài Phát thanh và Truyền hình Hà Nội. Với 5 năm gắn bó với nghề, cô đã đảm nhận nhiều vai trò đa dạng, từ bản tin thời sự, dự báo thời tiết đến các chương trình truyền hình thực tế và sân khấu sự kiện.",
  ],
};

type TVProgram = {
  id: string;
  title: string;
  description: string;
  images: string[];
  imagePosition?: string;
};

export const tvPrograms: TVProgram[] = [
  {
    id: "thoi-tiet",
    title: "Dự báo thời tiết",
    description:
      "Bản tin thời tiết hằng ngày trên sóng Đài Phát thanh và Truyền hình Hà Nội.",
    images: [tvWeather1, tvWeather2],
  },
  {
    id: "thoi-su",
    title: "Thời sự",
    description: "Dẫn bản tin thời sự Hà Nội, cập nhật tin tức trong ngày.",
    images: [tvThoisu1, tvThoisu2],
  },
  {
    id: "126-chuyen-dong",
    title: "126 Chuyển động",
    description: "Người dẫn chương trình chuyên mục 126 Chuyển động.",
    images: [tv1261, tv1262],
    imagePosition: "right",
  },
];

export const events = {
  kicker: "MC sự kiện",
  heading: "Dẫn dắt mọi sân khấu",
  description:
    "Từ gala âm nhạc, hội thảo trực tuyến đến các chương trình truyền hình trực tiếp, Minh Huyền mang đến phong thái dẫn dắt chuyên nghiệp, tự tin trên mọi sân khấu.",
  photos: [
    { image: eventTienghat, caption: "Tiếng hát Hà Nội 2023" },
    { image: eventBanket, caption: "Vòng bán kết" },
    { image: eventYearend, caption: "Gala cuối năm" },
    { image: eventSeminar, caption: "Hội thảo trực tuyến" },
    { image: eventNguoilaodong, caption: "Chương trình Người lao động" },
    { image: eventMuonsac, caption: "Muôn sắc Việt Nam" },
  ],
};

export const trainingVideos = {
  kicker: "Video",
  heading: "Video sản phẩm",
  description: "Một số video sản phẩm.",
  videos: [
    // ponytail: thay driveFileId bằng ID file Drive thật (mở file → Share → Copy link →
    // lấy đoạn giữa /file/d/ và /view), lấy từ folder:
    {
      youtubeId: "yEQpCDwsj70",
      title: "Dẫn bản tin 126 chuyển động",
      orientation: "landscape",
    },
    {
      youtubeId: "F_S24J1KLEo",
      title: "Dẫn bản tin thời tiết",
      orientation: "landscape",
    },
    {
      driveFileId: "1A61gs-6LvtDtYM2a4mnKhwenf9DsQeU-",
      title: "Nescafe",
      orientation: "portrait",
    },
    {
      driveFileId: "1wIWAYzGB9_ep5UM2EcWbaogyyOo-un-j",
      title: "Cocacola",
      orientation: "portrait",
    },
    {
      driveFileId: "1t7P3HXQBsuSTkem907VQz_q2XQG9fVdR",
      title: "Dòng thời gian mùa thu",
      orientation: "portrait",
    },
  ],
} as const;

export const resume = {
  kicker: "Hồ sơ",
  heading: "Học vấn & Kỹ năng",
  education: [
    {
      school: "Trường Đại học Sư phạm Nghệ thuật Trung ương",
      detail: "Ngành Quản lý văn hóa",
      year: "2018 - 2022",
    },
    {
      school: "Trường Đại học Khoa học Xã hội và Nhân văn",
      detail: "Ngành Báo chí",
      year: "2023 - 2026",
    },
  ],
  skills: ["Kỹ năng dẫn chương trình", "Kỹ năng đọc dưới hình"],
  certificates: [{ year: "2023", title: "Chứng chỉ tin học cơ bản" }],
  partners: [
    "VTV5",
    "MB Bank",
    "FBNC Việt Nam",
    "ManTV",
    "Bệnh viện Đa khoa Hoàng Việt",
    "Cung Thiếu nhi Hà Nội",
    "Cục thuế tỉnh Bình Định",
  ],
} as const;

export const contact = {
  heading: "LET'S WORK TOGETHER",
  description:
    "Sẵn sàng đồng hành cùng chương trình truyền hình hoặc sự kiện của bạn. Liên hệ trực tiếp để trao đổi lịch dẫn chương trình.",
  phone: "0965 560 699",
  email: "minhhuyen.mc124@gmail.com",
};
