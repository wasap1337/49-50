import { Link } from "react-router";

export default function Home() {
  return (
    <div className="text-center mt-16">
      <h1 className="text-5xl font-bold text-green-700 mb-6">
        Добро пожаловать в НАТК
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Современная кухня и уютная атмосфера
      </p>

      <Link
        to="/menu"
        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-md transition"
      >
        Смотреть меню
      </Link>
    </div>
  );
}