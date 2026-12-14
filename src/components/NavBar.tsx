import { useState, type FormEvent } from "react";
import { NavLink, Link, useNavigate } from "react-router";
import { useAuthStore } from "../features/auth/store";
import { useCartStore } from "../features/cart/store";
import { useWishlistStore } from "../features/wishlist/store";

const mainLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "border-b border-ink pb-0.5"
    : "text-mute transition hover:text-ink";

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block py-2 text-sm ${isActive ? "font-medium text-ink" : "text-mute"}`;

export default function NavBar() {
  const wishlistItems = useWishlistStore((s) => s.items);
  const navigate = useNavigate();
  const accessToken = useAuthStore((s) => s.accessToken);
  const logOut = useAuthStore((s) => s.logOut);
  const cartCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    closeMenu();
  };
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);

  const handleLogout = () => {
    clearWishlist();
    logOut();
    closeMenu();
    navigate("/login", { replace: true });
  };
  return (
    <>
      <div className="bg-bar px-4 py-2.5 text-center text-sm text-onbar">
        Summer sale on selected items, free delivery over $50
        <Link to="/products" className="ml-2 font-semibold underline">
          Shop now
        </Link>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3 md:gap-6">
            <button
              type="button"
              className="text-xl md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
            <Link
              to="/"
              onClick={closeMenu}
              className="text-2xl font-semibold tracking-tight"
            >
              ElWeqala
            </Link>
          </div>

          {/* center: main links */}
          <nav className="hidden gap-6 text-sm md:flex lg:gap-8">
            {mainLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-6 md:gap-7">
            <form onSubmit={handleSearch} className="hidden md:block">
              <input
                type="search"
                aria-label="Search"
                placeholder="What are you looking for?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-40 rounded-ui bg-alt px-4 py-2 text-xs outline-none placeholder:text-mute lg:w-56"
              />
            </form>
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative text-xl transition hover:text-accent"
            >
              ♡
              {wishlistItems.length > 0 && (
                <span className="absolute -right-4 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-onaccent">
                  {wishlistItems.length > 99 ? "99+" : wishlistItems.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
              className="relative text-sm transition hover:text-accent"
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -right-4 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-onaccent">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <div className="hidden items-center gap-5 text-sm md:flex">
              {accessToken ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-mute transition hover:text-ink"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-mute transition hover:text-ink"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="rounded-ui bg-accent px-5 py-2.5 text-sm font-medium text-onaccent transition hover:brightness-110"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* mobile menu */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-line px-5 py-4 md:hidden"
          >
            <form onSubmit={handleSearch} className="mb-3">
              <input
                type="search"
                aria-label="Search"
                placeholder="What are you looking for?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-ui bg-alt px-4 py-2 text-sm outline-none placeholder:text-mute"
              />
            </form>

            <nav className="flex flex-col">
              {mainLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-3 flex items-center gap-4 border-t border-line pt-3 text-sm">
              {accessToken ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-mute"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={closeMenu} className="text-mute">
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="rounded-ui bg-accent px-4 py-2 text-xs font-medium text-onaccent"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
