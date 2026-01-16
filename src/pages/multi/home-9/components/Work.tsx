import workImg1 from '@/assets/img/work/work4-img1.png';
import workImg2 from '@/assets/img/work/work4-img2.png';
import workImg3 from '@/assets/img/work/work4-img3.png';
import React, { useEffect, useRef, useState } from 'react';
import {
  Col,
  Container,
  Image,
  Row,
} from 'react-bootstrap';
import { MdDoubleArrow } from "react-icons/md";
import { SiChatbot } from "react-icons/si";
import { PiGameControllerFill } from "react-icons/pi";
import { MdDatasetLinked } from "react-icons/md";
import { MdOutlineLoop } from "react-icons/md";
import { RiChatAiLine } from "react-icons/ri";
import { MdOutlineSettingsSuggest } from "react-icons/md";
import { MdOutlineSendToMobile } from "react-icons/md";
import { RiDiscountPercentLine } from "react-icons/ri";
import { MdOutlineLoyalty } from "react-icons/md";
import { GiLoveMystery } from "react-icons/gi";
import { MdOutlineRateReview } from "react-icons/md";
import { MdOutlineGroups } from "react-icons/md";





type Stage = 'attract' | 'convert' | 'retain';

const Work = () => {
  const [active, setActive] = useState<Stage>('attract');

  const tabs = [
    {
      key: 'attract' as Stage,
      titleLeft: 'Khách Vãng Lai',
      titleRight: 'Khách Tiềm Năng',
      description: 'Định danh, thu thập thông tin và giảm chi phí trên mỗi khách hàng tiềm năng.',
      centerImage: workImg1,
      leftBoxes: [
        {
          title: 'Chatbot AI 24/7',
          desc: 'Tự động trả lời, thu thập thông tin và tư vấn sản phẩm ngay lập tức.',
          icon: SiChatbot,
        },
        {
          title: 'Thu Hút Leads Bằng Gamification',
          desc: 'Sử dụng minigame tăng tương tác và khuyến khích khách hàng để lại thông tin.',
          icon: PiGameControllerFill,
        },
      ],
      rightBoxes: [
        {
          title: 'Tối Ưu Ads Với Dataset',
          desc: 'Đồng bộ tín hiệu Lead để tối ưu quảng cáo chính xác hơn.',
          icon: MdDatasetLinked,
        },
        {
          title: 'Bám Đuổi Remarketing 0đ',
          desc: 'Tự động bám đuổi 24h với khách đã tương tác nhưng chưa mua.',
          icon: MdOutlineLoop,
        },
      ],
    },
    {
      key: 'convert' as Stage,
      titleLeft: 'Khách Tiềm Năng',
      titleRight: 'Người Mua Hàng',
      description: 'Gia tăng tỷ lệ chốt đơn và giá trị đơn hàng trung bình (AOV).',
      centerImage: workImg2,
      leftBoxes: [
        {
          title: 'MiniApp/MiniWeb Trong Chat',
          desc: 'Trải nghiệm mua sắm và thanh toán liền mạch ngay trong nền tảng chat.',
          icon: RiChatAiLine,
        },
        {
          title: 'Tối Ưu Ads Theo Purchase & Value',
          desc: 'Đồng bộ tín hiệu đơn hàng và giá trị tìm đúng người mua có chi tiêu cao.',
          icon: MdOutlineSettingsSuggest,
        },
      ],
      rightBoxes: [
        {
          title: 'Remarketing Đa Kênh FMM/ZNS',
          desc: 'Gửi tin nhắn nhắc nhớ và thúc đẩy mua hàng trên nhiều kênh.',
          icon: MdOutlineSendToMobile,
        },
        {
          title: 'Ưu Đãi Cá Nhân Hóa 1‑1',
          desc: 'Tự động tạo Combo, Flashsale phù hợp lịch sử xem và mua.',
          icon: RiDiscountPercentLine,
        },
      ],
    },
    {
      key: 'retain' as Stage,
      titleLeft: 'Người Mua Hàng',
      titleRight: 'Khách Trung Thành',
      description: 'Tăng tỷ lệ quay lại, giá trị trọn đời (CLV) và khách giới thiệu.',
      centerImage: workImg3,
      leftBoxes: [
        {
          title: 'Chương Trình Loyalty Tự Động',
          desc: 'Tự động tích điểm sau mỗi lần mua và đổi quà, phân hạng thành viên.',
          icon: MdOutlineLoyalty,
        },
        {
          title: 'Chăm Sóc 1‑1 Qua Zalo',
          desc: 'Kết bạn, vào nhóm VIP để gửi ưu đãi và chăm sóc độc quyền.',
          icon: GiLoveMystery,
        },
      ],
      rightBoxes: [
        {
          title: 'Thu Thập Feedback Tự Động',
          desc: 'Xin đánh giá, khảo sát mức độ hài lòng sau khi bán hàng.',
          icon: MdOutlineRateReview,
        },
        {
          title: 'Phân Nhóm Khách Hàng RFM',
          desc: 'Tự động phân nhóm để xây dựng chiến dịch giữ chân hiệu quả.',
          icon: MdOutlineGroups,
        },
      ],
    },
  ];

  const current = tabs.find(t => t.key === active)!;

  return (
    <div className="work2 sp" id="work">
      <Container>
        <Row>
          <Col lg={8} className="m-auto text-center">
            <div className="headding4 pbmit-heading-subheading animation-style2">
              <h2 className="text-anime-style-3" style={{color: '#1C2A57', marginBottom: '10px'}}>
                Tối Ưu Toàn Bộ <span style={{ color: '#1E40AF' }}>Hành Trình Khách Hàng</span>
              </h2>
              <div className="space16"></div>
              <p data-aos="fade-up" data-aos-duration="800" style={{ color: '#324766' }}>
                Từ người lạ đến khách hàng trung thành, CDP.vn đồng hành và tối ưu từng giai đoạn
              </p>
            </div>
          </Col>
        </Row>

        <ScrollTabs
          tabs={tabs.map(t => t.key as Stage)}
          activeTab={active}
          onChange={setActive}
        >
          <Row>
            <Col lg={8} className="m-auto text-center">
              <div
                className="work-tabs-progress"
                data-aos="fade-up"
                data-aos-duration="800"
              >
                <div className="nav" role="tablist" style={{ justifyContent: 'space-between' }}>
                <button
                  className={`nav-link ${active === 'attract' ? 'active' : ''}`}
                  onClick={() => setActive('attract')}
                >
                  Giai Đoạn 1: Thu Hút
                </button>
                <button
                  className={`nav-link ${active === 'convert' ? 'active' : ''}`}
                  onClick={() => setActive('convert')}
                >
                  Giai Đoạn 2: Chuyển Đổi
                </button>
                <button
                  className={`nav-link ${active === 'retain' ? 'active' : ''}`}
                  onClick={() => setActive('retain')}
                >
                  Giai Đoạn 3: Giữ Chân
                </button>
                </div>
              </div>
              <div className="space16"></div>
              <h2 className="text-anime-style-3" style={{ fontWeight: 700, color: '#1E3A8A', marginTop: 24 }}>
                {current.titleLeft} <MdDoubleArrow style={{ color: '#fff',backgroundColor:'#1E3A8A', borderRadius: 4, width: 24, height: 24, margin: '0 12px' }} /> {current.titleRight}
              </h2>
              <p style={{ marginTop: 8, marginBottom: 24, color: '#485F7F' }}>{current.description}</p>
            </Col>
          </Row>

          <Row className="align-items-center">
            <Col lg={4}>
              <div className="tab-content">
                {current.leftBoxes.map((b, i) => (
                  <div
                    key={i}
                    className="tabs-box-item"
                    style={{ marginBottom: 20, textAlign: 'left' }}
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay={100 * (i + 1)}
                  >
                    <b.icon size={28} style={{ marginBottom: 8, color: '#ffffff', backgroundColor: '#1E3A8A', padding: 8, borderRadius: 8, width: 36, height: 36 }} />
                    <p style={{ marginBottom: 4, fontWeight: 600, color: '#1E3A8A', fontSize: 22 }}>{b.title}</p>
                    <p style={{ color: '#1B2A57' }}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </Col>
            <Col lg={4} className="text-center">
              <Image
                src={current.centerImage}
                alt="Center"
                fluid
                data-aos="zoom-in"
                data-aos-duration="800"
              />
            </Col>
            <Col lg={4}>
              <div className="tab-content">
                {current.rightBoxes.map((b, i) => (
                  <div
                    key={i}
                    className="tabs-box-item"
                    style={{ marginBottom: 20, textAlign: 'left' }}
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay={100 * (i + 1)}
                  >
                    <b.icon size={28} style={{ marginBottom: 8, color: '#ffffff', backgroundColor: '#1E3A8A', padding: 8, borderRadius: 8, width: 36, height: 36 }} />
                    <p style={{ marginBottom: 4, fontWeight: 600, color: '#1E3A8A', fontSize: 22 }}>{b.title}</p>
                    <p style={{ color: '#1B2A57' }}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </ScrollTabs>
      </Container>
    </div>
  );
};

export default Work;

type ScrollTabsProps = {
  tabs: Stage[];
  activeTab: Stage;
  onChange: (key: Stage) => void;
  children?: React.ReactNode;
};

const ScrollTabs = ({ tabs, activeTab, onChange, children }: ScrollTabsProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const accRef = useRef(0);
  const dirRef = useRef<'up' | 'down' | null>(null);
  const cooldownRef = useRef(false);
  useEffect(() => {
    const handler = (e: WheelEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;
      const idx = tabs.findIndex(t => t === activeTab);
      const direction = e.deltaY > 0 ? 'down' : e.deltaY < 0 ? 'up' : null;
      if (!direction) return;
      const THRESHOLD = 200;
      if (dirRef.current && dirRef.current !== direction) {
        accRef.current = 0;
      }
      dirRef.current = direction;
      const canScrollTabs =
        (direction === 'down' && idx < tabs.length - 1) ||
        (direction === 'up' && idx > 0);
      if (canScrollTabs) {
        e.preventDefault();
        accRef.current += Math.abs(e.deltaY);
        if (accRef.current >= THRESHOLD && !cooldownRef.current) {
          const nextIdx = direction === 'down' ? idx + 1 : idx - 1;
          onChange(tabs[nextIdx]);
          accRef.current = 0;
          cooldownRef.current = true;
          setTimeout(() => { cooldownRef.current = false; }, 900);
        }
      } else {
        accRef.current = 0;
      }
    };
    const el = ref.current;
    if (el) el.addEventListener('wheel', handler, { passive: false });
    return () => { if (el) el.removeEventListener('wheel', handler as any); };
  }, [activeTab, tabs, onChange]);
  return <div ref={ref}>{children}</div>;
};
