import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCustomerService } from "@/store/useCustomers";
import { ArrowDownWideNarrow, ChevronLeft, ChevronRight, Settings2, MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Switch } from "@/components/ui/switch";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import UserViewModal from "@/components/common/UserViewModal";

export default function Customers() {
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [search, setSearch] = useState("");
    const [filterName, setFilterName] = useState("");
    const [filterEmail, setFilterEmail] = useState("");
    const [filterPhone, setFilterPhone] = useState("");
    const [filterRole, setFilterRole] = useState("");
    const [filterBlocked, setFilterBlocked] = useState("");
    const [filterDeleted, setFilterDeleted] = useState("");
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");
    const { useGetCustomers,useUserDelete,useUserBlock } = useCustomerService();
    const deleteUserMutation = useUserDelete();
    const userBlockMutation =  useUserBlock()
    
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleteUserId, setDeleteUserId] = useState<string | null>(null);

    const [blockModalOpen, setBlockModalOpen] = useState(false);
    const [blockUserId, setBlockUserId] = useState<string | null>(null);
    const [blockUserStatus, setBlockUserStatus] = useState<boolean>(false);

    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [viewUser, setViewUser] = useState<any>(null);

    const { data, isLoading, isError } = useGetCustomers({
        page,
        limit,
        sortOrder,
        sortBy,
        search,
        name: filterName,
        email: filterEmail,
        phone: filterPhone,
        role: filterRole,
        isBlocked: filterBlocked,
        isDeleted: filterDeleted,
    });

   
    const navigate = useNavigate();
    const customers = data?.data || [];
    const totalCount = data?.total || 0;
    const totalPages = data?.totalPages || 1;
    return (
        <div className="w-full">
            {/* Filter & Sort Bar */}
            <div className="bg-white rounded-xl shadow p-4 mb-6 flex flex-wrap gap-3 items-center">
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Search</span>
                    <Input className="w-48" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Name</span>
                    <Input className="w-36" placeholder="Name" value={filterName} onChange={e => setFilterName(e.target.value)} />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Email</span>
                    <Input className="w-36" placeholder="Email" value={filterEmail} onChange={e => setFilterEmail(e.target.value)} />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Phone</span>
                    <Input className="w-32" placeholder="Phone" value={filterPhone} onChange={e => setFilterPhone(e.target.value)} />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Role</span>
                    <select className="input w-32 rounded border-gray-300 text-gray-700 px-2 py-2" value={filterRole} onChange={e => setFilterRole(e.target.value)}>
                        <option value="">All Roles</option>
                        <option value="customer">Customer</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Blocked</span>
                    <select className="input w-32 rounded border-gray-300 text-gray-700 px-2 py-2" value={filterBlocked} onChange={e => setFilterBlocked(e.target.value)}>
                        <option value="">All</option>
                        <option value="true">Blocked</option>
                        <option value="false">Not Blocked</option>
                    </select>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Deleted</span>
                    <select className="input w-32 rounded border-gray-300 text-gray-700 px-2 py-2" value={filterDeleted} onChange={e => setFilterDeleted(e.target.value)}>
                        <option value="">All</option>
                        <option value="true">Deleted</option>
                        <option value="false">Not Deleted</option>
                    </select>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 mb-1">Sort By</span>
                    <select className="input w-40 rounded border-gray-300 text-gray-700 px-2 py-2" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                        <option value="createdAt">Sort by Created</option>
                        <option value="name">Sort by Name</option>
                        <option value="email">Sort by Email</option>
                        <option value="phone">Sort by Phone</option>
                        <option value="isBlocked">Sort by Blocked</option>
                        <option value="isDeleted">Sort by Deleted</option>
                        <option value="role">Sort by Role</option>
                    </select>
                </div>
                <div className="flex flex-col justify-end">
                    <span className="text-xs text-gray-500 mb-1">Order</span>
                    <Button variant="outline" className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-blue-50" onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>{sortOrder === "asc" ? "Asc" : "Desc"}</Button>
                </div>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gradient-to-r from-blue-50 to-blue-100">
                            <TableHead className="border-r font-bold text-gray-700">Name</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Email</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Phone</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Created At</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Blocked</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Email Verified</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Phone Verified</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Verified</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Role</TableHead>
                            <TableHead className="border-r font-bold text-gray-700">Image</TableHead>
                            <TableHead className="font-bold text-gray-700">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={11} className="text-center py-8">
                                    Loading...
                                </TableCell>
                            </TableRow>
                        ) : isError ? (
                            <TableRow>
                                <TableCell colSpan={11} className="text-center py-8 text-red-500">
                                    Failed to load data
                                </TableCell>
                            </TableRow>
                        ) : customers.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={11} className="text-center py-8">
                                    No results.
                                </TableCell>
                            </TableRow>
                        ) : (
                            customers.map((i: any, idx: number) => (
                                <TableRow key={i?._id} className={`transition-all ${idx % 2 === 0 ? 'bg-white' : 'bg-blue-50/40'} hover:scale-[1.01] hover:shadow-md`}>
                                    <TableCell className="border-r text-base font-semibold text-blue-900 py-4">{i.name}</TableCell>
                                    <TableCell className="border-r text-base py-4">{i.email ? i.email : "-"}</TableCell>
                                    <TableCell className="border-r text-base py-4">{i.phone ? i.phone?.code + " " + i.phone?.number : "-"}</TableCell>
                                    <TableCell className="border-r text-sm text-gray-700 py-4">{i.createdAt ? new Date(i.createdAt).toLocaleDateString() : "-"}</TableCell>
                                    <TableCell className="border-r py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${i.isBlocked ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{i.isBlocked ? 'Blocked' : 'Active'}</span>
                                    </TableCell>
                                    <TableCell className="border-r py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${i.isEmailVerified ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>{i.isEmailVerified ? 'Yes' : 'No'}</span></TableCell>
                                    <TableCell className="border-r py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${i.isPhoneVerified ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>{i.isPhoneVerified ? 'Yes' : 'No'}</span></TableCell>
                                    <TableCell className="border-r py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${i.isVerified ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>{i.isVerified ? 'Yes' : 'No'}</span></TableCell>
                                    <TableCell className="border-r text-base font-medium py-4">{i.role || "-"}</TableCell>
                                    <TableCell className="border-r py-4">
                                        {i.profilePic ? (
                                            <img src={i.profilePic} alt={i.name} className="w-14 h-14 object-cover rounded-full shadow border-2 border-blue-100" />
                                        ) : (
                                            <span className="text-gray-400">-</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-9 w-9 p-0 rounded-full hover:bg-blue-100 transition-all shadow-sm">
                                                    <MoreHorizontal className="h-5 w-5" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" className="rounded-xl shadow-lg">
                                                <DropdownMenuItem className="hover:bg-blue-50 transition-all" onClick={() => { setViewUser(i); setViewModalOpen(true); }}>View</DropdownMenuItem>
                                                <DropdownMenuItem className="hover:bg-blue-50 transition-all">Edit</DropdownMenuItem>
                                                <DropdownMenuItem className="hover:bg-blue-50 transition-all text-yellow-600" onClick={() => { setBlockUserId(i._id); setBlockUserStatus(i.isBlocked); setBlockModalOpen(true); }}>{i.isBlocked ? 'Unblock' : 'Block'}</DropdownMenuItem>
                                                <DropdownMenuItem className="hover:bg-blue-50 transition-all text-red-600" onClick={() => { setDeleteUserId(i._id); setDeleteModalOpen(true); }}>Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="space-x-2">
                    <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                        <ChevronLeft />
                    </Button>
                    <span className="text-xs px-2">
                        Page {page} of {totalPages}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                        <ChevronRight />
                    </Button>
                </div>
            </div>
            {/* Block Confirmation Modal */}
            {blockModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md flex flex-col items-center">
                        <h2 className="text-xl font-bold mb-4 text-center">Confirm {blockUserStatus ? 'Unblock' : 'Block'} User</h2>
                        <p className="mb-6 text-gray-700 text-center">Are you sure you want to {blockUserStatus ? 'unblock' : 'block'} this user?</p>
                        <div className="flex gap-4">
                            <Button variant="outline" onClick={() => setBlockModalOpen(false)}>Cancel</Button>
                            <Button variant="destructive" onClick={() => { if(blockUserId) userBlockMutation.mutate(blockUserId); setBlockModalOpen(false); setBlockUserId(null); }}>Confirm</Button>
                        </div>
                    </div>
                </div>
            )}
            {/* Delete Confirmation Modal */}
            {deleteModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md flex flex-col items-center">
                        <h2 className="text-xl font-bold mb-4 text-center">Confirm Deletion</h2>
                        <p className="mb-6 text-gray-700 text-center">Are you sure you want to delete this user?</p>
                        <div className="flex gap-4">
                            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
                            <Button variant="destructive" onClick={() => { if(deleteUserId) deleteUserMutation.mutate(deleteUserId); setDeleteModalOpen(false); setDeleteUserId(null); }}>Delete</Button>
                        </div>
                    </div>
                </div>
            )}
            {viewModalOpen && (
                <UserViewModal open={viewModalOpen} onClose={() => setViewModalOpen(false)} user={viewUser} />
            )}
        </div>
    );
}
