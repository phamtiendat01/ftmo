import { Modal } from "antd";
import { useState } from "react";

const tempData = [
    {
        id: 1,
        image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
        botName: "ScalperPro EA",
        customerEmail: "abc@mail.com",
        platform: "MetaTrader 4",
        amount: "$299",
        originalAmount: "$399",
        date: "Dec 15, 2024, 05:30 PM",
        status: "active",
        downloadsUsed: "2/5"
    },
    {
        id: 2,
        image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
        botName: "TrendMaster EA",
        customerEmail: "dec@mda",
        platform: "cTrader",
        amount: "$199",
        originalAmount: "$249",
        date: "Nov 20, 2024, 03:15 PM",
        status: "active",
        downloadsUsed: "1/3"
    },
    {
        id: 3,
        image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
        botName: "ForexGenius Bot",
        customerEmail: "xyz@xyz",
        platform: "MetaTrader 5",
        amount: "$349",
        originalAmount: "$399",
        date: "Oct 05, 2024, 11:00 AM",
        status: "maintenance",
        downloadsUsed: "0/4"
    },
    {
        id: 4,
        image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
        botName: "AutoTrader Pro",
        customerEmail: "dmsm@mdmdm",
        platform: "MetaTrader 4",
        amount: "$149",
        originalAmount: "$199",
        date: "Sep 12, 2024, 09:45 AM",
        status: "Broken",
        downloadsUsed: "3/5"
    }
]

const StoreInventoryItem = () => {
    const [nameFillter, setNameFilter] = useState('');
    const [platformFilter, setPlatformFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    return (
        <div className="bg-white rounded-[3px] shadow-md overflow-hidden">
            <div className="flex justify-between items-center py-4 border-b border-gray-200">
                <div className="flex items-center gap-4 w-1/3">
                    <input
                        type="text"
                        placeholder="Filter by bot name or platform..."
                        className="border rounded px-3 py-2 w-full !text-sm text-gray-700"
                        value={nameFillter}
                        onChange={e => setNameFilter(e.target.value)}
                    />
                </div>
                <div className="flex gap-4 items-center">
                    <select
                        className="border rounded px-3 py-2 !text-sm text-gray-700"
                        value={platformFilter}
                        onChange={e => setPlatformFilter(e.target.value)}
                    >
                        <option value="">All Platforms</option>
                        <option value="MetaTrader 4">MetaTrader 4</option>
                        <option value="MetaTrader 5">MetaTrader 5</option>
                        <option value="cTrader">cTrader</option>
                    </select>
                    <select
                        className="border rounded px-3 py-2 !text-sm text-gray-700"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="Broken">Broken</option>
                    </select>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full divide-y divide-gray-200 overflow-x-auto">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {tempData
                            .filter(item => {
                                return (
                                    (nameFillter === '' || item.botName.toLowerCase().includes(nameFillter.toLowerCase()) || item.platform.toLowerCase().includes(nameFillter.toLowerCase())) &&
                                    (platformFilter === '' || item.platform === platformFilter) &&
                                    (statusFilter === '' || item.status.toLowerCase() === statusFilter.toLowerCase())
                                );
                            })
                            .map(item => (
                                <tr key={item.id} className="hover:bg-gray-50" onClick={() => window.location.href = `/profile/inventory/${item.id}`}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <img src={item.image} alt={item.botName} className="h-10 w-10 rounded-lg object-cover" />
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{item.botName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                                            <span className="mr-1">💹</span>{item.platform}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{item.amount}</div>
                                        <div className="text-xs text-gray-500 line-through">{item.originalAmount}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {
                                            item.status === 'active' ? (
                                                <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle h-4 w-4 text-green-500"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg>
                                                    <span className="ml-1 capitalize">{item.status}</span>
                                                </div>
                                            ) : item.status === 'maintenance' ? (
                                                <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock h-4 w-4 text-yellow-500"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                                    <span className="ml-1 capitalize">{item.status}</span>
                                                </div>
                                            ) : (
                                                <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x-circle h-4 w-4 text-red-500"><circle cx="12" cy="12" r="10"></circle><line x1="15" x2="9" y1="9" y2="15"></line><line x1="9" x2="15" y1="9" y2="15"></line></svg>
                                                    <span className="ml-1 capitalize">{item.status}</span>
                                                </div>
                                            )
                                        }
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => window.location.href = `/profile/inventory/${item.id}`}
                                                className="text-blue-600 hover:text-blue-900 p-1 rounded" title="View Details">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye h-4 w-4"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                            </button>
                                            <button className="text-green-600 hover:text-green-900 p-1 rounded" title="Download Files">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download h-4 w-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StoreInventoryItem;