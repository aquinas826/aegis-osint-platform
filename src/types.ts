export interface DnsRecord {
  type: 'MX' | 'SPF' | 'DKIM' | 'DMARC' | 'A' | 'NS' | 'TXT';
  status: 'valid' | 'missing' | 'warning' | 'error';
  value: string;
  description: string;
}

export interface BreachData {
  name: string;
  source: string;
  leakDate: string;
  compromisedData: string[];
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
}

export interface SecurityHeader {
  name: string;
  status: 'configured' | 'missing' | 'warning';
  value: string;
  recommendation: string;
}

export interface TimelineEvent {
  id: string;
  source: string;
  type: string;
  timestamp: string;
  risk: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';
  description: string;
}

export interface CompanyInfo {
  name: string;
  industry: string;
  estimatedEmployees: string;
  headquarters: string;
  technologies: string[];
  domainAge: string;
  registrar: string;
  whoisRaw: string;
}

export interface RiskAnalysis {
  overallScore: number;
  confidenceScore: number;
  threatLevel: 'Critical' | 'High' | 'Medium' | 'Low' | 'Clean';
  summary: string;
  recommendations: string[];
  iocs: { type: string; value: string; status: 'Malicious' | 'Suspicious' | 'Neutral' }[];
}

export interface ReconResult {
  email: string;
  domain: string;
  localPart: string;
  syntaxValid: boolean;
  isDisposable: boolean;
  gravatar: {
    exists: boolean;
    url: string | null;
    displayName: string | null;
  };
  dns: DnsRecord[];
  breaches: BreachData[];
  headers: SecurityHeader[];
  timeline: TimelineEvent[];
  company: CompanyInfo;
  risk: RiskAnalysis;
  timestamp: string;
}

export interface SavedInvestigation {
  id: string;
  email: string;
  timestamp: string;
  riskScore: number;
  threatLevel: string;
}
