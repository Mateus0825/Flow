import { ArrowRight, Sparkles } from "lucide-react";

export default function AboutFlow() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-pink-500/20 blur-3xl rounded-full" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-orange-400/20 blur-3xl rounded-full" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 px-6 py-10">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-16">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center shadow-[0_0_40px_rgba(255,80,150,0.4)]">
            <span className="text-2xl font-black italic">F</span>
          </div>

          <div>
            <h1 className="text-3xl font-black italic bg-gradient-to-r from-pink-400 to-orange-300 bg-clip-text text-transparent">
              Flow
            </h1>

            <p className="text-zinc-500 text-sm">
              Diferente da multidão.
            </p>
          </div>
        </div>

        {/* Hero */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-pink-400" />

            <span className="text-sm text-zinc-300">
              O diferencial entre entrar e se destacar
            </span>
          </div>

          <div>
            <h2 className="text-5xl font-black leading-tight tracking-tight">
              O mercado está cheio de gente
              <span className="block bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
                preparada.
              </span>
            </h2>

            <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-[370px]">
              O ensino tradicional te dá a base. E isso é ótimo.
              Mas hoje, só ter conhecimento técnico já não é suficiente.
            </p>

            <p className="mt-4 text-zinc-500 text-base leading-relaxed max-w-[370px]">
              O diploma te coloca no jogo — mas não te ensina a se destacar.
              A maioria aprende teoria, mas poucos aprendem como realmente
              crescer, criar autoridade e se tornar alguém disputado pelo mercado.
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-[32px] border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-6 mt-12">
          {/* Glow */}
          <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-pink-500 to-orange-400" />

          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center shadow-[0_0_35px_rgba(255,80,150,0.35)]">
              <span className="text-2xl font-black italic">F</span>
            </div>

            <h3 className="mt-6 text-3xl font-black tracking-tight">
              A FLOW nasceu para preencher essa lacuna.
            </h3>

            <p className="mt-5 text-zinc-300 leading-relaxed text-lg">
              Somos a ponte entre:
            </p>

            <div className="flex items-center gap-4 mt-6">
              <div className="flex-1 rounded-2xl border border-zinc-700 bg-black/30 p-4">
                <p className="text-sm text-zinc-500">
                  Conseguir a vaga
                </p>
              </div>

              <ArrowRight className="text-pink-400 w-5 h-5" />

              <div className="flex-1 rounded-2xl border border-pink-500/30 bg-gradient-to-br from-pink-500/10 to-orange-400/10 p-4">
                <p className="text-sm text-white font-semibold">
                  Ser disputado por ela
                </p>
              </div>
            </div>

            <p className="mt-8 text-zinc-400 leading-relaxed">
              Aqui você aprende o que realmente faz diferença:
              posicionamento, visão de mercado, prática real,
              mentalidade, comunicação e como construir valor
              além do currículo.
            </p>

            <p className="mt-4 text-zinc-300 leading-relaxed font-medium">
              O objetivo é simples:
              <span className="text-white">
                {" "}
                fazer você parar de ser só mais um no meio da multidão.
              </span>
            </p>
          </div>
        </div>

        {/* Quote */}
        <div className="mt-10 border-l-2 border-pink-500 pl-5">
          <p className="text-xl text-zinc-200 font-medium leading-relaxed italic">
            “A FLOW não existe para formar pessoas comuns.
            Existe para criar pessoas impossíveis de ignorar.”
          </p>
        </div>

        {/* Button */}
        <button className="w-full mt-12 h-16 rounded-3xl bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold text-lg shadow-[0_0_40px_rgba(255,80,150,0.35)] transition-all hover:scale-[1.02]">
          Entrar para a FLOW
        </button>
      </div>
    </div>
  );
}