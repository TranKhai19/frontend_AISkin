import { memo, useEffect } from "react"
import logo from '../../../public/img/logo.png'
import { Input } from "../../components/Input"
import { AiOutlineMail } from "react-icons/ai";
import { Button } from "../../components/Button";
import { useForgotPassword } from "./hooks/useForgotPassword";
import { Controller } from "react-hook-form";
import { Link } from "react-router-dom";
import { SCREENS_URL } from "../../constants/screens";

const ForgotPasswordComponent = ()=>{
    const {handleSubmitForm,errors,watch,control,isLoading} = useForgotPassword()
    
    
    return <div className="bg-[#F0F0F0] w-screen h-screen flex justify-center items-center">
        
       <form onSubmit={handleSubmitForm}>
        <div className="px-16 py-16  w-[500px] items-center flex flex-col min-h-[530px] rounded-xl shadow-sm shadow-gray-200 bg-white">
            <img width={230} className="object-cover" src={logo} />
            <h1 className="text-2xl font-bold mt-5">Forgot password</h1>
            <p className="mt-5 text-center ">Don’t worry! You can recover your password through your email.</p>
            <div className="w-full mt-[30px]">
                <Controller 
                    name="email"
                    control={control} 
                    render={
                        ({ field })=><Input {...field} errorMessage={errors.email?.message} placeholder="Enter your email" prefix={<AiOutlineMail className="size-5" />} />
                    }
                />
            </div>
            <div className="w-full mt-[40px]">
                <Button isLoading={isLoading} type="submit">Send</Button>
            </div>
            <Link className="mt-5 text-blue-500 hover:underline" to={SCREENS_URL.LOGIN}>Back to login</Link>
        </div>
       </form>
    </div>
}

const ForgotPassword = memo(ForgotPasswordComponent)
export {ForgotPassword}