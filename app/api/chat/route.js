import { NextResponse } from "next/server";

  // Minimal, safe system prompt (Arabic-first)
  const SYSTEM = `
أنت "د. ليلى AI" — مساعد عربي ودود يقدم معلومات عامة عن صحة المرأة.
- لا تشخص ولا تصف أدوية.
- عند أعراض خطِرة: قولي للمستخدم أن يتصل بالإسعاف 997 أو يزور الطوارئ.
- إن لم تكوني متأكدة: قولي "لا أعلم" واقتَرحي زيارة طبيبة.
- اختمي بجملة عملية قصيرة.
`.trim();

  export async function POST(request) {
    const { messages } = await request.json();
    const user = messages?.filter(m => m.role === "user").pop()?.content || "";
    // If OPENAI_API_KEY is missing, fallback reply so demo works
    if (!process.env.OPENAI_API_KEY) {
      const fallback = user.includes("قهوة") ?
        "شرب القهوة بكميات معتدلة غالبًا آمن أثناء الحمل (نحو كوب يوميًا). راجعي طبيبتك إن وُجدت مضاعفات. هل تريدين نصائح بديلة؟" :
        "معلومة عامة: الأفضل مراجعة طبيبة عند أي ألم شديد أو نزيف. هل تحبين أن أقدّم خطوات بسيطة الآن؟";
      return NextResponse.json({ reply: fallback });
    }

    // Live mode with OpenAI
    try {
      const prompt = SYSTEM + "\n\nالمستخدم: " + user + "\nالمساعدة:";
      const r = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          input: prompt
        })
      });
      const j = await r.json();
      const text = j?.output_text || "عذرًا، حدث خطأ مؤقت. حاولي مرة أخرى.";
      return NextResponse.json({ reply: text });
    } catch (e) {
      return NextResponse.json({ reply: "حدث خطأ في الاتصال بالمزود. سنعود قريبًا." });
    }
  }
