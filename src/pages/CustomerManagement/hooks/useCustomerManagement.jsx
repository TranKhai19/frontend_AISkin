import { useState } from "react";
import { useCustomerManagementForm } from "./useForm";
import api from "../../../services/api";
import { Modal } from "antd";

export const useCustomerManagement = ()=>{
    const [open,setIsOpen] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isSubmitted },
        control,
        reset
    } = useCustomerManagementForm()

    const toggle = ()=> setIsOpen(prev=>!prev)

    const handleCancel = ()=>{
        reset()
        setIsOpen(false)
    }

    const handleDelete = async(userId,setCustomers)=>{
            try {
                const res = await api.delete("/users/delete-customer/" + userId)
                if(res.status === 200){
                    Modal.success({
                        title: 'Success',
                        content: 'Customer deleted successfully.',
                    });
                    setCustomers(prev=> prev.filter(item=> item.id !== userId))
                }
            } catch (error) {
                Modal.error({
                    title: 'Error',
                    content: 'An error occurred while deleting the customer. Please try again later.',
                })
            }
    }

    const handleOk =(userId,setCustomers)=> handleSubmit(async(data)=>{
        try {
            const res = await api.post("/users/edit-customer/" + userId,{
                fullName: data.fullname,
                email: data.email,
                phone: data.phone,
                gender: data.gender,
            })
            if(res.status === 200){
                Modal.success({
                    title: 'Success',
                    content: 'Customer information updated successfully.',
                    onOk: () => {
                        handleCancel()
                    }
                });
                setCustomers(prev=>{
                    return prev.map(item=>{
                        if(item.id === userId){
                            const resData = res.data
                            return {
                                ...item,
                                fullName: resData?.profile?.fullName || item.fullName,
                                email: resData?.user?.email || item.email,
                                phone: resData?.user?.phone || item.phone,
                                gender: resData?.profile?.gender || item.gender
                            }
                        }
                        return item
                    })})
                                
            }
        } catch (error) {
            
            Modal.error({
                title: 'Error',
                content: 'An error occurred while updating customer information. Please try again later.',
            })
        }
    })

    return {
        register,
        open,
        handleCancel,
        errors,
        isSubmitting,
        isSubmitted,
        control,
        handleOk,
        toggle,
        reset,
        handleDelete
    }
}