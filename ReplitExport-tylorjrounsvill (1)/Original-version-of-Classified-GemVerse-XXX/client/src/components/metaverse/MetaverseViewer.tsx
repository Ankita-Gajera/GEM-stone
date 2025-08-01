/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Monitor, Smartphone, Download, Headset } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface MetaverseViewerProps {
  title?: string;
  description?: string;
  imageUrl?: string;
}

function MetaverseViewer({
  title = "Rare Gemstone Exhibition Hall",
  description = "Explore the virtual gallery of certified gemstones with interactive displays",
  imageUrl = "https://images.unsplash.com/photo-1627163439134-7a8c47e08208" // Default placeholder image
}: MetaverseViewerProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(error => {
          toast({
            title: "Playback Error",
            description: "Could not start video playback. Try again later.",
            variant: "destructive"
          });
        });
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const handleExperienceClick = (type: string) => {
    toast({
      title: `${type} Experience`,
      description: `Launching the GemVerse Metaverse in ${type} mode.`,
    });
  };
  
  return (
    <Card className="bg-secondary shadow-lg">
      <div className="relative aspect-video bg-muted rounded-t-lg overflow-hidden">
        {/* Video/Image display */}
        {isPlaying ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            onEnded={() => setIsPlaying(false)}
          >
            <source src="https://cdn.videvo.net/videvo_files/video/premium/video0042/large_watermarked/901-1_901-0303_preview.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <img
            src={imageUrl}
            alt="Metaverse Gallery"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Button
            variant="outline"
            className="bg-background/50 backdrop-blur-sm text-accent hover:bg-background/70 p-6 rounded-full transition"
            onClick={handlePlay}
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                <rect x="6" y="4" width="4" height="16"></rect>
                <rect x="14" y="4" width="4" height="16"></rect>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            )}
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-4">
            <h3 className="text-foreground font-heading font-semibold">{title}</h3>
            <p className="text-foreground/80 text-sm mt-1">{description}</p>
          </div>
        </div>
      </div>

      <CardContent className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        <div>
          <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Metaverse Features</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <Check className="text-primary mt-1 mr-3 h-5 w-5" />
              <p className="text-foreground/80">Virtual showrooms to display your personal collection</p>
            </li>
            <li className="flex items-start">
              <Check className="text-primary mt-1 mr-3 h-5 w-5" />
              <p className="text-foreground/80">Interactive 3D gemstone models with full rotation and zoom</p>
            </li>
            <li className="flex items-start">
              <Check className="text-primary mt-1 mr-3 h-5 w-5" />
              <p className="text-foreground/80">Live auction events in our virtual auction house</p>
            </li>
            <li className="flex items-start">
              <Check className="text-primary mt-1 mr-3 h-5 w-5" />
              <p className="text-foreground/80">Connect with gemstone collectors and traders worldwide</p>
            </li>
            <li className="flex items-start">
              <Check className="text-primary mt-1 mr-3 h-5 w-5" />
              <p className="text-foreground/80">Educational exhibits about gemstone origins and properties</p>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Enter the Metaverse</h3>
          <p className="text-foreground/80 mb-4">Choose your preferred way to experience the GemVerse:</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 py-3 px-4 flex items-center justify-center"
              onClick={() => handleExperienceClick('VR Headset')}
            >
              <Headset className="mr-2 h-5 w-5" />
              <span>VR Headset</span>
            </Button>
            <Button
              variant="outline"
              className="border-accent text-accent hover:bg-accent/10 py-3 px-4 flex items-center justify-center"
              onClick={() => handleExperienceClick('Mobile AR')}
            >
              <Smartphone className="mr-2 h-5 w-5" />
              <span>Mobile AR</span>
            </Button>
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 py-3 px-4 flex items-center justify-center"
              onClick={() => handleExperienceClick('Web Browser')}
            >
              <Monitor className="mr-2 h-5 w-5" />
              <span>Web Browser</span>
            </Button>
            <Button
              variant="outline"
              className="border-accent text-accent hover:bg-accent/10 py-3 px-4 flex items-center justify-center"
              onClick={() => handleExperienceClick('Desktop App')}
            >
              <Download className="mr-2 h-5 w-5" />
              <span>Desktop App</span>
            </Button>
          </div>

          <p className="text-muted-foreground text-xs mt-4">Compatible with Oculus, HTC Vive, Valve Index, and most modern VR headsets</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default MetaverseViewer;
