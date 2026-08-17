import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart,  faUser } from "@fortawesome/free-solid-svg-icons";

export function Header() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-end px-8 shadow-sm">

      {/* Right section */}
      <div className="flex items-center gap-6">
        {/* Shopping Cart Button */}
        <button className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-600">
          <FontAwesomeIcon icon={faShoppingCart} className="w-6 h-6" />
        </button>

        {/* Profile Section */}
        <div className="flex items-center gap-3 cursor-pointer group">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600">
            <FontAwesomeIcon icon={faUser} className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
}
