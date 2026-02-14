import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-velmora-purple/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold tracking-tighter text-velmora-purple mb-6 block">VELMORA</span>
            <p className="text-gray-500 max-w-sm">
              Artisanal crochet wears that blend dark aesthetics with high fashion.
              Each piece is unique, handcrafted with passion and precision.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">SHOP</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-velmora-purple transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-velmora-purple transition-colors">Tops</a></li>
              <li><a href="#" className="hover:text-velmora-purple transition-colors">Dresses</a></li>
              <li><a href="#" className="hover:text-velmora-purple transition-colors">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">FOLLOW US</h4>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-velmora-purple transition-colors"><Instagram className="h-6 w-6" /></a>
              <a href="#" className="text-gray-500 hover:text-velmora-purple transition-colors"><Twitter className="h-6 w-6" /></a>
              <a href="#" className="text-gray-500 hover:text-velmora-purple transition-colors"><Facebook className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
          <p>© {new Date().getFullYear()} VELMORA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
