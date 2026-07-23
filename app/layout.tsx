import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#050816',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Devi Prasad Gudipally | Senior DevOps & Cloud Engineer Portfolio',
  description:
    'World-class portfolio of Devi Prasad Gudipally, a DevOps & Cloud Engineer specializing in AWS, Kubernetes, Terraform IaC, Jenkins, Docker, and production-grade CI/CD automation.',
  keywords: [
    'Devi Prasad Gudipally',
    'DevOps Engineer',
    'Cloud Engineer',
    'AWS Solutions Architect',
    'Kubernetes EKS',
    'Terraform IaC',
    'Jenkins CI/CD',
    'Platform Engineer',
    'Sweden Cloud Engineer',
    'Hyderabad DevOps',
  ],
  authors: [{ name: 'Devi Prasad Gudipally' }],
  openGraph: {
    title: 'Devi Prasad Gudipally | DevOps & Cloud Engineer',
    description:
      'Building scalable cloud infrastructure, automating deployments, and designing reliable DevOps platforms.',
    type: 'website',
    url: 'https://deviprasadgudipally.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#050816] text-white font-sans antialiased selection:bg-sky-500/30 selection:text-sky-300">
        {children}
      </body>
    </html>
  );
}
