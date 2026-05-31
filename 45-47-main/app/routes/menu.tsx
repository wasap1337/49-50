import { useEffect, useState } from "react";

import { useCart } from "~/hooks/useCart";
import apiClient from "~/services/apiClient";
import type { MenuItem } from "~/types";

export function meta() {
  return [{ title: "Меню | НАТК" }];
}

export default function MenuPage() {
  const categories = ["Все", "Закуски", "Основные блюда", "Десерты", "Напитки"];
  const [activeCategory, setActiveCategory] = useState("Все");
  const [menuData, setMenuData] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem } = useCart();
  useEffect(() => {
    apiClient
      .get("/menu")
      .then((response) => {
        setMenuData(response.data);
      })
      .catch((error) => {
        setError(error.response?.data?.message || error.message || "Не удалось загрузить меню");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredMenu =
    activeCategory === "Все"
      ? menuData
      : menuData.filter((item) => item.category === activeCategory);

  if (isLoading) {
    return <div className="text-center py-20 text-xl font-medium text-stone-500">Загрузка меню...</div>;
  }

  if (error) {
    return <div className="text-center py-20 text-xl font-medium text-red-500">Ошибка: {error}</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-stone-800">Меню</h1>
        <span className="bg-stone-100 text-stone-700 px-4 py-2 rounded-full">
          {filteredMenu.length} позиций
        </span>
      </div>

      <div className="flex gap-3 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full border transition-colors ${
              activeCategory === cat
                ? "bg-stone-800 text-white border-stone-800"
                : "bg-white text-stone-800 border-stone-300 hover:bg-stone-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMenu.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
            <img
              src={item.image?.startsWith("http") ? item.image : `http://127.0.0.1:5000/assets/${item.image}`}
              alt={item.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-4 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-stone-800">{item.name}</h3>
              <p className="text-stone-600 mt-2 flex-1">{item.description}</p>

              <div className="flex items-center justify-between mt-4">
                <span className="font-bold text-lg">{item.price} ₽</span>
                <button
                  type="button"
                  onClick={() => addItem(item)}
                  className="bg-stone-800 text-white px-4 py-2 rounded-full hover:bg-stone-700"
                >
                  В корзину
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}