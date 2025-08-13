"use client";
import { useState } from "react";

export default function Apply() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const r = await fetch("/api/create-twin", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload) });
    if (r.ok) setSent(true);
    setLoading(false);
  }
  if (sent) return <div><h1>تم استلام طلبك ✅</h1><p>سنعود لك خلال 24–48 ساعة بروابط توأمك الذكي.</p></div>
  return (
    <form onSubmit={onSubmit} style={{display:"grid", gap:12}}>
      <h1>قدّم لإنشاء توأمك الذكي</h1>
      {["name","role","bio","audience","focus","voice","always_say","never_say","topics","handoff","knowledge_urls","channels","pricing","human_contact","public_name","brand_image","languages"].map((k)=>(
        <label key={k} style={{display:"grid", gap:6}}>
          <span>{k}</span>
          <input name={k} required style={{padding:"10px", border:"1px solid #cbd5e1", borderRadius:10}} />
        </label>
      ))}
      <button disabled={loading} style={{padding:"10px 16px", background:"#10b981", color:"#fff", borderRadius:10}}>
        {loading? "جارٍ الإرسال..." : "إرسال"}
      </button>
    </form>
  );
}
