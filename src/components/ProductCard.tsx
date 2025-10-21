import React from "react";

type ProductCardProps = {
  title: string;
  price: number;
  image: string;
  onAddToCart: () => void;
  onBuyNow: () => void;
};

export const ProductCard: React.FC<ProductCardProps> = ({
  title,
  price,
  image,
  onAddToCart,
  onBuyNow,
}) => (
  <article className="bg-white rounded-xl shadow-md p-4 flex flex-col hover:shadow-lg transition-all">
    <img src={image} alt={title} className="w-full h-48 object-contain mb-4" />
    <h3 className="text-sm font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-lg font-bold text-gray-900 mb-4">${price.toFixed(2)}</p>

    <div className="mt-auto flex gap-2">
      <button
        onClick={onAddToCart}
        className="flex-1 bg-black text-white font-semibold py-2 rounded-lg border border-black hover:bg-gray-900 transition"
      >
        Añadir al carrito
      </button>
      <button
        onClick={onBuyNow}
        className="flex-1 bg-[#F2C100] text-black font-semibold py-2 rounded-lg border border-[#F2C100] hover:bg-[#e0b400] transition"
      >
        Comprar ahora
      </button>
    </div>
  </article>
);
