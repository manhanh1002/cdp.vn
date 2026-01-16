import span from '@/assets/img/logo/span9.svg';
import shape1 from '@/assets/img/shapes/home2-element1.png';
import shape2 from '@/assets/img/shapes/home2-element2.png';
import React, { useEffect, useRef, useState } from 'react';
import { Col, Container, Row, Tab } from 'react-bootstrap';
import {
  MdStorage,
  MdFaceRetouchingNatural,
  MdGroups,
  MdChat,
  MdTrackChanges,
  MdSchema,
  MdAutoAwesome,
  MdFavorite,
  MdStar,
  MdVerifiedUser,
  MdDescription,
  MdShowChart,
} from 'react-icons/md';

type TabItem = {
  icon: JSX.Element;
  title: string;
  paragraph: string;
  duration?: string;
};

const tabData: Record<string, TabItem[]> = {
  'social-connect': [
    {
      icon: <MdStorage size={24} />,
      title: 'Đồng Bộ Dữ Liệu Đa Kênh',
      paragraph: 'Tự động hợp nhất dữ liệu từ Social (Facebook, Instagram, Zalo, TikTok), E-com (Sàn TMĐT, Website) và POS (Sapo, KiotViet...).',
      duration: '800',
    },
    {
      icon: <MdFaceRetouchingNatural size={24} />,
      title: 'Xây Dựng Chân Dung 360°',
      paragraph: 'Hợp nhất và định danh khách hàng trên các nền tảng khác nhau để có một góc nhìn toàn diện, duy nhất về từng cá nhân.',
      duration: '900',
    },
    {
      icon: <MdGroups size={24} />,
      title: 'Phân Nhóm Thông Minh',
      paragraph: 'Tự động phân nhóm KH theo nhân khẩu học, hành vi mua sắm, RFM, tags để cá nhân hóa chiến dịch.',
      duration: '1000',
    },
    {
      icon: <MdChat size={24} />,
      title: 'Phân Tích Hội Thoại Bằng AI',
      paragraph: 'Tự động lắng nghe, thấu hiểu insight khách hàng và đo lường, chấm điểm chất lượng hội thoại của đội ngũ CSKH.',
      duration: '1100',
    },
  ],
  'social-care': [
    {
      icon: <MdTrackChanges size={24} />,
      title: 'Tối Ưu Ads Với Dataset',
      paragraph: 'Gửi tín hiệu Lead, Purchase, Value về cho Meta để tối ưu quảng cáo chính xác, giảm chi phí và tăng ROAS.',
      duration: '800',
    },
    {
      icon: <MdSchema size={24} />,
      title: 'Automation Đa Kênh',
      paragraph: 'Thiết lập kịch bản tự động với Facebook Marketing Messages (FMM), ZNS, tự động kết bạn và mời vào nhóm Zalo VIP.',
      duration: '900',
    },
    {
      icon: <MdAutoAwesome size={24} />,
      title: 'Cá Nhân Hóa Trải Nghiệm',
      paragraph: 'Tạo trải nghiệm mua sắm liền mạch với MiniApp/MiniWeb và thu hút khách hàng bằng Gamification (Vòng quay, Mở quà).',
      duration: '1000',
    },
    {
      icon: <MdFavorite size={24} />,
      title: 'Chăm Sóc Khách Trung Thành',
      paragraph: 'Xây dựng hệ thống Loyalty, tích điểm, đổi quà, tự động thu thập feedback, survey sau khi khách mua hàng.',
      duration: '1100',
    },
  ],
  'social-insight': [
    {
      icon: <MdStar size={24} />,
      title: 'Chấm Điểm Leads & Sales',
      paragraph: 'Đưa ra hệ thống chấm điểm hiệu suất chiến dịch marketing và kịch bản bán hàng thông qua dữ liệu tin nhắn thu thập từ các chiến dịch.',
      duration: '800',
    },
    {
      icon: <MdVerifiedUser size={24} />,
      title: 'Chân Dung Khách Hàng 360',
      paragraph: 'Cung cấp cái nhìn 360 độ về tình hình kinh doanh, hiệu suất phễu bán hàng và hoạt động của đội ngũ.',
      duration: '900',
    },
    {
      icon: <MdDescription size={24} />,
      title: 'Báo Cáo RFM & Loyalty',
      paragraph: 'Phân tích sâu về giá trị vòng đời khách hàng (CLV), xác định các tệp khách hàng giá trị cao để có chiến lược chăm sóc phù hợp.',
      duration: '1000',
    },
    {
      icon: <MdShowChart size={24} />,
      title: 'Báo Cáo Chiến Dịch Real-Time',
      paragraph: 'Đo lường hiệu quả (ROI, Doanh thu, Chi phí) của từng chiến dịch marketing, remarketing trên một dashboard duy nhất.',
      duration: '1100',
    },
  ],
};

