"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Typography } from "antd";
import type { MenuProps } from "antd";
import {
  ProjectOutlined,
  CheckSquareOutlined,
  TeamOutlined,
  ToolOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

export default function Navbar() {
  const pathname = usePathname();

  // Authentication disabled - always show navigation items
  const navItems: MenuProps["items"] = [
    {
      key: "/projects",
      icon: <ProjectOutlined />,
      label: <Link href="/projects">المشاريع</Link>,
    },
    {
      key: "/tasks",
      icon: <CheckSquareOutlined />,
      label: <Link href="/tasks">المهام</Link>,
    },
    {
      key: "/materials",
      icon: <ToolOutlined />,
      label: <Link href="/materials">المواد</Link>,
    },
    {
      key: "/team",
      icon: <TeamOutlined />,
      label: <Link href="/team">الفريق</Link>,
    },
  ];

  const getSelectedKey = () => {
    if (pathname === "/projects") return "/projects";
    if (pathname === "/tasks") return "/tasks";
    if (pathname === "/materials") return "/materials";
    if (pathname === "/team") return "/team";
    return "/";
  };

  return (
    <>
      {/* Top Navigation Bar - Desktop and Header on Mobile */}
      <nav
        style={{
          borderBottom: "1px solid #f0f0f0",
          background: "#fff",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link href="/" style={{ textDecoration: "none" }}>
            <Text
              strong
              style={{
                fontSize: "18px",
                padding: "16px 0",
                cursor: "pointer",
              }}
            >
              مدير البناء
            </Text>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Desktop Menu - hidden on small screens */}
            {navItems.length > 0 && (
              <Menu
                mode="horizontal"
                selectedKeys={[getSelectedKey()]}
                items={navItems}
                style={{
                  border: "none",
                  minWidth: "500px",
                }}
                className="desktop-menu"
              />
            )}
          </div>
        </div>
      </nav>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="bottom-nav">
        <Link
          href="/projects"
          className={`bottom-nav-item ${
            pathname === "/projects" ? "active" : ""
          }`}
        >
          <ProjectOutlined style={{ fontSize: "24px" }} />
          <span>المشاريع</span>
        </Link>
        <Link
          href="/tasks"
          className={`bottom-nav-item ${pathname === "/tasks" ? "active" : ""}`}
        >
          <CheckSquareOutlined style={{ fontSize: "24px" }} />
          <span>المهام</span>
        </Link>
        <Link
          href="/materials"
          className={`bottom-nav-item ${
            pathname === "/materials" ? "active" : ""
          }`}
        >
          <ToolOutlined style={{ fontSize: "24px" }} />
          <span>المواد</span>
        </Link>
        <Link
          href="/team"
          className={`bottom-nav-item ${pathname === "/team" ? "active" : ""}`}
        >
          <TeamOutlined style={{ fontSize: "24px" }} />
          <span>الفريق</span>
        </Link>
      </nav>

      <style jsx global>{`
        /* Desktop menu styling with higher specificity */
        .desktop-menu.ant-menu-horizontal .ant-menu-item-selected {
          background-color: #f0f0f0 !important;
          color: #000000 !important;
        }

        .desktop-menu.ant-menu-horizontal .ant-menu-item-selected a {
          color: #000000 !important;
        }

        .desktop-menu.ant-menu-horizontal .ant-menu-item-selected::after {
          border-bottom-color: #000000 !important;
          border-bottom-width: 2px !important;
        }

        .desktop-menu.ant-menu-horizontal .ant-menu-item:hover {
          background-color: #fafafa !important;
        }

        .desktop-menu.ant-menu-horizontal
          .ant-menu-item:hover:not(.ant-menu-item-selected) {
          color: rgba(0, 0, 0, 0.88) !important;
        }

        /* Bottom Navigation Styles - Mobile App Like */
        .bottom-nav {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: #ffffff;
          border-top: 1px solid #f0f0f0;
          padding: 8px 0;
          padding-bottom: max(8px, env(safe-area-inset-bottom));
          z-index: 1000;
          box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
          justify-content: space-around;
          align-items: center;
        }

        .bottom-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 8px 12px;
          color: #8c8c8c;
          text-decoration: none;
          transition: all 0.2s ease;
          flex: 1;
          gap: 4px;
          -webkit-tap-highlight-color: transparent;
          background: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
        }

        .bottom-nav-item span {
          font-size: 12px;
          font-weight: 500;
        }

        .bottom-nav-item.active {
          color: #000000;
        }

        .bottom-nav-item:active {
          transform: scale(0.95);
          background: #f5f5f5;
          border-radius: 8px;
        }

        /* Responsive styles */
        @media (min-width: 769px) {
          .desktop-menu {
            display: flex !important;
          }
          .bottom-nav {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .bottom-nav {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
