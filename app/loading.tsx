// Aparece na hora enquanto a página carrega, para o app não parecer travado
export default function Loading() {
  return (
    <div className="min-h-dvh animate-pulse">
      <div className="meio-tom h-14 bg-aviva" />
      <div className="meio-tom bg-aviva px-4 pb-6 pt-3">
        <div className="mx-auto max-w-3xl">
          <div className="h-5 w-48 rounded bg-white/30" />
          <div className="mt-3 h-12 w-56 rounded bg-white/40" />
          <div className="mt-5 h-10 rounded-xl bg-white/20" />
          <div className="mt-3 flex gap-2">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-7 w-20 rounded-full bg-white/20" />)}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-3xl space-y-3 px-4 py-6">
        <div className="h-24 rounded-2xl bg-white" />
        <div className="h-20 rounded-2xl bg-white" />
        <div className="h-20 rounded-2xl bg-white" />
      </div>
    </div>
  );
}
