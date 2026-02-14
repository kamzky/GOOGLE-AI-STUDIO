import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-deep-black/80 backdrop-blur-md border-b border-velmora-purple/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <span className="text-3xl font-bold tracking-tighter text-velmora-purple">VELMORA</span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-gray-300 hover:text-velmora-purple transition-colors px-3 py-2 font-medium">HOME</a>
              <a href="#" className="text-gray-300 hover:text-velmora-purple transition-colors px-3 py-2 font-medium">COLLECTIONS</a>
              <a href="#" className="text-gray-300 hover:text-velmora-purple transition-colors px-3 py-2 font-medium">ABOUT</a>
              <a href="#" className="text-gray-300 hover:text-velmora-purple transition-colors px-3 py-2 font-medium">CONTACT</a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-300 hover:text-velmora-purple transition-colors">
              <ShoppingBag className="h-6 w-6" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-300 hover:text-velmora-purple transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-deep-black border-b border-velmora-purple/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="text-gray-300 hover:text-velmora-purple block px-3 py-2 text-base font-medium">HOME</a>
            <a href="#" className="text-gray-300 hover:text-velmora-purple block px-3 py-2 text-base font-medium">COLLECTIONS</a>
            <a href="#" className="text-gray-300 hover:text-velmora-purple block px-3 py-2 text-base font-medium">ABOUT</a>
            <a href="#" className="text-gray-300 hover:text-velmora-purple block px-3 py-2 text-base font-medium">CONTACT</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
