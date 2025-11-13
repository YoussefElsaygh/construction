"use client";

import { Button, Typography, Card, Row, Col } from "antd";
import {
  ProjectOutlined,
  CheckSquareOutlined,
  ToolOutlined,
  TeamOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";

const { Title, Paragraph } = Typography;

export default function Home() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/projects");
  };

  const features = [
    {
      icon: <ProjectOutlined style={{ fontSize: "48px", color: "#1890ff" }} />,
      title: "إدارة المشاريع",
      description:
        "تتبع مشاريع البناء المتعددة مع الجداول الزمنية التفصيلية والميزانيات ومراقبة التقدم.",
    },
    {
      icon: (
        <CheckSquareOutlined style={{ fontSize: "48px", color: "#52c41a" }} />
      ),
      title: "تتبع المهام",
      description:
        "تنظيم المهام وتخصيصها لأعضاء الفريق وتحديد الأولويات وتتبع التبعيات.",
    },
    {
      icon: <ToolOutlined style={{ fontSize: "48px", color: "#faad14" }} />,
      title: "إدارة المواد",
      description:
        "إدارة المخزون وتتبع استخدام المواد ومراقبة التكاليف عبر جميع المشاريع.",
    },
    {
      icon: <TeamOutlined style={{ fontSize: "48px", color: "#722ed1" }} />,
      title: "تعاون الفريق",
      description:
        "التنسيق مع العمال وتتبع سجلات الوقت وإدارة مهام الفريق بكفاءة.",
    },
  ];

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#f5f5f5" }}>
      {/* Hero Section */}
      <div
        style={{
          background: "linear-gradient(135deg, #000000 0%, #434343 100%)",
          padding: "80px 20px",
          textAlign: "center",
          color: "white",
        }}
      >
        <Title level={1} style={{ color: "white", marginBottom: "24px" }}>
          مدير البناء
        </Title>
        <Paragraph
          style={{
            fontSize: "20px",
            color: "rgba(255, 255, 255, 0.85)",
            maxWidth: "600px",
            margin: "0 auto 40px",
          }}
        >
          الحل الشامل لإدارة مشاريع البناء والمهام والمواد والفرق بكفاءة.
        </Paragraph>
        <Button
          type="primary"
          size="large"
          icon={<ArrowLeftOutlined />}
          onClick={handleGetStarted}
          style={{
            height: "50px",
            fontSize: "18px",
            padding: "0 40px",
            background: "#ffffff",
            color: "#000000",
            border: "none",
          }}
        >
          ابدأ الآن
        </Button>
      </div>

      {/* Features Section */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "80px 20px",
        }}
      >
        <Title level={2} style={{ textAlign: "center", marginBottom: "60px" }}>
          كل ما تحتاجه لإدارة البناء
        </Title>
        <Row gutter={[32, 32]}>
          {features.map((feature, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card
                hoverable
                style={{
                  textAlign: "center",
                  height: "100%",
                  borderRadius: "12px",
                }}
              >
                <div style={{ marginBottom: "20px" }}>{feature.icon}</div>
                <Title level={4}>{feature.title}</Title>
                <Paragraph style={{ color: "#666" }}>
                  {feature.description}
                </Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* CTA Section */}
      <div
        style={{
          background: "#ffffff",
          padding: "60px 20px",
          textAlign: "center",
          borderTop: "1px solid #f0f0f0",
        }}
      >
        <Title level={3} style={{ marginBottom: "24px" }}>
          هل أنت مستعد لتبسيط إدارة البناء؟
        </Title>
        <Button
          type="primary"
          size="large"
          icon={<ArrowLeftOutlined />}
          onClick={handleGetStarted}
          style={{
            height: "50px",
            fontSize: "16px",
            padding: "0 40px",
          }}
        >
          ابدأ الآن
        </Button>
      </div>
    </div>
  );
}
