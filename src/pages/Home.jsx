import { useState } from "react";
import { useEffect } from "react";
import TableDataAdmin from "../components/TableDataAdmin";
import UserDataAdmin from "../components/UserDataAdmin";
import RoleToggleButton from "../components/RoleToggleButton";

function Home() {
  const [members, setMembers] = useState([]);

  // 1. สร้าง State เก็บ "บทบาท" ที่เลือก ค่าเริ่มต้นคือ "user"
  const [currentRole, setCurrentRole] = useState("user");

  // ฟังก์ชันดึงข้อมูล (เหมือนเดิม)
  const getData = async () => {
    try {
      const response = await fetch(
        "https://67eca027aa794fb3222e43e2.mockapi.io/members",
      );
      if (response.ok) {
        const data = await response.json();
        setMembers(data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <div className="flex flex-row justify-center font-bold text-5xl">
        <h1 className="pt-4">
          Generation Thailand <br /> Home - User Section
        </h1>
      </div>
      <div className="flex flex-col  items-center">
        <RoleToggleButton onRoleChange={setCurrentRole} />

        {currentRole === "admin" && <UserDataAdmin getData={getData} />}
      </div>

      <TableDataAdmin
        members={members}
        getData={getData}
        currentRole={currentRole}
      />
    </div>
  );
}

export default Home;
