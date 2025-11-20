export default function Contact() {
  const whatsappNumber = "01553456420"; // ضع رقمك هنا بدون فواصل

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-blue-600 text-white text-center"
    >
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          📞 جاهزون لخدمتك
        </h2>
        <p className="text-xl mb-8">
          هل أنت مستعد لخطوتك التالية في العالم الرقمي؟ **لنبدأ محادثة.**
        </p>

        {/* معلومات التواصل */}
        <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-8 mb-10">
          <p className="text-lg font-medium">
            📧 Email:{" "}
            <a
              href="mailto:apexcompany790@gmail.com"
              className="underline hover:text-yellow-300"
            >
              apexcompany790@gmail.com{" "}
            </a>
          </p>
          <p className="text-lg font-medium">
            📞 Phone: 01553456420-01055222172-01550656548
          </p>
        </div>

        {/* الزر القوي والوحيد للتواصل */}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-yellow-400 text-blue-900 text-xl font-extrabold py-4 px-12 rounded-full transition duration-300 transform hover:scale-105 shadow-2xl"
        >
          تحدث مع فريقنا الآن عبر واتساب
        </a>
      </div>
    </section>
  );
}
