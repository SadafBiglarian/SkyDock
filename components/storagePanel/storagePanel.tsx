"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Layout,
  Menu,
  List,
  Button,
  Typography,
  Modal,
  Input,
  Form,
  Select,
  Empty,
  Flex,
  Upload,
  message,
  Dropdown,
  Tabs,
} from "antd";
import {
  FolderOutlined,
  FileOutlined,
  PlusOutlined,
  UploadOutlined,
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
  SwapOutlined,
  DownloadOutlined,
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
} from "@/slices/storageSlice";
import { AppThunkDispatch } from "@/types/global";
import { IUserStorageFolder } from "@/types/storage";

const { Content, Sider } = Layout;
const { Title, Text } = Typography;

const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);
  return isMobile;
};

export default function StoragePanel() {
  const dispatch = useDispatch<AppThunkDispatch>();
  const isMobile = useIsMobile();
  const { user } = useSelector((state: RootState) => state.auth);
  const { userStorageList, userStorageUsage, isStorageLoading } = useSelector(
    (state: RootState) => state.storage
  );

  const [selectedFolder, setSelectedFolder] =
    useState<IUserStorageFolder | null>(null);
  const [isCreateFolderModalVisible, setCreateFolderModalVisible] =
    useState(false);
  const [isRenameFolderModalVisible, setRenameFolderModalVisible] =
    useState(false);
  const [isMoveFileModalVisible, setMoveFileModalVisible] = useState(false);
  const [fileToMove, setFileToMove] = useState<{
    fileName: string;
    oldFolder: string;
  } | null>(null);

  const [form] = Form.useForm();
  const [modal, contextHolder] = Modal.useModal();

  useEffect(() => {
    if (user) {
      dispatch(getUserStorageList(user.id));
      dispatch(getUserStorageUsage(user.id));
    }
  }, [dispatch, user]);

  useEffect(() => {
    if (userStorageList.length > 0) {
      if (selectedFolder) {
        const updatedSelectedFolder = userStorageList.find(
          (f) => f.name === selectedFolder.name
        );
        setSelectedFolder(updatedSelectedFolder || userStorageList[0]);
      } else {
        setSelectedFolder(userStorageList[0]);
      }
    } else {
      setSelectedFolder(null);
    }
  }, [userStorageList]);

  const selectedFolderFiles = useMemo(() => {
    return selectedFolder ? selectedFolder.files : [];
  }, [selectedFolder]);

  const handleCreateFolder = (values: { folderName: string }) => {
    if (user) {
      dispatch(
        createStorageFolder({ userId: user.id, folderName: values.folderName })
      );
      setCreateFolderModalVisible(false);
      form.resetFields();
    }
  };

  const handleRenameFolder = (values: { newFolderName: string }) => {
    if (user && selectedFolder) {
      dispatch(
        renameStorageFolder({
          userId: user.id,
          oldFolderName: selectedFolder.name,
          newFolderName: values.newFolderName,
        })
      ).then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          setRenameFolderModalVisible(false);
        }
      });
    }
  };

  const handleDeleteFolder = (folderName: string) => {
    if (user) {
      modal.confirm({
        title: `آیا از حذف پوشه '${folderName}' مطمئن هستید؟`,
        content: "تمام فایل های داخل این پوشه نیز حذف خواهند شد.",
        okText: "حذف",
        cancelText: "انصراف",
        onOk: () => {
          dispatch(deleteStorageFolder({ userId: user.id, folderName })).then(
            (result) => {
              if (result.meta.requestStatus === "fulfilled") {
                dispatch(getUserStorageUsage(user.id));
              }
            }
          );
        },
      });
    }
  };

  const handleDeleteFile = (fileName: string) => {
    if (user) {
      modal.confirm({
        title: `آیا از حذف فایل '${fileName}' مطمئن هستید؟`,
        okText: "حذف",
        cancelText: "انصراف",
        onOk: () => {
          dispatch(deleteStorageFile({ userId: user.id, fileName })).then(
            (result) => {
              if (result.meta.requestStatus === "fulfilled") {
                dispatch(getUserStorageUsage(user.id));
              }
            }
          );
        },
      });
    }
  };

  const handleDownloadFile = (folderName: string, fileName: string) => {
    if (user) {
      dispatch(
        downloadUserStorageFile({ userId: user.id, folderName, fileName })
      ).then((result) => {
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
      });
    }
  };

  const handleMoveFile = (values: { newFolderName: string }) => {
    if (user && fileToMove) {
      dispatch(
        moveStoregeFile({
          userId: user.id,
          oldFolderName: fileToMove.oldFolder,
          newFolderName: values.newFolderName,
          fileName: fileToMove.fileName,
        })
      );
      setMoveFileModalVisible(false);
      setFileToMove(null);
    }
  };

  const uploadProps: UploadProps = {
    name: "file",
    multiple: true,
    showUploadList: false,
    customRequest: ({ file, onSuccess, onError }) => {
      if (user && selectedFolder) {
        const formData = new FormData();
        formData.append("file", file as Blob);
        dispatch(
          uploadFileToStorageFolder({
            userId: user.id,
            folderName: selectedFolder.name,
            formData,
          })
        ).then((result) => {
          if (result.meta.requestStatus === "fulfilled") {
            message.success(
              `فایل '${(file as File).name}' با موفقیت آپلود شد.`
            );
            dispatch(getUserStorageUsage(user.id));
            if (onSuccess) onSuccess(result.payload);
          } else {
            message.error(`آپلود فایل '${(file as File).name}' ناموفق بود.`);
            if (onError) onError(new Error("Upload failed"));
          }
        });
      }
    },
  };

  const FolderActionsDropdown = ({
    folder,
  }: {
    folder: IUserStorageFolder;
  }) => (
    <Dropdown
      menu={{
        items: [
          {
            key: "rename",
            label: "تغییر نام",
            icon: <EditOutlined />,
            onClick: (e) => {
              e.domEvent.stopPropagation();
              setSelectedFolder(folder);
              setRenameFolderModalVisible(true);
            },
          },
          {
            key: "delete",
            label: "حذف",
            icon: <DeleteOutlined />,
            danger: true,
            onClick: (e) => {
              e.domEvent.stopPropagation();
              handleDeleteFolder(folder.name);
            },
          },
        ],
      }}
    >
      <Button
        type="text"
        icon={<MoreOutlined />}
        onClick={(e) => e.stopPropagation()}
      />
    </Dropdown>
  );

  const FileList = ({
    files,
    currentFolder,
  }: {
    files: string[];
    currentFolder: IUserStorageFolder;
  }) => (
    <List
      loading={isStorageLoading}
      dataSource={files}
      renderItem={(file) => (
        <List.Item
          key={file}
          actions={[
            <Button
              key="download"
              type="text"
              icon={<DownloadOutlined />}
              onClick={() => handleDownloadFile(currentFolder.name, file)}
            >
              دانلود
            </Button>,
            <Button
              key="move"
              type="text"
              icon={<SwapOutlined />}
              onClick={() => {
                setFileToMove({
                  fileName: file,
                  oldFolder: currentFolder.name,
                });
                setMoveFileModalVisible(true);
              }}
            >
              انتقال
            </Button>,
            <Button
              key="delete"
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteFile(file)}
            >
              حذف
            </Button>,
          ]}
        >
          <List.Item.Meta
            avatar={<FileOutlined />}
            title={<Text>{file}</Text>}
          />
        </List.Item>
      )}
    />
  );

  return (
    <Layout
      style={{
        padding: isMobile ? "16px" : "24px",
        background: "#f0f2f5",
        minHeight: "100vh",
      }}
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
        <Text strong>
          میزان استفاده از فضا: {userStorageUsage.sizeInMB} مگابایت
        </Text>
      </div>

      {isMobile ? (
        <div
          style={{ background: "#fff", borderRadius: "8px", padding: "16px" }}
        >
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{ width: "100%", marginBottom: "16px" }}
            onClick={() => setCreateFolderModalVisible(true)}
          >
            ایجاد پوشه جدید
          </Button>
          <Tabs
            activeKey={selectedFolder?.name}
            onChange={(key) =>
              setSelectedFolder(
                userStorageList.find((f) => f.name === key) || null
              )
            }
            items={userStorageList.map((folder) => ({
              key: folder.name,
              label: (
                <Flex gap="small" align="center">
                  <FolderOutlined />
                  <Text ellipsis>{folder.name}</Text>
                  <FolderActionsDropdown folder={folder} />
                </Flex>
              ),
              children: (
                <>
                  <Upload {...uploadProps}>
                    <Button
                      icon={<UploadOutlined />}
                      style={{ width: "100%", marginBottom: "16px" }}
                    >
                      آپلود فایل
                    </Button>
                  </Upload>
                  <FileList files={folder.files} currentFolder={folder} />
                </>
              ),
            }))}
          />
        </div>
      ) : (
        <Layout
          style={{
            background: "#fff",
            borderRadius: "8px",
            height: "calc(100vh - 250px)",
          }}
        >
          <Sider
            width={250}
            theme="light"
            style={{
              padding: "16px",
              borderRight: "1px solid #f0f0f0",
              overflowY: "auto",
            }}
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ width: "100%", marginBottom: "16px" }}
              onClick={() => setCreateFolderModalVisible(true)}
            >
              ایجاد پوشه جدید
            </Button>
            <Menu
              mode="inline"
              selectedKeys={selectedFolder ? [selectedFolder.name] : []}
              onSelect={({ key }) =>
                setSelectedFolder(
                  userStorageList.find((f) => f.name === key) || null
                )
              }
              items={userStorageList.map((folder) => ({
                key: folder.name,
                icon: <FolderOutlined />,
                label: (
                  <Flex justify="space-between" align="center">
                    <Text ellipsis>{folder.name}</Text>
                    <FolderActionsDropdown folder={folder} />
                  </Flex>
                ),
              }))}
            />
          </Sider>
          <Content
            style={{
              padding: "24px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {selectedFolder ? (
              <>
                <Flex
                  justify="space-between"
                  align="center"
                  style={{ marginBottom: "16px" }}
                >
                  <Title level={4} style={{ margin: 0 }}>
                    فایل‌ها در پوشه: {selectedFolder.name}
                  </Title>
                  <Upload {...uploadProps}>
                    <Button icon={<UploadOutlined />}>آپلود فایل</Button>
                  </Upload>
                </Flex>
                <div
                  style={{
                    flex: 1,
                    overflowY: "auto",
                    border: "1px solid #f0f0f0",
                    borderRadius: "8px",
                    padding: "8px",
                  }}
                >
                  <FileList
                    files={selectedFolderFiles}
                    currentFolder={selectedFolder}
                  />
                </div>
              </>
            ) : (
              <Flex align="center" justify="center" style={{ height: "100%" }}>
                <Empty description="یک پوشه را برای مشاهده فایل‌ها انتخاب کنید یا یک پوشه جدید بسازید." />
              </Flex>
            )}
          </Content>
        </Layout>
      )}

      <Modal
        title="ایجاد پوشه جدید"
        open={isCreateFolderModalVisible}
        onCancel={() => setCreateFolderModalVisible(false)}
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
        title={`تغییر نام پوشه '${selectedFolder?.name}'`}
        open={isRenameFolderModalVisible}
        onCancel={() => setRenameFolderModalVisible(false)}
        onOk={() => form.submit()}
        okText="ذخیره"
        cancelText="انصراف"
        destroyOnHidden
      >
        <Form
          form={form}
          onFinish={handleRenameFolder}
          layout="vertical"
          initialValues={{ newFolderName: selectedFolder?.name }}
        >
          <Form.Item
            name="newFolderName"
            label="نام جدید پوشه"
            rules={[{ required: true, message: "لطفا نام جدید را وارد کنید!" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title={`انتقال فایل '${fileToMove?.fileName}'`}
        open={isMoveFileModalVisible}
        onCancel={() => setMoveFileModalVisible(false)}
        onOk={() => form.submit()}
        okText="انتقال"
        cancelText="انصراف"
        destroyOnHidden
      >
        <Form form={form} onFinish={handleMoveFile} layout="vertical">
          <Form.Item
            name="newFolderName"
            label="انتقال به پوشه"
            rules={[{ required: true, message: "لطفا یک پوشه را انتخاب کنید" }]}
          >
            <Select placeholder="یک پوشه را انتخاب کنید">
              {userStorageList
                .filter((f) => f.name !== fileToMove?.oldFolder)
                .map((folder) => (
                  <Select.Option key={folder.name} value={folder.name}>
                    {folder.name}
                  </Select.Option>
                ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {contextHolder}
    </Layout>
  );
}
