export default function Mall() {
  const cards = [
    { href: "/twins/dr-layla", title: "د. ليلى AI", desc: "أسئلة صحة المرأة" },
    { href: "#", title: "الشيخ عبدالله AI", desc: "تجويد على الطلب" },
    { href: "#", title: "نورة بيوتي AI", desc: "توصيات مكياج" },
    { href: "#", title: "المدرّب فهد AI", desc: "خطط تدريب" },
    { href: "#", title: "توأم المالك AI", desc: "مبيعات ودعم" },
  ];
  return (
    <main>
      <h1>متجر التوائم الذكية</h1>
      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:12}}>
        {cards.map(c => (
          <a key={c.title} href={c.href} style={{border:"1px solid #e2e8f0", borderRadius:12, padding:12, textDecoration:"none"}}>
            <b>{c.title}</b><br/>{c.desc}
          </a>
        ))}
      </div>
    </main>
  );
}
