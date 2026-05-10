import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🍉</span>
              <span className="font-display font-bold text-xl">BuahInBox</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Fresh fruit platters delivered to your doorstep. Made with love, packed with freshness.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Home</Link>
              <Link to="/menu" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Menu</Link>
              <Link to="/cart" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Cart</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <p>📱 +60 12-345-6789</p>
              <p>📧 hello@buahinbox.com</p>
              <p>📍 Kuala Lumpur, Malaysia</p>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/50">
          © 2026 BuahInBox. All rights reserved.
        </div>
      </div>
    </footer>
  );
}