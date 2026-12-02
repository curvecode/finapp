import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'compact' | 'full' }> = ({
  variant = 'full',
}) => {
  const { t } = useAppState();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 font-semibold text-white transition-colors hover:bg-emerald-700 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer ${
          variant === 'compact' ? 'min-h-[40px] px-3.5 py-2 text-xs' : 'w-full min-h-[46px] px-4 py-2.5 text-sm'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{t.pwa.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white font-semibold text-slate-900 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer ${
            variant === 'compact' ? 'min-h-[40px] px-3.5 py-2 text-xs' : 'w-full min-h-[46px] px-4 py-2.5 text-sm'
          }`}
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>{t.pwa.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-900">{t.pwa.iosTitle}</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.common.close}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="mt-3 space-y-2 text-sm text-slate-600 list-decimal list-inside">
                <li>
                  {t.pwa.iosStep1Prefix}
                  <strong>{t.pwa.iosStep1Bold}</strong>
                  {t.pwa.iosStep1Suffix}
                </li>
                <li>
                  {t.pwa.iosStep2Prefix}
                  <strong>{t.pwa.iosStep2Bold}</strong>.
                </li>
                <li>
                  {t.pwa.iosStep3Prefix}
                  <strong>{t.pwa.iosStep3Bold}</strong>
                  {t.pwa.iosStep3Suffix}
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                {t.common.gotIt}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
