import React from "react";
import { Button } from "../ui/button";

interface UserViewModalProps {
  open: boolean;
  onClose: () => void;
  user: any;
}

const UserViewModal: React.FC<UserViewModalProps> = ({ open, onClose, user }) => {
  if (!open || !user) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg flex flex-col items-center relative">
        <h2 className="text-2xl font-bold mb-4 text-center">User Details</h2>
        <div className="flex flex-col items-center mb-6">
          {user.profilePic ? (
            <img src={user.profilePic} alt={user.name} className="w-24 h-24 object-cover rounded-full shadow border-2 border-blue-100 mb-2" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mb-2 text-3xl text-gray-400">?</div>
          )}
          <div className="text-xl font-semibold text-blue-900">{user.name}</div>
          <div className="text-sm text-gray-500">{user.email}</div>
        </div>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div><span className="text-xs text-gray-500">Phone:</span><br/>{user.phone ? user.phone.code + " " + user.phone.number : "-"}</div>
          <div><span className="text-xs text-gray-500">Role:</span><br/>{user.role || "-"}</div>
          <div><span className="text-xs text-gray-500">Created At:</span><br/>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}</div>
          <div><span className="text-xs text-gray-500">Blocked:</span><br/>{user.isBlocked ? "Yes" : "No"}</div>
          <div><span className="text-xs text-gray-500">Deleted:</span><br/>{user.isDeleted ? "Yes" : "No"}</div>
          <div><span className="text-xs text-gray-500">Email Verified:</span><br/>{user.isEmailVerified ? "Yes" : "No"}</div>
          <div><span className="text-xs text-gray-500">Phone Verified:</span><br/>{user.isPhoneVerified ? "Yes" : "No"}</div>
          <div><span className="text-xs text-gray-500">Verified:</span><br/>{user.isVerified ? "Yes" : "No"}</div>
          <div><span className="text-xs text-gray-500">User ID:</span><br/>{user._id}</div>
        </div>
        <Button variant="secondary" className="w-40 mt-2" onClick={onClose}>Close</Button>
      </div>
    </div>
  );
};

export default UserViewModal; 