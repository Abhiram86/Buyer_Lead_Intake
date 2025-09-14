import Link from "next/link";
import AuthButton from "./AuthButton";

export default function Navbar() {
  return (
    <header className="p-4 sticky top-0 z-20 bg-white text-black border-b">
      <nav className="flex items-center justify-between">
        <Link href="/" className="text-lg cursor-pointer font-medium">
          Buyers Tracker
        </Link>
        <ul className="flex gap-2">
          {links.map((link) => (
            <Link className="hover:underline" key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
        </ul>
        <div className="flex gap-2">
          <AuthButton>
            <Link className="hover:underline" href="/login">
              Login
            </Link>
            <Link className="hover:underline" href="/register">
              Register
            </Link>
          </AuthButton>
        </div>
      </nav>
    </header>
  );
}

const links = [
  { name: "Buyers", href: "/buyers" },
  { name: "New Buyer", href: "/buyers/new" },
];
