// import { Link, NavLink } from "react-router-dom";

// const navItems = [
//   { to: "/", label: "Home" },
//   { to: "/about", label: "About" },
//   { to: "/shop", label: "Shop" },
//   { to: "/consultation", label: "Consultation" },
//   { to: "/blogs", label: "Blogs" },
//   { to: "/team", label: "Meet the Team" },
//   { to: "/Contact Us", label: "Contact Us" }
// ];

// export default function Navbar() {
//   return (
//     <header className="sticky top-0 z-30 bg-[#F8F7F3] backdrop-blur border-b">
//       <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
//         <Link to="/" className="text-xl font-semibold tracking-[0.25em] uppercase">
//           Komplyte
//         </Link>

//         <nav className="hidden md:flex items-center gap-6 text-xs tracking-[0.25em] uppercase">
//           {navItems.map((item) => (
//             <NavLink
//               key={item.to}
//               to={item.to}
//               className={({ isActive }) =>
//                 `hover:opacity-70 ${
//                   isActive ? "text-emerald-700" : "text-slate-800"
//                 }`
//               }
//             >
//               {item.label}
//             </NavLink>
//           ))}
//         </nav>

//         <div className="flex items-center gap-4 text-sm">
//           {/* Icons ko baad me replace kar sakte hain */}
//           <button aria-label="Search" className="text-sm">🔍</button>
//           <Link to="/cart" aria-label="Cart">🛒</Link>
//           <Link to="/login" className="text-xs uppercase tracking-[0.25em]">
//             Login
//           </Link>
//         </div>
//       </div>
//     </header>
//   );
// }
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
  { to: "/consultation", label: "Consultation" },
  { to: "/blogs", label: "Blogs" },
  { to: "/team", label: "Meet the Team" },
  { to: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-komplyte-secondary/30 transition-all">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="font-brand text-3xl tracking-[0.22em] uppercase text-komplyte-primary hover:text-komplyte-secondary transition-colors"
        >
          Komplyte
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8 font-body text-[11px] tracking-[0.25em] uppercase font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `transition-all ${
                  isActive
                    ? "text-komplyte-primary font-semibold"
                    : "text-komplyte-primary/70 hover:text-komplyte-secondary"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* CART + LOGIN CTA */}
        <div className="flex items-center gap-5">
          <Link
            to="/cart"
            aria-label="Cart"
            className="text-xl text-komplyte-primary hover:text-komplyte-secondary transition-all"
          >
            🛒
          </Link>

          <Link
            to="/login"
            className="font-body text-[11px] uppercase tracking-[0.22em] px-4 py-2 rounded-full border border-komplyte-primary text-komplyte-primary hover:bg-komplyte-primary hover:text-komplyte-secondary transition-all"
          >
            Login
          </Link>
        </div>

      </div>
    </header>
  );
}
