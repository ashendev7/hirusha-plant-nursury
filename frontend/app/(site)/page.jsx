"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import PlantCard from "@/components/PlantCard";
import { motion, AnimatePresence } from "framer-motion";
import staticPlants from "@/data/plants";

export default function HomePage() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPlants() {
      try {
        // const res = await fetch(
        //   `${process.env.NEXT_PUBLIC_API_URL}/api/plants`
        // );
        // const data = await res.json();
        setPlants(staticPlants);
      } catch (err) {
        console.log("Error fetching plants:", err);
      } finally {
        setLoading(false);
      }
    }

    loadPlants();
  }, []);

  // ✅ Option: show only first 8 as “Popular”
  const popularPlants = plants.slice(0, 8);
  return (
    <>
      <Hero />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-green-900 mb-8">
          Shop by Category
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <CategoryCard title="Flower Plants" image="/images/flower.jpg" />
          <CategoryCard title="Fruit Plants" image="/images/fruit.jpg" />
          <CategoryCard title="Decorative Plants" image="/images/decor.jpg" />
        </div>
      </section>

      {/* Popular plants */}
      <section className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-green-900 mb-8">
            Popular Plants
          </h2>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-lg font-semibold text-green-700">
                Loading popular plants...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {popularPlants.map((plant) => (
                <PlantCard key={plant._id || plant.id} plant={plant} />
              ))}
            </div>
          )}

          <AnimatePresence>
        {popularPlants.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="text-center "
          >
            <div className="inline-block bg-white/80 backdrop-blur-lg rounded-3xl p-12 shadow-xl border border-green-100">
              <p className="text-2xl font-bold text-gray-800 mb-2">
                No plants found
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
        </div>
      </section>

      
    </>
  );
}
