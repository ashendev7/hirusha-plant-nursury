import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-green-50 min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-20">

          <h1 className="text-4xl font-bold text-green-900 text-center">
            Contact Us 📞
          </h1>

          <p className="text-center text-gray-600 mt-4">
            We’re happy to help you choose the right plants
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            
            {/* Phone */}
            <div className="bg-white rounded-3xl shadow p-8 text-center">
              📞
              <h3 className="font-semibold text-lg mt-4">Call Us</h3>
              <p className="text-gray-600 mt-2">077 123 4567</p>
            </div>

            {/* WhatsApp */}
            <div className="bg-white rounded-3xl shadow p-8 text-center">
              💬
              <h3 className="font-semibold text-lg mt-4">WhatsApp</h3>
              <a
                href="https://wa.me/94771234567"
                className="inline-block mt-3 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700"
              >
                Chat Now
              </a>
            </div>

            {/* Location */}
            <div className="bg-white rounded-3xl shadow p-8 text-center">
              📍
              <h3 className="font-semibold text-lg mt-4">Location</h3>
              <p className="text-gray-600 mt-2">
                Hirusha Plant Nursery<br />
                Sri Lanka
              </p>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
