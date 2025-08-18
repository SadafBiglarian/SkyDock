"use client";

import React, { useEffect, useState, useMemo, ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  Layout,
  List,
  Button,
  Typography,
  Modal,
  Input,
  Form,
  Select,
  Flex,
  Upload,
  Breadcrumb,
  Spin,
  Dropdown,
  Space,
  Switch,
  Result,
} from "antd";
import {
  FolderOutlined,
  FileOutlined,
  PlusOutlined,
  UploadOutlined,
  EditOutlined,
  DeleteOutlined,
  SwapOutlined,
  DownloadOutlined,
  ArrowUpOutlined,
  HomeOutlined,
  MoreOutlined,
  LinkOutlined,
  LockOutlined,
  UnlockOutlined,
} from "@ant-design/icons";
import type { UploadProps } from "antd";
import { RootState } from "@/app/store";
import {
  createStorageFolder,
  deleteStorageFile,
  deleteStorageFolder,
  downloadUserStorageFile,
  getUserStorageList,
  getUserStorageUsage,
  moveStoregeFile,
  renameStorageFolder,
  uploadFileToStorageFolder,
  getUserStoragePublicLinkFile,
  getUserStorage,
  changeUserStoragePublicPrivate,
} from "@/slices/storageSlice";
import { AppThunkDispatch } from "@/types/global";
import { toast } from "react-toastify";

const { Content } = Layout;
const { Title, Text } = Typography;

interface ModalData {
  type?: "folder" | "file";
  oldName?: string;
  fileName?: string;
  isParent?: boolean;
}

