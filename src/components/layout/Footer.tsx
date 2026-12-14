import { Link } from "react-router";

const columns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", to: "/" },
      { label: "Products", to: "/products" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My account", to: "/profile" },
      { label: "Login", to: "/login" },
      { label: "Register", to: "/signup" },
      { label: "Cart", to: "/cart" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-bar text-onbar">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Shop</h2>
          <p className="max-w-xs text-sm opacity-70">
            A demo e-commerce app built with React, TypeScript and the DummyJSON
            API.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title} className="space-y-4">
            <h3 className="text-lg font-medium">{column.title}</h3>
            <ul className="space-y-2 text-sm opacity-70">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-onbar/20 py-5 text-center text-xs opacity-60">
        Demo project. Products and users are fake data from DummyJSON.
      </div>
    </footer>
  );
}
