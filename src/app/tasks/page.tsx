"use client";

import AuthGuard from "@/components/shared/AuthGuard";
import { Card, Typography, Button, Empty } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function TasksPage() {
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
            المهام
          </Title>
          <Button type="primary" icon={<PlusOutlined />} size="large">
            مهمة جديدة
          </Button>
        </div>

        <Card>
          <Empty
            description={
              <div>
                <Paragraph>لا توجد مهام بعد</Paragraph>
                <Paragraph type="secondary">
                  أنشئ المهام وقم بتخصيصها للمشاريع وأعضاء الفريق
                </Paragraph>
              </div>
            }
          >
            <Button type="primary" icon={<PlusOutlined />}>
              إنشاء مهمة
            </Button>
          </Empty>
        </Card>
      </div>
    </AuthGuard>
  );
}

