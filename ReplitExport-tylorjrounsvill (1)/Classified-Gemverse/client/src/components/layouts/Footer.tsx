import React from 'react';
import { Link } from 'wouter';
import { Gem, Twitter, Github, Instagram } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-background border-t border-secondary">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="mr-2 text-accent">
                <Gem className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-heading font-bold text-foreground">
                Classified <span className="text-primary">Rare</span>{" "}
                <span className="text-accent">GemVerse</span>
              </h2>
            </div>
            <p className="text-foreground/80 text-sm mb-4">
              The future of gemstone certification, trading, and valuation on the blockchain.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-foreground/80 hover:text-primary transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-foreground/80 hover:text-primary transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-foreground/80 hover:text-primary transition">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-foreground font-heading font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><Link href="/marketplace"><a className="text-foreground/80 hover:text-primary transition">Marketplace</a></Link></li>
              <li><Link href="/certification"><a className="text-foreground/80 hover:text-primary transition">Certification</a></Link></li>
              <li><Link href="/metaverse"><a className="text-foreground/80 hover:text-primary transition">Metaverse</a></Link></li>
              <li><Link href="/charts"><a className="text-foreground/80 hover:text-primary transition">Price Charts</a></Link></li>
              <li><Link href="/staking"><a className="text-foreground/80 hover:text-primary transition">Staking</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-heading font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Documentation</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">API</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Community</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Tutorials</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-heading font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">About Us</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Careers</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Contact</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Privacy Policy</a></li>
              <li><a href="#" className="text-foreground/80 hover:text-primary transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-secondary flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            &copy; 2023 Classified Rare GemVerse. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex items-center">
            <span className="text-muted-foreground text-sm mr-2">Powered by</span>
            <span className="text-primary font-semibold">Blockchain Technology</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
