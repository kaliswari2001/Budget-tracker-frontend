import React from "react";
import { Wallet, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-purple-100 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg  text-white">
              <img
              src="/budgetly-logo.png"
              alt="Budgetly Logo"
              className="w-28 h-28 object-contain"
            />
            </div>

            <span className="font-bold text-lg bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              Budgetly
            </span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500 text-center">
            © 2026 Budgetly. All rights reserved.
          </p>

          {/* Made with */}
          <p className="flex items-center gap-1 text-sm text-gray-500">
            Made with
            <Heart size={16} className="text-pink-500 fill-pink-500" />
            for better budgeting
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;