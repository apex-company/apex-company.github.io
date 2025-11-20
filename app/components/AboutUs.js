import Image from "next/image";
import logo from "../../public/1763497914699.jpg"; // تأكد من وضع اللوجو في مجلد public

export default function AboutUs() {
  return (
    <section className="py-16 md:py-24 text-center">
      <div className="max-w-4xl mx-auto">
        {/* اللوجو */}
        <Image
          src={logo}
          alt="Apex Company Logo"
          width={150}
          height={150}
          className="mx-auto mb-6"
        />

        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          🎯 رؤيتنا: الابتكار يولد النمو
        </h2>

        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
          **Apex Company** ليست مجرد شركة تطوير مواقع؛ نحن شركاء النمو الرقمي
          للمطاعم. نؤمن بأن كل علامة تجارية محلية تستحق منصة رقمية قوية ومميزة.
          باستخدام أحدث التقنيات، نضمن لعملائنا سرعة فائقة، أمانًا عاليًا،
          وتجربة مستخدم لا تُنسى.
        </p>
        <p className="text-xl font-semibold mt-4 text-blue-600">
          نحن: خبراء في التكنولوجيا، وشغوفون بالنجاح المحلي.
        </p>
      </div>
    </section>
  );
}
