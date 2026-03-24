// src/pages/Register.jsx
import React, { useState } from 'react';
import { auth, db } from '../../firebaseConfig';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function Register({ switchToLogin }) {
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullName, email, phone, password, confirmPassword } = formData;
    
    // เช็คเบอร์โทรศัพท์ตาม Rules (ต้อง >= 9 ตัว)
    if (phone.length < 9) {
      return setMessage({ type: 'error', text: 'เบอร์โทรศัพท์ต้องมีอย่างน้อย 9 หลัก' });
    }
    if (password !== confirmPassword) {
      return setMessage({ type: 'error', text: 'รหัสผ่านไม่ตรงกัน' });
    }

    try {
      setLoading(true);
      setMessage(null);
      
      // 1. สมัคร User ใน Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // 2. อัปเดตชื่อผู้ใช้
      await updateProfile(userCredential.user, { displayName: fullName });

      // 3. บันทึกข้อมูลลง Firestore (ต้องมีฟิลด์ครบตาม isValidUser ใน Rules)
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        fullName: fullName,
        email: email,
        phoneNumber: phone, // ต้องใช้ชื่อนี้ตาม Rules
        role: 'user',       // ต้องใส่ค่านี้ตาม Rules
        createdAt: new Date().toISOString()
      });

      setMessage({ type: 'success', text: 'ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ' });
      
    } catch (err) {
      console.error("Full Error Object:", err);
      let errorMsg = "เกิดข้อผิดพลาด";
      if (err.code === 'auth/email-already-in-use') errorMsg = "อีเมลนี้ถูกใช้งานไปแล้ว";
      if (err.code === 'auth/weak-password') errorMsg = "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-200">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-2">สร้างบัญชีใหม่</h2>
        <p className="text-center text-slate-500 mb-8 text-sm">BanPleTogether Cooperative System</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ชื่อ - นามสกุล</label>
            <input name="fullName" type="text" required onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">อีเมล</label>
            <input name="email" type="email" required onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">เบอร์โทรศัพท์</label>
            <input name="phone" type="text" required onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">รหัสผ่าน</label>
              <input name="password" type="password" required onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ยืนยันรหัสผ่าน</label>
              <input name="confirmPassword" type="password" required onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          {message && (
            <div className={`p-3 rounded-lg text-sm font-medium ${message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
              {message.text}
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-lg shadow-blue-100">
            {loading ? 'กำลังประมวลผล...' : 'ยืนยันลงทะเบียน'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-slate-500">มีบัญชีแล้ว? </span>
          <button onClick={switchToLogin} className="text-blue-600 font-bold hover:underline">เข้าสู่ระบบ</button>
        </div>
      </div>
    </div>
  );
}