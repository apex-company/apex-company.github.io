const services = [
  {
    title: "💻 بناء المنصات الرقمية",
    icon: "🌐",
    description:
      "تصميمات عصرية، قوائم طعام تفاعلية، نظام طلب مبسط، وأداء فائق (Next.js Power).",
  },
  {
    title: "🚀 حملات الإعلانات المستهدفة",
    icon: "📢",
    description:
      "إدارة إعلانات رقمية فعالة على منصات التواصل الاجتماعي، تستهدف عملاءك في محيطك الجغرافي.",
  },
  {
    title: "✨ تحسين العلامة التجارية المحلية",
    icon: "⭐",
    description:
      "بناء حضور متكامل عبر الإنترنت: خرائط Google، تقييمات العملاء، وصوت رقمي موحد وقوي.",
  },
];



export default function WhatWeDo() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-800 mb-12">
        ماذا نفعل لنمو مطعمك؟
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 bg-yellow-50 border-t-4 border-blue-600 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-700">{service.description}</p>
          </div>
        ))}
      </div>
    </section>

    
  );

  
}