const Services = () => {
  const [activeTab, setActiveTab] = useState('social-connect');

  const tabs = [
    { 
      key: 'social-connect', 
      label: 'Social Connect', 
      subtitle: 'Thu Thập & Làm Giàu Dữ Liệu',
      activeClass: 'active-connect',
      bgClass: 'bg-connect'
    },
    { 
      key: 'social-care', 
      label: 'Social Care', 
      subtitle: 'Tương Tác & Tối Ưu Chuyển Đổi',
      activeClass: 'active-care',
      bgClass: 'bg-care'
    },
    { 
      key: 'social-insight', 
      label: 'Social Insight', 
      subtitle: 'Báo Cáo & Phân Tích',
      activeClass: 'active-insight',
      bgClass: 'bg-insight'
    },
  ];

  return (
    <>
      <div className="space100"></div>
      <div className="work3 work-vertical-tabs _relative" id="service">
        <Container>
          <Row>
            <Col lg={6} className="m-auto text-center">
              <div className="headding4 pbmit-heading-subheading animation-style2">
                <h2 className="text-anime-style-3" style={{color: '#1C2A57', marginBottom: '10px'}}>
                  CDP.Vn Hoạt Động <br />
                  <span style={{ color: '#1E40AF' }}>Như Thế Nào?</span>
                </h2>
                <p style={{color: '#1C2A57'}}>Khám phá bộ công cụ mạnh mẽ giúp bạn làm chủ dữ liệu và tự động hóa tăng trưởng trên mọi điểm chạm. </p>
              </div>
            </Col>
          </Row>

          <Row className="mt-5">
            {/* Content Column - Order 1 on LG screens */}
            <Col lg={9} className="order-lg-1 order-2 mt-4 mt-lg-0">
              <ScrollTabs
                tabs={tabs}
                activeTab={activeTab}
                onChange={setActiveTab}
              >
              <Tab.Container activeKey={activeTab}>
                <Tab.Content>
                  {tabs.map(({ key, bgClass }) => (
                    <Tab.Pane key={key} eventKey={key} id={key}>
                      <Row className="g-4">
                        {tabData[key].map((item, i) => (
                          <Col lg={6} md={6} key={i}>
                            <div
                              className={`tabs-box-item ${bgClass}`}
                              data-aos="fade-up"
                              data-aos-duration={item.duration || '800'}
                            >
                              <div className={`icon-box ${bgClass}`}>
                                {item.icon}
                              </div>
                              <h3 className={activeTab === key ? 'active' : ''}>{item.title}</h3>
                              <p style={{color: '#1B2A57'}}>{item.paragraph}</p>
                            </div>
                          </Col>
                        ))}
                      </Row>
                    </Tab.Pane>
                  ))}
                </Tab.Content>
              </Tab.Container>
              </ScrollTabs>
            </Col>

            {/* Tabs Column - Order 2 on LG screens (Right side) */}
            <Col lg={3} className="order-lg-2 order-1">
              <div className="nav flex-column" role="tablist">
                {tabs.map(({ key, label, subtitle, activeClass }) => (
                  <div 
                    key={key} 
                    className={`nav-item ${activeTab === key ? activeClass : ''}`}
                    onClick={() => setActiveTab(key)}
                  >
                    <button
                      className={`${activeTab === key ? `active ${activeClass}` : ''}`}
                      id={`${key}-tab`}
                      type="button"
                      role="tab"
                      aria-controls={key}
                      aria-selected={activeTab === key}
                    >
                      {label}
                    </button>
                    {activeTab === key && (
                      <div className="tab-subtitle">
                        {subtitle}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Col>
          </Row>
          <Row className="my-4">
            <Col>
              <div style={{ height: '4rem' }} />
            </Col>
          </Row>

        </Container>
      </div>
    </>
  );
};

export default Services;

type ScrollTabsProps = {
  tabs: { key: string }[];
  activeTab: string;
  onChange: (key: string) => void;
};

const ScrollTabs = ({ tabs, activeTab, onChange, children }: React.PropsWithChildren<ScrollTabsProps>) => {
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
      const idx = tabs.findIndex(t => t.key === activeTab);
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
          onChange(tabs[nextIdx].key);
          accRef.current = 0;
          cooldownRef.current = true;
          setTimeout(() => { cooldownRef.current = false; }, 900);
        }
      } else {
        accRef.current = 0; // allow page to scroll at boundaries
      }
    };
    const el = ref.current;
    if (el) el.addEventListener('wheel', handler, { passive: false });
    return () => { if (el) el.removeEventListener('wheel', handler as any); };
  }, [activeTab, tabs, onChange]);
  return <div ref={ref}>{children}</div>;
};
