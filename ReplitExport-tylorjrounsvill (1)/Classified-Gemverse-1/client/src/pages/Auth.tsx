/**
 * # Copyright (c) 2025 Tylor J Rounsville / Classified Rare Gems All rights reserved.
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Gem, Lock, Mail, User, Shield, AlertTriangle } from 'lucide-react';

interface AuthFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export default function Auth() {
  const [formData, setFormData] = useState<AuthFormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [showAgreement, setShowAgreement] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: keyof AuthFormData, value: string | boolean) => {
    // Sanitize string inputs
    if (typeof value === 'string') {
      value = value.replace(/[<>]/g, '').trim();
    }
    
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateSignUp = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Enhanced username validation
    const sanitizedUsername = formData.username?.trim();
    if (!sanitizedUsername || sanitizedUsername.length < 3) {
      newErrors.username = 'Username must be at least 3 characters long';
    } else if (sanitizedUsername.length > 30) {
      newErrors.username = 'Username must be less than 30 characters';
    } else if (!/^[a-zA-Z0-9_-]+$/.test(sanitizedUsername)) {
      newErrors.username = 'Username can only contain letters, numbers, underscores, and hyphens';
    }

    // Enhanced email validation
    if (!formData.email || !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (formData.email.length > 254) {
      newErrors.email = 'Email address is too long';
    }

    // Enhanced password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else {
      const passwordIssues: string[] = [];
      
      if (formData.password.length < 8) {
        passwordIssues.push('at least 8 characters');
      }
      
      if (!/[A-Z]/.test(formData.password)) {
        passwordIssues.push('one uppercase letter');
      }
      
      if (!/[a-z]/.test(formData.password)) {
        passwordIssues.push('one lowercase letter');
      }
      
      if (!/\d/.test(formData.password)) {
        passwordIssues.push('one number');
      }
      
      if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password)) {
        passwordIssues.push('one special character');
      }
      
      // Check for common weak passwords
      const commonPasswords = ['password', '123456', 'qwerty', 'admin', 'letmein', 'welcome'];
      if (commonPasswords.includes(formData.password.toLowerCase())) {
        passwordIssues.push('a less common password');
      }
      
      if (passwordIssues.length > 0) {
        newErrors.password = `Password must contain ${passwordIssues.join(', ')}`;
      }
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSignIn = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.username) {
      newErrors.username = 'Username is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateSignUp()) return;

    setIsLoading(true);
    try {
      // Implementation would go here
      console.log('Sign up:', formData);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    } catch (error) {
      console.error('Sign up error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!validateSignIn()) return;

    setIsLoading(true);
    try {
      // Implementation would go here
      console.log('Sign in:', { username: formData.username, password: formData.password });
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    } catch (error) {
      console.error('Sign in error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const UserAgreement = () => (
    <div className="space-y-6 text-sm text-muted-foreground max-h-96 overflow-y-auto">
      <div className="text-center">
        <h2 className="text-xl font-bold text-foreground mb-2">CLASSIFIED RARE GEMS USER AGREEMENT</h2>
        <p className="text-xs">Last Updated: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="space-y-4">
        <section>
          <h3 className="font-semibold text-foreground mb-2">1. ACCEPTANCE OF TERMS</h3>
          <p>
            By accessing or using the Classified Rare Gems platform ("Platform"), you agree to be bound by these Terms of Service ("Agreement"). 
            If you do not agree to all terms, you may not access or use the Platform.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">2. DISCLAIMER OF WARRANTIES AND LIMITATION OF LIABILITY</h3>
          <div className="space-y-2">
            <p><strong>2.1 No Warranties:</strong> THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.</p>
            
            <p><strong>2.2 Investment Risk:</strong> GEMSTONE INVESTMENTS CARRY SIGNIFICANT RISK. VALUES CAN FLUCTUATE AND YOU MAY LOSE YOUR ENTIRE INVESTMENT. PAST PERFORMANCE DOES NOT GUARANTEE FUTURE RESULTS.</p>
            
            <p><strong>2.3 No Financial Advice:</strong> Information provided is for educational purposes only and does not constitute investment, financial, legal, or professional advice.</p>
            
            <p><strong>2.4 Limitation of Liability:</strong> IN NO EVENT SHALL CLASSIFIED RARE GEMS, ITS OFFICERS, DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, OR INVESTMENTS.</p>
          </div>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">3. USER RESPONSIBILITIES AND RISKS</h3>
          <div className="space-y-2">
            <p><strong>3.1 Due Diligence:</strong> You are solely responsible for conducting your own research and due diligence before making any investment decisions.</p>
            
            <p><strong>3.2 Financial Risk:</strong> You acknowledge that cryptocurrency and gemstone investments are highly speculative and volatile. You may lose all invested capital.</p>
            
            <p><strong>3.3 Regulatory Compliance:</strong> You are responsible for compliance with all applicable laws and regulations in your jurisdiction.</p>
            
            <p><strong>3.4 Security:</strong> You are responsible for maintaining the security of your account credentials and private keys.</p>
          </div>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">4. PLATFORM RISKS AND DISCLAIMERS</h3>
          <div className="space-y-2">
            <p><strong>4.1 Technology Risks:</strong> Blockchain technology, smart contracts, and cryptocurrencies involve inherent risks including but not limited to technical failures, hacking, and regulatory changes.</p>
            
            <p><strong>4.2 Market Volatility:</strong> Digital asset and gemstone markets are extremely volatile and unpredictable.</p>
            
            <p><strong>4.3 Liquidity Risk:</strong> There is no guarantee that you will be able to sell your assets when desired or at expected prices.</p>
            
            <p><strong>4.4 Third-Party Services:</strong> The Platform may integrate with third-party services. We are not responsible for the performance, availability, or security of such services.</p>
          </div>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">5. INDEMNIFICATION</h3>
          <p>
            You agree to indemnify, defend, and hold harmless Classified Rare Gems and its affiliates from any claims, damages, losses, costs, or expenses 
            (including reasonable attorneys' fees) arising from or relating to your use of the Platform, violation of this Agreement, or infringement of any rights of another.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">6. REGULATORY DISCLAIMER</h3>
          <p>
            This Platform has not been approved or endorsed by any regulatory authority. Digital assets and gemstone investments may not be suitable for all investors. 
            Consult with qualified financial, legal, and tax advisors before making investment decisions.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">7. PROHIBITED USES</h3>
          <div className="space-y-1">
            <p>You may not use the Platform for:</p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Money laundering or terrorist financing</li>
              <li>Fraud or market manipulation</li>
              <li>Violating applicable laws or regulations</li>
              <li>Infringing intellectual property rights</li>
              <li>Distributing malware or harmful code</li>
            </ul>
          </div>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">8. TERMINATION</h3>
          <p>
            We may suspend or terminate your access to the Platform at any time, with or without cause, with or without notice. 
            Upon termination, your right to use the Platform ceases immediately.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">9. GOVERNING LAW AND DISPUTE RESOLUTION</h3>
          <p>
            This Agreement shall be governed by and construed in accordance with the laws of [JURISDICTION]. 
            Any disputes shall be resolved through binding arbitration in accordance with the rules of [ARBITRATION ORGANIZATION].
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">10. MODIFICATIONS</h3>
          <p>
            We reserve the right to modify this Agreement at any time. Continued use of the Platform after modifications constitutes acceptance of the updated terms.
          </p>
        </section>

        <section>
          <h3 className="font-semibold text-foreground mb-2">11. CONTACT INFORMATION</h3>
          <p>
            For questions about this Agreement, contact us at: legal@classifiedraregems.com
          </p>
        </section>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <h4 className="font-semibold text-red-800">IMPORTANT RISK WARNING</h4>
          </div>
          <p className="text-red-700 text-sm">
            INVESTMENT IN GEMSTONES, CRYPTOCURRENCIES, AND DIGITAL ASSETS IS HIGHLY SPECULATIVE AND INVOLVES SUBSTANTIAL RISK OF LOSS. 
            ONLY INVEST WHAT YOU CAN AFFORD TO LOSE. THIS PLATFORM IS NOT REGULATED AS A FINANCIAL INSTITUTION. 
            NO GOVERNMENT AGENCY HAS REVIEWED OR APPROVED THIS PLATFORM OR ITS OFFERINGS.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gem className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">
              Classified <span className="text-gradient-gold">Rare</span> <span className="text-accent">GemVerse</span>
            </h1>
          </div>
          <p className="text-muted-foreground">Access your gemstone portfolio</p>
        </div>

        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle className="text-center text-foreground">Welcome</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="signin" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="signin-username">Username</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signin-username"
                      placeholder="Enter your username"
                      className="pl-10"
                      value={formData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                    />
                  </div>
                  {errors.username && <p className="text-sm text-red-500">{errors.username}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signin-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signin-password"
                      type="password"
                      placeholder="Enter your password"
                      className="pl-10"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                    />
                  </div>
                  {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                </div>

                <Button
                  className="w-full"
                  onClick={handleSignIn}
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>

                <div className="text-center">
                  <Button variant="link" className="text-sm">
                    Forgot your password?
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="signup-username">Username</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signup-username"
                      placeholder="Choose a username"
                      className="pl-10"
                      value={formData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                    />
                  </div>
                  {errors.username && <p className="text-sm text-red-500">{errors.username}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="Enter your email"
                      className="pl-10"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  </div>
                  {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="Create a password"
                      className="pl-10"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                    />
                  </div>
                  {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="Confirm your password"
                      className="pl-10"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    />
                  </div>
                  {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword}</p>}
                </div>

                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => handleInputChange('agreeToTerms', checked as boolean)}
                    />
                    <div className="space-y-1">
                      <Label
                        htmlFor="terms"
                        className="text-sm font-normal cursor-pointer"
                      >
                        I agree to the{' '}
                        <Button
                          variant="link"
                          className="p-0 h-auto font-semibold text-primary"
                          onClick={() => setShowAgreement(true)}
                        >
                          Terms of Service and User Agreement
                        </Button>
                      </Label>
                      {errors.agreeToTerms && <p className="text-sm text-red-500">{errors.agreeToTerms}</p>}
                    </div>
                  </div>

                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="text-xs">
                      By signing up, you acknowledge that gemstone and cryptocurrency investments carry significant risk and you may lose your entire investment.
                    </AlertDescription>
                  </Alert>
                </div>

                <Button
                  className="w-full"
                  onClick={handleSignUp}
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* User Agreement Modal */}
        {showAgreement && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-4xl max-h-[90vh] bg-background">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  User Agreement & Terms of Service
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAgreement(false)}
                >
                  ×
                </Button>
              </CardHeader>
              <CardContent>
                <UserAgreement />
                <div className="flex gap-3 mt-6 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setShowAgreement(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      handleInputChange('agreeToTerms', true);
                      setShowAgreement(false);
                    }}
                    className="flex-1"
                  >
                    I Agree to Terms
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}