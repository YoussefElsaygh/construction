"use client";

import AuthGuard from "@/components/shared/AuthGuard";
import { Card, Typography, Button, Empty } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function MaterialsPage() {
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
            المواد
          </Title>
          <Button type="primary" icon={<PlusOutlined />} size="large">
            إضافة مادة
          </Button>
        </div>

        <Card>
          <Empty
            description={
              <div>
                <Paragraph>لا توجد مواد بعد</Paragraph>
                <Paragraph type="secondary">
                  تتبع مخزون المواد واستخدامها عبر مشاريعك
                </Paragraph>
              </div>
            }
          >
            <Button type="primary" icon={<PlusOutlined />}>
              إضافة مادة
            </Button>
          </Empty>
        </Card>
      </div>
    </AuthGuard>
  );
}

