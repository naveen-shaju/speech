import { useState, useEffect } from 'react';
import Navbar from '../Layout/Navbar';
import Footer from '../Layout/Footer';
import { PATHWAYS, GUIDANCE_PATHWAY } from '../../data/services';

const STEP_LABELS = ['1. Contact', '2. Schedule', '3. Pathway', '4. Confirm'];
const TIME_SLOTS = ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'];

export default function BookingStepper({ onExit, initialService }) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    email: '',
    phone: '',
    selectedDate: new Date().toISOString(),
    sessionMode: 'online',
    selectedTime: '09:00 AM',
    selectedService: initialService || PATHWAYS[0].id,
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [viewedYear, setViewedYear] = useState(new Date().getFullYear());
  const [viewedMonth, setViewedMonth] = useState(new Date().getMonth());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.parentName.trim()) {
        newErrors.parentName = 'Parent/Guardian name is required';
      }
      if (!formData.childName.trim()) {
        newErrors.childName = "Child's name is required";
      }
      if (!formData.email.trim()) {
        newErrors.email = 'Email address is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (formData.phone.replace(/\D/g, '').length < 7) {
        newErrors.phone = 'Please enter a valid phone number (at least 7 digits)';
      }
    }

    if (step === 2) {
      if (!formData.selectedDate) newErrors.selectedDate = 'Please select a date';
      if (!formData.selectedTime) newErrors.selectedTime = 'Please select an appointment time';
    }

    if (step === 3 && !formData.selectedService) {
      newErrors.selectedService = 'Please select a care pathway';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatSelectedDate = () => {
    if (!formData.selectedDate) return '';
    return new Date(formData.selectedDate).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const sendBookingEmail = async () => {
    // Set VITE_SEND_EMAILS=false locally to test bookings without using email quota.
    if (import.meta.env.VITE_SEND_EMAILS === 'false') return;

    const formattedDate = formatSelectedDate();
    const mode = 'Online Telehealth';
    const payload = {
      access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
      subject: `New Appointment Booking: ${formData.childName} - Speech & Development Care`,
      from_name: formData.parentName,
      email: formData.email,
      message: `Dear Admin,

A new appointment has been booked. Below are the details:

- Parent/Guardian Name: ${formData.parentName}
- Child's Name: ${formData.childName}
- Age / Group: ${formData.childAge || 'Not specified'}
- Email: ${formData.email}
- Phone: ${formData.phone}
- Selected Pathway: ${formData.selectedService}
- Session Mode: ${mode}
- Date: ${formattedDate}
- Time: ${formData.selectedTime}
- Additional Notes: ${formData.notes || 'None'}

Thank you.`,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      await response.json();
    } catch (error) {
      console.error('Error sending email:', error);
    }

    try {
      await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
          template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
          template_params: {
            to_email: formData.email,
            patient_name: formData.parentName,
            child_name: formData.childName,
            date: formattedDate,
            time: formData.selectedTime,
            mode,
            service: formData.selectedService,
          },
        }),
      });
    } catch (error) {
      console.error('Error sending patient email:', error);
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep((prev) => prev + 1);
      } else {
        sendBookingEmail();
        setIsSubmitted(true);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const resetForm = () => {
    setFormData({
      parentName: '',
      childName: '',
      childAge: '',
      email: '',
      phone: '',
      selectedDate: new Date().toISOString(),
      sessionMode: 'online',
      selectedTime: '09:00 AM',
      selectedService: initialService || PATHWAYS[0].id,
      notes: '',
    });
    setViewedYear(new Date().getFullYear());
    setViewedMonth(new Date().getMonth());
    setErrors({});
    setCurrentStep(1);
    setIsSubmitted(false);
  };

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getCalendarOffset = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1;
  };

  const handlePrevMonth = () => {
    const today = new Date();
    if (
      viewedYear > today.getFullYear() ||
      (viewedYear === today.getFullYear() && viewedMonth > today.getMonth())
    ) {
      if (viewedMonth === 0) {
        setViewedMonth(11);
        setViewedYear((prev) => prev - 1);
      } else {
        setViewedMonth((prev) => prev - 1);
      }
    }
  };

  const handleNextMonth = () => {
    if (viewedMonth === 11) {
      setViewedMonth(0);
      setViewedYear((prev) => prev + 1);
    } else {
      setViewedMonth((prev) => prev + 1);
    }
  };

  const renderCalendar = () => {
    const days = [];
    const offset = getCalendarOffset(viewedYear, viewedMonth);
    const daysCount = getDaysInMonth(viewedYear, viewedMonth);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < offset; i++) {
      days.push(<div key={`offset-${i}`} className="p-2" />);
    }

    for (let day = 1; day <= daysCount; day++) {
      const cellDate = new Date(viewedYear, viewedMonth, day);
      const isPast = cellDate < today;
      let isSelected = false;
      if (formData.selectedDate) {
        const selected = new Date(formData.selectedDate);
        isSelected =
          selected.getDate() === day &&
          selected.getMonth() === viewedMonth &&
          selected.getFullYear() === viewedYear;
      }

      days.push(
        <button
          key={day}
          type="button"
          disabled={isPast}
          onClick={() => handleInputChange('selectedDate', cellDate.toISOString())}
          className={`min-h-9 p-1.5 rounded-lg text-center text-xs font-medium transition-all ${
            isPast
              ? 'text-on-surface-variant/30 cursor-not-allowed'
              : isSelected
              ? 'bg-primary text-on-primary font-bold shadow-sm cursor-pointer'
              : 'hover:bg-accent-soft hover:text-primary text-on-background cursor-pointer'
          }`}
        >
          {day}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col overflow-x-hidden">
      <Navbar mode="booking" onExit={() => onExit()} />

      <main className="flex-grow pt-20 md:pt-24 pb-24 md:pb-12 px-4 md:px-margin-desktop max-w-2xl mx-auto w-full">
        {!isSubmitted ? (
          <div className="space-y-5">
            {/* Step Counter & Pill Progress */}
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-on-surface-variant">
                Book an Appointment
              </span>
              <span className="font-bold text-accent">
                Step {currentStep} of {totalSteps}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-[11px] sm:text-xs font-semibold text-center">
              {STEP_LABELS.map((label, idx) => {
                const stepNum = idx + 1;
                const isActive = stepNum <= currentStep;
                return (
                  <div
                    key={label}
                    className={`py-2 px-1 rounded-lg transition-colors truncate ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    {label}
                  </div>
                );
              })}
            </div>

            {/* Card Container */}
            <div className="clinical-card rounded-2xl p-5 sm:p-8 space-y-6">
              {/* Step 1: Contact */}
              {currentStep === 1 && (
                <section className="step-transition space-y-5">
                  <div>
                    <h1 className="font-headline-md text-xl sm:text-2xl font-bold text-primary">
                      Parent &amp; Child Details
                    </h1>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                      Tell us a bit about yourself and your child to get started.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        Parent / Guardian Name
                      </label>
                      <input
                        type="text"
                        value={formData.parentName}
                        onChange={(e) => handleInputChange('parentName', e.target.value)}
                        placeholder="Full name"
                        className={`w-full bg-background border rounded-xl px-3.5 py-2.5 text-sm text-on-background ${
                          errors.parentName ? 'border-error' : 'border-outline-variant'
                        }`}
                      />
                      {errors.parentName && (
                        <p className="text-error text-xs font-semibold">{errors.parentName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        Child&apos;s Name
                      </label>
                      <input
                        type="text"
                        value={formData.childName}
                        onChange={(e) => handleInputChange('childName', e.target.value)}
                        placeholder="First & last name"
                        className={`w-full bg-background border rounded-xl px-3.5 py-2.5 text-sm text-on-background ${
                          errors.childName ? 'border-error' : 'border-outline-variant'
                        }`}
                      />
                      {errors.childName && (
                        <p className="text-error text-xs font-semibold">{errors.childName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="parent@email.com"
                        className={`w-full bg-background border rounded-xl px-3.5 py-2.5 text-sm text-on-background ${
                          errors.email ? 'border-error' : 'border-outline-variant'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-error text-xs font-semibold">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+91 or +971"
                        className={`w-full bg-background border rounded-xl px-3.5 py-2.5 text-sm text-on-background ${
                          errors.phone ? 'border-error' : 'border-outline-variant'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-error text-xs font-semibold">{errors.phone}</p>
                      )}
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-semibold text-on-surface-variant">
                        Child&apos;s Age / Group (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.childAge}
                        onChange={(e) => handleInputChange('childAge', e.target.value)}
                        placeholder="e.g. 3.5 years or Adult"
                        className="w-full bg-background border border-outline-variant rounded-xl px-3.5 py-2.5 text-sm text-on-background"
                      />
                    </div>
                  </div>
                </section>
              )}

              {/* Step 2: Scheduling */}
              {currentStep === 2 && (
                <section className="step-transition space-y-5">
                  <div>
                    <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-primary">
                      Choose Date &amp; Time
                    </h2>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                      Select your preferred date and time for an Online Telehealth session (IST / GST).
                    </p>
                  </div>

                  {/* Online-Only Session Indicator */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-accent-soft border border-outline-variant text-xs font-semibold text-accent">
                    <span className="material-symbols-outlined text-[16px]">videocam</span>
                    <span>Online Telehealth Session (Video Consultation)</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Calendar */}
                    <div className="bg-background rounded-xl p-3.5 border border-outline-variant">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-bold text-sm text-primary">
                          {new Date(viewedYear, viewedMonth).toLocaleDateString('en-US', {
                            month: 'long',
                            year: 'numeric',
                          })}
                        </span>
                        <div className="flex gap-1">
                          {(() => {
                            const today = new Date();
                            const isPrevDisabled =
                              viewedYear === today.getFullYear() &&
                              viewedMonth === today.getMonth();
                            return (
                              <button
                                type="button"
                                disabled={isPrevDisabled}
                                onClick={handlePrevMonth}
                                className={`p-1 rounded-lg ${
                                  isPrevDisabled
                                    ? 'opacity-30 cursor-not-allowed'
                                    : 'hover:bg-surface-container-low cursor-pointer text-primary'
                                }`}
                              >
                                <span className="material-symbols-outlined text-[18px] block">
                                  chevron_left
                                </span>
                              </button>
                            );
                          })()}
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-1 rounded-lg hover:bg-surface-container-low cursor-pointer text-primary"
                          >
                            <span className="material-symbols-outlined text-[18px] block">
                              chevron_right
                            </span>
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-on-surface-variant mb-1.5">
                        <div>M</div>
                        <div>T</div>
                        <div>W</div>
                        <div>T</div>
                        <div>F</div>
                        <div>S</div>
                        <div>S</div>
                      </div>
                      <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
                    </div>

                    {/* Time Slots */}
                    <div className="space-y-3">
                      <label className="text-xs font-semibold text-on-surface-variant block">
                        Available Slots
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {TIME_SLOTS.map((time) => {
                          const isSelected = formData.selectedTime === time;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => handleInputChange('selectedTime', time)}
                              className={`py-3 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-primary text-on-primary border-primary shadow-sm'
                                  : 'bg-background border-outline-variant text-on-background hover:border-primary'
                              }`}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Step 3: Pathway Selection */}
              {currentStep === 3 && (
                <section className="step-transition space-y-5">
                  <div>
                    <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-primary">
                      Select Care Pathway
                    </h2>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                      Choose the area where we can best support your family.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    {PATHWAYS.map((pathway) => {
                      const isSelected = formData.selectedService === pathway.id;
                      return (
                        <button
                          key={pathway.id}
                          type="button"
                          onClick={() => handleInputChange('selectedService', pathway.id)}
                          className={`min-h-14 flex items-center p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-primary text-on-primary border-primary font-bold shadow-sm'
                              : 'bg-background border-outline-variant text-on-background font-semibold hover:border-primary'
                          }`}
                        >
                          {pathway.title}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleInputChange('selectedService', GUIDANCE_PATHWAY)}
                    className={`w-full p-3 rounded-xl border text-xs font-semibold text-left transition-all cursor-pointer flex items-center justify-start gap-2 ${
                      formData.selectedService === GUIDANCE_PATHWAY
                        ? 'bg-accent text-white border-accent shadow-sm'
                        : 'bg-accent-soft border-outline-variant text-accent hover:border-accent'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">help_outline</span>
                    <span>Not Sure, Help Me Choose (15-Min Guidance)</span>
                  </button>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-on-surface-variant block">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      rows="3"
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="Share any specific concerns or goals for your child..."
                      className="w-full bg-background border border-outline-variant rounded-xl px-3.5 py-2.5 text-sm text-on-background resize-none"
                    />
                  </div>
                </section>
              )}

              {/* Step 4: Confirm */}
              {currentStep === 4 && (
                <section className="step-transition space-y-5">
                  <div>
                    <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-primary">
                      Confirm Appointment
                    </h2>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                      Please review your details before submitting.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-background border border-outline-variant space-y-3 text-xs sm:text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-on-surface-variant">Parent / Child</span>
                      <strong className="text-right text-on-background">
                        {formData.parentName} • {formData.childName}
                        {formData.childAge ? ` (${formData.childAge})` : ''}
                      </strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-on-surface-variant">Contact</span>
                      <strong className="text-right text-on-background break-all">
                        <span className="block">{formData.email}</span>
                        <span className="block">{formData.phone}</span>
                      </strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-on-surface-variant">Pathway</span>
                      <strong className="text-right text-accent">{formData.selectedService}</strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-on-surface-variant">Mode</span>
                      <strong className="text-right text-on-background">
                        Online Telehealth
                      </strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-on-surface-variant">Date &amp; Time</span>
                      <strong className="text-right text-on-background">
                        {formatSelectedDate()} • {formData.selectedTime}
                      </strong>
                    </div>
                    {formData.notes && (
                      <div className="pt-2 border-t border-outline-variant">
                        <span className="text-on-surface-variant block mb-0.5">Notes</span>
                        <p className="italic text-on-background">&ldquo;{formData.notes}&rdquo;</p>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Navigation Footer */}
              <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`text-xs sm:text-sm font-semibold text-on-surface-variant hover:text-primary cursor-pointer inline-flex items-center gap-1 ${
                    currentStep === 1 ? 'invisible' : 'visible'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-11 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-primary text-on-primary shadow-sm hover:opacity-95 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>{currentStep === totalSteps ? 'Confirm Appointment' : 'Continue'}</span>
                  <span className="material-symbols-outlined text-[18px]">
                    {currentStep === totalSteps ? 'check' : 'arrow_forward'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <section className="clinical-card rounded-2xl p-8 text-center space-y-4 max-w-md mx-auto">
            <div className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center mx-auto shadow-md">
              <span className="material-symbols-outlined text-3xl">check</span>
            </div>
            <h2 className="font-headline-md text-2xl font-bold text-primary">
              Appointment Confirmed!
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Thank you, <strong className="text-on-background">{formData.parentName}</strong>.
              Confirmation and intake details for{' '}
              <strong className="text-on-background">{formData.childName}</strong> have been sent to{' '}
              <strong className="text-on-background">{formData.email}</strong>.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-outline-variant text-on-surface-variant hover:text-primary cursor-pointer"
              >
                Book Another
              </button>
              <button
                type="button"
                onClick={() => onExit()}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-primary text-on-primary cursor-pointer"
              >
                Return to Home
              </button>
            </div>
          </section>
        )}
      </main>

      <Footer onNavigateSection={(sectionId) => onExit(sectionId)} />
    </div>
  );
}
