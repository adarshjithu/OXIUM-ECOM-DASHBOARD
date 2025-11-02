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
import { useEffect, useState } from "react";
import toast, { useToaster } from "react-hot-toast";
import { getCustomerByPeriod, getDashboard, getRecentOrders, getSalesByPeriod } from "@/api/dashboard";
import MetricsSkeleton from "@/components/dashboard/MetricsSkeleton";
import moment from "moment";
import { OrderViewModal } from "@/components/modals/orderModal";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { CustomerChart } from "@/components/dashboard/CustomerChart";
import { useNavigate, useSearchParams } from "react-router";
import { useSelector } from "react-redux";
import { MonthlyChart } from "@/components/dashboard/MonthlyChart";

const quickActions = [
    {
        title: "Add New Product",
        icon: Package,
        color: "from-blue-500 to-blue-600",
        link: "/products/add",
    },
    // {
    //     title: "Generate Report",
    //     icon: FileText,
    //     color: "from-green-500 to-green-600",
    // },
    {
        title: "Manage Customers",
        link: "/customers",
        icon: Users,
        color: "from-purple-500 to-purple-600",
    },
    // {
    //     title: "Store Settings",
    //     icon: Settings,
    //     color: "from-orange-500 to-orange-600",
    // },
];

function Dashboard() {
    const [metrics, setMetrics] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [recentOrders, setRecentOrders] = useState<Record<string, any>>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState("");
    const [weeklySales, setWeeklySales] = useState([]);
    const [monthlySales, setMothlySales] = useState([]);
    const [yearlySales, setYearlySales] = useState([]);
    const [weeklyCustomers, setWeeklyCustomers] = useState([]);
    const [mothlyCustomers, setMothlyCustomers] = useState([]);
    const [yearlyCustomers, setYearlyCutomers] = useState([]);
    const admin = useSelector((data: any) => data?.admin?.adminInfo);

    const navigate = useNavigate();
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await getDashboard({});
                const d = res?.data;

                // transform API object into metrics cards
                const newMetrics = [
                    {
                        title: "TOTAL REVENUE",
                        value: `${d?.totalSales ?? 0}`,

                        isPositive: true,
                        icon: DollarSign,
                        color: "from-blue-500 to-blue-600",
                    },
                    {
                        title: "TOTAL ORDERS",
                        value: d?.totalOrders ?? 0,

                        isPositive: true,
                        icon: ShoppingCart,
                        color: "from-green-500 to-green-600",
                    },
                    {
                        title: "PRODUCTS",
                        value: d?.totalProducts ?? 0,

                        isPositive: true,
                        icon: Package,
                        color: "from-purple-500 to-purple-600",
                    },
                    {
                        title: "ACTIVE CUSTOMERS",
                        value: d?.activeCustomers ?? 0,

                        isPositive: true,
                        icon: Users,
                        color: "from-orange-500 to-orange-600",
                    },
                    // {
                    //     title: "Today Sales",
                    //     value: `${d?.todaySales ?? 0}`,

                    //     isPositive: true,
                    //     icon: DollarSign,
                    //     color: "from-pink-500 to-pink-600",
                    // },
                    // {
                    //     title: "Month Sales",
                    //     value: `${d?.monthSales ?? 0}`,

                    //     isPositive: true,
                    //     icon: DollarSign,
                    //     color: "from-teal-500 to-teal-600",
                    // },
                    // {
                    //     title: `Year Sales (${d?.selectedYear ?? new Date().getFullYear()})`,
                    //     value: `${d?.yearSales ?? 0}`,

                    //     isPositive: true,
                    //     icon: DollarSign,
                    //     color: "from-indigo-500 to-indigo-600",
                    // },
                ];
                setMetrics(newMetrics);
                setLoading(false);
            } catch (error) {
                setLoading(false);
                toast.error(error as string);
            }
        };
        fetchData();
    }, []);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getRecentOrders();
                setRecentOrders(res?.data);
            } catch (error) {
                setLoading(false);
                toast.error(error as string);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getSalesByPeriod();
                setWeeklySales(res?.weeklySales);
                setMothlySales(res?.monthlySales);
                setYearlySales(res?.yearlySales);
            } catch (error) {}
        };

        fetchData();
    }, []);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getCustomerByPeriod();
                setWeeklyCustomers(res?.weeklyCustomers);
                setMothlyCustomers(res?.monthlyCustomers);
                setYearlyCutomers(res?.yearlyCustomers);
            } catch (error) {}
        };

        fetchData();
    }, []);

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-semibold">A</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{admin?.email}</p>
                    {/* <div className="relative">
                        <Bell className="h-5 w-5 text-gray-600" />
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                            1
                        </span>
                    </div>
                    <Calendar className="h-5 w-5 text-gray-600" /> */}
                    <span className="text-sm font-medium text-gray-900">2025</span>
                </div>
            </div>

            {/* Welcome Message */}
            <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-1">Welcome back 👋</h2>
                <p className="text-gray-600">
                    {`It's ${new Date().toLocaleDateString("en-US", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                    })}`}
                </p>
            </div>

            {/* Metrics Cards */}
            {loading ? (
                <MetricsSkeleton />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {metrics.map((metric, index) => (
                        <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-xl bg-gradient-to-r ${metric.color}`}>
                                    <metric.icon className="h-6 w-6 text-white" />
                                </div>
                                <div className="flex items-center gap-1">
                                    {/* {metric.isPositive ? (
                                    <TrendingUp className="h-4 w-4 text-green-500" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 text-red-500" />
                                )} */}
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
            )}

            {/* Quick Actions + Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Actions */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick Actions</h3>
                        <div className="space-y-3">
                            {quickActions.map((action, index) => (
                                <Button
                                    key={index}
                                    variant="outline"
                                    onClick={() => navigate(`${action?.link}`)}
                                    className="w-full justify-start cursor-pointer p-4 h-auto border-gray-200 hover:border-gray-300 hover:bg-gray-50"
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
                                    {/* <div className="relative">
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
                                    </Button> */}
                                </div>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Id</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Date & Time
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Payment Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Order Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Delivery Method
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {recentOrders.map((order: any, index: number) => (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">{order?.orderNumber}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {moment(order.createdAt).format("DD MMM YYYY")}
                                                <div className="text-xs text-gray-500">{moment(order.createdAt).format("hh:mm A")}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order?.userId?.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order?.items?.length}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order?.totalAmount}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {order?.paymentDetails?.paymentStatus}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order?.orderStatus}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {new Date(order?.createdAt).toDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {order?.paymentDetails?.paymentMethod}
                                            </td>

                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <Button
                                                    onClick={() => {
                                                        setSelectedOrderId(order?._id);
                                                        setIsModalOpen(true);
                                                    }}
                                                    variant="ghost"
                                                    className="text-blue-600 hover:text-blue-800 p-0"
                                                >
                                                    <Eye className="h-4 w-4 mr-1" />
                                                    View
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {isModalOpen && <OrderViewModal orderId={selectedOrderId} setIsModalOpen={setIsModalOpen} />}
                        </div>
                    </div>
                </div>
            </div>

            <h1 className="text-4xl font-bold mt-5">Sales</h1>
             <MonthlyChart type="month" data={monthlySales}/>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 mt-12">
                <SalesChart data={weeklySales} type="week" />
                <SalesChart data={monthlySales} type="month" />
                <SalesChart data={yearlySales} type="year" />
            </div>
            <h1 className="text-4xl font-bold mt-5">Customers</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 mt-12">
                <CustomerChart data={weeklyCustomers} type="week" />
                <CustomerChart data={mothlyCustomers} type="month" />
                <CustomerChart data={yearlyCustomers} type="year" />
            </div>
        </div>
    );
}

export default Dashboard;
