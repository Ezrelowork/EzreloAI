import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard, Loader2, Shield, CheckCircle, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import CyberpunkBackground from '@/components/cyberpunk-background';
import GlassPanel from '@/components/glass-panel';
import { useLocation } from 'wouter';

export default function ClientDashboard() {
  const [, setLocation] = useLocation();
  const [showPayForm, setShowPayForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [testMode, setTestMode] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    fromAddress: '',
    fromCity: '',
    fromState: '',
    fromZip: '',
    toAddress: '',
    toCity: '',
    toState: '',
    toZip: '',
    moveDate: '',
    householdSize: '',
    budget: '',
    moveType: 'residential',
    priorityServices: []
  });
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleShowPayment = () => {
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1280;
    if (isDesktop) {
      setShowPayForm(true);
    } else {
      setShowPayForm(true);
    }
  };

  const handlePurchase = async () => {
    setIsPurchasing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Send data to Google Sheets (you'll need to implement this)
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          paymentMethod,
          testMode,
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        setPaymentSuccess(true);
        toast({
          title: 'Payment Successful! 🎉',
          description: 'Your moving guide will be delivered to your email within 24 hours.'
        });
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      toast({
        title: 'Payment Failed',
        description: 'Please try again or contact support.',
        variant: 'destructive'
      });
    } finally {
      setIsPurchasing(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <CyberpunkBackground />
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <GlassPanel className="p-8 max-w-md w-full text-center">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-4">Payment Successful!</h1>
            <p className="text-gray-300 mb-6">
              Your moving guide will be delivered to <strong>{formData.email}</strong> within 24 hours.
            </p>
            <Button
              onClick={() => setLocation('/')}
              className="w-full bg-cyan-600 hover:bg-cyan-700"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </GlassPanel>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <CyberpunkBackground />
      
      <div className="relative z-10 min-h-screen p-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="ghost"
              onClick={() => setLocation('/')}
              className="text-gray-300 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-white">Moving Guide Generator</h1>
            <div></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="space-y-6">
              <div className="hud-section p-6">
                <h2 className="text-xl font-bold text-white mb-4">Your Move Details</h2>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm text-gray-300">Full Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="mt-1 bg-gray-900 border-gray-700 text-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-300">Email Address *</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="mt-1 bg-gray-900 border-gray-700 text-white"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-gray-300">From Address *</Label>
                      <Input
                        value={formData.fromAddress}
                        onChange={(e) => handleInputChange('fromAddress', e.target.value)}
                        className="mt-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="123 Main St"
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-gray-300">To Address *</Label>
                      <Input
                        value={formData.toAddress}
                        onChange={(e) => handleInputChange('toAddress', e.target.value)}
                        className="mt-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="456 Oak Ave"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label className="text-sm text-gray-300">From City</Label>
                      <Input
                        value={formData.fromCity}
                        onChange={(e) => handleInputChange('fromCity', e.target.value)}
                        className="mt-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-gray-300">From State</Label>
                      <Select value={formData.fromState} onValueChange={(value) => handleInputChange('fromState', value)}>
                        <SelectTrigger className="mt-1 bg-gray-900 border-gray-700 text-white">
                          <SelectValue placeholder="State" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-700">
                          {['CA', 'NY', 'TX', 'FL', 'IL', 'PA', 'OH', 'GA', 'NC', 'MI'].map((state) => (
                            <SelectItem key={state} value={state}>{state}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-300">From ZIP</Label>
                      <Input
                        value={formData.fromZip}
                        onChange={(e) => handleInputChange('fromZip', e.target.value)}
                        className="mt-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="12345"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label className="text-sm text-gray-300">To City</Label>
                      <Input
                        value={formData.toCity}
                        onChange={(e) => handleInputChange('toCity', e.target.value)}
                        className="mt-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-gray-300">To State</Label>
                      <Select value={formData.toState} onValueChange={(value) => handleInputChange('toState', value)}>
                        <SelectTrigger className="mt-1 bg-gray-900 border-gray-700 text-white">
                          <SelectValue placeholder="State" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-700">
                          {['CA', 'NY', 'TX', 'FL', 'IL', 'PA', 'OH', 'GA', 'NC', 'MI'].map((state) => (
                            <SelectItem key={state} value={state}>{state}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-300">To ZIP</Label>
                      <Input
                        value={formData.toZip}
                        onChange={(e) => handleInputChange('toZip', e.target.value)}
                        className="mt-1 bg-gray-900 border-gray-700 text-white"
                        placeholder="12345"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-gray-300">Move Date</Label>
                      <Input
                        type="date"
                        value={formData.moveDate}
                        onChange={(e) => handleInputChange('moveDate', e.target.value)}
                        className="mt-1 bg-gray-900 border-gray-700 text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-gray-300">Household Size</Label>
                      <Select value={formData.householdSize} onValueChange={(value) => handleInputChange('householdSize', value)}>
                        <SelectTrigger className="mt-1 bg-gray-900 border-gray-700 text-white">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-700">
                          {['1 person', '2 people', '3-4 people', '5+ people'].map((size) => (
                            <SelectItem key={size} value={size}>{size}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-300">Budget Range</Label>
                    <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                      <SelectTrigger className="mt-1 bg-gray-900 border-gray-700 text-white">
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border-gray-700">
                        {['Under $1,000', '$1,000 - $2,500', '$2,500 - $5,000', '$5,000+'].map((budget) => (
                          <SelectItem key={budget} value={budget}>{budget}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="space-y-6">
              <PaymentPanel
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                testMode={testMode}
                setTestMode={setTestMode}
                formData={formData}
                onInputChange={handleInputChange}
                onPurchase={handlePurchase}
                isPurchasing={isPurchasing}
                fillHeight
              />
            </div>
          </div>
        </div>
      </div>

      {/* Payment Sheet for Mobile */}
      <Sheet open={showPayForm} onOpenChange={setShowPayForm}>
        <SheetContent side="right" className="w-full sm:max-w-sm bg-gray-950 text-white xl:hidden">
          <SheetHeader>
            <SheetTitle>Purchase Moving Guide</SheetTitle>
            <SheetDescription>One-time purchase unlocks 1 guide.</SheetDescription>
          </SheetHeader>
          <div className="mt-4">
            <PaymentPanel
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              testMode={testMode}
              setTestMode={setTestMode}
              formData={formData}
              onInputChange={handleInputChange}
              onPurchase={handlePurchase}
              isPurchasing={isPurchasing}
              showCancel
              onCancel={() => setShowPayForm(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

const STATE_OPTIONS = ['CA', 'NY', 'TX', 'FL', 'IL', 'PA', 'OH', 'GA', 'NC', 'MI'];

interface PaymentPanelProps {
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  testMode: boolean;
  setTestMode: (value: boolean) => void;
  formData: Record<string, string>;
  onInputChange: (field: string, value: string) => void;
  onPurchase: () => Promise<void>;
  isPurchasing: boolean;
  showCancel?: boolean;
  onCancel?: () => void;
  fillHeight?: boolean;
  highlight?: boolean;
}

function PaymentPanel({
  paymentMethod,
  setPaymentMethod,
  testMode,
  setTestMode,
  formData,
  onInputChange,
  onPurchase,
  isPurchasing,
  showCancel,
  onCancel,
  fillHeight = false,
  highlight = false,
}: PaymentPanelProps) {
  const card = (
    <Card className={cn('bg-gray-900/95 border-gray-700/70 shadow-xl w-full', fillHeight ? 'flex-1 flex flex-col' : '', highlight && 'ring-2 ring-cyan-400 shadow-cyan-500/30')}>
      <CardHeader className="pb-3 space-y-2">
        <CardTitle className="text-base text-cyan-300 flex items-center gap-2">
          <CreditCard className="h-4 w-4" />
          Purchase Moving Guide
        </CardTitle>
        <p className="text-xs text-gray-400">
          One-time purchase unlocks 1 guide with movers, utilities, and local services.
        </p>
        <label className="flex items-center gap-2 text-xs text-gray-300">
          <input
            type="checkbox"
            className="h-3.5 w-3.5 rounded border-gray-600 bg-gray-800"
            checked={testMode}
            onChange={(e) => setTestMode(e.target.checked)}
          />
          Test Mode (bypass card validation)
        </label>
      </CardHeader>
      <CardContent className={cn('space-y-4', fillHeight ? 'flex-1 flex flex-col' : '')}>
        <div className="rounded-md border border-gray-700/70 bg-gray-900/60 px-3 py-2 text-sm text-gray-200 flex items-center justify-between">
          <span>Moving Guide</span>
          <span className="text-cyan-300 font-semibold">$9.95</span>
        </div>

        <div>
          <Label className="mb-1 block text-xs text-gray-300">Payment Method</Label>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={paymentMethod === 'card' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setPaymentMethod('card')}
              className={cn('h-9 text-xs flex items-center justify-center gap-1', paymentMethod === 'card' ? '' : 'border-gray-600 text-gray-300')}
            >
              <CreditCard className="h-3.5 w-3.5" />
              Card
            </Button>
            <Button
              variant={paymentMethod === 'paypal' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setPaymentMethod('paypal')}
              className={cn('h-9 text-xs flex items-center justify-center gap-1', paymentMethod === 'paypal' ? '' : 'border-gray-600 text-gray-300')}
            >
              <Shield className="h-3.5 w-3.5" />
              PayPal
            </Button>
          </div>
        </div>

        {paymentMethod === 'card' ? (
          <div className="space-y-3 text-xs">
            <div>
              <Label className="text-xs text-gray-300">Card Number *</Label>
              <Input
                type="text"
                placeholder="1234 5678 9012 3456"
                disabled={testMode}
                onChange={(e) => onInputChange('cardNumber', e.target.value)}
                className="mt-1 h-9 bg-gray-900 border-gray-700 text-sm text-white placeholder:text-gray-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs text-gray-300">Expiry *</Label>
                <Input
                  type="text"
                  placeholder="MM/YY"
                  disabled={testMode}
                  onChange={(e) => onInputChange('expiry', e.target.value)}
                  className="mt-1 h-9 bg-gray-900 border-gray-700 text-sm text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label className="text-xs text-gray-300">CVV *</Label>
                <Input
                  type="text"
                  placeholder="123"
                  disabled={testMode}
                  onChange={(e) => onInputChange('cvv', e.target.value)}
                  className="mt-1 h-9 bg-gray-900 border-gray-700 text-sm text-white placeholder:text-gray-500"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-md border border-blue-500/40 bg-blue-500/10 px-4 py-6 text-center text-xs text-blue-200">
            PayPal checkout is coming soon.
          </div>
        )}

        <div className={cn('flex gap-2', showCancel ? 'pt-2' : 'pt-1', fillHeight ? 'mt-auto' : '')}>
          {showCancel && (
            <Button
              variant="outline"
              onClick={onCancel}
              className="h-9 flex-1 border-gray-700 text-gray-300 hover:bg-gray-900"
            >
              Cancel
            </Button>
          )}
          <Button
            onClick={onPurchase}
            disabled={isPurchasing || paymentMethod === 'paypal'}
            className="h-9 flex-1 bg-cyan-600 hover:bg-cyan-700 text-sm"
          >
            {isPurchasing ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing…
              </span>
            ) : (
              testMode ? 'Test Pay Now' : 'Pay Now'
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  if (fillHeight) {
    return <div className="h-full flex">{card}</div>;
  }

  return card;
}
