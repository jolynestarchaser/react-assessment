const TableDataAdmin = ({ members, getData, currentRole }) => {
  // ตรวจสอบว่าตอนนี้เป็นบทบาท Admin หรือไม่
  const isAdmin = currentRole === "admin";

  const handleDelete = async (id) => {
    // ดักฟัง: ถ้าไม่ใช่ Admin ไม่ควรจะมาถึงฟังก์ชันนี้ได้ แต่ใส่กันไว้เผื่อ
    if (!isAdmin) return;

    try {
      const response = await fetch(
        `https://67eca027aa794fb3222e43e2.mockapi.io/members/${id}`,
        {
          method: "DELETE",
        },
      );
      if (response.ok) {
        getData(); // อัปเดตตาราง
      }
    } catch (error) {
      console.error("Error deleting data:", error);
    }
  };

  return (
    <div className="p-8 pt-4">
      <table className="w-full bg-white border-collapse border border-gray-300 shadow-sm text-center">
        <thead>
          <tr className="bg-gray-100 text-gray-700 font-bold">
            <th className="border border-gray-300 p-3">Name</th>
            <th className="border border-gray-300 p-3">Last Name</th>
            <th className="border border-gray-300 p-3">Position</th>

            {isAdmin && <th className="border border-gray-300 p-3">Action</th>}
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id} className="hover:bg-gray-50 transition-colors">
              <td className="border border-gray-300 p-3">{member.name}</td>
              <td className="border border-gray-300 p-3">{member.lastName}</td>
              <td className="border border-gray-300 p-3">{member.position}</td>


              {isAdmin && (
                <td
                  className="border border-gray-300 p-3 text-red-600 font-bold cursor-pointer hover:text-red-800"
                  onClick={() => handleDelete(member.id)}
                >
                  Delete
                </td>
              )}
            </tr>
          ))}

          {members.length === 0 && (
            <tr>
              <td
                colSpan={isAdmin ? 5 : 4}
                className="border border-gray-300 p-6 text-gray-500"
              >
                ไม่มีข้อมูล หรือ กำลังโหลด...
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TableDataAdmin;
