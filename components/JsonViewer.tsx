import CopyButton from "./CopyButton";

type JsonViewerProps = {
  title: string;
  data: unknown;
};

export default function JsonViewer({ title, data }: JsonViewerProps) {
  const json = JSON.stringify(data, null, 2);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">JSON blueprint</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">{title}</h2>
        </div>
        <CopyButton text={json} label="Copy JSON" />
      </div>
      <pre className="max-h-[560px] rounded-2xl bg-slate-950 p-5 text-sm leading-6 text-slate-100">
        <code>{json}</code>
      </pre>
    </section>
  );
}
