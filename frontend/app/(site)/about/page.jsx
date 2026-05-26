import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-green-50 min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-20">
          
          <h1 className="text-4xl font-bold text-green-900 text-center">
            About Hirusha Plant Nursery 🌿
          </h1>

          <p className="text-center text-gray-600 mt-4">
            Growing nature with care and passion
          </p>

          <div className="mt-12 bg-white rounded-3xl shadow-lg p-10">
            <p className="text-gray-700 leading-relaxed text-lg">
              <strong>Hirusha Plant Nursery</strong> is dedicated to providing
              healthy, high-quality plants for homes, gardens, and landscapes.
              We specialize in flower plants, fruit plants, decorative plants,
              and medicinal plants.
            </p>

            <p className="text-gray-700 leading-relaxed text-lg mt-6">
              Our plants are grown with care using natural methods to ensure
              strong roots and long-lasting growth. Whether you are a home
              gardener or a plant lover, we are here to help you grow green.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-10 text-center">
              <div className="bg-green-100 rounded-2xl p-6">
                🌱
                <h3 className="font-semibold text-green-900 mt-2">
                  Healthy Plants
                </h3>
              </div>

              <div className="bg-green-100 rounded-2xl p-6">
                🌿
                <h3 className="font-semibold text-green-900 mt-2">
                  Natural Care
                </h3>
              </div>

              <div className="bg-green-100 rounded-2xl p-6">
                🌼
                <h3 className="font-semibold text-green-900 mt-2">
                  Trusted Nursery
                </h3>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
