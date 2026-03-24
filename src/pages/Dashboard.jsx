// ส่วนหนึ่งของ Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { auth, db } from '../../firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

export default function Dashboard() {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (auth.currentUser) {
        const docSnap = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      }
    };
    fetchUserData();
  }, []);

  // ตรวจสอบว่าเป็น Admin หรือไม่
  const isAdmin = userData?.role === 'admin';

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white p-4 shadow-md flex justify-between items-center px-8">
        <h1 className="font-bold text-xl text-blue-600">BanPleTogether</h1>
        <div className="flex items-center gap-4">
          {/* แสดง Tag พิเศษถ้าเป็น Admin */}
          {isAdmin && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
              ADMIN MODE
            </span>
          )}
          <button onClick={() => auth.signOut()} className="text-slate-600 hover:text-red-600 font-medium">
            ออกจากระบบ
          </button>
        </div>
      </nav>

      <main className="p-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* เมนูที่ทุกคนเห็นได้ */}
          <MenuCard title="ดูสินค้า" icon="📦" link="/products" />
          
          {/* เมนูที่แสดงเฉพาะ Admin เท่านั้น */}
          {isAdmin && (
            <>
              <MenuCard 
                title="จัดการสต็อกสินค้า" 
                icon="⚙️" 
                description="Admin เท่านั้น: เพิ่ม/ลบ สินค้า" 
                color="bg-orange-100"
              />
              <MenuCard 
                title="ระบบบัญชีการเงิน" 
                icon="📊" 
                description="Admin เท่านั้น: ดูรายรับ-รายจ่าย" 
                color="bg-green-100"
              />
              <MenuCard 
                title="จัดการสมาชิก" 
                icon="🛠️" 
                description="Admin เท่านั้น: แก้ไขข้อมูลสมาชิก" 
                color="bg-purple-100"
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function MenuCard({ title, icon, description, color = "bg-white" }) {
  return (
    <div className={`${color} p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition cursor-pointer`}>
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      <p className="text-sm text-slate-500 mt-1">{description}</p>
    </div>
  );
}