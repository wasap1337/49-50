import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { FaHistory, FaShoppingCart, FaSignInAlt, FaSignOutAlt, FaUserCircle } from "react-icons/fa";

import { useAuth } from "~/hooks/useAuth";
import { useCart } from "~/hooks/useCart";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `transition-colors hover:text-white ${isActive ? "text-white font-bold" : "text-stone-200"}`;

export default function Header() {
  const { user, loading, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="bg-stone-800 text-stone-100 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <NavLink to="/" className="text-2xl font-bold text-white">
          Restaurant
        </NavLink>

        <nav className="flex items-center gap-6">
          <NavLink to="/" className={navLinkClass}>
            Главная
          </NavLink>
          <NavLink to="/menu" className={navLinkClass}>
            Меню
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            О нас
          </NavLink>
          <NavLink to="/cart" className="relative flex items-center gap-2 hover:text-white transition-colors">
            <FaShoppingCart />
            Корзина
            {totalItems > 0 && (
              <span className="absolute -top-3 -right-4 bg-white text-stone-800 rounded-full text-xs px-2 py-0.5 font-bold">
                {totalItems}
              </span>
            )}
          </NavLink>

          {!loading && (
            <div className="relative" ref={menuRef}>
              {user ? (
                <button
                  type="button"
                  onClick={() => setIsMenuOpen((value) => !value)}
                  className="flex items-center gap-2 bg-white text-stone-800 px-4 py-2 rounded-xl hover:bg-stone-100 transition-colors"
                >
                  <FaUserCircle />
                  {user.name}
                </button>
              ) : (
                <NavLink
                  to="/auth"
                  className="flex items-center gap-2 bg-white text-stone-800 px-4 py-2 rounded-xl hover:bg-stone-100 transition-colors"
                >
                  <FaSignInAlt />
                  Войти
                </NavLink>
              )}

              {user && isMenuOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white text-stone-800 rounded-2xl shadow-lg border border-stone-200 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-stone-200">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-stone-500 truncate">{user.email}</p>
                  </div>

                  <NavLink
                    to="/orders"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-stone-50 transition-colors"
                  >
                    <FaHistory />
                    История заказов
                  </NavLink>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-stone-50 transition-colors text-red-600"
                  >
                    <FaSignOutAlt />
                    Выйти
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
