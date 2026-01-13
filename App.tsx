import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ToolsGrid from './components/ToolsGrid';
import ConverterZone from './components/ConverterZone';
import AdSensePlaceholder from './components/AdSensePlaceholder';
import { ToolType } from './types';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>(ToolType.IMAGE);

  const scrollToId = (id: string) => {
    if (id === 'root') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-white">
      <Header onScrollTo={scrollToId} />
      
      {/* 1. Hero Section - SEO Optimized */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Ad Banner - Top */}
        <div className="w-full mt-6">
          <AdSensePlaceholder type="header" />
        </div>

        <section className="pt-12 pb-20 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
                Fast, Free & 100% Private
              </span>
              {/* العنوان الرئيسي تم تحسينه للـ SEO */}
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
                Free Online <span className="text-blue-600">File Converter</span>: Convert & Resize Files.
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
                The ultimate browser-based tool to transform your <strong>JPG, PNG, PDF, and MP3</strong> files instantly. No software installation, no server uploads, 100% secure.
              </p>
              <button 
                onClick={() => scrollToId('converter-main')}
                className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-extrabold text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 transform hover:-translate-y-1 active:scale-95"
              >
                Start Converting Now
              </button>
              
              <div className="mt-12 flex items-center justify-center md:justify-start space-x-8">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  <span className="text-sm font-medium text-slate-500">No Sign-up Required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  <span className="text-sm font-medium text-slate-500">Local Browser Processing</span>
                </div>
              </div>
            </div>
            
            <div className="hidden md:block flex-1 max-w-lg">
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-100 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
                <img 
                  src="convert.jpg" 
                  alt="Secure File Conversion Interface" 
                  className="relative rounded-3xl shadow-2xl border border-white"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="w-full bg-slate-50/50 py-4 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AdSensePlaceholder type="section-divider" />
        </div>
      </div>

      <div className="flex flex-row justify-center w-full max-w-[1920px] mx-auto">
        
        {/* Left Ad Rail */}
        <aside className="hidden xl:block w-48 shrink-0 py-24">
          <AdSensePlaceholder type="skyscraper-left" />
        </aside>

        <main className="flex-grow max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Main Tooling Area */}
          <section id="converter-main" className="py-24">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="flex-1">
                <div className="flex items-end justify-between mb-8">
                  <h2 className="text-3xl font-bold text-slate-900" id="tools">Select Your Conversion Tool</h2>
                  <span className="text-sm text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-lg">Free Forever</span>
                </div>
                {/* هنا ToolsGrid كيحتاج تبدل فيه العناوين لـ SEO داخلياً */}
                <ToolsGrid activeTool={activeTool} onSelect={setActiveTool} />
                <ConverterZone activeTool={activeTool} />
                
                <div className="mt-12">
                   <AdSensePlaceholder type="in-content" />
                </div>
              </div>
              
              <div className="hidden lg:block w-72 shrink-0">
                <div className="sticky top-24">
                   <AdSensePlaceholder type="sidebar" />
                </div>
              </div>
            </div>
          </section>

          {/* How it Works - Step-by-step for Google Snippets */}
          <section id="how-it-works" className="py-24 border-t border-slate-100">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4">How to Convert Files Online?</h2>
              <p className="text-xl text-slate-500">Simple 3-step process to transform your documents and media.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center p-8 rounded-3xl bg-slate-50 border border-transparent hover:border-blue-200 transition-colors">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-6">1</div>
                <h3 className="text-2xl font-bold mb-4">Upload File</h3>
                <p className="text-slate-600">Drag and drop any <strong>Image, PDF, or Video</strong> into the secure zone. We support batch processing.</p>
              </div>
              <div className="text-center p-8 rounded-3xl bg-slate-50 border border-transparent hover:border-blue-200 transition-colors">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-6">2</div>
                <h3 className="text-2xl font-bold mb-4">Choose Settings</h3>
                <p className="text-slate-600">Select your target format (e.g., JPG to WebP) and adjust size or dimensions in real-time.</p>
              </div>
              <div className="text-center p-8 rounded-3xl bg-slate-50 border border-transparent hover:border-blue-200 transition-colors">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-6">3</div>
                <h3 className="text-2xl font-bold mb-4">Instant Download</h3>
                <p className="text-slate-600">Processing happens locally. Click download to save your converted file instantly to your device.</p>
              </div>
            </div>

            <div className="mt-16">
              <AdSensePlaceholder type="section-divider" />
            </div>
          </section>

          {/* Security & Trust Section - Final SEO Value */}
          <section id="about" className="py-24 px-8 rounded-[3rem] bg-slate-900 text-white my-24 shadow-2xl">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-4xl font-extrabold mb-16">The Safest Way to Convert Files in 2026</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div>
                  <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/20">
                     <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Private Processing</h3>
                  <p className="text-slate-400 text-sm">Unlike other converters, <strong>FileConvert</strong> processes everything in your browser. Your data never hits a server.</p>
                </div>
                <div>
                  <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/20">
                     <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Zero Latency</h3>
                  <p className="text-slate-400 text-sm">No cloud queues. Powered by high-speed JavaScript for immediate file transformation results.</p>
                </div>
                <div>
                  <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/20">
                     <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">No Strings Attached</h3>
                  <p className="text-slate-400 text-sm">Free to use, no account, no email, no subscription. Just the tools you need, when you need them.</p>
                </div>
              </div>

              {/* Large Footer Ad */}
              <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                <AdSensePlaceholder type="footer-top" />
              </div>
            </div>
          </section>
        </main>

        {/* Right Ad Rail */}
        <aside className="hidden xl:block w-48 shrink-0 py-24">
          <AdSensePlaceholder type="skyscraper-right" />
        </aside>

      </div>

      <Footer />
    </div>
  );
};

export default App;