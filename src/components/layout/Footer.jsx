// export default function Footer() {
//   return (
//     <footer className="border-t mt-12">
//       <div className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-slate-500 space-y-2">
//         <div className="flex flex-wrap justify-center gap-4">
//           <button className="underline underline-offset-2">Privacy Policy</button>
//           <button className="underline underline-offset-2">Terms and Conditions</button>
//         </div>
//         <div>+91 8149 550 229</div>
//         <div>© 2025 KOMPLYTE – All Rights Reserved.</div>
//       </div>
//     </footer>
//   );
// }


export default function Footer() {
  return (
    <footer className="bg-white border-t border-komplyte-secondary/40 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-10 text-center space-y-3">
        
        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-6">
          <button className="font-body text-[11px] uppercase tracking-[0.18em] text-komplyte-primary/80 hover:text-komplyte-primary transition-colors underline underline-offset-4">
            Privacy Policy
          </button>

          <button className="font-body text-[11px] uppercase tracking-[0.18em] text-komplyte-primary/80 hover:text-komplyte-primary transition-colors underline underline-offset-4">
            Terms & Conditions
          </button>
        </div>

        {/* Contact */}
        <div className="font-body text-xs tracking-wide text-komplyte-primary/70">
          +91 8149 550 229
        </div>

        {/* Copyright */}
        <div className="font-body text-[11px] tracking-wider text-komplyte-primary/80">
          © 2025 KOMPLYTE — All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
