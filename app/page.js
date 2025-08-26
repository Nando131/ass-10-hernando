'use client';

import { Row, Col, Button, Typography } from 'antd';

const { Title } = Typography;

export default function Home() {
  return (
    <div className="container">
      <Row gutter={[16, 16]}>
        {/* Left Column */}
        <Col xs={24} md={12} className="col-box">
          <Title level={2} className="center-text">Welcome</Title>
        </Col>

        {/* Right Column */}
        <Col xs={24} md={12} className="col-box center-text">
          <Button type="primary">Click Me</Button>
        </Col>
      </Row>
    </div>
  );
}
