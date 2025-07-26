import React from "react";
import {
    Search,
    Bell,
    Calendar,
    TrendingUp,
    TrendingDown,
    Package,
    FileText,
    Users,
    Settings,
    Filter,
    Eye,
    ArrowUpRight,
    DollarSign,
    ShoppingCart,
    User,
    BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function Dashboard() {
    // Mock data for the dashboard
    const metrics = [
        {
            title: "Total Revenue",
            value: "$5,000",
            change: "-2.5%",
            isPositive: false,
            icon: DollarSign,
            color: "from-blue-500 to-blue-600",
        },
        {
            title: "Total Orders",
            value: "1,234",
            change: "-2.5%",
            isPositive: false,
            icon: ShoppingCart,
            color: "from-green-500 to-green-600",
        },
        {
            title: "Products",
            value: "567",
            change: "+4.5%",
            isPositive: true,
            icon: Package,
            color: "from-purple-500 to-purple-600",
        },
        {
            title: "Active Customers",
            value: "890",
            change: "-2.5%",
            isPositive: false,
            icon: Users,
            color: "from-orange-500 to-orange-600",
        },
    ];

    const recentOrders = [
        {
            productName: "2 Set Of 5 Kg Dumbbells",
            category: "Gym Product",
            customerName: "Pak Jamal",
            date: "23 Mar 2025 02:00",
            orderId: "#765432",
            amount: "$19.22",
            status: "Processing",
            statusColor: "text-blue-600",
        },
        {
            productName: "2 Set Of 5 Kg Dumbbells",
            category: "Gym Product",
            customerName: "Pak Jamal",
            date: "23 Mar 2025 02:00",
            orderId: "#765432",
            amount: "$19.22",
            status: "Delivered",
            statusColor: "text-green-600",
        },
        {
            productName: "2 Set Of 5 Kg Dumbbells",
            category: "Gym Product",
            customerName: "Pak Jamal",
            date: "23 Mar 2025 02:00",
            orderId: "#765432",
            amount: "$19.22",
            status: "Shipped",
            statusColor: "text-blue-600",
        },
        {
            productName: "2 Set Of 5 Kg Dumbbells",
            category: "Gym Product",
            customerName: "Pak Jamal",
            date: "23 Mar 2025 02:00",
            orderId: "#765432",
            amount: "$19.22",
            status: "Out for delivery",
            statusColor: "text-purple-600",
        },
    ];

    const quickActions = [
        {
            title: "Add New Product",
            icon: Package,
            color: "from-blue-500 to-blue-600",
        },
        {
            title: "Generate Report",
            icon: FileText,
            color: "from-green-500 to-green-600",
        },
        {
            title: "Manage Customers",
            icon: Users,
            color: "from-purple-500 to-purple-600",
        },
        {
            title: "Store Settings",
            icon: Settings,
            color: "from-orange-500 to-orange-600",
        },
    ];

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search orders, products, customers"
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
                        />
                    </div>
                    <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-semibold">A</span>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">admin@medco.com</p>
                        </div>
                        <div className="relative">
                            <Bell className="h-5 w-5 text-gray-600" />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                                1
                            </span>
                        </div>
                        <Calendar className="h-5 w-5 text-gray-600" />
                        <span className="text-sm font-medium text-gray-900">2025</span>
                    </div>
                </div>
            </div>

            {/* Welcome Message */}
            <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-1">Welcome back 👋</h2>
                <p className="text-gray-600">It's Tuesday, 27 August 2024</p>
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {metrics.map((metric, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.color}`}>
                                <metric.icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex items-center gap-1">
                                {metric.isPositive ? (
                                    <TrendingUp className="h-4 w-4 text-green-500" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 text-red-500" />
                                )}
                                <span className={`text-sm font-medium ${metric.isPositive ? "text-green-500" : "text-red-500"}`}>
                                    {metric.change}
                                </span>
                            </div>
                        </div>
                        <h3 className="text-gray-600 text-sm font-medium mb-1">{metric.title}</h3>
                        <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                    </div>
                ))}
            </div>

            {/* Sales Overview Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-xl font-semibold text-gray-900">Sales Overview</h3>
                        <p className="text-gray-600">January - June 2025</p>
                    </div>
                    <BarChart3 className="h-6 w-6 text-gray-400" />
                </div>

                {/* Chart */}
                <div className="h-64 flex items-end justify-between gap-2">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, index) => (
                        <div key={month} className="flex flex-col items-center flex-1">
                            <div
                                className={`w-full rounded-t-lg ${index < 6 ? "bg-gradient-to-t from-purple-500 to-purple-600" : "bg-gray-200"}`}
                                style={{ height: index < 6 ? "60%" : "20%" }}
                            ></div>
                            <span className="text-xs text-gray-600 mt-2">{month}</span>
                        </div>
                    ))}
                </div>

                <div className="mt-4 text-center">
                    <span className="text-sm text-gray-500">Monthly sales data for 2025</span>
                </div>
            </div>

            {/* Quick Actions and Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Actions */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="mb-6">
                            <h3 className="text-xl font-semibold text-gray-900">Quick Actions</h3>
                            <p className="text-gray-600 text-sm">Common administrative tasks</p>
                        </div>
                        <div className="space-y-3">
                            {quickActions.map((action, index) => (
                                <Button
                                    key={index}
                                    variant="outline"
                                    className="w-full justify-start p-4 h-auto border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                                >
                                    <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color} mr-3`}>
                                        <action.icon className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{action.title}</span>
                                    <ArrowUpRight className="h-4 w-4 text-gray-400 ml-auto" />
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="p-6 border-b border-gray-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900">Recent Orders</h3>
                                    <p className="text-gray-600 text-sm">Latest customer orders and their status</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search by Order ID, Customers"
                                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                                        />
                                    </div>
                                    <Button variant="outline" className="flex items-center gap-2">
                                        <Filter className="h-4 w-4" />
                                        Filter
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Product Name
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Customer Name
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Date & Time
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {recentOrders.map((order, index) => (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">{order.productName}</div>
                                                    <div className="text-sm text-gray-500">{order.category}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.customerName}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.orderId}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.amount}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`text-sm font-medium ${order.statusColor}`}>{order.status}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <Button variant="ghost" className="text-blue-600 hover:text-blue-800 p-0">
                                                    <Eye className="h-4 w-4 mr-1" />
                                                    View
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
