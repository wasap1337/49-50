import type { MenuItem } from "~/types";

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAddToCart }: MenuCardProps) {
  const imageSrc = item.image?.startsWith("http")
    ? item.image
    : `http://127.0.0.1:5000/assets/${item.image}`;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
      <img src={imageSrc} alt={item.name} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-stone-800">{item.name}</h3>
        <p className="text-stone-600 mt-2 flex-1">{item.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-lg">{item.price} ₽</span>
          <button
            type="button"
            onClick={() => onAddToCart(item)}
            className="bg-stone-800 text-white px-4 py-2 rounded-full hover:bg-stone-700 transition-colors"
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
