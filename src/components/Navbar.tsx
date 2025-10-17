"use client";

interface NavbarProps {
  name?: string;
  role?: "admin" | "user";
  avatar?: string;
}

export default function Navbar({ name, role, avatar }: NavbarProps) {
  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-4 sticky top-0 z-10">
      <h1 className="text-xl font-semibold text-blue-600">Inter IIT Post</h1>

      {name && (
        <div className="flex items-center space-x-2">
          <img
            src={avatar || "https://i.pravatar.cc/150"}
            alt={name}
            className="h-8 w-8 rounded-full border"
          />
          <span className="text-sm font-medium">
            {name} ({role})
          </span>
        </div>
      )}
    </header>
  );
}
