import { useForm } from "react-hook-form";
import z, { email, object, string } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import api from "../../../services/api";
import {  Modal } from 'antd';
import { useNavigate } from "react-router-dom";
import { SCREENS_URL } from "../../../constants/screens";

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required") 
    .email("Email is invalid"),
});

const useForgotPassword = ()=>{
    const [isLoading,setIsLoading] = useState(false)
    const navigate = useNavigate();
    const {register,formState:{errors, isSubmitting},control, handleSubmit,watch,setError} = useForm({
        defaultValues:{
            email:""
        },
        resolver: zodResolver(forgotPasswordSchema),
        mode:"onChange"
    })

    const handleSubmitForm = handleSubmit(useCallback(async(data)=>{
        try {
            setIsLoading(true)

            const res = await api.post("/auth/forgot-password",{
                email:data.email
            })
            if(res.status === 200){
                Modal.success({
                    title: 'Email sent successfully',
                    content: 'Please check your email to reset your password.',
                    onOk: () => {
                        navigate(SCREENS_URL.LOGIN)
                    }
                });
            }
        } catch (error) {
            setError("email",{message:"An error occurred while sending the email."})
        }
        finally{
            setIsLoading(false)
        }
    },[]))

    return {register,errors,watch,handleSubmitForm,control,isLoading}
}

export {useForgotPassword}