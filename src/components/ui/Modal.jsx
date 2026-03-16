import { X } from 'lucide-react';
import { useEffect } from 'react';
import Button from './Button';

export default function Modal({ open, onClose, title, children, action }) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/35 px-4 py-6 backdrop-blur-sm sm:py-10">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-4xl rounded-[32px] border border-white/50 bg-slate-50 shadow-soft">
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-[32px] border-b border-slate-200 bg-white/90 px-6 py-5 backdrop-blur">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500">Detailed AI-generated report view</p>
          </div>

          <div className="flex items-center gap-2">
            {action}
            <Button type="button" variant="secondary" size="icon" onClick={onClose} aria-label="Close modal">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
