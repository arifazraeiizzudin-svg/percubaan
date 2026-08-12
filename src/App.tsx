import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

type FormValues = {
  sptN: string;
  unitWeight: string;
  cohesion: string;
  frictionAngle: string;
  slopeHeight: string;
  bermWidth: string;
  slopeGradient: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  sptN: '',
  unitWeight: '',
  cohesion: '',
  frictionAngle: '',
  slopeHeight: '',
  bermWidth: '',
  slopeGradient: '',
};

const fieldLabels: Record<keyof FormValues, string> = {
  sptN: 'SPT-N Value',
  unitWeight: 'Unit Weight',
  cohesion: 'Cohesion',
  frictionAngle: 'Friction Angle',
  slopeHeight: 'Slope Height',
  bermWidth: 'Berm Width',
  slopeGradient: 'Slope Gradient',
};

const inputClass = (hasError: boolean) =>
  `mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
    hasError
      ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
  }`;

function App() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSummary, setHasSummary] = useState(false);

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    (Object.keys(fieldLabels) as Array<keyof FormValues>).forEach((field) => {
      const value = values[field].trim();
      if (!value) {
        nextErrors[field] = `${fieldLabels[field]} is required.`;
      } else if (!Number.isFinite(Number(value)) || Number(value) < 0) {
        nextErrors[field] = `${fieldLabels[field]} must be a valid non-negative number.`;
      }
    });
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setHasSummary(true);
      window.setTimeout(() => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setHasSummary(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fieldProps = (field: keyof FormValues) => ({
    value: values[field],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => updateValue(field, event.target.value),
    className: inputClass(Boolean(errors[field])),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#e0edff_0,_transparent_33%),linear-gradient(180deg,_#f8fbff_0%,_#f6f8fb_55%,_#eef3f8_100%)]">
      <header className="border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-5 px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <ShieldCheck size={23} strokeWidth={2.1} />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-slate-900">Slope Stability Analysis</p>
              <p className="text-xs font-medium text-slate-500">Preliminary information review</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 text-xs font-semibold text-slate-500 sm:flex">
            <ClipboardCheck size={16} className="text-blue-600" />
            Human-reviewed workflow
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1080px] px-5 py-10 sm:px-8 lg:py-14">
        <section className="mb-10 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Preliminary review tool
          </div>
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl">Organize your slope information for professional review.</h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-7 text-slate-600">Enter the available soil and slope geometry information below. We’ll create a clear, structured summary for a qualified engineering professional to review.</p>
        </section>

        <div className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white/70 p-3 sm:grid-cols-3">
          {['Input information', 'Validate entries', 'Human review'].map((step, index) => (
            <div key={step} className={`flex items-center gap-3 rounded-xl px-4 py-3 ${index === 0 ? 'bg-blue-600 text-white shadow-md shadow-blue-600/15' : 'text-slate-500'}`}>
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${index === 0 ? 'bg-white text-blue-700' : 'bg-slate-100 text-slate-500'}`}>{index + 1}</span>
              <span className="text-sm font-semibold">{step}</span>
              {index < 2 && <ArrowRight size={15} className="ml-auto hidden text-slate-300 sm:block" />}
            </div>
          ))}
        </div>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/[0.04]">
          <div className="flex items-start gap-4 border-b border-slate-100 px-6 py-6 sm:px-8">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><FileText size={20} /></div>
            <div><h2 className="text-xl font-bold text-slate-900">Input information</h2><p className="mt-1 text-sm text-slate-500">All fields are required. Enter values as provided by your site information.</p></div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="px-6 py-7 sm:px-8 sm:py-8">
            <div className="grid gap-7 md:grid-cols-2">
              <Field label="SPT-N Value" error={errors.sptN} id="sptN" hint="Standard penetration test value">
                <input id="sptN" type="number" min="0" step="any" placeholder="Enter SPT-N value" {...fieldProps('sptN')} />
              </Field>
              <Field label="Unit Weight" error={errors.unitWeight} id="unitWeight" hint="kN/m³">
                <input id="unitWeight" type="number" min="0" step="any" placeholder="Enter unit weight" {...fieldProps('unitWeight')} />
              </Field>
              <Field label="Cohesion" error={errors.cohesion} id="cohesion" hint="kPa">
                <input id="cohesion" type="number" min="0" step="any" placeholder="Enter cohesion" {...fieldProps('cohesion')} />
              </Field>
              <Field label="Friction Angle" error={errors.frictionAngle} id="frictionAngle" hint="degrees">
                <input id="frictionAngle" type="number" min="0" step="any" placeholder="Enter friction angle" {...fieldProps('frictionAngle')} />
              </Field>
            </div>

            <fieldset className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
              <legend className="px-2 text-base font-bold text-slate-900">Slope Geometry <span className="ml-1 text-red-500">*</span></legend>
              <p className="mb-5 text-sm text-slate-500">Describe the basic dimensions and gradient of the slope.</p>
              <div className="grid gap-5 sm:grid-cols-3">
                <Field label="Slope Height" error={errors.slopeHeight} id="slopeHeight" hint="m" compact><input id="slopeHeight" type="number" min="0" step="any" placeholder="Enter height" {...fieldProps('slopeHeight')} /></Field>
                <Field label="Berm Width" error={errors.bermWidth} id="bermWidth" hint="m" compact><input id="bermWidth" type="number" min="0" step="any" placeholder="Enter width" {...fieldProps('bermWidth')} /></Field>
                <Field label="Slope Gradient" error={errors.slopeGradient} id="slopeGradient" hint="e.g. 2.5" compact><input id="slopeGradient" type="number" min="0" step="any" placeholder="Enter gradient" {...fieldProps('slopeGradient')} /></Field>
              </div>
            </fieldset>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-7 sm:flex-row sm:justify-end">
              <button type="button" onClick={resetForm} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"><RotateCcw size={16} /> Reset Form</button>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200">Generate Summary <ArrowRight size={17} /></button>
            </div>
          </form>
        </section>

        {hasSummary && <Summary values={values} />}
      </main>
      <footer className="border-t border-slate-200/80 bg-white/50 py-6 text-center text-xs text-slate-500">Preliminary information organizer · Always seek independent professional verification</footer>
    </div>
  );
}

function Field({ label, id, hint, error, compact = false, children }: { label: string; id: string; hint: string; error?: string; compact?: boolean; children: React.ReactNode }) {
  return <div><label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-bold text-slate-800"><span>{label} <span className="text-red-500">*</span></span><span className="text-xs font-medium text-slate-400">{hint}</span></label>{children}{error && <p id={`${id}-error`} className="mt-2 text-xs font-semibold text-red-600">{error}</p>}{!error && !compact && <p className="mt-2 text-xs text-slate-400">Required field</p>}</div>;
}

function Summary({ values }: { values: FormValues }) {
  const summaryItems = [
    ['SPT-N Value', values.sptN, ''],
    ['Unit Weight', values.unitWeight, 'kN/m³'],
    ['Cohesion', values.cohesion, 'kPa'],
    ['Friction Angle', values.frictionAngle, 'degrees'],
    ['Slope Height', values.slopeHeight, 'm'],
    ['Berm Width', values.bermWidth, 'm'],
    ['Slope Gradient', values.slopeGradient, ''],
  ];
  return <section id="summary" className="mt-10 scroll-mt-6 overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-xl shadow-emerald-900/[0.05]"><div className="border-b border-emerald-100 bg-emerald-50/75 px-6 py-6 sm:px-8"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white"><CheckCircle2 size={21} /></div><div><h2 className="text-xl font-bold text-emerald-950">Input Summary</h2><p className="mt-1 text-sm text-emerald-800/70">Your information is organized below for review.</p></div></div></div><div className="p-6 sm:p-8"><div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{summaryItems.map(([label, value, unit]) => <div key={label} className="border-b border-slate-100 py-4 first:pt-0 sm:nth-[2]:pt-0 lg:nth-[3]:pt-0"><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p><p className="mt-1 text-lg font-bold text-slate-900">{value} <span className="text-sm font-medium text-slate-500">{unit}</span></p></div>)}</div><div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4"><div className="flex gap-3"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-600" /><div><p className="text-sm font-bold text-emerald-900">Review Status</p><p className="mt-1 text-sm text-emerald-800">Required information completed.</p></div></div></div><div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"><p className="text-sm font-bold text-slate-800">Analysis Limitation</p><p className="mt-1 text-sm leading-6 text-slate-600">This application provides an organized preliminary summary only. It does not perform engineering calculations, calculate Factor of Safety, determine slope stability, or provide an automatic risk rating.</p></div><div className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5"><div className="flex gap-3"><AlertTriangle size={21} className="mt-0.5 shrink-0 text-amber-600" /><div><h3 className="font-bold text-amber-950">Professional Verification Required</h3><p className="mt-2 text-sm leading-6 text-amber-900/80">This summary is for preliminary information and review purposes only. The entered data and any engineering conclusions must be independently reviewed and verified by a suitably qualified geotechnical or civil engineering professional before being used for design, construction, safety, or other professional decisions.</p></div></div></div></div></section>;
}

export default App;
