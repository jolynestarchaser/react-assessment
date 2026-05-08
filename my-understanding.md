ผมมองภาพจากสไลด์เริ่มปั้น UI กับ Nav -> Body ตามลำดับครับ แล้วค่อยแบ่ง Components แยกตาม Function ที่ควรเป็นและเรียกใช้ได้ง่ายๆ ทำให้โค้ดมันคลีน

พอเริ่มทำงานได้ UI ที่ต้องการแล้วก็เริ่มใส่ฟังชั่น useState/useEffect
แยก Components เป็น userTable, adminTable, Button
ฺีButton จะเป็นตัวควบคุมการแสดงผลของ userTable, adminTable ทำให้ควบคุมและแก้ไขได้

ในส่วนของ userTable จะมีแค่การ Fetchdata ที่เอาไว้ Display เฉยๆ
แต่ในส่วนของ adminTable จะมี method Delete ที่เอาไว้ลบ และ Post ที่เอาไว้สร้าง

ใช้ Router-dom ไว้ลิงก์ Navbar ครับ
