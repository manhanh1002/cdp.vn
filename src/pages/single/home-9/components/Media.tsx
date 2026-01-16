import solutab1 from '@/assets/img/others/solu-tab1.png';
import solutab2 from '@/assets/img/others/solu-tab2.png';
import solutab3 from '@/assets/img/others/solu-tab3.png';
import solutab4 from '@/assets/img/others/solu-tab4.png';

import React, { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';

type Scenario = {
  title: string;
  description: string;
};

type MediaTab = {
  key: string;
  label: string;
  image: string;
  scenarios: Scenario[];
};

const mediaTabs: MediaTab[] = [
  {
    key: 'retail-fashion',
    label: 'Bán Lẻ & Thời Trang',
    image: solutab1,
    scenarios: [
      {
        title: 'Tạo Minigame Để Thu Thập Data',
        description:
          'Kịch bản: Khởi tạo các chiến dịch Minigame theo dịp lễ để thu thập Data của khách hàng quan tâm.',
      },
      {
        title: 'Up-Sell/Cross-Sale Thông Minh',
        description:
          'Kịch bản: Dựa trên lịch sử mua hàng, tự động gợi ý sản phẩm liên quan để tăng giá trị đơn hàng.',
      },
      {
        title: 'Tối Ưu Ads Với Dataset',
        description:
          'Kịch bản: Đồng bộ giá trị đơn hàng qua Dataset để tìm kiếm khách hàng có sức chi tiêu cao, tăng ROAS.',
      },
      {
        title: 'Trợ Lý AI Bán Hàng 24/7',
        description:
          'Kịch bản: Triển khai trợ lý AI tư vấn, trả lời câu hỏi và chốt đơn tự động, giảm tải cho đội ngũ sale.',
      },
      {
        title: 'Phân Tích Insight Khách Hàng Với AI',
        description:
          'Kịch bản: Tự động phân tích hội thoại để nắm bắt insight khách hàng và đánh giá chất lượng tư vấn.',
      },
    ],
  },
  {
    key: 'service-spa',
    label: 'Dịch Vụ & Spa',
    image: solutab2,
    scenarios: [
      {
        title: 'Tự Động Nhắc Lịch Hẹn',
        description:
          'Kịch bản: Gửi tin nhắn FMM/ZNS/SMS nhắc khách về lịch hẹn đã đặt, giảm tỷ lệ vắng hẹn.',
      },
      {
        title: 'Chăm Sóc Sau Dịch Vụ',
        description:
          'Kịch bản: Gửi tin nhắn hỏi thăm, hướng dẫn chăm sóc và xin đánh giá sau khi khách sử dụng dịch vụ.',
      },
      {
        title: 'Bán Thêm Theo Liệu Trình',
        description:
          'Kịch bản: Dựa trên liệu trình đã dùng, gửi ưu đãi cho liệu trình tiếp theo để khuyến khích quay lại.',
      },
      {
        title: 'Trợ Lý AI Tư Vấn',
        description:
          'Kịch bản: Trợ lý AI tự động trả lời câu hỏi về dịch vụ, liệu trình, giá và chương trình ưu đãi.',
      },
      {
        title: 'Tối Ưu Ads Với Dataset',
        description:
          'Kịch bản: Sử dụng Dataset để tìm khách hàng có nhu cầu cao, tối ưu chi phí quảng cáo.',
      },
    ],
  },
  {
    key: 'real-estate',
    label: 'Bất Động Sản',
    image: solutab3,
    scenarios: [
      {
        title: 'Phân Tích Insight Bằng AI',
        description:
          'Kịch bản: AI phân tích cuộc trò chuyện để tìm ra các mối quan tâm, băn khoăn phổ biến của khách hàng.',
      },
      {
        title: 'Tối Ưu Quảng Cáo FB Ads Theo Leads',
        description:
          'Kịch bản: Đồng bộ tín hiệu leads chất lượng về Meta để tối ưu quảng cáo, giảm chi phí mỗi leads.',
      },
      {
        title: 'Phân Loại & Chấm Điểm Leads',
        description:
          'Kịch bản: Tự động gắn thẻ, chấm điểm leads dựa trên tương tác để ưu tiên khách hàng tiềm năng.',
      },
      {
        title: 'Tư Vấn Dự Án Cá Nhân Hóa',
        description:
          'Kịch bản: Gửi thông tin, hình ảnh và chính sách dự án phù hợp với nhu cầu từng nhóm khách hàng.',
      },
      {
        title: 'Trợ Lý AI Sàng Lọc Leads',
        description:
          'Kịch bản: AI tự động hỏi đáp để phân loại nóng/ấm/lạnh, giúp đội sale tiết kiệm thời gian.',
      },
    ],
  },
  {
    key: 'education',
    label: 'Giáo Dục',
    image: solutab4,
    scenarios: [
      {
        title: 'Phân Tích Insight Bằng AI',
        description:
          'Kịch bản: AI phân tích câu hỏi của học viên để xác định phần kiến thức khó và cải thiện chương trình.',
      },
      {
        title: 'Chatbot Tư Vấn 24/7',
        description:
          'Kịch bản: Chatbot tự động trả lời câu hỏi thường gặp về khóa học, học phí, lịch khai giảng.',
      },
      {
        title: 'Nuôi Dưỡng Học Viên Tiềm Năng',
        description:
          'Kịch bản: Gửi tài liệu học thử, feedback và ưu đãi cho những người đã quan tâm đến khóa học.',
      },
      {
        title: 'Thông Báo & Chăm Sóc Tự Động',
        description:
          'Kịch bản: Gửi nhắc lịch học, thông báo thay đổi và tài liệu bổ sung qua Zalo hoặc nền tảng nhắn tin.',
      },
      {
        title: 'Trợ Lý AI Tuyển Sinh 24/7',
        description:
          'Kịch bản: AI tư vấn lộ trình phù hợp và giải đáp câu hỏi chuyên sâu, hỗ trợ đội ngũ tuyển sinh.',
      },
    ],
  },
];

const Media = () => {
  const [active, setActive] = useState<string>('retail-fashion');
  const current = mediaTabs.find(t => t.key === active)!;

  return (
    <div className="midea-markating sp" id="industry">
      <Container>
        <Row>
          <Col lg={5} className="m-auto text-center">
            <div className="headding4 pbmit-heading-subheading animation-style2">
              
              <h2 className="text-anime-style-3" style={{color: '#1C2A57', marginBottom: '10px'}}>Kịch Bản Ứng Dụng <span style={{color: '#1E40AF'}}>Thực Tế Cho Từng Ngành</span></h2>
              <p style={{color: '#1B2A57'}}>Xem cách CDP.vn giải quyết những thách thức đặc thù và tạo ra tăng trưởng vượt trội cho doanh nghiệp của bạn</p>
            </div>
          </Col>
        </Row>

        <div className="space60" /> 

        <Row>
          <Col lg={12}>
            <div className="media-tabs">
              {mediaTabs.map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  className={`media-tab-btn ${active === tab.key ? 'active' : ''}`}
                  onClick={() => setActive(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Col>
        </Row>

        <Row className="align-items-stretch media-tab-row">
          <Col lg={6} className="media-tab-left">
            <div
              className="image media-tab-image"
              data-aos="flip-right"
              data-aos-duration="900"
            >
              <img src={current.image} alt={current.label} />
            </div>
          </Col>

          <Col lg={6} className="media-tab-right">
            <div className="media-box-all">
              {current.scenarios.map((item, idx) => (
                <div
                  key={idx}
                  data-aos-duration={900 + idx * 100}
                  data-aos="fade-left"
                >
                  <div className="single-box">
                    <div className="headding4">
                      <h4 style={{ color: '#1E3A8A', fontWeight: '700' }}>{item.title}</h4>
                      <div className="space10"></div>
                      <p style={{ color: '#1B2A57' }}>{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Media;
