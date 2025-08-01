/**
 * Settings Page - App Configuration and Preferences
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Settings as SettingsIcon, 
  Type, 
  Eye, 
  Palette, 
  Monitor, 
  Moon, 
  Sun,
  RotateCcw,
  Save
} from 'lucide-react';

interface AppSettings {
  textScale: number;
  viewMode: 'basic' | 'advanced';
  theme: 'light' | 'dark' | 'system';
  compactMode: boolean;
  animations: boolean;
  highContrast: boolean;
  fontSize: 'small' | 'medium' | 'large' | 'xl';
}

export default function Settings() {
  const [settings, setSettings] = useState<AppSettings>({
    textScale: 100,
    viewMode: 'advanced',
    theme: 'system',
    compactMode: false,
    animations: true,
    highContrast: false,
    fontSize: 'medium'
  });

  const [previewMode, setPreviewMode] = useState(false);

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('app-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings({ ...settings, ...parsed });
      } catch (error) {
        console.warn('Failed to parse saved settings');
      }
    }
  }, []);

  // Apply settings to the document
  useEffect(() => {
    const root = document.documentElement;
    
    // Apply text scaling
    root.style.setProperty('--text-scale', `${settings.textScale / 100}`);
    
    // Apply font size class
    root.className = root.className.replace(/\btext-scale-\w+\b/g, '');
    root.classList.add(`text-scale-${settings.fontSize}`);
    
    // Apply view mode class
    root.className = root.className.replace(/\bview-mode-\w+\b/g, '');
    root.classList.add(`view-mode-${settings.viewMode}`);
    
    // Apply compact mode
    if (settings.compactMode) {
      root.classList.add('compact-mode');
    } else {
      root.classList.remove('compact-mode');
    }
    
    // Apply high contrast
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Apply animations preference
    if (!settings.animations) {
      root.classList.add('no-animations');
    } else {
      root.classList.remove('no-animations');
    }
  }, [settings]);

  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    
    if (!previewMode) {
      localStorage.setItem('app-settings', JSON.stringify(newSettings));
    }
  };

  const saveSettings = () => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
    setPreviewMode(false);
  };

  const resetSettings = () => {
    const defaultSettings: AppSettings = {
      textScale: 100,
      viewMode: 'advanced',
      theme: 'system',
      compactMode: false,
      animations: true,
      highContrast: false,
      fontSize: 'medium'
    };
    setSettings(defaultSettings);
    localStorage.setItem('app-settings', JSON.stringify(defaultSettings));
  };

  const fontSizeOptions = [
    { value: 'small', label: 'Small (12px base)', description: 'Compact text for dense layouts' },
    { value: 'medium', label: 'Medium (14px base)', description: 'Standard readable text' },
    { value: 'large', label: 'Large (16px base)', description: 'Larger text for better readability' },
    { value: 'xl', label: 'Extra Large (18px base)', description: 'Maximum readability' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              Application Settings
            </h1>
            <p className="text-muted-foreground">
              Customize your experience and interface preferences
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {previewMode && (
              <Badge variant="secondary" className="text-orange-600">
                Preview Mode
              </Badge>
            )}
            <Badge variant="outline">
              <SettingsIcon className="mr-1 h-3 w-3" />
              Preferences
            </Badge>
          </div>
        </div>
      </div>

      <Tabs defaultValue="display" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="display">Display & Text</TabsTrigger>
          <TabsTrigger value="interface">Interface</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        {/* Display & Text Settings */}
        <TabsContent value="display" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Type className="h-5 w-5" />
                <span>Text & Typography</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Text Scale Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Text Scale</Label>
                  <span className="text-sm text-muted-foreground">{settings.textScale}%</span>
                </div>
                <Slider
                  value={[settings.textScale]}
                  onValueChange={(value) => updateSetting('textScale', value[0])}
                  min={75}
                  max={150}
                  step={5}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">
                  Adjust the overall text size throughout the application
                </p>
              </div>

              {/* Font Size Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Base Font Size</Label>
                <Select value={settings.fontSize} onValueChange={(value: any) => updateSetting('fontSize', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {fontSizeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div>
                          <div className="font-medium">{option.label}</div>
                          <div className="text-xs text-muted-foreground">{option.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Preview Text */}
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Preview</h4>
                <p className="text-foreground/80 mb-2">
                  This is how regular text will appear with your current settings.
                </p>
                <p className="text-sm text-muted-foreground">
                  Small text and interface elements will scale accordingly.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>Accessibility</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">High Contrast Mode</Label>
                  <p className="text-xs text-muted-foreground">Increase color contrast for better visibility</p>
                </div>
                <Switch
                  checked={settings.highContrast}
                  onCheckedChange={(checked) => updateSetting('highContrast', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Interface Settings */}
        <TabsContent value="interface" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Monitor className="h-5 w-5" />
                <span>Interface Mode</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* View Mode Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Application View Mode</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Card 
                    className={`cursor-pointer transition-all ${
                      settings.viewMode === 'basic' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                    }`}
                    onClick={() => updateSetting('viewMode', 'basic')}
                  >
                    <CardContent className="p-4 text-center">
                      <h4 className="font-semibold mb-2">Basic View</h4>
                      <p className="text-sm text-muted-foreground">
                        Simplified interface with essential features only
                      </p>
                    </CardContent>
                  </Card>
                  <Card 
                    className={`cursor-pointer transition-all ${
                      settings.viewMode === 'advanced' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                    }`}
                    onClick={() => updateSetting('viewMode', 'advanced')}
                  >
                    <CardContent className="p-4 text-center">
                      <h4 className="font-semibold mb-2">Advanced View</h4>
                      <p className="text-sm text-muted-foreground">
                        Full interface with all professional tools and features
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Interface Options */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Compact Mode</Label>
                    <p className="text-xs text-muted-foreground">Reduce spacing and padding for denser layouts</p>
                  </div>
                  <Switch
                    checked={settings.compactMode}
                    onCheckedChange={(checked) => updateSetting('compactMode', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Animations</Label>
                    <p className="text-xs text-muted-foreground">Enable smooth transitions and hover effects</p>
                  </div>
                  <Switch
                    checked={settings.animations}
                    onCheckedChange={(checked) => updateSetting('animations', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Advanced Settings */}
        <TabsContent value="advanced" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Preview Mode</Label>
                  <p className="text-xs text-muted-foreground">Test settings without saving permanently</p>
                </div>
                <Switch
                  checked={previewMode}
                  onCheckedChange={setPreviewMode}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t">
        <Button variant="outline" onClick={resetSettings}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset to Defaults
        </Button>
        
        <div className="flex items-center space-x-2">
          {previewMode && (
            <Button onClick={saveSettings}>
              <Save className="mr-2 h-4 w-4" />
              Save Settings
            </Button>
          )}
          <Badge variant="secondary" className="text-green-600">
            Settings Auto-saved
          </Badge>
        </div>
      </div>
    </div>
  );
}