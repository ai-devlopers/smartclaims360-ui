
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8081';

export type ClaimType = 'AUTO' | 'HEALTH' | 'PROPERTY' | 'LIFE';
export type ClaimStatus = 'NEW' | 'PROCESSING' | 'APPROVED' | 'REJECTED';

export interface Claim {
  id: string;
  claimantName: string;
  claimAmount: number;
  claimType: ClaimType;
  status: ClaimStatus;
  createdAt: string;
  fraudScore?: number;
}

export interface ClaimRequest {
  claimantName: string;
  claimAmount: number;
  claimType: ClaimType;
}

export interface ValidationResponse {
  valid: boolean;
  reasons: string[];
  llmHints: string[];
}

export interface FraudScoreResponse {
  fraudScore: number;
  riskLevel: string;
  explanation: string;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new ApiError(response.status, `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(0, `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export const claimsApi = {
  getAllClaims: (): Promise<Claim[]> => 
    apiRequest<Claim[]>('/claims'),

  getClaimById: (id: string): Promise<Claim> => 
    apiRequest<Claim>(`/claims/${id}`),

  createClaim: (claim: ClaimRequest): Promise<Claim> => 
    apiRequest<Claim>('/claims', {
      method: 'POST',
      body: JSON.stringify(claim),
    }),

  validateClaim: (claim: ClaimRequest): Promise<ValidationResponse> => 
    apiRequest<ValidationResponse>('/claims/validate', {
      method: 'POST',
      body: JSON.stringify(claim),
    }),

  scoreClaim: (claim: ClaimRequest): Promise<FraudScoreResponse> => 
    apiRequest<FraudScoreResponse>('/claims/score', {
      method: 'POST',
      body: JSON.stringify(claim),
    }),

  getClaimSummary: (id: string): Promise<string> => 
    apiRequest<string>(`/claims/${id}/summary`),

  getRoutingSuggestion: (id: string): Promise<{ queue: string; reason: string }> => 
    apiRequest<{ queue: string; reason: string }>(`/claims/${id}/route`),
};

export { ApiError };
