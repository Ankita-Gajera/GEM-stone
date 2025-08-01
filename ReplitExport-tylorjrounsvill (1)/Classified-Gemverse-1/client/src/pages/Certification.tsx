import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Gem3DViewer from '@/components/ui/gem-3d-viewer';
import { generateCertId } from '@/lib/utils';

const CertificationProcess = () => {
  const steps = [
    {
      number: 1,
      title: "Send Your Gemstone",
      description: "Ship your physical gemstone to our secure laboratory facility. Each package is insured and tracked."
    },
    {
      number: 2,
      title: "AI-Powered Gemological Analysis",
      description: "Our advanced AI-trained gemologist software analyzes inclusions and grades your gemstone with precision exceeding traditional methods."
    },
    {
      number: 3,
      title: "3D High-Resolution Scanning",
      description: "We create a detailed 3D model using advanced scanning technology to capture every facet and inclusion."
    },
    {
      number: 4,
      title: "NFT Minting",
      description: "Your gemstone information and 3D model are minted as an NFT on the blockchain with a unique ID."
    },
    {
      number: 5,
      title: "Secure Vault Storage & NFT Certificate",
      description: "Your gemstone is shipped to a secure vault where it is stored until you request it back by exchanging 100% of your NFT that you will receive as a digital certificate. When requested, you'll receive the gemstone and a printable digital copy of the certificate along with all the pricing info including the past sales and a QR code to easily add it back into the system."
    }
  ];

  return (
    <section className="py-16 bg-muted relative">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5 z-0"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-foreground">AI-Powered <span className="text-accent">Certification</span> Process</h2>
          <p className="mt-3 text-foreground/80 max-w-2xl mx-auto">Revolutionary AI-trained gemologist software providing superior accuracy in inclusion analysis and authentication</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="space-y-6">
              {steps.map(step => (
                <div key={step.number} className="flex items-start">
                  <div className="bg-primary/20 text-primary rounded-full w-10 h-10 flex items-center justify-center mt-1 shrink-0">
                    <span className="font-bold">{step.number}</span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-heading font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-2 text-foreground/80">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button variant="link" className="inline-flex items-center text-primary font-semibold hover:text-primary/80">
                <span>Learn more about our certification standards</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <Card className="bg-secondary p-6 rounded-lg shadow-lg">
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden relative">
                <Gem3DViewer 
                  gemstoneType="Diamond" 
                  size="lg" 
                  rotation={true}
                />
              </div>
              <CardContent className="mt-4 p-0">
                <div className="bg-muted p-4 rounded-lg font-mono text-sm text-foreground/80">
                  <div className="flex justify-between">
                    <span>Gemstone ID:</span>
                    <span className="text-primary">{generateCertId()}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>Certification:</span>
                    <span className="text-accent">GIA #2384921</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>Type:</span>
                    <span>Diamond, Round Brilliant</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>Quality:</span>
                    <span>VS1 Clarity, F Color</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>Weight:</span>
                    <span>2.3 Carats</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>Scan Date:</span>
                    <span>{new Date().toISOString().split('T')[0]}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-16 bg-secondary p-8 rounded-lg">
          <h3 className="text-2xl font-heading font-semibold text-foreground mb-6">Submit Your Gemstone for Certification</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-muted p-6 rounded-lg">
              <h4 className="text-xl font-heading font-semibold text-foreground mb-3">Standard Package</h4>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">Basic 3D Scanning</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">GIA Certification</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">NFT Minting</span>
                </li>
              </ul>
              <p className="text-accent font-semibold text-xl mb-4">2.5 CRGV</p>
              <Button className="w-full">Select</Button>
            </div>
            
            <div className="bg-muted p-6 rounded-lg border-2 border-primary">
              <div className="bg-primary/20 text-primary text-xs font-semibold px-2 py-1 rounded-full w-fit mb-2">Most Popular</div>
              <h4 className="text-xl font-heading font-semibold text-foreground mb-3">Premium Package</h4>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">High-Res 3D Scanning</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">GIA Certification</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">NFT Minting</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">Metaverse Display</span>
                </li>
              </ul>
              <p className="text-accent font-semibold text-xl mb-4">5.0 CRGV</p>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Select</Button>
            </div>
            
            <div className="bg-muted p-6 rounded-lg">
              <h4 className="text-xl font-heading font-semibold text-foreground mb-3">Enterprise Package</h4>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">Ultra HD 3D Scanning</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">GIA + Additional Labs</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">NFT Minting</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-foreground/80">VIP Metaverse Gallery</span>
                </li>
              </ul>
              <p className="text-accent font-semibold text-xl mb-4">12.0 CRGV</p>
              <Button className="w-full">Select</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationProcess;
