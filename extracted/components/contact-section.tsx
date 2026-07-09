"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "./ui/section-heading";

type FormData = {
  name: string;
  company: string;
  phone: string;
  email: string;
  businessGoal: string;
  projectDescription: string;
  preferredContactMethod: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormState: FormData = {
  name: "",
  company: "",
  phone: "",
  email: "",
  businessGoal: "",
  projectDescription: "",
  preferredContactMethod: "Email",
  consent: false,
};

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = event.target;
    const checked =
      type === "checkbox"
        ? (event.target as HTMLInputElement).checked
        : undefined;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((current) => ({ ...current, [name]: undefined }));
    setSubmitted(false);
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim())
      nextErrors.name = "Пожалуйста, укажите ваше имя.";
    if (!formData.company.trim())
      nextErrors.company = "Пожалуйста, укажите компанию.";
    if (!formData.phone.trim())
      nextErrors.phone = "Пожалуйста, укажите телефон.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      nextErrors.email = "Введите корректный адрес электронной почты.";
    if (!formData.businessGoal.trim())
      nextErrors.businessGoal = "Кратко опишите бизнес-цель.";
    if (!formData.projectDescription.trim())
      nextErrors.projectDescription = "Опишите, что нужно реализовать.";
    if (!formData.consent)
      nextErrors.consent = "Подтвердите согласие на обработку данных.";

    return nextErrors;
  };

  const reduce = useReducedMotion();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData(initialFormState);
      setErrors({});
    }, 900);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-6 py-24 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-1440">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="max-w-[620px]">
            <SectionHeading
              eyebrow="Контакты"
              title="Премиальный диалог о следующем шаге"
              description="Расскажите о цели и масштабе проекта — мы подготовим понятную дорожную карту и предложим наиболее эффективную архитектуру."
            />
            <div className="mt-10 rounded-[28px] border border-cyan-400/20 bg-cyan-400/10 p-6 text-sm text-slate-200 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-cyan-200">
                <Sparkles size={16} />
                <span className="font-medium">
                  Низкий порог входа, высокий уровень детализации
                </span>
              </div>
              <p className="mt-4 leading-7 text-slate-300">
                Мы берём в работу небольшие инициативы и сложные преобразования,
                сохраняя высокую скорость и прозрачность коммуникации.
              </p>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            onSubmit={handleSubmit}
            className="surface-panel p-6 sm:p-8 lg:p-10"
            noValidate
          >
            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  id: "name",
                  label: "Имя",
                  type: "text",
                  placeholder: "Алексей Иванов",
                  autoComplete: "name",
                },
                {
                  id: "company",
                  label: "Компания",
                  type: "text",
                  placeholder: "NeuroXen Labs",
                  autoComplete: "organization",
                },
                {
                  id: "phone",
                  label: "Телефон",
                  type: "tel",
                  placeholder: "+7 999 123 45 67",
                  autoComplete: "tel",
                },
                {
                  id: "email",
                  label: "Email",
                  type: "email",
                  placeholder: "alex@example.com",
                  autoComplete: "email",
                },
              ].map((field) => (
                <div key={field.id} className="flex flex-col gap-2">
                  <label
                    htmlFor={field.id}
                    className="text-sm font-medium text-slate-200"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    value={formData[field.id as keyof FormData] as string}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    aria-required={field.id !== "company" ? true : undefined}
                    aria-invalid={Boolean(errors[field.id as keyof FormData])}
                    aria-describedby={
                      errors[field.id as keyof FormData]
                        ? `${field.id}-error`
                        : undefined
                    }
                    className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                  />
                  {errors[field.id as keyof FormData] ? (
                    <p
                      id={`${field.id}-error`}
                      role="alert"
                      className="text-sm text-rose-300"
                    >
                      {errors[field.id as keyof FormData]}
                    </p>
                  ) : null}
                </div>
              ))}

              <div className="flex flex-col gap-2 md:col-span-2">
                <label
                  htmlFor="businessGoal"
                  className="text-sm font-medium text-slate-200"
                >
                  Бизнес-цель
                </label>
                <input
                  id="businessGoal"
                  name="businessGoal"
                  type="text"
                  value={formData.businessGoal}
                  onChange={handleChange}
                  placeholder="Увеличить конверсию, уменьшить нагрузку на команду, автоматизировать процессы"
                  aria-invalid={Boolean(errors.businessGoal)}
                  aria-describedby={
                    errors.businessGoal ? "businessGoal-error" : undefined
                  }
                  className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.businessGoal ? (
                  <p
                    id="businessGoal-error"
                    role="alert"
                    className="text-sm text-rose-300"
                  >
                    {errors.businessGoal}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label
                  htmlFor="projectDescription"
                  className="text-sm font-medium text-slate-200"
                >
                  Описание проекта
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows={4}
                  value={formData.projectDescription}
                  onChange={handleChange}
                  placeholder="Опишите контекст, текущие ограничения и ожидаемый результат"
                  aria-invalid={Boolean(errors.projectDescription)}
                  aria-describedby={
                    errors.projectDescription
                      ? "projectDescription-error"
                      : undefined
                  }
                  className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.projectDescription ? (
                  <p
                    id="projectDescription-error"
                    role="alert"
                    className="text-sm text-rose-300"
                  >
                    {errors.projectDescription}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="preferredContactMethod"
                  className="text-sm font-medium text-slate-200"
                >
                  Предпочтительный способ связи
                </label>
                <select
                  id="preferredContactMethod"
                  name="preferredContactMethod"
                  value={formData.preferredContactMethod}
                  onChange={handleChange}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                >
                  <option value="Email">Email</option>
                  <option value="Phone">Телефон</option>
                  <option value="Video">Видео-встреча</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <fieldset className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300">
                  <legend className="sr-only">
                    Согласие на обработку данных
                  </legend>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      aria-required
                      className="mt-1 h-4 w-4 rounded border-white/20 bg-transparent accent-cyan-400"
                    />
                    <span>
                      Да, я соглашаюсь на обработку данных и получение ответа по
                      указанным контактам.
                    </span>
                  </label>
                </fieldset>
                {errors.consent ? (
                  <p role="alert" className="text-sm text-rose-300">
                    {errors.consent}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="button-primary inline-flex min-w-[220px] px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Отправка…" : "Отправить заявку"}
                <ArrowRight size={16} aria-hidden />
              </button>
              <p className="text-sm text-slate-400">
                Обычно отвечаем в течение одного рабочего дня.
              </p>
            </div>

            <AnimatePresence>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={18} />
                  <span>
                    Спасибо! Мы получили вашу заявку и скоро свяжемся с вами.
                  </span>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
