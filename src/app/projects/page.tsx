"use client";

import AuthGuard from "@/components/shared/AuthGuard";
import { Card, Typography, Button, Empty } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function ProjectsPage() {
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
            المشاريع
          </Title>
          <Button type="primary" icon={<PlusOutlined />} size="large">
            مشروع جديد
          </Button>
        </div>

        <Card>
          <Empty
            description={
              <div>
                <Paragraph>لا توجد مشاريع بعد</Paragraph>
                <Paragraph type="secondary">
                  أنشئ مشروع البناء الأول للبدء
                </Paragraph>
              </div>
            }
          >
            <Button type="primary" icon={<PlusOutlined />}>
              إنشاء مشروع
            </Button>
          </Empty>
        </Card>
      </div>
    </AuthGuard>
  );
}

