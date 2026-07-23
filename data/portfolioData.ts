export interface Skill {
  name: string;
  levelTag: 'Core' | 'Experienced' | 'Familiar';
  popular?: boolean;
}

export interface SkillCategory {
  title: string;
  key: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  projectSubtitle?: string;
  period?: string;
  type: string;
  location?: string;
  description: string[];
  achievements: string[];
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  businessPurpose: string;
  description: string;
  architectureDiagram?: string;
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  category: string;
  stats?: { label: string; value: string }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  location: string;
  year?: string;
  description?: string;
  highlights?: string[];
}

export const PERSONAL_INFO = {
  name: "Devi Prasad Gudipally",
  title: "DevOps & Cloud Engineer",
  roles: [
    "DevOps Engineer",
    "Cloud Engineer",
    "Platform Engineer",
    "Site Reliability Engineer"
  ],
  bio: "Automating cloud infrastructure, managing Kubernetes environments, and building reliable CI/CD delivery pipelines using AWS, Terraform, Docker, Jenkins, and modern observability tools.",
  about: `DevOps & Cloud Engineer with ~2 years of hands-on experience in building and maintaining cloud environments. Specialized in Infrastructure as Code (IaC) using Terraform, container orchestration with Kubernetes & Docker, automated CI/CD pipelines via Jenkins & GitHub Actions, and proactive monitoring with Prometheus & Grafana. Committed to continuous learning, security best practices, and enterprise platform automation.`,
  email: "deviprasadgudipally@gmail.com",
  phone: "+46760156525",
  location: "Blekinge, Sweden / India",
  github: "https://github.com/Degu22",
  linkedin: "https://www.linkedin.com/in/g-devi-prasad/",
  resumeUrl: "https://drive.google.com/file/d/1wglFEQIwxKd3695V2U3cmWFIOjtuBWMq/view?usp=sharing",
  stats: [
    { label: "Experience", value: "2+ Years" },
    { label: "Cloud Platform", value: "AWS" },
    { label: "IaC & K8s", value: "Terraform" },
    { label: "CI/CD & Observability", value: "Jenkins & Prometheus" }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Cloud Platforms",
    key: "cloud",
    skills: [
      { name: "AWS (EC2, VPC, S3, IAM, ALB, Route53)", levelTag: "Core", popular: true },
      { name: "Microsoft Azure Fundamentals", levelTag: "Familiar" }
    ]
  },
  {
    title: "Containers & Orchestration",
    key: "containers",
    skills: [
      { name: "Docker", levelTag: "Core", popular: true },
      { name: "Kubernetes", levelTag: "Core", popular: true },
      { name: "Helm", levelTag: "Experienced" },
      { name: "Amazon EKS", levelTag: "Experienced", popular: true }
    ]
  },
  {
    title: "CI / CD Pipelines",
    key: "cicd",
    skills: [
      { name: "Jenkins", levelTag: "Core", popular: true },
      { name: "GitHub Actions", levelTag: "Core", popular: true },
      { name: "GitLab CI", levelTag: "Familiar" },
      { name: "SonarQube Code Quality", levelTag: "Experienced" },
      { name: "Nexus Repository", levelTag: "Experienced" },
      { name: "Maven", levelTag: "Experienced" }
    ]
  },
  {
    title: "Infrastructure as Code",
    key: "iac",
    skills: [
      { name: "Terraform", levelTag: "Core", popular: true },
      { name: "Ansible", levelTag: "Experienced", popular: true }
    ]
  },
  {
    title: "Observability & Monitoring",
    key: "monitoring",
    skills: [
      { name: "Prometheus", levelTag: "Core", popular: true },
      { name: "Grafana", levelTag: "Core", popular: true },
      { name: "AWS CloudWatch", levelTag: "Experienced" },
      { name: "ELK Stack (Elasticsearch, Logstash, Kibana)", levelTag: "Familiar" }
    ]
  },
  {
    title: "Programming & Scripting",
    key: "programming",
    skills: [
      { name: "Bash / Shell Scripting", levelTag: "Core", popular: true },
      { name: "Python", levelTag: "Experienced", popular: true },
      { name: "Groovy (Jenkinsfiles)", levelTag: "Experienced" },
      { name: "YAML & JSON", levelTag: "Core" },
      { name: "C / C++", levelTag: "Familiar" }
    ]
  },
  {
    title: "Cloud Networking & Security",
    key: "networking",
    skills: [
      { name: "Amazon VPC & Subnets", levelTag: "Core" },
      { name: "IAM Roles & Policies", levelTag: "Core", popular: true },
      { name: "Route53 & DNS", levelTag: "Experienced" },
      { name: "Security Groups & NACLs", levelTag: "Core" },
      { name: "CloudFront CDN & SSL/TLS", levelTag: "Experienced" },
      { name: "Application Load Balancers (ALB)", levelTag: "Core" }
    ]
  },
  {
    title: "Operating Systems",
    key: "os",
    skills: [
      { name: "Linux (Ubuntu / RHEL / Amazon Linux)", levelTag: "Core", popular: true },
      { name: "Windows Server Administration", levelTag: "Experienced" }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kalbe-farma-exner",
    role: "DevOps Engineer",
    company: "EXNER Technologies Pvt Ltd",
    projectSubtitle: "Project: Kalbe Farma",
    period: "March 2024 – Present",
    type: "Professional Experience",
    location: "Chennai, India",
    description: [
      "Engineered deployment pipelines, managed containerized applications on Kubernetes, developed reusable Terraform modules, and configured centralized observability dashboards for Kalbe Farma enterprise application workloads."
    ],
    achievements: [
      "Designed and automated end-to-end CI/CD build and deployment pipelines using Jenkins and GitHub Actions with SonarQube static analysis.",
      "Developed modular Terraform HCL scripts to provision reproducible AWS infrastructure including VPCs, EC2 instances, and Application Load Balancers.",
      "Managed Kubernetes deployments, Services, Ingress routes, and ConfigMaps for containerized microservice applications.",
      "Implemented monitoring and alerting systems using Prometheus and Grafana to track container metrics, host resource utilization, and application uptime.",
      "Configured Ansible playbooks for system patching, configuration management, and server hardening across Linux environments.",
      "Collaborated with development and QA teams to troubleshoot pipeline failures, resolve deployment blockers, and streamline release cycles."
    ],
    tools: [
      "AWS", "Terraform", "Docker", "Kubernetes", "Amazon EKS", "Jenkins",
      "GitHub Actions", "Ansible", "Prometheus", "Grafana", "CloudWatch",
      "Linux", "SonarQube", "Bash"
    ]
  },
  {
    id: "olam-agri",
    role: "DevOps Engineer",
    company: "EXNER Technologies Pvt Ltd",
    projectSubtitle: "Project: Olam Agri",
    type: "Client Project",
    description: [
      "Supported DevOps and cloud operations, assisting in CI/CD pipeline maintenance, Terraform infrastructure provisioning, Linux server administration, and monitoring for Olam Agri cloud infrastructure."
    ],
    achievements: [
      "Assisted in maintaining Jenkins continuous integration pipelines for automated software builds and code testing.",
      "Supported AWS cloud environment provisioning using version-controlled Terraform scripts.",
      "Managed custom Amazon Machine Images (AMIs) and automated EBS snapshot backup schedules for data protection.",
      "Wrote Bash shell scripts to automate routine system maintenance, log rotation, and server health monitoring.",
      "Participated in initial incident triage, system log analysis, and infrastructure documentation maintenance."
    ],
    tools: [
      "AWS", "Terraform", "Jenkins", "Git", "Linux",
      "AMI", "EBS Snapshots", "Bash", "CloudWatch", "Monitoring"
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "aws-three-tier",
    title: "AWS Three-Tier Automated Architecture",
    subtitle: "Modular Infrastructure as Code for Multi-Layer Web Workloads",
    businessPurpose: "Delivers a secure, highly available enterprise web environment separated into presentation, application, and database tiers with automated failover and zero manual configuration drift.",
    description: "Designed and provisioned a complete 3-tier cloud infrastructure on AWS using modular Terraform HCL code. Features public subnets for Application Load Balancers, private subnets for EC2 application nodes managed by Auto Scaling Groups, multi-AZ database provisioning, CloudFront distribution, and Route53 DNS routing.",
    features: [
      "Terraform IaC", "AWS VPC", "Auto Scaling", "Application Load Balancer",
      "Multi-AZ RDS", "Route53", "CloudFront", "Security Groups"
    ],
    githubUrl: "https://github.com/Degu22",
    category: "Cloud Infrastructure",
    stats: [
      { label: "IaC Engine", value: "Terraform" },
      { label: "Architecture", value: "3-Tier Multi-AZ" }
    ]
  },
  {
    id: "jenkins-cicd-pipeline",
    title: "Enterprise Jenkins CI/CD Delivery Pipeline",
    subtitle: "Automated Build, Static Code Quality Gate & Container Deployment",
    businessPurpose: "Accelerates software delivery cycles while maintaining strict code quality gates, reducing manual release steps and preventing buggy builds from reaching production.",
    description: "Built an automated continuous delivery pipeline triggered automatically via GitHub Webhooks. Executes Maven compilation, SonarQube static code security analysis with quality gate checks, Docker image build and registry upload, and automated container deployment to target environments.",
    features: [
      "Jenkins Declarative Pipeline", "GitHub Webhook", "Maven",
      "SonarQube", "Docker", "AWS", "Shell Scripting"
    ],
    githubUrl: "https://github.com/Degu22",
    category: "CI/CD & Automation",
    stats: [
      { label: "Trigger", value: "GitHub Webhook" },
      { label: "Quality Gate", value: "SonarQube" }
    ]
  },
  {
    id: "observability-monitoring-stack",
    title: "Prometheus & Grafana Observability Stack",
    subtitle: "Real-time Metrics Scraping, Dashboarding & Alerting",
    businessPurpose: "Provides 360-degree visibility into infrastructure metrics and application health, enabling rapid incident detection and proactive performance tuning.",
    description: "Configured a comprehensive monitoring and alerting infrastructure. Deployed Prometheus server for metric scraping from Node Exporters and containers, constructed custom Grafana dashboards for executive and technical metrics visualization, and set up AlertManager notification hooks.",
    features: [
      "Prometheus", "Grafana", "AlertManager", "Node Exporter",
      "AWS CloudWatch", "Linux System Metrics"
    ],
    githubUrl: "https://github.com/Degu22",
    category: "Monitoring & Observability",
    stats: [
      { label: "Metrics Engine", value: "Prometheus" },
      { label: "Visualizer", value: "Grafana" }
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Blekinge Institute of Technology",
    degree: "Master's Degree",
    field: "Telecommunication Systems",
    location: "Sweden",
    year: "Graduated",
    description: "Focused on advanced computer networking, distributed cloud systems, telecommunication infrastructure, performance modeling, and system security protocols.",
    highlights: [
      "Distributed Cloud Computing & Computer Networks",
      "Network Security Protocols & Performance Optimization",
      "Advanced Systems Architecture & Operating Systems"
    ]
  },
  {
    institution: "Jawaharlal Nehru Technological University",
    degree: "Bachelor's Degree",
    field: "Electronics & Communication Engineering (ECE)",
    location: "India",
    year: "Graduated",
    description: "Foundational engineering degree covering computer communication networks, operating systems, signals, and microcontrollers.",
    highlights: [
      "Computer Communication Networks & Protocols",
      "Linux Operating System Fundamentals",
      "Embedded Systems & Signal Processing"
    ]
  }
];
