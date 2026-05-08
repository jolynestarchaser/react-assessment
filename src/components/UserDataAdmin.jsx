import { useState } from "react";

// ⭐️ 1. รับ Props ชื่อ getData เข้ามาในวงเล็บปีกกา
const UserDataAdmin = ({ getData }) => {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [position, setPosition] = useState("");

  const handleSave = async () => {
    // ตรวจสอบว่ากรอกข้อมูลครบไหม (ทางเลือกเพิ่มเติมเพื่อป้องกันค่าว่าง)
    if (!name || !lastName || !position) {
      alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
      return;
    }

    const payload = { name, lastName, position };

    try {
      const response = await fetch(
        "https://67eca027aa794fb3222e43e2.mockapi.io/members",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (response.ok) {
        // ล้างค่าในช่องกรอกข้อมูลให้กลับมาว่างเปล่า
        setName("");
        setLastName("");
        setPosition("");

        // ⭐️ 2. เรียกใช้ getData() ตรงนี้ เพื่อสั่งให้หน้า Home ดึงข้อมูลใหม่มาอัปเดตตารางทันที
        if (getData) {
          getData();
        }
      } else {
        console.error("Failed to save data");
      }
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  return (
    <div className="p-8 pb-4 w">
      <h1 className="font-bold text-xl mb-4">Create User Here</h1>
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 border border-gray-300 rounded w-64 shadow-sm"
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="p-2 border border-gray-300 rounded w-64 shadow-sm"
        />
        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="p-2 border border-gray-300 rounded w-64 shadow-sm"
        />
        <button
          onClick={handleSave}
          className="bg-[#615EFF] hover:bg-blue-700 text-white px-6 py-2 rounded font-bold transition-colors shadow-sm"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default UserDataAdmin;
