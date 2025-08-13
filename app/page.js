export default function Page() {
  return (
    <main style={{display:"grid", gap:24}}>
      <section style={{padding:"16px 0"}}>
        <h1 style={{fontSize:34, lineHeight:1.1, margin:"12px 0"}}>
          أطلق توأمك الذكي — أول نسخة عربية منك بالذكاء الاصطناعي
        </h1>
        <p>جاهز خلال 10 دقائق. يعمل 24/7. ويحقق لك دخلًا. هذا الأسبوع نفتح <b>100 مقعد فقط</b>.</p>
        <div style={{display:"flex", gap:12, marginTop:12}}>
          <a href="/apply" style={{padding:"10px 16px", background:"#0ea5e9", color:"#fff", borderRadius:10, textDecoration:"none"}}>قدّم الآن</a>
          <a href="/twins/dr-layla" style={{padding:"10px 16px", border:"1px solid #cbd5e1", borderRadius:10, textDecoration:"none"}}>شاهد مثالًا حيًا</a>
        </div>
      </section>
      <section>
        <h2>لماذا توأمك الذكي؟</h2>
        <ul>
          <li>رقم تعريفي رسمي لكل توأم (Saudi Twin #007).</li>
          <li>دخل مستمر: جلسات مدفوعة أو اشتراك.</li>
          <li>حضور دائم 24/7.</li>
          <li>إرث رقمي لصوتك وأفكارك.</li>
        </ul>
      </section>
      <section>
        <h2>كيف يعمل؟</h2>
        <ol>
          <li>تقدّم بطلبك — 10–15 سؤالًا.</li>
          <li>نبني توأمك خلال 24–48 ساعة.</li>
          <li>انطلق واربح — فعّل الدفع أو انضم للمتجر.</li>
        </ol>
      </section>
      <section>
        <h2>أمثلة حية</h2>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:12}}>
          <a href="/twins/dr-layla" style={{border:"1px solid #e2e8f0", borderRadius:12, padding:12, textDecoration:"none"}}>
            <b>د. ليلى AI</b><br/>يجيب أسئلة صحة المرأة
          </a>
          <a href="/twins" style={{border:"1px solid #e2e8f0", borderRadius:12, padding:12, textDecoration:"none"}}>
            <b>الشيخ عبدالله AI</b><br/>تجويد على الطلب
          </a>
          <a href="/twins" style={{border:"1px solid #e2e8f0", borderRadius:12, padding:12, textDecoration:"none"}}>
            <b>نورة بيوتي AI</b><br/>توصيات مكياج
          </a>
          <a href="/twins" style={{border:"1px solid #e2e8f0", borderRadius:12, padding:12, textDecoration:"none"}}>
            <b>المدرّب فهد AI</b><br/>خطط تدريب
          </a>
        </div>
      </section>
    </main>
  );
}
