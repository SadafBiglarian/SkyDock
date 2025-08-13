"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Layout,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Space,
  Typography,
  Flex,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { RootState } from "@/app/store";
import {
  createAdminStorage,
  deleteAdminStorage,
  getAdminStorages,
  updateAdminStorage,
} from "@/slices/storageSlice";
import { AppThunkDispatch } from "@/types/global";
import { ICreateStorageForm, IStorage } from "@/types/storage";
import type { ColumnsType } from "antd/es/table";

const { Content } = Layout;
const { Title } = Typography;

export default function AdminStorageDashboard() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const { storages, isStorageLoading } = useSelector(
    (state: RootState) => state.storage
  );
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingStorage, setEditingStorage] = useState<IStorage | null>(null);
  const [form] = Form.useForm();
  const [modal, contextHolder] = Modal.useModal();

  useEffect(() => {
    dispatch(getAdminStorages());
  }, [dispatch]);

  const showCreateModal = () => {
    setEditingStorage(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const showUpdateModal = (storage: IStorage) => {
    setEditingStorage(storage);
    form.setFieldsValue(storage);
    setIsModalVisible(true);
  };

  const handleDelete = (id: number) => {
    modal.confirm({
      title: "آیا از حذف این آیتم مطمئن هستید؟",
      content: "این عمل قابل بازگشت نیست.",
      okText: "حذف",
      cancelText: "انصراف",
      onOk: () => {
        dispatch(deleteAdminStorage(id));
      },
    });
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setEditingStorage(null);
  };

  const handleFormSubmit = (values: ICreateStorageForm | IStorage) => {
    if (editingStorage) {
      dispatch(updateAdminStorage({ ...editingStorage, ...values }));
    } else {
      dispatch(createAdminStorage(values as ICreateStorageForm));
    }
    setIsModalVisible(false);
  };

  const columns: ColumnsType<IStorage> = [
    {
      title: "عنوان",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "ظرفیت (گیگابایت)",
      dataIndex: "capacity",
      key: "capacity",
      render: (capacity) => `${capacity} گیگابایت`,
    },
    {
      title: "قیمت (تومان)",
      dataIndex: "price",
      key: "price",
      render: (price) => price.toLocaleString("fa-IR"),
    },
    {
      title: "مدت (ماهه)",
      dataIndex: "month",
      key: "month",
    },
    {
      title: "عملیات",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button
            icon={<EditOutlined />}
            onClick={() => showUpdateModal(record)}
          >
            ویرایش
          </Button>
          <Button
            icon={<DeleteOutlined />}
            danger
            onClick={() => handleDelete(record.storageTypeID)}
          >
            حذف
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Layout style={{ padding: "24px", background: "#f0f2f5" }}>
      <Content
        style={{ background: "#fff", padding: "24px", borderRadius: "8px" }}
      >
        <Flex
          justify="space-between"
          align="center"
          style={{ marginBottom: "24px" }}
        >
          <Title level={2} style={{ margin: 0 }}>
            مدیریت پلن‌های ذخیره‌سازی
          </Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={showCreateModal}
          >
            ایجاد پلن جدید
          </Button>
        </Flex>

        <Table
          columns={columns}
          dataSource={storages}
          rowKey="storageTypeID"
          loading={isStorageLoading}
          scroll={{ x: "max-content" }}
          pagination={{
            nextIcon: <LeftOutlined />,
            prevIcon: <RightOutlined />,
          }}
        />
      </Content>

      <Modal
        title={editingStorage ? "ویرایش پلن ذخیره‌سازی" : "ایجاد پلن جدید"}
        open={isModalVisible}
        onCancel={handleModalCancel}
        onOk={() => form.submit()}
        okText={editingStorage ? "ذخیره تغییرات" : "ایجاد"}
        cancelText="انصراف"
        destroyOnHidden
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
          initialValues={
            editingStorage || {
              title: "",
              capacity: 10,
              price: 10000,
              month: 1,
            }
          }
        >
          <Form.Item
            name="title"
            label="عنوان پلن"
            rules={[{ required: true, message: "لطفا عنوان را وارد کنید!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="capacity"
            label="ظرفیت (گیگابایت)"
            rules={[{ required: true, message: "لطفا ظرفیت را وارد کنید!" }]}
          >
            <InputNumber
              onKeyPress={(event) => {
                if (!/[0-9]/.test(event.key)) {
                  event.preventDefault();
                }
              }}
              min={1}
              style={{ width: "100%" }}
            />
          </Form.Item>
          <Form.Item
            name="price"
            label="قیمت (تومان)"
            rules={[{ required: true, message: "لطفا قیمت را وارد کنید!" }]}
          >
            <InputNumber
              onKeyPress={(event) => {
                if (!/[0-9]/.test(event.key)) {
                  event.preventDefault();
                }
              }}
              min={0}
              style={{ width: "100%" }}
            />
          </Form.Item>
          <Form.Item
            name="month"
            label="مدت زمان (ماهه)"
            rules={[{ required: true, message: "لطفا مدت زمان را وارد کنید!" }]}
          >
            <InputNumber
              onKeyPress={(event) => {
                if (!/[0-9]/.test(event.key)) {
                  event.preventDefault();
                }
              }}
              min={1}
              style={{ width: "100%" }}
            />
          </Form.Item>
        </Form>
      </Modal>
      {contextHolder}
    </Layout>
  );
}
