import Image from "next/image";
import coverImage from "../../public/17634984781185.jpg"; // تأكد من وضع الصورة في مجلد public

export default function HeroSection() {
  return (
    <div className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
      {/* الخلفية (صورة الكفر) */}
      <Image
        src={coverImage}
        alt="خلفية تدمج بين الكود ومطبخ عصري"
        layout="fill"
        objectFit="cover"
        quality={100}
        className="brightness-50" // لتقليل السطوع وجعل النص واضحًا
      />

      {/* المحتوى */}
      <div className="relative z-10 text-white p-6 md:p-12">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 animate-fadeIn">
          من مطبخك إلى شاشة العالم.
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light max-w-3xl mx-auto">
          نحن **Apex Company**. نبني الهوية الرقمية للمطاعم والعلامات التجارية
          المحلية، ونحولها إلى قوة مبيعات.
        </p>

        {/* الزر الرئيسي الوحيد - CTA */}
        <a
          href="#contact" // يوجه إلى قسم التواصل
          className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-2xl"
        >
          ابدأ تحولك الرقمي الآن
        </a>
      </div>
    </div>
  );
}
