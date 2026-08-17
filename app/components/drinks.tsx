import { products } from "@/constants/products";
import { MenuCard } from "./cards/menucard";

export default function Drinks() {
    const drinkMenus = products.filter((product) =>
        ["coffe", "non coffe"].includes(product.category)
    );

    return (
        <section id="drinks" className="flex flex-col w-full p-8">
            <div className="flex flex-col items-center justify-center mb-8 text-center">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Signature Drinks</h1>
                <p className="text-gray-500 mt-2">A curated selection of refreshing drinks, crafted to complement every moment</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
                {drinkMenus.map((drink) => (
                    <MenuCard key={drink.id} product={drink} />
                ))}
            </div>
        </section>
    );
}
