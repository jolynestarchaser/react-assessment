import { useState } from "react";

export default function RoleToggleButton({ onRoleChange }) {

  const [activeRole, setActiveRole] = useState("user");

  const handleRoleSelect = (role) => {
    setActiveRole(role); 
    onRoleChange(role); 
  };

  const getButtonStyle = (role) => {
    const baseStyle = "px-6 py-2 rounded font-semibold transition-colors duration-200 border";
    return activeRole === role
      ? `${baseStyle} bg-white text-[#615EFF] border-[#615EFF] shadow-md` // สไตล์เมื่อถูกเลือก
      : `${baseStyle} bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300`; // สไตล์ปกติ
  };

  return (
    <div className="p-8 pb-0">
      <div className="flex gap-2">
        {/* เมื่อกดปุ่ม ส่งค่า "user" */}
        <button 
          onClick={() => handleRoleSelect("user")} 
          className={getButtonStyle("user")}
        >
          User
        </button>
        {/* เมื่อกดปุ่ม ส่งค่า "admin" */}
        <button 
          onClick={() => handleRoleSelect("admin")} 
          className={getButtonStyle("admin")}
        >
          Admin
        </button>
      </div>
    </div>
  );
}