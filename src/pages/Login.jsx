import React, { useState } from 'react';
import { auth, db } from '../../firebaseconfig';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function Login({ switchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setMessage({ type: 'error', text: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' });
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <h2 className="text-4xl font-extrabold text-blue-600">ยินดีต้อนรับ</h2>
        <p className="mt-2 text-slate-500">ลงชื่อเข้าใช้งานเพื่อจัดการข้อมูลของคุณ</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-8 shadow-2xl rounded-3xl border border-slate-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-slate-700">อีเมล</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200" 
                placeholder="you@example.com" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">รหัสผ่าน</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200" 
                placeholder="••••••••" />
            </div>

            {message && (
              <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm border border-red-100">
                {message.text}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-4 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition duration-300 transform active:scale-95 disabled:opacity-50">
              {loading ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบ'}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-sm text-slate-600">ยังไม่มีบัญชี? <button onClick={switchToRegister} className="text-blue-600 font-bold hover:text-blue-800">สร้างบัญชีใหม่</button></p>
          </div>
        </div>
      </div>
    </div>
  );
}