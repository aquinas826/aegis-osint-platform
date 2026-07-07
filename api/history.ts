const savedInvestigations: any[] = [
  {
    id: '1',
    email: 'admin@financial-core.net',
    timestamp: '2026-07-07T05:21:00Z',
    riskScore: 89,
    threatLevel: 'Critical'
  },
  {
    id: '2',
    email: 't.cook@fruit.com',
    timestamp: '2026-07-07T04:35:00Z',
    riskScore: 12,
    threatLevel: 'Clean'
  },
  {
    id: '3',
    email: 'dev-test@staging-env.io',
    timestamp: '2026-07-07T03:12:00Z',
    riskScore: 45,
    threatLevel: 'Medium'
  }
];

export default async function handler(req: any, res: any) {
  if (req.method === 'GET') {
    return res.status(200).json(savedInvestigations);
  }

  if (req.method === 'POST') {
    const { email, riskScore, threatLevel } = req.body || {};
    if (!email) {
      return res.status(400).json({ error: 'Email parameter is required.' });
    }

    const newRecord = {
      id: String(savedInvestigations.length + 1 + Date.now()),
      email,
      timestamp: new Date().toISOString(),
      riskScore: riskScore || 40,
      threatLevel: threatLevel || 'Medium'
    };

    savedInvestigations.unshift(newRecord);
    return res.status(200).json(newRecord);
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
}
