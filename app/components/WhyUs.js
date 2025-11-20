const advantages = [
  {
    title: "السرعة والأداء الفائق",
    icon: "⚡",
    description:
      "بفضل Next.js، مواقعنا تعمل بسرعة البرق، لأننا نعلم أن الانتظار يعني خسارة عميل.",
  },
  {
    title: "التصميم المخصص الفريد",
    icon: "🎨",
    description:
      "لا قوالب جاهزة. هويتك الرقمية تُصمم خصيصًا لتعكس طابع مطعمك الفريد وجاذبيته.",
  },
  {
    title: "التركيز على عائد الاستثمار (ROI)",
    icon: "📈",
    description:
      "كل تصميم وكل حملة إعلانية تهدف أولاً وأخيرًا إلى زيادة الطلبات وعائد الاستثمار لعملك.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-800 mb-12">
        ⭐ التميز في كل تفصيلة
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {advantages.map((item, index) => (
          <div
            key={index}
            className="p-8 bg-white rounded-xl shadow-lg border-b-4 border-yellow-500 transition duration-300 hover:shadow-2xl hover:translate-y-[-5px] text-center"
          >
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold text-blue-600 mb-3">
              {item.title}
            </h3>
            <p className="text-gray-700 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
