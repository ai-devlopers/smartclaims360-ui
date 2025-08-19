import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { claimsApi, ClaimRequest, ClaimType } from '@/api/client';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';

export function NewClaim() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ClaimRequest>({
    claimantName: '',
    claimAmount: 0,
    claimType: 'AUTO' as ClaimType,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.claimantName.trim()) {
      newErrors.claimantName = 'Claimant name is required';
    }

    if (formData.claimAmount <= 0) {
      newErrors.claimAmount = 'Claim amount must be greater than 0';
    }

    if (!formData.claimType) {
      newErrors.claimType = 'Claim type is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const newClaim = await claimsApi.createClaim(formData);
      toast.success('Claim created successfully!');
      navigate(`/claims/${newClaim.id}`);
    } catch (error) {
      console.error('Failed to create claim:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to create claim');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof ClaimRequest, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/claims')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Claims
        </Button>
        <h1 className="text-3xl font-bold text-gray-900">Create New Claim</h1>
        <p className="text-gray-600">Submit a new insurance claim for processing</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Claim Information</CardTitle>
          <CardDescription>
            Please provide accurate information for your insurance claim
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="claimantName">Claimant Name *</Label>
              <Input
                id="claimantName"
                type="text"
                placeholder="Enter full name"
                value={formData.claimantName}
                onChange={(e) => handleInputChange('claimantName', e.target.value)}
                className={errors.claimantName ? 'border-red-500' : ''}
              />
              {errors.claimantName && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{errors.claimantName}</AlertDescription>
                </Alert>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="claimAmount">Claim Amount ($) *</Label>
              <Input
                id="claimAmount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={formData.claimAmount || ''}
                onChange={(e) => handleInputChange('claimAmount', parseFloat(e.target.value) || 0)}
                className={errors.claimAmount ? 'border-red-500' : ''}
              />
              {errors.claimAmount && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{errors.claimAmount}</AlertDescription>
                </Alert>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="claimType">Claim Type *</Label>
              <Select
                value={formData.claimType}
                onValueChange={(value) => handleInputChange('claimType', value as ClaimType)}
              >
                <SelectTrigger className={errors.claimType ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Select claim type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AUTO">Auto Insurance</SelectItem>
                  <SelectItem value="HEALTH">Health Insurance</SelectItem>
                  <SelectItem value="PROPERTY">Property Insurance</SelectItem>
                  <SelectItem value="LIFE">Life Insurance</SelectItem>
                </SelectContent>
              </Select>
              {errors.claimType && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{errors.claimType}</AlertDescription>
                </Alert>
              )}
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/claims')}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Create Claim
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
