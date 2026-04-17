export type ClaimStatus = 'approved' | 'pending' | 'denied' | 'flagged'
export type ClaimCategory = 'medical' | 'pharmacy' | 'dental' | 'vision' | 'mental_health'

export interface Claim {
  id: string
  memberId: string
  memberName: string
  date: string
  provider: string
  category: ClaimCategory
  description: string
  billedAmount: number
  allowedAmount: number
  paidAmount: number
  status: ClaimStatus
  riskScore: number
  flags: string[]
}

export interface Member {
  id: string
  name: string
  email: string
  plan: string
  enrolledSince: string
  totalClaims: number
  ytdSpend: number
  riskLevel: 'low' | 'medium' | 'high'
  conditions: string[]
}

export interface MonthlySpend {
  month: string
  medical: number
  pharmacy: number
  dental: number
  vision: number
  mental_health: number
}

export interface SavingsOpportunity {
  id: string
  category: string
  title: string
  description: string
  potentialSavings: number
  priority: 'high' | 'medium' | 'low'
  type: 'fraud' | 'waste' | 'optimization' | 'generic'
}

export interface KPIData {
  totalSpend: number
  totalSpendTrend: number
  activeClaims: number
  activeClaimsTrend: number
  flaggedClaims: number
  flaggedClaimsTrend: number
  potentialSavings: number
  potentialSavingsTrend: number
  membersEnrolled: number
  healthScore: number
}
