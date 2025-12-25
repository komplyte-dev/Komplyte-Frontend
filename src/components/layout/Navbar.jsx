import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
  { to: "/consultation", label: "Consultation" },
  { to: "/blogs", label: "Blogs" },
  { to: "/team", label: "Meet the Team" },
  { to: "/Contact Us", label: "Contact Us" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-[#F8F7F3] backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold tracking-[0.25em] uppercase">
          Komplyte
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-xs tracking-[0.25em] uppercase">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `hover:opacity-70 ${
                  isActive ? "text-emerald-700" : "text-slate-800"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-sm">
          {/* Icons ko baad me replace kar sakte hain */}
          <button aria-label="Search" className="text-sm">🔍</button>
          <Link to="/cart" aria-label="Cart">🛒</Link>
          <Link to="/login" className="text-xs uppercase tracking-[0.25em]">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
