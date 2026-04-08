export interface Experience {
  company: string
  role: string
  period: string
  type: string
  highlights: string[]
  featured?: boolean
}

export const experiences: Experience[] = [
  {
    company: 'GPS IT Solutions',
    role: 'AI/ML Engineer',
    period: 'Jun 2024 — Present',
    type: 'AI & Automation',
    highlights: [
    ],
    featured: true,
  },
  {
    company: 'Amazon Web Services (AWS)',
    role: 'SDE (Software Development Engineer)',
    period: 'Aug 2022 — May 2024',
    type: 'Cloud & Infrastructure',
    highlights: [
      'Built and maintained AWS Application Manager (part of AWS Systems Manager service) — resource grouping views, CloudFormation integration, runbook automation, and operational dashboards inside the AWS Management Console',
      'Developed React/TypeScript frontend components and Java/Python backend API endpoints on a team of 10-12 engineers',
      'Implemented CI/CD pipelines and delivered features across the full stack for a production AWS service used by enterprise customers',
    ],
    featured: true,
  },
  {
    company: 'Infosys',
    role: 'System Engineer',
    period: 'Feb 2020 — Aug 2022',
    type: 'AI & Data Engineering',
    highlights: [
      'Built GPT-4 + RAG marketing content generator (MCG) at American Express, automating compliant marketing copy with multi-variant creation (10-15 personalized versions per campaign) and 40% faster campaign development',
      'Designed AI model risk governance framework (MRMG) with 23 automated risk evaluation tests — PII detection, bias, hallucination, and toxicity — achieving SR 11-7 regulatory compliance and 30% reduction in AI compliance review time',
      'Implemented FastAPI microservices with FAISS/Pinecone vector search, deployed on Kubernetes (HYDRA) with PostgreSQL, AI Firewall (EAG), Splunk, and Dynatrace for continuous monitoring',
    ],
  },
  {
    company: 'GPS IT Solutions',
    role: 'Data Engineer',
    period: 'Feb 2017 — Jan 2020',
    type: 'Data Engineering',
    highlights: [
      'Led ETL migration from on-prem to AWS cloud for Cigna healthcare data pipelines using AWS Glue and PySpark',
      'Developed Python-based data extraction and transformation frameworks processing large-scale healthcare datasets',
    ],
  },
]
