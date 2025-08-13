"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppThunkDispatch } from "@/types/global";
import { getAllUsers } from "@/slices/authSlice";
import { RootState } from "@/app/store";
import { Table, Avatar, Tag, Typography, Layout, Flex } from "antd";
import type { ColumnsType } from "antd/es/table";
import { getMediaLink } from "@/services/media";
import { IAdminUser } from "@/types/auth";
import { dateGregorianToJalali } from "@/utils/global";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function AdminUsersDashboard() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const { users, isAuthLoading } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const columns: ColumnsType<IAdminUser> = [
    {
      title: "نام کاربر",
      dataIndex: "firstName",
      key: "name",
      render: (_, record) => (
        <Flex align="center" gap="middle">
          <Avatar size={40} src={getMediaLink(record.avatar)} />
          <Text>
            {`${record.firstName || ""} ${record.lastName || ""}`.trim() ||
              "بی‌نام"}
          </Text>
        </Flex>
      ),
    },
    {
      title: "ایمیل",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "تلفن",
      dataIndex: "phone",
      key: "phone",
      render: (phone) => phone || <Text type="secondary">ندارد</Text>,
    },
    {
      title: "کد ملی",
      dataIndex: "nationalID",
      key: "nationalID",
      render: (nationalID) => nationalID || <Text type="secondary">ندارد</Text>,
    },
    {
      title: "تاریخ ثبت‌نام",
      dataIndex: "registerDate",
      key: "registerDate",
      render: (date) => dateGregorianToJalali(date),
    },
    {
      title: "وضعیت",
      key: "isActive",
      dataIndex: "isActive",
      render: (isActive: boolean) => (
        <Tag color={isActive ? "success" : "error"}>
          {isActive ? "فعال" : "غیرفعال"}
        </Tag>
      ),
      filters: [
        { text: "فعال", value: true },
        { text: "غیرفعال", value: false },
      ],
      onFilter: (value, record) => record.isActive === value,
    },
  ];

  return (
    <Layout style={{ padding: "24px", background: "#f0f2f5" }}>
      <Content
        style={{ background: "#fff", padding: "24px", borderRadius: "8px" }}
      >
        <Title level={2} style={{ marginBottom: "24px" }}>
          لیست کاربران
        </Title>
        <Table
          columns={columns}
          dataSource={users}
          rowKey="userId"
          scroll={{ x: "max-content" }}
          loading={isAuthLoading}
          pagination={{
            nextIcon: <LeftOutlined />,
            prevIcon: <RightOutlined />,
          }}
        />
      </Content>
    </Layout>
  );
}
