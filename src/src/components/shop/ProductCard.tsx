import Image from 'next/image';

interface ProductCardProps {
  id: string;
  title: string;
  price: string;
  image: string;
  description?: string;
}

export function ProductCard({ title, price, image, description }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-square bg-gray-50 flex items-center justify-center p-4 relative">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-sm mb-2 line-clamp-2">{title}</h3>
        {description && (
          <p className="text-xs text-gray-500 mb-2 line-clamp-1">{description}</p>
        )}
        <p className="font-bold text-lg">{price}</p>
      </div>
    </div>
  );
}