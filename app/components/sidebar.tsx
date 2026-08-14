import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot, faUtensils } from "@fortawesome/free-solid-svg-icons";

const iconMap: Record<string, typeof faMugHot> = {
  "mug-hot": faMugHot,
  "utensils": faUtensils,
};

const menuSidebar = [
  {
    id: 1,
    icons: "mug-hot",
    label: "drink",
    path: "/",
  },
  {
    id: 2,
    icons: "utensils",
    label: "food",
    path: "/foods",
  },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-solid border-gray-200 min-h-screen flex flex-col justify-between sticky top-0 shadow-xl">
      <div className="p-6">
        <div className="mb-10 flex flex-row items-center justify-between">
          <Image src="/vocafe.png" alt="logo" width={100} height={100} className="" />
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Vocafe.</h1>
        </div>

        <nav className="flex flex-col gap-4">
          {menuSidebar.map((item) => (
            <Link
              key={item.id}
              href={item.path}
              className="text-gray-600 hover:text-yellow-600 hover:bg--50 px-4 py-2 rounded-lg transition-colors font-bold flex items-center gap-3 uppercase"
            >
              <FontAwesomeIcon icon={iconMap[item.icons]} className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-6 text-sm text-gray-500 border-t border-gray-70 text-center">
        &copy; {new Date().getFullYear()} Vocafe.
      </div>
    </aside>
  );
}
