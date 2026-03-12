import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Layout, Menu, Button, Badge, Avatar, Space } from "antd";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  UserOutlined,
  LogoutOutlined,
  HomeOutlined,
  CopyOutlined,
  UnorderedListOutlined,
  ShoppingCartOutlined,
  DashboardOutlined,
  ShopOutlined,
  TeamOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import "../styles/DefaultLayout.css";
import Spinner from "./Spinner";

const { Header, Sider, Content } = Layout;

const DefaultLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, loading } = useSelector((state) => state.rootReducer);
  const [collapsed, setCollapsed] = useState(false);

  const user = JSON.parse(localStorage.getItem("auth")) || { name: "Admin" };

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Sync cart items to local storage
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };


  return (
    <Layout className="main-layout">
      {loading && <Spinner />}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="sidebar-glass"
        width={250}
      >
        <div className="logo-container">
          <div className="logo-icon">
            <ShopOutlined style={{ fontSize: 20 }} />
          </div>
          {!collapsed && <span className="logo-text">RAVINDRA FOOD</span>}
        </div>
        <Menu
          theme={theme}
          mode="inline"
          selectedKeys={[location.pathname]}
          className="side-menu"
        >
          {user.role === "admin" && (
            <Menu.Item key="/dashboard" icon={<DashboardOutlined />}>
              <Link to="/dashboard">Dashboard</Link>
            </Menu.Item>
          )}

          <Menu.Item key="/" icon={<HomeOutlined />}>
            <Link to="/">POS</Link>
          </Menu.Item>

          {user.role === "admin" && (
            <Menu.Item key="/order-management" icon={<ShoppingCartOutlined />}>
              <Link to="/order-management">Order Details</Link>
            </Menu.Item>
          )}

          <Menu.Item key="/orders" icon={<UnorderedListOutlined />}>
            <Link to="/orders">Order History</Link>
          </Menu.Item>

          {user.role === "admin" && (
            <>
              <Menu.Item key="/items" icon={<UnorderedListOutlined />}>
                <Link to="/items">Products / Inventory</Link>
              </Menu.Item>
              <Menu.Item key="/customers" icon={<TeamOutlined />}>
                <Link to="/customers">Customers</Link>
              </Menu.Item>
              <Menu.Item key="/settings" icon={<SettingOutlined />}>
                <Link to="/settings">Settings</Link>
              </Menu.Item>
            </>
          )}
          <div className="menu-divider" />
          <Menu.Item
            key="/logout"
            icon={<LogoutOutlined />}
            className="logout-item"
            onClick={() => {
              localStorage.removeItem("auth");
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Logout
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout className="site-layout">
        <Header className="header-glass">
          <div className="header-left">
            {React.createElement(
              collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
              {
                className: "trigger-btn",
                onClick: () => setCollapsed(!collapsed),
              }
            )}
          </div>
          <div className="header-right">
            <Space size={20} align="middle">
              <Button
                type="text"
                icon={theme === "light" ? "🌙" : "🌞"}
                onClick={toggleTheme}
                className="header-action-btn theme-toggle-btn"
              />
              <Badge 
                count={cartItems.length} 
                showZero 
                offset={[-2, 6]}
                style={{ 
                  backgroundColor: 'var(--danger)', 
                  boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)',
                  fontSize: '11px',
                  fontWeight: 700,
                  zIndex: 2
                }}
              >
                <Button
                  type="text"
                  icon={<ShoppingCartOutlined />}
                  onClick={() => navigate("/cart")}
                  className="header-action-btn cart-btn"
                />
              </Badge>
              <div className="header-action-btn user-profile" onClick={() => navigate("/profile")}>
                <Avatar 
                  src={user?.image}
                  icon={!user?.image && <UserOutlined />}
                  size={42}
                  style={{ 
                    backgroundColor: 'var(--primary)', 
                    cursor: 'pointer'
                  }} 
                />
              </div>
            </Space>
          </div>
        </Header>
        <Content className="content-area">
          <div className="content-inner">{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default DefaultLayout;
