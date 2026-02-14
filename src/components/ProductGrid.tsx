import { products } from '../data/products';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">NEW ARRIVALS</h2>
          <div className="h-1 w-20 bg-velmora-purple"></div>
        </div>
        <a href="#" className="text-velmora-purple-light hover:underline font-medium">VIEW ALL</a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
