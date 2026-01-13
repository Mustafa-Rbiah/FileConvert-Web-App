
import React from 'react';

interface AdProps {
  type: 'header' | 'sidebar' | 'interstitial' | 'post-conversion' | 'section-divider' | 'in-content' | 'footer-top' | 'skyscraper-left' | 'skyscraper-right';
  isVisible?: boolean;
}

const AdSensePlaceholder: React.FC<AdProps> = ({ type, isVisible = true }) => {
  if (!isVisible) return null;

  const styles = {
    header: "w-full h-24 md:h-32 mb-8 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-lg ad-placeholder",
    sidebar: "hidden lg:flex w-full h-[600px] flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg ad-placeholder p-4",
    interstitial: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-in fade-in duration-300",
    'post-conversion': "w-full h-48 my-6 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-lg ad-placeholder",
    'section-divider': "w-full h-24 md:h-32 my-12 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg ad-placeholder",
    'in-content': "w-full h-20 my-4 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg ad-placeholder bg-white",
    'footer-top': "w-full h-32 md:h-48 mt-12 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-lg ad-placeholder",
    'skyscraper-left': "hidden xl:flex w-40 h-[800px] sticky top-24 flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg ad-placeholder p-2 mx-4",
    'skyscraper-right': "hidden xl:flex w-40 h-[800px] sticky top-24 flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg ad-placeholder p-2 mx-4"
  };

  const labels = {
    header: "Header Banner Ad (0x90)",
    sidebar: "Sidebar Ad (300x600)",
    interstitial: "High Visibility Interstitial Ad",
    'post-conversion': "Post-Conversion Recommendation",
    'section-divider': "Mid-Section Leaderboard Ad",
    'in-content': "Native In-Content Ad",
    'footer-top': "Large Footer Rectangle Ad",
    'skyscraper-left': "Left Skyscraper (160x800)",
    'skyscraper-right': "Right Skyscraper (160x800)"
  };

  if (type === 'interstitial') {
    return (
      <div className={styles.interstitial}>
        <div className="bg-white p-8 rounded-2xl max-w-md w-full shadow-2xl relative">
          <div className="absolute top-2 right-2 text-xs text-slate-400">Advertisement</div>
          <h3 className="text-xl font-bold text-slate-800 mb-4">Processing your file...</h3>
          <div className="w-full h-64 bg-slate-100 rounded-lg mb-4 flex items-center justify-center text-slate-400 text-center px-4">
            {labels.interstitial}
          </div>
          <p className="text-sm text-slate-500 text-center mb-6">Your conversion will be ready in a moment.</p>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 animate-pulse w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles[type]}>
      <div className="text-center">
        <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1 block">Sponsored Content</span>
        <span className="text-slate-400 font-medium text-[10px] break-words px-2">{labels[type]}</span>
      </div>
    </div>
  );
};

export default AdSensePlaceholder;
