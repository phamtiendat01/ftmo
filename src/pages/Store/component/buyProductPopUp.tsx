import { useState } from "react";
import { StoreProductCardtype } from "../type"

const BuyProductPopUp = (product: StoreProductCardtype) => {

    const [steps, setSteps] = useState('viewInfo'); // viewInfo, payment, success , error 
    const [email, setEmail] = useState('');
    async function handlePayment() {
        // Handle payment logic here
        setSteps('payment');
        // Simulate payment processing
        setTimeout(() => {
            const isSuccess = Math.random() > 0.5; // Randomly simulate success or failure
            if (isSuccess) {
                setSteps('success');
            } else {
                setSteps('error');
            }
        }, 3000);
    }
    if (steps === 'viewInfo') {
        return (
            <div className="bg-white w-full">
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <img src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg" alt="ScalperPro EA" className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                            <h4 className="font-semibold">
                                {product.name}
                            </h4>
                            <p className="text-sm text-gray-600">
                                {product.category}
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600">Giá:</span>
                        <span className="text-xl font-bold">
                            {product.finalPrice}
                        </span>
                    </div>
                </div>
                <div className="space-y-4 mb-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email PayPal</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="your-email@example.com"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div className="flex items-start gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-alert-circle h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" x2="12" y1="8" y2="12"></line>
                            <line x1="12" x2="12.01" y1="16" y2="16"></line>
                        </svg>
                        <p className="text-xs text-gray-600">
                            Sau khi thanh toán, bạn sẽ được chuyển hướng đến trang download. Link download cũng sẽ được gửi vào email của bạn.
                        </p>
                    </div>
                </div>
                <button
                    onClick={handlePayment}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 !rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-300 font-semibold"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card h-5 w-5">
                        <rect width="20" height="14" x="2" y="5" rx="2"></rect>
                        <line x1="2" x2="22" y1="10" y2="10"></line>
                    </svg>
                    Thanh toán $299
                </button>
                <div className="text-xs text-gray-500 mt-3 text-center">
                    🔒 Bảo mật với PayPal SSL. Hoàn tiền trong 30 ngày nếu không hài lòng.
                </div>
            </div>
        )
    }
    if (steps === 'payment') {
        return (
            <div className="bg-white w-full p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl w-full text-center font-bold text-gray-900">Đang xử lý thanh toán...</h3>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-loader h-12 w-12 text-blue-600 animate-spin">
                        <line x1="12" x2="12" y1="2" y2="6"></line>
                        <line x1="12" x2="12" y1="18" y2="22"></line>
                        <line x1="4.93" x2="7.76" y1="4.93" y2="7.76"></line>
                        <line x1="16.24" x2="19.07" y1="16.24" y2="19.07"></line>
                        <line x1="2" x2="6" y1="12" y2="12"></line>
                        <line x1="18" x2="22" y1="12" y2="12"></line>
                        <line x1="4.93" x2="7.76" y1="19.07" y2="16.24"></line>
                        <line x1="16.24" x2="19.07" y1="7.76" y2="4.93"></line>
                    </svg>
                    <p className="text-gray-600 text-center">Vui lòng chờ trong giây lát. Bạn sẽ được chuyển hướng đến PayPal để hoàn tất thanh toán.</p>
                </div>
            </div>
        )
    }
    else if (steps === 'error') {
        return (
            <div className="bg-white w-full p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl w-full text-center font-bold text-gray-900">Thanh toán thất bại</h3>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-alert-circle h-12 w-12 text-red-600">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" x2="12" y1="8" y2="12"></line>
                        <line x1="12" x2="12.01" y1="16" y2="16"></line>
                    </svg>
                    <p className="text-gray-600 text-center">Đã có lỗi xảy ra trong quá trình thanh toán. Vui lòng thử lại hoặc liên hệ hỗ trợ.</p>
                    <button
                        onClick={() => setSteps('viewInfo')}
                        className="mt-4 bg-blue-600 text-white px-4 py-2 !rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                        Thử lại
                    </button>
                </div>
            </div>
        )
    }
    else if (steps === 'success') {
        return (
            <div className="bg-white w-full p-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl w-full text-center font-bold text-gray-900">Thanh toán thành công!</h3>
                </div>
                <div className="flex flex-col items-center gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle h-12 w-12 text-green-600">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M9 12l2 2l4 -4"></path>
                    </svg>
                    <p className="text-gray-600 text-center">Cảm ơn bạn đã mua {product.name}! Link download và hướng dẫn đã được gửi vào email của bạn.</p>
                    <button
                        onClick={() => window.location.href = '/downloads'}
                        className="mt-4 bg-blue-600 text-white px-4 py-2 !rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                        Đi đến trang tải về
                    </button>
                </div>
            </div>
        )
    }
    return null;
}

export default BuyProductPopUp