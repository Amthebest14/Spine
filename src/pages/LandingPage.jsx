import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { UploadSection } from '../components/features/UploadSection';

export function LandingPage() {
  const navigate = useNavigate();

  const handleUpload = (file) => {
    console.log("File uploaded:", file);
    // Simulate upload delay then redirect
    setTimeout(() => {
      navigate('/dashboard', { state: { file } });
    }, 1000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark text-text-main dark:text-white transition-colors duration-300 font-display selection:bg-primary/30">
      <Header />

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <div className="relative flex flex-col items-center justify-center px-6 py-20 lg:py-32 overflow-hidden">
          {/* Ambient Background Glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] dark:bg-primary/5"></div>

          <div className="mx-auto flex max-w-4xl flex-col items-center text-center gap-8">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-teal-800 dark:text-teal-200 ring-1 ring-inset ring-primary/20">
              <span className="mr-1">✨</span> New: AI Analysis v2.0
            </div>

            <h1 className="text-5xl font-black tracking-tighter text-text-main dark:text-white sm:text-6xl lg:text-7xl">
              Your Medical Data,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-primary">Simplified.</span>
            </h1>

            <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-300 sm:text-xl leading-relaxed">
              Upload any medical report (Blood, MRI, DNA). Our AI translates complex jargon into plain English instantly, helping you take control of your health journey.
            </p>

            {/* Main Action Area */}
            <div className="mt-8 flex w-full max-w-lg flex-col gap-4 items-center">
               <UploadSection onUpload={handleUpload} />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-white dark:bg-surface-dark py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-text-main dark:text-white sm:text-4xl">Why use Sidekick Global?</h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Bridging the gap between complex medical data and your understanding.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { icon: "translate", title: "Instant Translation", desc: "Get a plain English explanation of your results in seconds. No more confusing Latin terms." },
                { icon: "verified_user", title: "Privacy First", desc: "Your data is anonymized and processed securely locally whenever possible. We never sell your data." },
                { icon: "diversity_3", title: "Multi-DAO Powered", desc: "Join community-owned platforms dedicated to health. Contribute to SpineDAO, AthenaDAO, or VitaDAO." }
              ].map((feature, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-2xl bg-background-light dark:bg-white/5 p-8 transition-all hover:bg-white dark:hover:bg-white/10 hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-none border border-transparent hover:border-gray-100 dark:hover:border-white/10">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[28px]">{feature.icon}</span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-text-main dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
