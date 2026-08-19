import type { SectionMeta, TimelineEvent } from '../types/presentation';

export const SECTIONS: SectionMeta[] = [
  {
    id: 1,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Đặt vấn đề",
    fullTitle: "VIỆT NAM ĐI LÊN CHỦ NGHĨA XÃ HỘI CÓ PHẢI LÀ “ĐI TẮT” TRÁI QUY LUẬT?",
    durationMinutes: 2,
  },
  {
    id: 2,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Vấn đề logic",
    fullTitle: "VẤN ĐỀ NẰM Ở ĐÂU?",
    durationMinutes: 2,
  },
  {
    id: 3,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Thời kỳ quá độ",
    fullTitle: "CÁC QUỐC GIA KHÔNG CÓ CÙNG ĐIỂM XUẤT PHÁT",
    durationMinutes: 2.5,
  },
  {
    id: 4,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Xuất phát điểm VN",
    fullTitle: "VIỆT NAM BƯỚC VÀO THỜI KỲ QUÁ ĐỘ VỚI ĐIỂM XUẤT PHÁT THẤP",
    durationMinutes: 2.5,
  },
  {
    id: 5,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Tư tưởng Lênin",
    fullTitle: "VÌ SAO LÊNIN NÓI PHẢI “BẮC NHỮNG CHIẾC CẦU NHỎ VỮNG CHẮC”?",
    durationMinutes: 2.5,
  },
  {
    id: 6,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Bỏ qua chế độ TBCN",
    fullTitle: "“BỎ QUA CHẾ ĐỘ TBCN” NGHĨA LÀ GÌ?",
    durationMinutes: 3,
  },
  {
    id: 7,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Quy luật QHSX & LLSX",
    fullTitle: "KHÔNG THỂ XÂY DỰNG QUAN HỆ SẢN XUẤT TÁCH RỜI LỰC LƯỢNG SẢN XUẤT",
    durationMinutes: 2.5,
  },
  {
    id: 8,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Thực tiễn Đổi Mới",
    fullTitle: "TỪ KINH NGHIỆM THỰC TIỄN ĐẾN ĐỔI MỚI",
    durationMinutes: 2.5,
  },
  {
    id: 9,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Kết luận",
    fullTitle: "VẬY MÁC CÓ “SAI” KHÔNG?",
    durationMinutes: 2,
  },
  {
    id: 10,
    chapter: "CHƯƠNG 3 — CHỦ NGHĨA XÃ HỘI KHOA HỌC",
    shortTitle: "Tài liệu tham khảo",
    fullTitle: "TÀI LIỆU THAM KHẢO & CÔNG CỤ THỰC HIỆN",
    durationMinutes: 1,
  },
];

export interface ReferenceItem {
  id: number;
  title: string;
  source: string;
  url?: string;
  type: 'article' | 'tool';
  description?: string;
}

