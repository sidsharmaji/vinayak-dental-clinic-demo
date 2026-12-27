import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquareText, Phone, X } from 'lucide-react';
import { ASSISTANT_PROMPTS, CLINIC_PHONE, type Lang } from '../data/clinicData';

interface ClinicAssistantProps {
  lang: Lang;
  onOpenBooking: () => void;
}

export function ClinicAssistant({ lang, onOpenBooking }: ClinicAssistantProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('timings');

  const activePrompt =
    ASSISTANT_PROMPTS.find((p) => p.id === activeId) ?? ASSISTANT_PROMPTS[0];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.aside
            className="assistant-panel"
            aria-label={lang === 'en' ? 'Quick clinic help' : 'त्वरित सहायता'}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <div className="assistant-head">
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                  {lang === 'en' ? 'Clinic Quick Desk' : 'क्लिनिक त्वरित सहायता'}
                </div>
                <div style={{ fontSize: '0.73rem', opacity: 0.82 }}>
                  {lang === 'en' ? 'Instant answers · 3 Bilaspur Branches' : 'तुरंत जानकारी · बिलासपुर'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'en' ? 'Close helper' : 'बंद करें'}
                style={{
                  border: 0,
                  background: 'rgb(255 255 255 / 0.16)',
                  color: '#fff',
                  borderRadius: '999px',
                  width: 30,
                  height: 30,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div className="assistant-content">
              <div className="assistant-chips">
                {ASSISTANT_PROMPTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="chip-btn"
                    onClick={() => setActiveId(item.id)}
                    style={
                      activeId === item.id
                        ? {
                            background: 'var(--bg-sage)',
                            borderColor: 'var(--brand-teal)',
                            color: 'var(--brand-teal)',
                          }
                        : undefined
                    }
                  >
                    {item.label[lang]}
                  </button>
                ))}
              </div>

              <div className="assistant-answer">{activePrompt.answer[lang]}</div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setOpen(false);
                    onOpenBooking();
                  }}
                >
                  {lang === 'en' ? 'Book Slot' : 'स्लॉट बुक करें'}
                </button>
                <a href={`tel:+91${CLINIC_PHONE}`} className="btn btn-secondary btn-sm">
                  <Phone size={14} />
                  {lang === 'en' ? 'Call' : 'कॉल'}
                </a>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="assistant-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <MessageSquareText size={18} />
        <span>{lang === 'en' ? 'Quick Help' : 'पूछताछ'}</span>
      </button>
    </>
  );
}
