import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { claimsApi, Claim } from '@/api/client';
import { AlertCircle, ArrowLeft, Calendar, DollarSign, User, FileText, Shield } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { format } from 'date-fns';

const statusColors = {
  NEW: 'bg-blue-100 text-blue-800',
  PROCESSING: 'bg-yellow-100 text-yellow-800',
  APPROVED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
};

const typeIcons = {
  AUTO: '🚗',
  HEALTH: '🏥',
  PROPERTY: '🏠',
  LIFE: '👤',
};

export function ClaimDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [claim, setClaim] = useState<Claim | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClaim = async () => {
      if (!id) {
        setError('Claim ID is required');
        setLoading(false);
        return;
      }

      try {
        const data = await claimsApi.getClaimById(id);
        setClaim(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch claim');
      } finally {
        setLoading(false);
      }
    };

    fetchClaim();
  }, [id]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || !claim) {
    return (
      <div className="p-6">
        <Button variant="ghost" onClick={() => navigate('/claims')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Claims
        </Button>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error || 'Claim not found'}</AlertDescription>
        </Alert>
      </div>
    );
  }

  const getRiskLevel = (fraudScore: number) => {
    if (fraudScore > 0.7) return { level: 'High Risk', color: 'text-red-600' };
    if (fraudScore > 0.4) return { level: 'Medium Risk', color: 'text-yellow-600' };
    return { level: 'Low Risk', color: 'text-green-600' };
  };

  const riskInfo = claim.fraudScore !== null && claim.fraudScore !== undefined 
    ? getRiskLevel(claim.fraudScore) 
    : null;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/claims')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Claims
        </Button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Claim Details</h1>
            <p className="text-gray-600">Claim ID: {claim.id}</p>
          </div>
          <Badge 
            className={statusColors[claim.status as keyof typeof statusColors]}
          >
            {claim.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Claimant Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-500">Full Name</Label>
              <p className="text-lg font-semibold">{claim.claimantName}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-500">Claim Type</Label>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{typeIcons[claim.claimType as keyof typeof typeIcons]}</span>
                <p className="text-lg">{claim.claimType}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Financial Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-500">Claim Amount</Label>
              <p className="text-2xl font-bold text-green-600">
                ${claim.claimAmount.toLocaleString()}
              </p>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-500">Status</Label>
              <Badge 
                className={statusColors[claim.status as keyof typeof statusColors]}
              >
                {claim.status}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <Label className="text-sm font-medium text-gray-500">Created Date</Label>
              <p className="text-lg">{format(new Date(claim.createdAt), 'PPP')}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Fraud Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            {riskInfo ? (
              <div className="space-y-2">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Fraud Score</Label>
                  <p className="text-2xl font-bold">
                    {(claim.fraudScore! * 100).toFixed(0)}%
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Risk Level</Label>
                  <p className={`text-lg font-semibold ${riskInfo.color}`}>
                    {riskInfo.level}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Fraud analysis pending</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Actions
          </CardTitle>
          <CardDescription>
            Available actions for this claim
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button variant="outline">
              Update Status
            </Button>
            <Button variant="outline">
              Add Note
            </Button>
            <Button variant="outline">
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Label({ className, children, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className || ''}`} {...props}>
      {children}
    </label>
  );
}
