import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import {boolean, object, string} from 'zod'

export const schema = ()=> object({
    fullname:string().nonempty("Full name is required"),
    email:string().nonempty("Email is required").email("Invalid email address"),
    phone:string().nonempty("Phone number is required").min(10,"Phone number must be at least 10 digits").regex(/^[0-9]+$/,"Phone number must contain only digits"),
    gender:string().nonempty("Gender is required"),
})


export const useCustomerManagementForm = ()=>{
    return useForm({
        defaultValues:{
            fullname: "",
            email: "",
            phone: "",
            gender: "MALE"
        },
        mode: "onChange",
        resolver:zodResolver(schema())
    })
}

