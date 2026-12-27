import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import {
  BRANCHES,
  TREATMENTS,
  WHATSAPP_NUMBER,
  type Branch,
  type Lang,
} from '../data/clinicData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  initialBranch: Branch['id'];
  initialTreatment: string;
}

export function BookingModal({
  isOpen,
  onClose,
  lang,
  initialBranch,
  initialTreatment,
}: BookingModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [branchId, setBranchId] = useState<Branch['id']>(initialBranch);
  const [treatmentId, setTreatmentId] = useState<string>(initialTreatment);
  const [slot, setSlot] = useState<string>('Morning (10 AM – 1 PM)');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setBranchId(initialBranch);
  }, [initialBranch]);

  useEffect(() => {
    setTreatmentId(initialTreatment);
  }, [initialTreatment]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Progressive enhancement fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const selectedBranch = useMemo(
    () => BRANCHES.find((b) => b.id === branchId) ?? BRANCHES[0],
    [branchId]
  );

  const selectedTreatment = useMemo(
    () => TREATMENTS.find((t) => t.id === treatmentId) ?? TREATMENTS[0],
    [treatmentId]
  );

  const message = useMemo(() => {
    const safeName = name.trim() || (lang === 'en' ? 'Patient' : 'मरीज़');
    const safePhone = phone.trim() ? `\nPhone: ${phone.trim()}` : '';
    const safeNote = notes.trim() ? `\nNote: ${notes.trim()}` : '';
    if (lang === 'hi') {
      return `नमस्ते विनायक डेंटल क्लिनिक,\nमैं अपॉइंटमेंट बुक करना चाहता/चाहती हूँ:\n• नाम: ${safeName}${safePhone}\n• शाखा: ${selectedBranch.name.hi}\n• उपचार: ${selectedTreatment.title.hi}\n• समय: ${slot}${safeNote}`;
    }
    return `Hello Vinayak Dental Clinic,\nI would like to book an appointment:\n• Name: ${safeName}${safePhone}\n• Branch: ${selectedBranch.name.en}\n• Treatment: ${selectedTreatment.title.en}\n• Preferred Slot: ${slot}${safeNote}`;
  }, [lang, name, phone, notes, selectedBranch, selectedTreatment, slot]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="booking-modal"
      className="booking-dialog"
      aria-labelledby="booking-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-header">
        <div>
          <h1 id="booking-modal-title" className="dialog-title">
            {lang === 'en' ? 'Book Your Consultation' : 'अपना अपॉइंटमेंट बुक करें'}
          </h1>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            {lang === 'en'
              ? 'Fast confirmation via WhatsApp · Consultation approx. ₹300'
              : 'WhatsApp पर तुरंत कन्फर्मेशन · परामर्श लगभग ₹300'}
          </p>
        </div>
        <button
          type="button"
          className="icon-close"
          onClick={() => dialogRef.current?.close()}
          aria-label={lang === 'en' ? 'Close booking dialog' : 'बंद करें'}
        >
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="bk-name">{lang === 'en' ? 'Your Name' : 'आपका नाम'}</label>
            <input
              id="bk-name"
              type="text"
              autoFocus
              placeholder={lang === 'en' ? 'e.g. Rahul Verma' : 'जैसे: राहुल वर्मा'}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="bk-phone">{lang === 'en' ? 'Mobile Number' : 'मोबाइल नंबर'}</label>
            <input
              id="bk-phone"
              type="tel"
              placeholder="98XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="bk-branch">{lang === 'en' ? 'Select Branch' : 'शाखा चुनें'}</label>
            <select
              id="bk-branch"
              value={branchId}
              onChange={(e) => setBranchId(e.target.value as Branch['id'])}
            >
              {BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name[lang]}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="bk-treatment">{lang === 'en' ? 'Treatment Goal' : 'इलाज चुनें'}</label>
            <select
              id="bk-treatment"
              value={treatmentId}
              onChange={(e) => setTreatmentId(e.target.value)}
            >
              {TREATMENTS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="bk-slot">{lang === 'en' ? 'Preferred Time' : 'पसंदीदा समय'}</label>
          <select id="bk-slot" value={slot} onChange={(e) => setSlot(e.target.value)}>
            <option value="Morning (10 AM – 1 PM)">
              {lang === 'en' ? 'Morning (10:00 AM – 1:00 PM)' : 'सुबह (10:00 AM – 1:00 PM)'}
            </option>
            <option value="Afternoon (1 PM – 5 PM)">
              {lang === 'en' ? 'Afternoon (1:00 PM – 5:00 PM)' : 'दोपहर (1:00 PM – 5:00 PM)'}
            </option>
            <option value="Evening (5 PM – 8 PM)">
              {lang === 'en' ? 'Evening (5:00 PM – 8:00 PM)' : 'शाम (5:00 PM – 8:00 PM)'}
            </option>
            <option value="Sunday Morning (10 AM – 1 PM)">
              {lang === 'en' ? 'Sunday Morning (Imlipara Main)' : 'रविवार सुबह (इमलीपारा मुख्य)'}
            </option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="bk-note">
            {lang === 'en' ? 'Optional Note (pain, query, etc.)' : 'अतिरिक्त जानकारी (वैकल्पिक)'}
          </label>
          <textarea
            id="bk-note"
            rows={2}
            placeholder={
              lang === 'en'
                ? 'e.g. Tooth sensitivity on lower left / Aligner consultation'
                : 'जैसे: बाईं तरफ दर्द / अलाइनर्स की जानकारी चाहिए'
            }
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="wa-preview" aria-label="WhatsApp message preview">
          {message}
        </div>

        <div className="dialog-actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ flex: '1 1 200px' }}
          >
            <MessageCircle size={18} />
            {lang === 'en' ? 'Send via WhatsApp' : 'WhatsApp पर भेजें'}
          </a>
          <button type="button" className="btn btn-secondary" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied
              ? lang === 'en'
                ? 'Copied!'
                : 'कॉपी हो गया'
              : lang === 'en'
              ? 'Copy Text'
              : 'मैसेज कॉपी करें'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
