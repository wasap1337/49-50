import type { MenuItem } from "~/types";

export const menuData: MenuItem[] = [
  {
    id: 1,
    name: "Греческий салат",
    description: "Свежие овощи и сыр фета",
    price: 250,
    category: "Закуски",
    image: "https://source.unsplash.com/400x300/?salad",
  },
  {
    id: 2,
    name: "Паста",
    description: "Паста с томатным соусом",
    price: 350,
    category: "Основные блюда",
    image: "https://source.unsplash.com/400x300/?pasta",
  },
  {
    id: 3,
    name: "Чизкейк",
    description: "Домашний чизкейк",
    price: 200,
    category: "Десерты",
    image: "https://source.unsplash.com/400x300/?cheesecake",
  },
  {
    id: 4,
    name: "Кофе",
    description: "Ароматный американо",
    price: 150,
    category: "Напитки",
    image: "https://source.unsplash.com/400x300/?coffee",
  },
];