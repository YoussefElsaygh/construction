"use client";

import AuthGuard from "@/components/shared/AuthGuard";
import { Card, Typography, Button, Empty } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function TeamPage() {
  return (
    <AuthGuard>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <Title level={2} style={{ margin: 0 }}>
            الفريق
          </Title>
          <Button type="primary" icon={<PlusOutlined />} size="large">
            إضافة عضو فريق
          </Button>
        </div>

        <Card>
          <Empty
            description={
              <div>
                <Paragraph>لا يوجد أعضاء فريق بعد</Paragraph>
                <Paragraph type="secondary">
                  أضف العمال والمقاولين وأعضاء الفريق لإدارة المهام
                </Paragraph>
              </div>
            }
          >
            <Button type="primary" icon={<PlusOutlined />}>
              إضافة عضو فريق
            </Button>
          </Empty>
        </Card>
      </div>
    </AuthGuard>
  );
}