export const REFERENCES_DATA: ReferenceItem[] = [
  {
    id: 1,
    title: "Nhận thức của Đảng về Chủ nghĩa xã hội ở Việt Nam từ Cương lĩnh 1930 đến Cương lĩnh xây dựng đất nước",
    source: "Tư liệu Văn kiện — Báo Điện tử Đảng Cộng sản Việt Nam",
    url: "https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/gioi-thieu-van-kien-dang/nhan-thuc-cua-dang-ve-chu-nghia-xa-hoi-o-viet-nam-tu-cuong-linh-nam-1930-den-cuong-linh-xay-dung-dat-nuoc-trong-860",
    type: "article",
    description: "Hệ thống hóa nhận thức lý luận và thực tiễn quá độ lên CNXH qua các giai đoạn lịch sử của Đảng."
  },
  {
    id: 2,
    title: "Phương pháp tiếp cận và lý luận nghiên cứu thời kỳ quá độ lên chủ nghĩa xã hội, bỏ qua chế độ tư bản chủ nghĩa",
    source: "Tạp chí Cộng sản",
    url: "https://www.tapchicongsan.org.vn/web/guest/nong-nghiep-nong-dan-nong-thon/-/2018/36365/phuong-phap-tiep-can-va-ly-luan-nghien-cuu-thoi-ky-qua-do-len-chu-nghia-xa-hoi%2C-bo-qua-che-do-tu-ban-chu-nghia.aspx",
    type: "article",
    description: "Phân tích khoa học bản chất của việc bỏ qua xác lập vị trí thống trị của QHSX & KTTT tư bản chủ nghĩa."
  },
  {
    id: 3,
    title: "Quá trình đổi mới nhận thức của Đảng về kinh tế thị trường định hướng xã hội chủ nghĩa",
    source: "Trường Chính trị tỉnh Thái Nguyên",
    url: "http://truongchinhtrithainguyen.gov.vn/vi/nghien-cuu-khoa-hoc/Nghien-cuu-Trao-doi/qua-trinh-doi-moi-nhan-thuc-cua-dang-ve-kinh-te-thi-truong-dinh-huong-xa-hoi-chu-nghia-8.html",
    type: "article",
    description: "Luận giải sự phát triển nhận thức từ Đại hội VI đến Đại hội IX về kinh tế thị trường định hướng XHCN."
  },
  {
    id: 4,
    title: "Giải thích quy luật sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất",
    source: "Thư viện Pháp luật",
    url: "https://thuvienphapluat.vn/lao-dong-tien-luong/cam-nang-di-lam/giai-thich-quy-luat-su-phu-hop-cua-quan-he-san-xuat-voi-trinh-do-phat-trien-cua-luc-luong-san-xuat-t-1523.html",
    type: "article",
    description: "Cơ sở lý luận kinh tế chính trị Mác - Lênin về mối quan hệ biện chứng giữa LLSX và QHSX."
  },
  {
    id: 5,
    title: "Google Antigravity Agentic AI Development Platform",
    source: "Google DeepMind / Antigravity AI Engine",
    type: "tool",
    description: "Google Antigravity là một nền tảng phát triển tích hợp (IDE) và trung tâm điều khiển trí tuệ nhân tạo (Agentic Development Platform) thế hệ mới do Google phát triển."
  }
];

export const DOI_MOI_TIMELINE: TimelineEvent[] = [
  {
    year: "1986",
    title: "ĐẠI HỘI VI",
    subtitle: "Khởi đầu công cuộc Đổi mới",
    image: "/dai_hoi_VI.jpg",
    description: "Nhìn thẳng vào sự thật, đánh giá đúng sự thật. Đổi mới tư duy kinh tế, điều chỉnh cơ cấu đầu tư và quan hệ sản xuất.",
    keyOutcome: "Chính thức khởi xướng công cuộc Đổi mới đất nước toàn diện."
  },
  {
    year: "1991",
    title: "ĐẠI HỘI VII",
    subtitle: "Thông qua Cương lĩnh 1991",
    image: "/dai_hoi_VII.jpg",
    description: "Thông qua Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH. Khẳng định phát triển nền kinh tế hàng hóa nhiều thành phần.",
    keyOutcome: "Xác định rõ mô hình và con đường quá độ phù hợp với điều kiện Việt Nam."
  },
  {
    year: "1996",
    title: "ĐẠI HỘI VIII",
    subtitle: "Đẩy mạnh CNH - HĐH",
    image: "/dai_hoi_VIII.png",
    description: "Hoàn thiện đường lối kinh tế. Đưa đất nước chuyển sang thời kỳ mới: đẩy mạnh công nghiệp hóa, hiện đại hóa.",
    keyOutcome: "Kết hợp sức mạnh dân tộc với sức mạnh thời đại, ứng dụng khoa học kỹ thuật."
  },
  {
    year: "2001",
    title: "ĐẠI HỘI IX",
    subtitle: "Kinh tế thị trường định hướng XHCN",
    image: "/dai_hoi_IX.jpg",
    description: "Xác định mô hình kinh tế tổng quát trong thời kỳ quá độ: Nền kinh tế thị trường định hướng xã hội chủ nghĩa.",
    keyOutcome: "Sử dụng kinh tế thị trường như phương tiện phát triển LLSX."
  }
];
