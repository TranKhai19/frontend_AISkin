import { FloatButton } from "antd"
import { memo } from "react"

const ButtonComponent = ({children,isLoading,...props})=>{
    
    return <button className="text-[16px] font-semibold hover:opacity-60 active:opacity-80 w-full h-[50px] bg-[#00A4F4] text-white rounded-[10px] px-[10px] py-[13px]" {...props}>
        {!isLoading?children: "Loading..."}
    </button>
}

const Button = memo(ButtonComponent)
export {Button}