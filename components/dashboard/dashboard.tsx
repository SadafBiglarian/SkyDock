"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppThunkDispatch } from "@/types/global";
import {
  extendUserStorageTime,
  getUserStorages,
} from "@/slices/storageSlice";
import { RootState } from "@/app/store";
import UserStorageCard from "../storage/UserStorageCard";
import {
  Typography,
  Button,
  Divider,
  Modal,
  Form,
  InputNumber,
  Flex,
  Row,
  Col,
} from "antd";

const { Title, Text } = Typography;

export default function Dashboard() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { userStorages } = useSelector((state: RootState) => state.storage);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) {
      dispatch(getUserStorages(user.id));
    }
  }, [dispatch, user]);

  const handleExtendStorage = (values: { month: number }) => {
    if (user) {
      dispatch(
        extendUserStorageTime({ userID: user.id, month: values.month })
      ).then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          setIsModalVisible(false);
          form.resetFields();
          dispatch(getUserStorages(user.id));
        }
      });
    }
  };

  return (
    <div style={{ padding: "32px", width: "100%" }}>
      <Title level={2} style={{ textAlign: "center", marginBottom: "24px" }}>
        👨🏻‍💻 دسترسی سریع
      </Title>
      <Divider />

      <Title level={3} style={{ marginBottom: "24px" }}>
        محصولات من:
      </Title>

      <Flex
        align="center"
        justify="space-between"
        style={{ marginBottom: "24px" }}
      >
        <Text strong style={{ fontSize: "18px" }}>
          💾 فضای ذخیره سازی
        </Text>
        {/* <Button type="primary" onClick={() => setIsModalVisible(true)}>
          تمدید
        </Button> */}
      </Flex>

      <Row gutter={[24, 24]}>
        {userStorages.map(
          (userStorage) =>
            userStorage.isActive && (
              <Col
                key={userStorage.userStorageID}
                xs={24}
                sm={12}
                lg={8}
                xl={6}
              >
                <UserStorageCard userStorage={userStorage} />
              </Col>
            )
        )}
      </Row>

      <Modal
        title="تمدید فضای ذخیره سازی"
        open={isModalVisible}
        onOk={() => form.submit()}
        onCancel={() => setIsModalVisible(false)}
        okText="تایید"
        cancelText="انصراف"
        destroyOnHidden
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleExtendStorage}
          initialValues={{ month: 1 }}
        >
          <Form.Item
            name="month"
            label="تعداد ماه‌های تمدید"
            rules={[
              { required: true, message: "لطفا تعداد ماه‌ها را وارد کنید!" },
            ]}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
