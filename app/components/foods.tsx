import { products } from "@/constants/products";
import { MenuCard } from "./cards/menucard";

export default function Foods() {
    const foodMenus = products.filter((product) =>
        product.category === "food"
    );

    return (
        <section id="foods" className="flex flex-col w-full p-8">
            <div className="flex flex-col items-center justify-center mb-8 text-center">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Delectable Foods</h1>
                <p className="text-gray-500 mt-2">A delicious selection of gourmet dishes and savory snacks to satisfy your cravings</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
                {foodMenus.map((food) => (
                    <MenuCard key={food.id} product={food} />
                ))}
            </div>
        </section>
    );
}
