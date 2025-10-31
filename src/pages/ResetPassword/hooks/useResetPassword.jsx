import { Modal } from "antd";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { object, string } from "zod"
import { SCREENS_URL } from "../../../constants/screens";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import api from "../../../services/api";

const resetPasswordSchema = object({
  password: string()
    .nonempty("Password is required")
    .min(8, "Password must be at least 8 characters"),
  
  confirmPassword: string()
    .nonempty("Confirm password is required")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export const useResetPassword = ()=>{
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const {register,formState:{errors, isSubmitting},control, handleSubmit,watch,setError} = useForm({
        defaultValues:{
            password: "",
            confirmPassword: ""
        },
        resolver: zodResolver(resetPasswordSchema),
        mode:"onChange"
    })

    const handleSubmitForm = handleSubmit(useCallback(async(data)=>{
        try {
            if(Date.now() > searchParams.get("expire")) {
                Modal.info({
                    title: 'Token Expired',
                    content: 'The reset token has expired. Please request a new password reset.',
                    onOk: () => {
                        navigate(SCREENS_URL.LOGIN, {replace:true})
                    }
                });
                return
            }         
            const res = await api.post("/auth/reset-password", {
                token:searchParams.get("token"),
                newPassword: data.password,
                confirmPassword: data.confirmPassword
            })  
            if(res.status === 200){
                Modal.success({
                    title: 'Password Reset Successful',
                    content: 'Your password has been reset successfully. You can now log in with your new password.',
                    onOk: () => {
                        navigate(SCREENS_URL.LOGIN)
                    }
                }); 
            } 
            else{
                Modal.error({
                    title: 'Error',
                    content: 'An error occurred while resetting your password. Please try again later.',
                });
            }
        } catch (error) {
            console.log(error);
            
            Modal.error({
                title: 'Error',
                content: 'An error occurred while resetting your password. Please try again later.',
            });
        }
    },[]))
    return {register,errors,watch,handleSubmitForm,control,isSubmitting}
}
