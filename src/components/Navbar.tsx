import Link from "next/link";

export default function Navbar() {
  return (
    <header className="p-4 border-b">
      <nav className="flex items-center justify-between">
        <Link href="/" className="text-lg cursor-pointer font-medium">
          Buyers Tracker
        </Link>
        <ul className="flex gap-4">
          {links.map((link) => (
            <Link className="hover:underline" key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
        </ul>
        <div className="flex gap-2">
          <Link className="hover:underline" href="/login">
            Login
          </Link>
          <Link className="hover:underline" href="/register">
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}

const links = [
  { name: "Buyers", href: "/buyers" },
  { name: "New Buyer", href: "/buyers/new" },
];
