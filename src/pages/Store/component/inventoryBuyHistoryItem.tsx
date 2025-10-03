const tempData = [
    {
        id: 1,
        paymentId: "#654321",
        image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
        botName: "ScalperPro EA",
        customerEmail: "ABC@gmail.com",
        platform: "MetaTrader 4",
        amount: "$299",
        originalAmount: "$399",
        date: "Dec 15, 2024, 05:30 PM",
        status: "completed",
        paymentMethod: "PayPal"
    },
    {
        id: 2,
        paymentId: "#123456",
        image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
        botName: "TrendMaster EA",
        customerEmail: "dec@mda",
        platform: "cTrader",
        amount: "$199",
        originalAmount: "$249",
        date: "Nov 20, 2024, 03:15 PM",
        status: "completed",
        paymentMethod: "Credit Card"
    },
]

const InventoryBuyHistory = () => {
    return (
        <div className="space-y-4">
            <table className="min-w-full divide-y divide-gray-200 bg-white rounded-lg shadow-md">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Method</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {tempData.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap flex items-center gap-3">
                                <img src={item.image} alt={item.botName} className="w-10 h-10 object-cover rounded" />
                                <div className="flex flex-col">
                                    <span className="text-sm text-gray-700">{item.botName}</span>
                                    <p className="!mb-0 !text-xs text-gray-400 ">{item.paymentId}</p>
                                </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.platform}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{item.amount} {item.originalAmount && <span className="text-gray-500 line-through text-sm font-normal ml-2">{item.originalAmount}</span>}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                {item.status === 'completed' ? (
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Completed</span>
                                ) : item.status === 'pending' ? (
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Pending</span>
                                ) : (
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Failed</span>
                                )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.paymentMethod}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};

export default InventoryBuyHistory;