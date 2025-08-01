/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import MetaverseViewer from '@/components/metaverse/MetaverseViewer';
import { metaverseExhibits } from '@/data/mockExhibits';

function Metaverse() {
  return (
    <div className="py-16 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10 z-0"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-foreground">GemVerse <span className="text-accent">Metaverse</span> Experience</h2>
          <p className="mt-3 text-foreground/80 max-w-2xl mx-auto">Explore gemstone collections in a virtual world and connect with traders</p>
        </div>

        <MetaverseViewer 
          title="Rare Gemstone Exhibition Hall"
          description="Explore the virtual gallery of certified gemstones with interactive displays"
          imageUrl="https://images.unsplash.com/photo-1627163439134-7a8c47e08208"
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {metaverseExhibits.map(exhibit => (
            <Card key={exhibit.id} className="bg-secondary p-5 rounded-lg">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden mb-4">
                <img 
                  src={exhibit.imageUrl} 
                  alt={exhibit.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-0">
                <h4 className="text-lg font-heading font-semibold text-foreground">{exhibit.title}</h4>
                <p className="text-foreground/80 text-sm mt-1">{exhibit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-secondary p-8 rounded-lg">
          <h3 className="text-2xl font-heading font-semibold text-foreground mb-6 text-center">Upcoming Metaverse Events</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-muted p-6 rounded-lg border border-primary/30">
              <div className="text-primary text-xs font-semibold mb-2">AUCTION</div>
              <h4 className="text-lg font-heading font-semibold text-foreground mb-3">Rare Gems Auction</h4>
              <p className="text-foreground/80 text-sm mb-4">Live auction featuring one-of-a-kind gemstones from private collections.</p>
              <div className="flex justify-between text-sm">
                <span className="text-foreground/60">Date:</span>
                <span className="text-foreground">{new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-foreground/60">Time:</span>
                <span className="text-foreground">3:00 PM UTC</span>
              </div>
              <button className="mt-4 w-full bg-primary/20 text-primary py-2 rounded-lg text-sm hover:bg-primary/30 transition">
                Add to Calendar
              </button>
            </div>
            
            <div className="bg-muted p-6 rounded-lg border border-accent/30">
              <div className="text-accent text-xs font-semibold mb-2">WORKSHOP</div>
              <h4 className="text-lg font-heading font-semibold text-foreground mb-3">Gemstone Valuation</h4>
              <p className="text-foreground/80 text-sm mb-4">Learn how to properly value gemstones in the digital marketplace from industry experts.</p>
              <div className="flex justify-between text-sm">
                <span className="text-foreground/60">Date:</span>
                <span className="text-foreground">{new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-foreground/60">Time:</span>
                <span className="text-foreground">1:00 PM UTC</span>
              </div>
              <button className="mt-4 w-full bg-accent/20 text-accent py-2 rounded-lg text-sm hover:bg-accent/30 transition">
                Add to Calendar
              </button>
            </div>
            
            <div className="bg-muted p-6 rounded-lg border border-primary/30">
              <div className="text-primary text-xs font-semibold mb-2">EXHIBITION</div>
              <h4 className="text-lg font-heading font-semibold text-foreground mb-3">Historical Gems</h4>
              <p className="text-foreground/80 text-sm mb-4">Virtual tour of famous gemstones throughout history, featuring digital replicas of museum pieces.</p>
              <div className="flex justify-between text-sm">
                <span className="text-foreground/60">Date:</span>
                <span className="text-foreground">{new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-foreground/60">Time:</span>
                <span className="text-foreground">11:00 AM UTC</span>
              </div>
              <button className="mt-4 w-full bg-primary/20 text-primary py-2 rounded-lg text-sm hover:bg-primary/30 transition">
                Add to Calendar
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-heading font-semibold text-foreground mb-4">Ready to Enter the GemVerse?</h3>
          <p className="text-foreground/80 max-w-xl mx-auto mb-8">
            Join our growing community of gemstone enthusiasts and traders in the metaverse.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold">
              Enter Metaverse
            </button>
            <button className="bg-transparent border border-accent text-accent hover:bg-accent/10 px-6 py-3 rounded-lg font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Metaverse;
