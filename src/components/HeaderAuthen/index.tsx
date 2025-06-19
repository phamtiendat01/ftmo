import { Link } from "react-router-dom"
import {
  ShoppingOutlined,
} from '@ant-design/icons';

interface HeaderAuthenProp {
  title: string
}

const HeaderAuthen = ({ title }: HeaderAuthenProp) => {
  return(
    <div className="flex justify-center border-b border-gray-200">
      <div className="flex justify-between items-center w-full max-w-[1440px] px-6 py-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
            <ShoppingOutlined className="text-white text-lg" />
          </div>
          <span className="text-orange-500 font-semibold text-xl">BEQ</span>
          <span className="text-gray-600 font-medium text-xl">{title}</span>
        </div>
        <Link to="#" className="text-orange-500 hover:text-orange-600">
          Bạn cần giúp đỡ?
        </Link>
      </div>
    </div>
  )
}

export default HeaderAuthen