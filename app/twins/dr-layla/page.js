"use client";
import { useState } from "react";

export default function Layla() {
  const [msgs, setMsgs] = useState([{role:"assistant", content:"أهلاً، أنا د. ليلى AI — أجيب أسئلة عامة عن صحة المرأة. ما سؤالك؟"}]);
  const [input, setInput] = useState("");
  const [paywall, setPaywall] = useState(0); // 0..2 free, then pay

  async function send() {
    if (!input.trim()) return;
    const newMsgs = [...msgs, {role:"user", content: input}];
    setMsgs(newMsgs);
    setInput("");
    const free = newMsgs.filter(m=>m.role==="user").length <= 3;
    if (!free) {
      setMsgs(m => [...m, {role:"assistant", content:"انتهت الرسائل المجانية. للدردشة الخاصة: 19 ريال للجلسة."}]);
      setPaywall(1);
      return;
    }
    const r = await fetch("/api/chat", { method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ twin_id:"saudi-twin-0007", user_id:"web", messages:newMsgs.slice(-6) })
    });
    const j = await r.json();
    setMsgs(m => [...m, {role:"assistant", content:j.reply}]);
  }

  return (
    <main style={{display:"grid", gap:12}}>
      <h1>Dr. Layla AI — Your 24/7 Women’s Health Companion</h1>
      <p>معلومات عامة — ليست بديلاً عن الاستشارة الطبية. عند أي خطر اتصلي بالإسعاف 997.</p>
      <div style={{border:"1px solid #e2e8f0", borderRadius:12, padding:12, minHeight:240}}>
        {msgs.map((m,i)=>(
          <p key={i}><b>{m.role==="user"?"أنت":"د. ليلى"}:</b> {m.content}</p>
        ))}
      </div>
      {paywall? (
        <a href="#" onClick={(e)=>{e.preventDefault(); alert("ادفع لاحقًا: تكامل بوابة الدفع قادم.");}} 
           style={{padding:"10px 16px", background:"#0ea5e9", color:"#fff", borderRadius:10, textDecoration:"none", width:"fit-content"}}>
          ادفع الآن — 19 ريال
        </a>
      ) : (
        <div style={{display:"flex", gap:8}}>
          <input value={input} onChange={e=>setInput(e.target.value)} placeholder="اكتبي سؤالك..." 
            style={{flex:1, padding:"10px", border:"1px solid #cbd5e1", borderRadius:10}} />
          <button onClick={send} style={{padding:"10px 16px", background:"#10b981", color:"#fff", borderRadius:10}}>إرسال</button>
        </div>
      )}
    </main>
  );
}
