export const metadata = {
  title: "Saudi AI Personal Twin",
  description: "Launch your Arabic-first AI Twin — works 24/7 and earns for you.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{fontFamily:"system-ui, -apple-system, Segoe UI, Tahoma"}}>
        <div style={{maxWidth:960, margin:"0 auto", padding:"24px"}}>
          <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
            <a href="/" style={{fontWeight:800, fontSize:20, textDecoration:"none"}}>SaudiVirtualMall</a>
            <nav style={{display:"flex",gap:16}}>
              <a href="/twins">المتجر</a>
              <a href="/apply">قدّم الآن</a>
            </nav>
          </header>
          {children}
          <footer style={{marginTop:48, fontSize:12, color:"#475569"}}>
            © {new Date().getFullYear()} SaudiVirtualMall — معلومات عامة وليست بديلاً عن الاستشارات الطبية/القانونية.
          </footer>
        </div>
      </body>
    </html>
  );
}
