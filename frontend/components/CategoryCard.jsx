export default function CategoryCard({ title, image }) {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow hover:scale-105 transition">
      <img src={image} className="h-56 w-full object-cover" />
      <div className="absolute inset-0 bg-black/30 flex items-end p-6">
        <h3 className="text-white text-xl font-semibold">{title}</h3>
      </div>
    </div>
  );
}
