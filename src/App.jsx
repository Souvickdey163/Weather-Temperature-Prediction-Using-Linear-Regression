import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  BarChart3,
  Calendar,
  CloudSun,
  Cpu,
  Eye,
  Gauge,
  Github,
  LineChart,
  Loader2,
  Moon,
  RefreshCw,
  Sigma,
  Sparkles,
  Sun,
  Thermometer,
  Timer,
  TrendingUp,
  Waves,
  Wind,
} from "lucide-react";
import {
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const initialForm = {
  humidity: "",
  windSpeed: "",
  pressure: "",
  visibility: "",
  month: "",
  hour: "",
};

const chartData = [
  { actual: -6, predicted: -5.1, ideal: -6, residual: 0.9 },
  { actual: -2, predicted: -0.8, ideal: -2, residual: 1.2 },
  { actual: 0, predicted: 1.8, ideal: 0, residual: 1.8 },
  { actual: 4, predicted: 2.9, ideal: 4, residual: -1.1 },
  { actual: 5, predicted: 3.9, ideal: 5, residual: -1.1 },
  { actual: 9, predicted: 10.4, ideal: 9, residual: 1.4 },
  { actual: 10, predicted: 11.6, ideal: 10, residual: 1.6 },
  { actual: 15, predicted: 14.2, ideal: 15, residual: -0.8 },
  { actual: 18, predicted: 19.1, ideal: 18, residual: 1.1 },
  { actual: 20, predicted: 21.1, ideal: 20, residual: 1.1 },
  { actual: 24, predicted: 22.8, ideal: 24, residual: -1.2 },
  { actual: 25, predicted: 23.6, ideal: 25, residual: -1.4 },
  { actual: 29, predicted: 30.4, ideal: 29, residual: 1.4 },
  { actual: 30, predicted: 31.2, ideal: 30, residual: 1.2 },
  { actual: 34, predicted: 32.7, ideal: 34, residual: -1.3 },
];

const features = [
  { title: "Humidity", icon: Waves, detail: "Relative moisture signal" },
  { title: "Wind Speed", icon: Wind, detail: "km/h airflow input" },
  { title: "Pressure", icon: Gauge, detail: "Filtered millibar range" },
  { title: "Visibility", icon: Eye, detail: "Atmospheric clarity" },
  { title: "Month", icon: Calendar, detail: "Seasonal pattern" },
  { title: "Hour", icon: Timer, detail: "Daily temperature cycle" },
];

const performance = [
  {
    label: "R² Score",
    value: "0.5889",
    icon: TrendingUp,
    description: "Explained variance captured by the regression model.",
    gradient: "from-cyan-300/25 via-blue-400/10 to-transparent",
    accent: "text-cyan-100",
    glow: "group-hover:shadow-cyan-400/25",
  },
  {
    label: "Mean Absolute Error",
    value: "4.8814",
    suffix: "°C",
    shortLabel: "MAE",
    icon: Activity,
    description: "Average temperature error across validation samples.",
    gradient: "from-emerald-300/25 via-teal-400/10 to-transparent",
    accent: "text-emerald-100",
    glow: "group-hover:shadow-emerald-400/25",
  },
  {
    label: "F1 Score",
    value: "0.82",
    icon: Sigma,
    description: "Balanced precision and recall for weather status classes.",
    gradient: "from-fuchsia-300/25 via-violet-400/10 to-transparent",
    accent: "text-fuchsia-100",
    glow: "group-hover:shadow-fuchsia-400/25",
  },
  {
    label: "Algorithm Used",
    value: "Linear Regression",
    icon: Cpu,
    description: "Interpretable supervised model for numeric temperature output.",
    gradient: "from-orange-300/25 via-amber-400/10 to-transparent",
    accent: "text-orange-100",
    glow: "group-hover:shadow-orange-400/25",
  },
];

const floatingIcons = [
  { Icon: CloudSun, className: "left-[7%] top-28", delay: 0 },
  { Icon: Sun, className: "right-[12%] top-44", delay: 1.2 },
  { Icon: Wind, className: "left-[12%] bottom-36", delay: 0.6 },
  { Icon: Thermometer, className: "right-[8%] bottom-28", delay: 1.8 },
];

function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`border border-white/15 bg-white/10 shadow-glass backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/35 ${className}`}
    >
      {children}
    </div>
  );
}

function StatCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.015 }}
      className="group h-full"
    >
      <GlassCard
        className={`relative h-full overflow-hidden rounded-lg p-5 shadow-xl transition duration-300 ${item.glow}`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-80 transition duration-300 group-hover:opacity-100`} />
        <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-white/10 blur-2xl transition duration-300 group-hover:bg-white/20" />
        <div className="relative">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 ${item.accent} ring-1 ring-white/20 transition group-hover:scale-110`}>
              <Icon size={23} />
            </div>
            <span className="rounded-lg border border-white/10 bg-slate-950/25 px-3 py-1 text-xs font-medium text-slate-300">
              {item.shortLabel || item.label}
            </span>
          </div>
          <p className="text-sm text-slate-300">{item.label}</p>
          <p className="mt-2 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {item.value}
            {item.suffix && <span className="ml-1 text-lg text-slate-300">{item.suffix}</span>}
          </p>
          <p className="mt-4 min-h-[44px] text-sm leading-6 text-slate-300">{item.description}</p>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function AnalyticsTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const point = payload.find((entry) => entry.dataKey === "predicted")?.payload || payload[0]?.payload;

  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 shadow-2xl backdrop-blur-xl">
      <p className="font-semibold text-white">Prediction sample</p>
      <p className="mt-2 text-slate-300">Actual: {point.actual}°C</p>
      <p className="text-cyan-100">Predicted: {point.predicted}°C</p>
      <p className={point.residual >= 0 ? "text-orange-100" : "text-emerald-100"}>
        Residual: {point.residual > 0 ? "+" : ""}
        {point.residual}°C
      </p>
    </div>
  );
}

function PredictionDot({ cx, cy, payload }) {
  const color = Math.abs(payload.residual) > 1.4 ? "#f59e0b" : payload.residual >= 0 ? "#22d3ee" : "#34d399";

  return (
    <circle
      cx={cx}
      cy={cy}
      r={6}
      fill={color}
      stroke="rgba(255,255,255,0.86)"
      strokeWidth={2}
      filter="drop-shadow(0 0 8px rgba(34, 211, 238, 0.45))"
    />
  );
}

function FeatureCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.02 }}
    >
      <GlassCard className="rounded-lg p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-300/25">
            <Icon size={21} />
          </div>
          <div>
            <h3 className="font-semibold text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{item.detail}</p>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function Field({ label, name, value, onChange, placeholder, icon: Icon, min, max, step = "any" }) {
  return (
    <label className="group block">
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-cyan-200"
          size={18}
        />
        <input
          type="number"
          name={name}
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          className="h-12 w-full rounded-lg border border-white/10 bg-slate-950/35 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 hover:border-cyan-300/35 focus:border-cyan-300/70 focus:bg-slate-950/55 focus:ring-4 focus:ring-cyan-300/10"
        />
      </div>
    </label>
  );
}

function getStatus(temp) {
  if (temp < 12) {
    return {
      label: "Cold",
      color: "from-blue-500 to-cyan-400",
      text: "text-cyan-100",
      ring: "ring-cyan-300/30",
    };
  }

  if (temp <= 28) {
    return {
      label: "Moderate",
      color: "from-orange-400 to-amber-300",
      text: "text-amber-100",
      ring: "ring-amber-300/30",
    };
  }

  return {
    label: "Hot",
    color: "from-red-500 to-orange-400",
    text: "text-red-100",
    ring: "ring-red-300/30",
  };
}

function fakeLinearRegressionPredict(values) {
  const humidity = Number(values.humidity);
  const windSpeed = Number(values.windSpeed);
  const pressure = Number(values.pressure);
  const visibility = Number(values.visibility);
  const month = Number(values.month);
  const hour = Number(values.hour);

  const seasonal = 11 * Math.sin(((month - 3) / 12) * Math.PI * 2);
  const daily = 4 * Math.sin(((hour - 7) / 24) * Math.PI * 2);
  const pressureEffect = (1013 - pressure) * 0.08;

  return 16 + seasonal + daily + visibility * 0.22 - humidity * 12 - windSpeed * 0.05 + pressureEffect;
}

