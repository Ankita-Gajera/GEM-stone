/**
 * Color Picker Testing Component - Debug and validation tool
 */

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AdvancedColorPicker from '@/components/ui/advanced-color-picker';
import { validateColorPickerState, safeBlendColors } from '@/utils/colorValidation';

interface ColorValue {
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
}

export default function ColorPickerTester() {
  const [primaryColor, setPrimaryColor] = useState<ColorValue>({
    hex: '#FF0000',
    rgb: { r: 255, g: 0, b: 0 },
    hsl: { h: 0, s: 100, l: 50 }
  });

  const [secondaryColor, setSecondaryColor] = useState<ColorValue>({
    hex: '#0000FF',
    rgb: { r: 0, g: 0, b: 255 },
    hsl: { h: 240, s: 100, l: 50 }
  });

  const [blendMode, setBlendMode] = useState('linear');
  const [blendRatio, setBlendRatio] = useState(50);
  const [testResults, setTestResults] = useState<string[]>([]);

  const handleColorChange = (primary: ColorValue, secondary: ColorValue, mode: string, ratio: number) => {
    setPrimaryColor(primary);
    setSecondaryColor(secondary);
    setBlendMode(mode);
    setBlendRatio(ratio);
  };

  const runTests = () => {
    const results: string[] = [];
    
    // Test 1: Color validation
    const validation = validateColorPickerState(primaryColor, secondaryColor, blendRatio);
    results.push(`✓ Color validation: ${validation.valid ? 'PASS' : 'FAIL'}`);
    if (!validation.valid) {
      results.push(`  Errors: ${validation.errors.join(', ')}`);
    }

    // Test 2: Color blending
    const blendedColor = safeBlendColors(primaryColor, secondaryColor, blendMode, blendRatio);
    results.push(`✓ Color blending: ${blendedColor ? 'PASS' : 'FAIL'}`);

    // Test 3: Edge cases
    const edgeTests = [
      { name: 'Zero blend ratio', ratio: 0 },
      { name: 'Full blend ratio', ratio: 100 },
      { name: 'Invalid blend ratio', ratio: -10 },
      { name: 'Invalid blend ratio high', ratio: 150 }
    ];

    edgeTests.forEach(test => {
      const result = safeBlendColors(primaryColor, secondaryColor, blendMode, test.ratio);
      results.push(`✓ ${test.name}: ${result ? 'PASS' : 'FAIL'}`);
    });

    // Test 4: Blend modes
    const blendModes = ['linear', 'multiply', 'screen', 'overlay', 'invalid'];
    blendModes.forEach(mode => {
      const result = safeBlendColors(primaryColor, secondaryColor, mode, 50);
      results.push(`✓ Blend mode '${mode}': ${result ? 'PASS' : 'FAIL'}`);
    });

    // Test 5: Extreme color values
    const extremeColor1: ColorValue = {
      hex: '#000000',
      rgb: { r: 0, g: 0, b: 0 },
      hsl: { h: 0, s: 0, l: 0 }
    };
    const extremeColor2: ColorValue = {
      hex: '#FFFFFF',
      rgb: { r: 255, g: 255, b: 255 },
      hsl: { h: 0, s: 0, l: 100 }
    };
    
    const extremeBlend = safeBlendColors(extremeColor1, extremeColor2, 'linear', 50);
    results.push(`✓ Extreme colors (black/white): ${extremeBlend ? 'PASS' : 'FAIL'}`);

    setTestResults(results);
  };

  const testPredefinedColors = () => {
    const testColors = [
      { name: 'Ruby Red', hex: '#E0115F' },
      { name: 'Sapphire Blue', hex: '#0F52BA' },
      { name: 'Emerald Green', hex: '#50C878' },
      { name: 'Diamond Clear', hex: '#F8F8FF' },
      { name: 'Amethyst Purple', hex: '#9966CC' }
    ];

    const results: string[] = [];
    
    testColors.forEach(color => {
      // Test color parsing and validation
      try {
        const rgb = {
          r: parseInt(color.hex.substr(1, 2), 16),
          g: parseInt(color.hex.substr(3, 2), 16),
          b: parseInt(color.hex.substr(5, 2), 16)
        };
        
        const testColor: ColorValue = {
          hex: color.hex,
          rgb,
          hsl: { h: 0, s: 50, l: 50 } // Simplified for test
        };

        const blend = safeBlendColors(testColor, primaryColor, 'linear', 50);
        results.push(`✓ ${color.name} (${color.hex}): ${blend ? 'PASS' : 'FAIL'}`);
      } catch (error) {
        results.push(`✗ ${color.name} (${color.hex}): FAIL - ${error}`);
      }
    });

    setTestResults(prev => [...prev, '--- Gemstone Color Tests ---', ...results]);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Color Picker Testing & Validation</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium mb-3">Test Controls</h3>
            <div className="space-y-3">
              <Button onClick={runTests} className="w-full">
                Run Validation Tests
              </Button>
              <Button onClick={testPredefinedColors} variant="outline" className="w-full">
                Test Gemstone Colors
              </Button>
              <Button 
                onClick={() => setTestResults([])} 
                variant="outline" 
                className="w-full"
              >
                Clear Results
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-3">Current State</h3>
            <div className="space-y-2 text-sm">
              <div>Primary: {primaryColor.hex}</div>
              <div>Secondary: {secondaryColor.hex}</div>
              <div>Blend Mode: {blendMode}</div>
              <div>Blend Ratio: {blendRatio}%</div>
            </div>
          </div>
        </div>

        {testResults.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-3">Test Results</h3>
            <div className="bg-muted/50 p-4 rounded-lg max-h-60 overflow-y-auto">
              {testResults.map((result, index) => (
                <div key={index} className="text-sm font-mono mb-1">
                  {result.includes('PASS') ? (
                    <span className="text-green-600">{result}</span>
                  ) : result.includes('FAIL') ? (
                    <span className="text-red-600">{result}</span>
                  ) : (
                    <span className="text-foreground">{result}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-medium mb-4">Interactive Color Picker</h3>
        <AdvancedColorPicker
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          blendMode={blendMode}
          blendRatio={blendRatio}
          gemstoneType="Sapphire"
          onColorChange={handleColorChange}
        />
      </Card>
    </div>
  );
}