export default function StoragePanel() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const params = useParams();
  const router = useRouter();
  const userStorageId = Number(params.userStorageId);

  const { user } = useSelector((state: RootState) => state.auth);
  const { userStorage, userStorageFolder, userStorageUsage, isStorageLoading } =
    useSelector((state: RootState) => state.storage);

  const [currentPath, setCurrentPath] = useState("");
  const [isModalVisible, setIsModalVisible] = useState<{
    type: "create" | "rename" | "move" | null;
    data?: ModalData;
  }>({ type: null });

  const [form] = Form.useForm();
  const [modal, contextHolder] = Modal.useModal();

  useEffect(() => {
    if (userStorageId) {
      dispatch(getUserStorage(userStorageId));
      dispatch(getUserStorageList({ userStorageId, folderPath: currentPath }));
      dispatch(getUserStorageUsage(userStorageId));
    }
  }, [dispatch, userStorageId, currentPath]);

  const isOwner = user?.id === userStorage?.userID;
  const canView = isOwner || userStorage?.isPublic;

  const navigateTo = (path: string) => {
    setCurrentPath(path);
  };

  const navigateUp = () => {
    if (currentPath === "") return;
    const pathParts = currentPath.split("/");
    pathParts.pop();
    navigateTo(pathParts.join("/"));
  };

  const breadcrumbItems = useMemo(() => {
    const pathParts = currentPath.split("/").filter((p) => p);
    const items: { title: ReactNode }[] = [
      {
        title: (
          <HomeOutlined
            className="cursor-pointer"
            onClick={() => navigateTo("")}
          />
        ),
      },
    ];
    let path = "";
    for (const part of pathParts) {
      path += (path ? "/" : "") + part;
      const currentPartPath = path;
      items.push({
        title: (
          <span
            className="cursor-pointer"
            onClick={() => navigateTo(currentPartPath)}
          >
            {part}
          </span>
        ),
      });
    }
    return items;
  }, [currentPath]);

  const moveFileOptions = useMemo(() => {
    const options = [{ value: "", label: "پوشه اصلی (Root)" }];
    if (userStorageFolder) {
      const pathParts = currentPath.split("/").filter((p) => p);
      let builtPath = "";
      for (const part of pathParts) {
        options.push({
          value: builtPath,
          label: builtPath || "پوشه اصلی (Root)",
        });
        builtPath += (builtPath ? "/" : "") + part;
      }
      for (const childFolder of userStorageFolder.folders) {
        const childPath = currentPath
          ? `${currentPath}/${childFolder}`
          : childFolder;
        options.push({ value: childPath, label: `پوشه فعلی / ${childFolder}` });
      }
    }
    const uniqueOptions = Array.from(
      new Map(options.map((item) => [item.value, item])).values()
    );
    return uniqueOptions.filter((opt) => opt.value !== currentPath);
  }, [currentPath, userStorageFolder]);

  const handleTogglePublic = (isPublic: boolean) => {
    if (userStorageId) {
      dispatch(changeUserStoragePublicPrivate(userStorageId))
        .unwrap()
        .then(() => {
          toast.success(`وضعیت به ${isPublic ? "عمومی" : "خصوصی"} تغییر کرد.`);
        });
    }
  };

  const handleCreateFolder = (values: { folderName: string }) => {
    if (userStorageId) {
      const newFolderPath = currentPath
        ? `${currentPath}/${values.folderName}`
        : values.folderName;
      dispatch(
        createStorageFolder({ userStorageId, folderPath: newFolderPath })
      );
      setIsModalVisible({ type: null });
      form.resetFields();
    }
  };

  const handleRename = (values: { newName: string }) => {
    if (userStorageId && isModalVisible.data) {
      const { type, oldName, isParent } = isModalVisible.data;
      let oldPath: string, newPath: string;
      if (isParent) {
        const pathParts = currentPath.split("/");
        pathParts.pop();
        const parentOfCurrentPath = pathParts.join("/");
        oldPath = currentPath;
        newPath = parentOfCurrentPath
          ? `${parentOfCurrentPath}/${values.newName}`
          : values.newName;
      } else {
        oldPath = currentPath ? `${currentPath}/${oldName}` : oldName || "";
        newPath = currentPath
          ? `${currentPath}/${values.newName}`
          : values.newName;
      }
      if (type === "folder" && oldPath) {
        dispatch(
          renameStorageFolder({
            userStorageId,
            oldFolderPath: oldPath,
            newFolderPath: newPath,
          })
        ).then((result) => {
          if (result.meta.requestStatus === "fulfilled" && isParent) {
            navigateTo(newPath);
          }
        });
      }
    }
    setIsModalVisible({ type: null });
    form.resetFields();
  };

  const handleDeleteFolder = (folderNameOrPath: string, isParent = false) => {
    if (userStorageId) {
      const folderPath = isParent
        ? folderNameOrPath
        : currentPath
        ? `${currentPath}/${folderNameOrPath}`
        : folderNameOrPath;
      const folderName = folderNameOrPath.split("/").pop();
      modal.confirm({
        title: `آیا از حذف پوشه '${folderName}' مطمئن هستید؟`,
        content: "تمام محتوای داخل این پوشه نیز حذف خواهد شد.",
        okText: "حذف",
        cancelText: "انصراف",
        onOk: async () => {
          await dispatch(deleteStorageFolder({ userStorageId, folderPath }));
          if (isParent) navigateUp();
        },
      });
    }
  };

  const handleDeleteFile = (fileName: string) => {
    if (userStorageId) {
      const filePath = currentPath ? `${currentPath}/${fileName}` : fileName;
      modal.confirm({
        title: `آیا از حذف فایل '${fileName}' مطمئن هستید؟`,
        okText: "حذف",
        cancelText: "انصراف",
        onOk: () => dispatch(deleteStorageFile({ userStorageId, filePath })),
      });
    }
  };

  const handleDownloadFile = (fileName: string) => {
    if (userStorageId) {
      const filePath = currentPath ? `${currentPath}/${fileName}` : fileName;
      dispatch(downloadUserStorageFile({ userStorageId, filePath })).then(
        (result) => {
          if (result.meta.requestStatus === "fulfilled") {
            const blob = result.payload as Blob;
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            link.parentNode?.removeChild(link);
            window.URL.revokeObjectURL(url);
          }
        }
      );
    }
  };

  const handleGetPublicLink = (fileName: string) => {
    if (userStorageId) {
      const filePath = currentPath ? `${currentPath}/${fileName}` : fileName;
      dispatch(getUserStoragePublicLinkFile({ userStorageId, filePath }))
        .unwrap()
        .then((link) => {
          modal.info({
            title: "لینک عمومی فایل",
            content: (
              <Space.Compact style={{ width: "100%" }}>
                <Input readOnly value={link} />
                <Button
                  onClick={() => {
                    navigator.clipboard.writeText(link);
                    toast.info("لینک کپی شد!");
                  }}
                >
                  کپی
                </Button>
              </Space.Compact>
            ),
            okText: "بستن",
          });
        });
    }
  };

  const handleMoveFile = (values: { newFolderPath: string }) => {
    if (userStorageId && isModalVisible.data?.fileName) {
      dispatch(
        moveStoregeFile({
          userStorageId,
          oldFolderPath: currentPath,
          newFolderPath: values.newFolderPath,
          fileName: isModalVisible.data.fileName,
        })
      );
      setIsModalVisible({ type: null });
      form.resetFields();
    }
  };

  const uploadProps: UploadProps = {
    name: "file",
    multiple: true,
    showUploadList: false,
    customRequest: ({ file, onSuccess }) => {
      if (userStorageId) {
        const formData = new FormData();
        formData.append("file", file as Blob);
        dispatch(
          uploadFileToStorageFolder({
            userStorageId,
            folderPath: currentPath,
            formData,
          })
        ).then((result) => {
          if (result.meta.requestStatus === "fulfilled") {
            dispatch(getUserStorageUsage(userStorageId));
            if (onSuccess) onSuccess(result.payload);
          }
        });
      }
    },
  };

  if (!user || !userStorage || !userStorageFolder) {
    return (
      <Flex align="center" justify="center" style={{ height: "100vh" }}>
        <Spin size="large" />
      </Flex>
    );
  }

  if (!canView) {
    return (
      <Result
        status="403"
        title="عدم دسترسی"
        subTitle="متاسفانه شما اجازه دسترسی به این فضای ذخیره‌سازی را ندارید."
        extra={
          <Button type="primary" onClick={() => router.back()}>
            بازگشت
          </Button>
        }
      />
    );
  }

  return (
    <Layout
      style={{ padding: "24px", background: "#f0f2f5", minHeight: "100vh" }}
    >
      <Title level={2} style={{ marginBottom: "24px" }}>
        مدیریت فضای ذخیره‌سازی
      </Title>
      <div
        style={{
          background: "#fff",
          padding: "24px",
          borderRadius: "8px",
          marginBottom: "24px",
        }}
      >
        <Flex justify="space-between" align="center">
          <Text strong>
            میزان استفاده از فضا: {userStorageUsage?.sizeInMB.toFixed(2) || 0}{" "}
            مگابایت
          </Text>
          {isOwner && (
            <Space>
              <Text>خصوصی</Text>
              <Switch
                checkedChildren={<UnlockOutlined />}
                unCheckedChildren={<LockOutlined />}
                checked={userStorage.isPublic}
                onChange={handleTogglePublic}
              />
              <Text>عمومی</Text>
            </Space>
          )}
        </Flex>
      </div>
      <Layout
        style={{ background: "#fff", borderRadius: "8px", padding: "24px" }}
      >
        <Flex
          justify="space-between"
          align="center"
          style={{ marginBottom: "16px" }}
        >
          <Flex align="center" gap="middle">
            <Button
              icon={<ArrowUpOutlined />}
              onClick={navigateUp}
              disabled={currentPath === ""}
            >
              پوشه والد
            </Button>
            <Breadcrumb items={breadcrumbItems} />
            {currentPath !== "" && isOwner && (
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "renameParent",
                      label: "تغییر نام",
                      icon: <EditOutlined />,
                      onClick: () =>
                        setIsModalVisible({
                          type: "rename",
                          data: {
                            type: "folder",
                            isParent: true,
                            oldName: currentPath.split("/").pop(),
                          },
                        }),
                    },
                    {
                      key: "deleteParent",
                      label: "حذف",
                      icon: <DeleteOutlined />,
                      danger: true,
                      onClick: () => handleDeleteFolder(currentPath, true),
                    },
                  ],
                }}
              >
                <Button type="text" icon={<MoreOutlined />} />
              </Dropdown>
            )}
          </Flex>
          {isOwner && (
            <Flex gap="small">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setIsModalVisible({ type: "create" })}
              >
                پوشه جدید
              </Button>
              <Upload {...uploadProps}>
                <Button icon={<UploadOutlined />}>آپلود فایل</Button>
              </Upload>
            </Flex>
          )}
        </Flex>
        <Content
          style={{
            border: "1px solid #f0f0f0",
            borderRadius: "8px",
            padding: "8px",
            height: "calc(100vh - 350px)",
            overflowY: "auto",
          }}
        >
          <List
            loading={isStorageLoading}
            dataSource={[
              ...userStorageFolder.folders,
              ...userStorageFolder.files,
            ]}
            renderItem={(item) => {
              const isFolder = userStorageFolder.folders.includes(item);
              const fullPath = currentPath ? `${currentPath}/${item}` : item;
              let itemActions = [];

              if (isOwner) {
                itemActions = isFolder
                  ? [
                      {
                        key: "rename",
                        label: "تغییر نام",
                        icon: <EditOutlined />,
                        onClick: () =>
                          setIsModalVisible({
                            type: "rename",
                            data: { type: "folder", oldName: item },
                          }),
                      },
                      {
                        key: "delete",
                        label: "حذف",
                        icon: <DeleteOutlined />,
                        danger: true,
                        onClick: () => handleDeleteFolder(item),
                      },
                    ]
                  : [
                      {
                        key: "getLink",
                        label: "دریافت لینک",
                        icon: <LinkOutlined />,
                        onClick: () => handleGetPublicLink(item),
                      },
                      {
                        key: "download",
                        label: "دانلود",
                        icon: <DownloadOutlined />,
                        onClick: () => handleDownloadFile(item),
                      },
                      {
                        key: "move",
                        label: "انتقال",
                        icon: <SwapOutlined />,
                        onClick: () =>
                          setIsModalVisible({
                            type: "move",
                            data: { fileName: item },
                          }),
                      },
                      {
                        key: "delete",
                        label: "حذف",
                        icon: <DeleteOutlined />,
                        danger: true,
                        onClick: () => handleDeleteFile(item),
                      },
                    ];
              } else {
                if (!isFolder) {
                  itemActions.push({
                    key: "download",
                    label: "دانلود",
                    icon: <DownloadOutlined />,
                    onClick: () => handleDownloadFile(item),
                  });
                }
              }

              return (
                <List.Item
                  key={item}
                  actions={
                    itemActions.length > 0
                      ? [
                          <Dropdown
                            key="dropdown"
                            menu={{ items: itemActions }}
                            trigger={["click"]}
                          >
                            <Button type="text" icon={<MoreOutlined />} />
                          </Dropdown>,
                        ]
                      : []
                  }
                >
                  <List.Item.Meta
                    avatar={isFolder ? <FolderOutlined /> : <FileOutlined />}
                    title={
                      isFolder ? (
                        <a onClick={() => navigateTo(fullPath)}>{item}</a>
                      ) : (
                        <Text>{item}</Text>
                      )
                    }
                  />
                </List.Item>
              );
            }}
          />
        </Content>
      </Layout>
      <Modal
        title="ایجاد پوشه جدید"
        open={isModalVisible.type === "create"}
        onCancel={() => setIsModalVisible({ type: null })}
        onOk={() => form.submit()}
        okText="ایجاد"
        cancelText="انصراف"
        destroyOnHidden
      >
        <Form form={form} onFinish={handleCreateFolder} layout="vertical">
          <Form.Item
            name="folderName"
            label="نام پوشه"
            rules={[{ required: true, message: "لطفا نام پوشه را وارد کنید!" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title="تغییر نام"
        open={isModalVisible.type === "rename"}
        onCancel={() => setIsModalVisible({ type: null })}
        onOk={() => form.submit()}
        okText="ذخیره"
        cancelText="انصراف"
        destroyOnHidden
      >
        <Form
          form={form}
          onFinish={handleRename}
          layout="vertical"
          initialValues={{ newName: isModalVisible.data?.oldName }}
        >
          <Form.Item
            name="newName"
            label="نام جدید"
            rules={[{ required: true, message: "لطفا نام جدید را وارد کنید!" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title={`انتقال فایل '${isModalVisible.data?.fileName}'`}
        open={isModalVisible.type === "move"}
        onCancel={() => setIsModalVisible({ type: null })}
        onOk={() => form.submit()}
        okText="انتقال"
        cancelText="انصراف"
        destroyOnHidden
      >
        <Form form={form} onFinish={handleMoveFile} layout="vertical">
          <Form.Item
            name="newFolderPath"
            label="انتقال به پوشه"
            rules={[
              {
                validator: (_, value) =>
                  value !== undefined && value !== null
                    ? Promise.resolve()
                    : Promise.reject(new Error("لطفا یک پوشه را انتخاب کنید")),
              },
            ]}
          >
            <Select
              placeholder="یک پوشه را انتخاب کنید"
              options={moveFileOptions}
            />
          </Form.Item>
        </Form>
      </Modal>
      {contextHolder}
    </Layout>
  );
}
