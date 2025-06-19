import {
    TruckOutlined,
} from '@ant-design/icons';

const FooterAuthen = () => {
  return(
    <div className="flex bg-gray-50 pt-12 pb-6 h-full justify-center">
      <div className="max-w-[946px] w-full px-6">
        <h3 className="text-center text-xl font-semibold text-gray-600 !mb-8">
            TẠI SAO NÊN BÁN HÀNG TRÊN BEQ
        </h3>

        <div className="flex justify-between w-full max-w-[946px]">
            <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-yellow-600">0%</span>
            </div>
            <p className="text-gray-600 text-sm">Phí đăng ký</p>
            </div>

            <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-red-500 rounded"></div>
            </div>
            <p className="text-gray-600 text-sm">Hỗ trợ bán hàng</p>
            </div>

            <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TruckOutlined className="text-2xl text-green-600" />
            </div>
            <p className="text-gray-600 text-sm">Vận chuyển nhanh</p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default FooterAuthen