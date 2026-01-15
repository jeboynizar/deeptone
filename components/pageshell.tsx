import React from 'react';

interface PageShellProps {
  title: React.ReactNode; // Change from string to React.ReactNode
  subtitle: string;
  children: React.ReactNode;
}

const PageShell: React.FC<PageShellProps> = ({ title, subtitle, children }) => {
  return (
    <main className="space-y-6">
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
        <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        {subtitle && <p className="text-slate-300 mt-2">{subtitle}</p>}
      </div>

      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
        {children}
      </div>
    </main>
  );
};

export default PageShell;
