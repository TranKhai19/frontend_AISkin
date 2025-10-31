import { memo, useId } from "react"
import { IoIosInformationCircleOutline } from "react-icons/io";

const InputComponent = ({prefix,width,label,errorMessage,value,...props})=>{
    const idIp = useId()

    return <div className="w-full" >
        {label && <label htmlFor={idIp}>{label}</label>}
       <div className="px-4 py-[14px] h-[50px] flex border border-[#9B9B9B] rounded-[10px] overflow-hidden items-center gap-2"> 
            {prefix}
            <input value={value}  {...props}  className="outline-none w-full text-[16px]" id={idIp} />
        </div>
       {errorMessage &&  <p className="flex mt-1 justify-start gap-2 items-center">
            <IoIosInformationCircleOutline  className="size-5 text-red-500" />
            <p className="text-[16] text-red-500">{errorMessage}</p>
        </p>}
    </div>
}

const Input = memo(InputComponent)

export {Input}