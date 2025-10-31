import { memo, use, useEffect, useState } from "react"
import { Table, Tag, Avatar, Switch, Input, Button, Space, Modal, Select } from "antd";
import {Input as InputBase}  from '../../components/Input'
import { DeleteColumnOutlined, DeleteOutlined, EditOutlined, MailFilled, PhoneOutlined, SearchOutlined } from "@ant-design/icons";
import api from "../../services/api";
import { useCustomerManagement } from "./hooks/useCustomerManagement";
import { Controller } from "react-hook-form";
import { MdPerson } from "react-icons/md";



const CustomerManagementPage = ()=>{
   const [customers,setCustomers] = useState([])
   const {control,errors,handleCancel,handleOk,isSubmitted,isSubmitting,open,register,toggle, reset, handleDelete} = useCustomerManagement()
   const [currentUser,setCurrentUser] = useState({
    userid: null,
    fullname: "",
    email: "",
    phone: "",
    gender: "",
   })

  useEffect(()=>{
    (async()=>{
      try {
        const res = await api.get("/user/customers")
        if(res.status == 200){
            const data = res.data?.data || []
            const newData = data.map((item)=>{
                return {
                    id: item?.id,
                    email: item?.email,
                    phone: item?.phone,
                    isActive: item?.isActive,
                    fullName: item?.profile?.fullName,
                    gender: item?.profile?.gender,
                    avatarUrl: item?.profile?.avatarUrl,
                    createdAt: item?.createdAt,
                    note: item?.profile?.notes || "",
                }
            })
            setCustomers(newData)
        }
        
      } catch (error) {
        Modal.error({
            title: 'Error',
            content: 'An error occurred while fetching customer data. Please try again later.',
        })
      }
    })()
  },[])

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText("");
  };

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Tìm kiếm ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ width: 188, marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Search
          </Button>
          <Button onClick={() => handleReset(clearFilters)} size="small" style={{ width: 90 }}>
            Clear
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ?.toString()
        .toLowerCase()
        .includes(value.toLowerCase()),
  });

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      sorter: (a, b) => a.id - b.id,
      ...getColumnSearchProps("id"),
    },
    {
      title: "Avatar",
      dataIndex:  "avatarUrl",
      render: (url) => <Avatar src={url} />,
    },
    {
      title: "Full Name",
      dataIndex:  "fullName",
      sorter: (a, b) => a.fullName.localeCompare(b.fullName),
      ...getColumnSearchProps("fullName"),
      render: (name, record) => name || record?.email,
    },
    {
      title: "Email",
      dataIndex: "email",
      sorter: (a, b) => a.email.localeCompare(b.email),
      ...getColumnSearchProps("email"),
    },
    {
      title: "Phone Number",
      dataIndex: "phone",
      sorter: (a, b) => (a.phone || "").localeCompare(b.phone || ""),
    },
    {
      title: "Gender",
      dataIndex: "gender",
      filters: [
        { text: "Male", value: "MALE" },
        { text: "Female", value: "FEMALE" },
        { text: "Other", value: "OTHER" },
        { text: "Undisclosed", value: "UNDISCLOSED" },
      ],
      onFilter: (value, record) => record.gender === value,
    },
    {
      title: "Kích hoạt",
      dataIndex: "isActive",
      filters: [
        { text: "Active", value: true },
        { text: "Inactive", value: false },
      ],
      onFilter: (value, record) => record.isActive === value,
      render: (active) => (
        <Tag color={active ? "green" : "volcano"}>
          {active ? "Active" : "Inactive"}
        </Tag>
      ),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      render: (date) => new Date(date).toLocaleDateString("vi-VN"),
    },
    {
      title:"Action",
      dataIndex:"action",
      render: (_,record)=>(
        <div className="flex gap-2">
          <button onClick={()=>{
            setCurrentUser({
              userid:record.id,
              fullname: record.fullName,
              email: record.email,
              phone: record.phone,
              gender: record.gender
            })
            reset({
              fullname: record.fullName,
              email: record.email,
              phone: record.phone,
              gender: record.gender,
            }); 
            toggle()
          }}>
            <EditOutlined className="text-xl hover:text-blue-400" />
          </button>
          <button onClick={()=>{
            Modal.confirm({
              title: 'Are you sure you want to delete this customer?',
              content: 'This action cannot be undone.',
              okText: 'Yes',
              cancelText: 'No',
              onOk: ()=>{
                handleDelete(record.id,setCustomers)
                
              }
            })
          }}>
            <DeleteOutlined className="text-xl hover:text-red-400" />
          </button>
        </div>
      )
    }
  ];

  

  return (
    <>
        <Modal
          title="Update Customer"
          open={open}
          onCancel={handleCancel}
          onOk={handleOk(currentUser.userid,setCustomers)}
        >
          <form  className="flex flex-col gap-5 py-5">
            <Controller 
              defaultValue={currentUser.email}
              control={control} 
              name="email"
              render={
                  ({ field })=><InputBase  {...field} errorMessage={errors.email?.message} placeholder="Enter email" prefix={<MailFilled className="size-5" />} />
              }
            />
            <Controller 
              control={control} 
              name="fullname"
              render={
                  ({ field })=><InputBase {...field} errorMessage={errors.fullname?.message} placeholder="Enter fullname" prefix={<MdPerson className="size-5" />} />
              }
            />
            <Controller 
              control={control} 
              name="phone"
              render={
                  ({ field })=><InputBase {...field} errorMessage={errors.phone?.message} placeholder="Enter phone number" prefix={<PhoneOutlined className="size-5" />} />
              }
            />
            <Controller 
              control={control} 
              name="gender"
              render={
                  ({ field })=> (
                    <Select className="h-10" {...field} options={[
                      {value:"MALE", label:"Male"},
                      {value:"FEMALE", label:"Female"},
                      {value:"OTHER", label:"Other"},
                      {value:"UNDISCLOSED", label:"Undisclosed"},
                    ]} />
                  ) 
              }
            />
          </form>

        </Modal>
        <h1 className="text-2xl font-bold mb-4">User management</h1>
        <Table
            expandable={{
                expandedRowRender: record => <p style={{ margin: 0 }}>{record.note}</p>,
            }}
            columns={columns}
            dataSource={customers}
            rowKey="id"
            pagination={{ pageSize: 5 }}
        />
    </>
  );
}

const CustomerManagement = memo(CustomerManagementPage)
export default CustomerManagement;