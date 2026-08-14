"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { products } from "@/constants/products";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const product = products.find((p) => p.slug === slug);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Produk Tidak Ditemukan</h1>
          <button
            onClick={() => router.back()}
            className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center gap-2 justify-center"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-yellow-600 font-semibold mb-8 transition-colors"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
        Kembali
      </button>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">

        <div className="md:w-1/2 relative h-[300px] md:h-[500px] bg-gradient-to-tr from-yellow-200 to-yellow-500">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-contain p-4"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/50 text-2xl font-bold">
              {product.name}
            </div>
          )}
        </div>


        <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
          <span className="uppercase tracking-widest text-xs font-bold text-yellow-600 mb-2">
            {product.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            {product.name}
          </h1>
          <p className="text-gray-500 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mt-auto">
            <div className="text-3xl font-bold text-gray-900 mb-8">
              Rp {product.price.toLocaleString("id-ID")}
            </div>

            <div className="flex items-center gap-6 mb-8">
              <span className="text-gray-700 font-semibold">Jumlah</span>
              <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                <button
                  onClick={handleDecrease}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-yellow-600 hover:bg-gray-100 rounded-l-lg transition-colors"
                >
                  <FontAwesomeIcon icon={faMinus} className="w-3 h-3" />
                </button>
                <div className="w-12 h-10 flex items-center justify-center font-bold text-gray-900 bg-white border-x border-gray-200">
                  {quantity}
                </div>
                <button
                  onClick={handleIncrease}
                  className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-yellow-600 hover:bg-gray-100 rounded-r-lg transition-colors"
                >
                  <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
                </button>
              </div>
            </div>

            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 text-lg">
              Tambah ke Keranjang - Rp {(product.price * quantity).toLocaleString("id-ID")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
