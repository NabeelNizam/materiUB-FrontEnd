import Image from "next/image";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { ProductItem } from "@/types";

export function MenuCard({ product }: { product: ProductItem }) {
  const detailPath = product.category === "food"
    ? `/foods/${product.slug}`
    : `/drinks/${product.slug}`;

  return (
    <Link href={detailPath} className="block h-full">
      <article className="shadow-smooth flex h-full flex-col overflow-hidden rounded-lg bg-white border border-gray-100 hover:shadow-xl transition-shadow duration-300 w-60">
      {product.imageUrl ? (
        <div className="relative h-40">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div className="bg-linear-to-tr from-yellow-200 to-yellow-500 h-40 flex items-center justify-center text-white/50 text-xs text-center px-4">
          {product.name}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Badge variant="secondary" className="w-fit bg-yellow-10 text-yellow-800 border-transparent uppercase">
          {product.category}
        </Badge>
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-gray-900 text-lg font-bold tracking-tight leading-tight">
            {product.name}
          </h3>
          <span className="text-gray-900 font-bold whitespace-nowrap">
            Rp {product.price.toLocaleString("id-ID")}
          </span>
        </div>
        <p className="text-gray-500 text-sm">{product.description}</p>
      </div>
    </article>
    </Link>
  );
}