function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const status = useMemo(() => (prediction === null ? null : getStatus(prediction)), [prediction]);
  const typedTitle = "Linear Regression Temperature Intelligence";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    Object.entries(form).forEach(([key, value]) => {
      if (value === "") nextErrors[key] = "Required";
    });

    const month = Number(form.month);
    const hour = Number(form.hour);
    const humidity = Number(form.humidity);

    if (form.month !== "" && (month < 1 || month > 12)) nextErrors.month = "Use 1-12";
    if (form.hour !== "" && (hour < 0 || hour > 23)) nextErrors.hour = "Use 0-23";
    if (form.humidity !== "" && (humidity < 0 || humidity > 1)) nextErrors.humidity = "Use 0-1";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePredict = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setPrediction(null);

    await new Promise((resolve) => setTimeout(resolve, 950));
    setPrediction(Number(fakeLinearRegressionPredict(form).toFixed(2)));
    setLoading(false);
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setPrediction(null);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white transition dark:bg-slate-950">
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(120deg,#0f172a,#155e75,#1e1b4b,#064e3b)] bg-[length:300%_300%] opacity-95 animate-gradient" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.24),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(251,146,60,0.18),transparent_32%)]" />

      {floatingIcons.map(({ Icon, className, delay }) => (
        <motion.div
          key={className}
          className={`pointer-events-none fixed hidden text-white/20 md:block ${className}`}
          animate={{ y: [0, -18, 0], rotate: [0, 5, -3, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay }}
        >
          <Icon size={54} />
        </motion.div>
      ))}

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/12 ring-1 ring-white/20 backdrop-blur-xl">
            <CloudSun className="text-cyan-100" size={26} />
          </div>
          <div>
            <h1 className="text-base font-semibold sm:text-xl">Weather Temperature Prediction Using Linear Regression</h1>
            <p className="mt-1 hidden text-sm text-slate-300 sm:block">
              Machine Learning based temperature prediction using Linear Regression
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur-xl md:block">
            {clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </div>
          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-slate-100 backdrop-blur-xl transition hover:border-cyan-300/40 hover:bg-white/15"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </header>

      <section className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-7xl items-center gap-8 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-cyan-200/20 bg-cyan-200/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur-xl">
            <Sparkles size={16} />
            Linear Regression ML Project
          </div>
          <h2 className="min-h-[120px] text-4xl font-bold leading-tight tracking-normal sm:text-6xl lg:text-7xl">
            {typedTitle.split("").map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.025 }}
              >
                {letter}
              </motion.span>
            ))}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Predict weather temperature from humidity, wind speed, pressure, visibility, month, and hour using a clean Linear Regression workflow.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#predict"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-cyan-300 px-6 font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Predict Temperature
            </a>
            <a
              href="#performance"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/15 bg-white/10 px-6 font-semibold text-white backdrop-blur-xl transition hover:border-white/30 hover:bg-white/15"
            >
              View Model Performance
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <GlassCard className="rounded-lg p-6 sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-200">Dashboard Preview</p>
                <h3 className="mt-4 text-3xl font-semibold">Smart prediction panel</h3>
              </div>
              <Thermometer className="text-orange-200" size={42} />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {["Clean data", "Scaled inputs", "No leakage", "Linear model"].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-slate-950/25 p-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-orange-300"
                initial={{ width: "20%" }}
                animate={{ width: ["20%", "72%", "58%", "88%"] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </div>
          </GlassCard>
        </motion.div>
      </section>

      <section id="predict" className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-200">Prediction Input</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Enter weather conditions</h2>
          </div>
          <p className="max-w-xl text-slate-300">The fake API uses the same feature set as your Linear Regression model UI and returns a dynamic sample prediction.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <GlassCard className="rounded-lg p-5 sm:p-7">
            <form onSubmit={handlePredict}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Humidity" name="humidity" value={form.humidity} onChange={handleChange} placeholder="0.70" icon={Waves} min="0" max="1" />
                <Field label="Wind Speed (km/h)" name="windSpeed" value={form.windSpeed} onChange={handleChange} placeholder="14" icon={Wind} min="0" />
                <Field label="Pressure (millibars)" name="pressure" value={form.pressure} onChange={handleChange} placeholder="1015" icon={Gauge} min="900" />
                <Field label="Visibility (km)" name="visibility" value={form.visibility} onChange={handleChange} placeholder="10" icon={Eye} min="0" />
                <Field label="Month" name="month" value={form.month} onChange={handleChange} placeholder="5" icon={Calendar} min="1" max="12" step="1" />
                <Field label="Hour" name="hour" value={form.hour} onChange={handleChange} placeholder="11" icon={Timer} min="0" max="23" step="1" />
              </div>

              {Object.values(errors).some(Boolean) && (
                <div className="mt-5 rounded-lg border border-red-300/20 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                  Please fill all inputs correctly before prediction.
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cyan-300 px-6 font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <Thermometer size={18} />}
                  Predict Temperature
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-6 font-semibold text-white transition hover:border-white/30 hover:bg-white/15"
                >
                  <RefreshCw size={18} />
                  Reset
                </button>
              </div>
            </form>
          </GlassCard>

          <GlassCard className="flex min-h-[300px] items-center justify-center rounded-lg p-6">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
                  <Loader2 className="mx-auto animate-spin text-cyan-200" size={42} />
                  <p className="mt-4 font-medium text-slate-200">Predicting temperature...</p>
                </motion.div>
              )}

              {!loading && prediction === null && (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
                  <Thermometer className="mx-auto text-slate-300" size={48} />
                  <p className="mt-4 text-lg font-semibold">Prediction result appears here</p>
                  <p className="mt-2 text-sm text-slate-400">Fill the form and run the model preview.</p>
                </motion.div>
              )}

              {!loading && prediction !== null && (
                <motion.div key="result" initial={{ opacity: 0, y: 24, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="w-full">
                  <div className={`rounded-lg bg-gradient-to-br ${status.color} p-6 text-slate-950 ring-1 ${status.ring}`}>
                    <Thermometer size={42} />
                    <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em]">Predicted Temperature</p>
                    <p className="mt-2 text-5xl font-bold">{prediction}°C</p>
                    <p className={`mt-4 inline-flex rounded-lg bg-slate-950/20 px-4 py-2 font-semibold ${status.text}`}>
                      Weather Status: {status.label}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </div>
      </section>

      <section id="performance" className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-200">Machine Learning Dashboard</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Model Performance & Analytics</h2>
          </div>
          <div className="inline-flex w-fit items-center gap-3 rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200 backdrop-blur-xl">
            <BarChart3 className="text-cyan-100" size={20} />
            Validation analytics
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {performance.map((item, index) => (
            <StatCard key={item.label} item={item} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-8"
        >
          <GlassCard className="group relative overflow-hidden rounded-lg p-4 shadow-2xl transition duration-300 hover:-translate-y-1 hover:shadow-cyan-400/15 sm:p-6">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(34,211,238,0.16),rgba(168,85,247,0.08),rgba(16,185,129,0.12))] opacity-70 transition duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />

            <div className="relative mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Graph Visualization</p>
                <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Temperature Prediction Analysis</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  Scatter points compare actual temperatures with model predictions; the red line marks perfect y = x predictions.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm sm:flex">
                <div className="rounded-lg border border-cyan-200/15 bg-cyan-300/10 px-3 py-2 text-cyan-100">
                  15 samples
                </div>
                <div className="rounded-lg border border-red-200/15 bg-red-400/10 px-3 py-2 text-red-100">
                  y = x line
                </div>
              </div>
            </div>

            <div className="relative h-[360px] w-full sm:h-[430px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 18, right: 22, bottom: 18, left: 0 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.13)" strokeDasharray="3 6" />
                  <XAxis
                    type="number"
                    dataKey="actual"
                    name="Actual Temperature"
                    domain={[-8, 36]}
                    tick={{ fill: "#cbd5e1", fontSize: 12 }}
                    axisLine={{ stroke: "rgba(203,213,225,0.35)" }}
                    tickLine={{ stroke: "rgba(203,213,225,0.35)" }}
                    unit="°C"
                    label={{ value: "Actual Temperature", position: "insideBottom", offset: -8, fill: "#cbd5e1", fontSize: 12 }}
                  />
                  <YAxis
                    type="number"
                    dataKey="predicted"
                    name="Predicted Temperature"
                    domain={[-8, 36]}
                    tick={{ fill: "#cbd5e1", fontSize: 12 }}
                    axisLine={{ stroke: "rgba(203,213,225,0.35)" }}
                    tickLine={{ stroke: "rgba(203,213,225,0.35)" }}
                    unit="°C"
                    label={{ value: "Predicted", angle: -90, position: "insideLeft", fill: "#cbd5e1", fontSize: 12 }}
                  />
                  <Tooltip cursor={{ stroke: "rgba(34,211,238,0.42)", strokeDasharray: "4 4" }} content={<AnalyticsTooltip />} />
                  <Legend wrapperStyle={{ color: "#e2e8f0", paddingTop: 14 }} />
                  <Line
                    type="monotone"
                    dataKey="ideal"
                    name="Perfect Prediction Line"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={false}
                    activeDot={false}
                    isAnimationActive
                    animationDuration={1300}
                  />
                  <Scatter
                    dataKey="predicted"
                    name="Prediction Points"
                    fill="#22d3ee"
                    line={false}
                    shape={<PredictionDot />}
                    isAnimationActive
                    animationDuration={1200}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200">Feature Set</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Inputs used by the model</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <FeatureCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </section>

      <footer className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-300 md:flex-row md:items-center">
          <p>Developer: Souvick Dey</p>
          <p>Weather Temperature Prediction Using Linear Regression</p>
          <p className="inline-flex items-center gap-2">
            <Github size={16} />
            Built using React and Machine Learning
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
