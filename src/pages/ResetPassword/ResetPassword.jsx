import { memo, useEffect } from "react"
import logo from '../../../public/img/logo.png'
import { Input } from "../../components/Input"
import { AiOutlineMail } from "react-icons/ai";
import { Button } from "../../components/Button";
import { Controller } from "react-hook-form";
import { Link } from "react-router-dom";
import { SCREENS_URL } from "../../constants/screens";
import { useResetPassword } from "./hooks/useResetPassword";
import { MdLockOutline } from "react-icons/md";

const ResetPasswordPage = ()=>{
    const {register,errors,watch,handleSubmitForm,control,isSubmitting} = useResetPassword()
    
    
    return <div className="bg-[#F0F0F0] w-screen h-screen flex justify-center items-center">
        
       <form onSubmit={handleSubmitForm}>
        <div className="px-16 py-16  w-[500px] items-center flex flex-col min-h-[530px] rounded-xl shadow-sm shadow-gray-200 bg-white">
            <img width={230} className="object-cover" src={logo} />
            <h1 className="text-2xl font-bold mt-5">Reset password</h1>
            <p className="mt-5 text-center ">
                Please enter your new password below.
            </p>
            <div className="w-full mt-[30px] flex flex-col gap-5">
                <Controller 
                    control={control} 
                    name="password"
                    render={
                        ({ field })=><Input {...field} type="password" errorMessage={errors.password?.message} placeholder="Enter your password" prefix={<MdLockOutline className="size-5" />} />
                    }
                />
                <Controller 
                    control={control} 
                    name="confirmPassword"
                    render={
                        ({ field })=><Input {...field} type="password" errorMessage={errors.confirmPassword?.message} placeholder="Enter your confirm password" prefix={<MdLockOutline className="size-5" />} />
                    }
                />
            </div>
            <div className="w-full mt-[40px]">
                <Button isLoading={isSubmitting} type="submit">Send</Button>
            </div>
            <Link className="mt-5 text-blue-500 hover:underline" to={SCREENS_URL.LOGIN}>Back to login</Link>
        </div>
       </form>
    </div>
}

const ResetPassword = memo(ResetPasswordPage)
export {ResetPassword}