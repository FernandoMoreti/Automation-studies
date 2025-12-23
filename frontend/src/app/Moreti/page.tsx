import LinkCard from '../_components/LinkCard';

export default function Moreti() {
	return (
		<section className="flex flex-col justify-center items-center">
			<h1 className="my-24 text-4xl md:text-5xl font-bold text-white tracking-tight">
				Escolha a <span className="text-zinc-400">Automação</span>
			</h1>
			<div className="w-full h-full flex flex-wrap gap-10 items-center justify-center">
				<LinkCard
					endpoint="Moreti/Facta"
					title="Facta"
					text="Automação na extração de relatorios"
					classname="group cursor-pointer w-72 h-48 rounded-3xl bg-linear-to-br from-zinc-800 to-zinc-900 border border-white/10 flex flex-col items-center justify-center transition-all duration-500 hover:scale-105 hover:border-white/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
				/>
				<LinkCard
					endpoint="/Matheus"
					title="Matheus"
					text="Projetos • Frontend • Backend"
					classname="group cursor-pointer w-72 h-48 rounded-3xl bg-linear-to-br from-indigo-800 to-indigo-950 border border-white/10 flex flex-col items-center justify-center transition-all duration-500 hover:scale-105 hover:border-indigo-400/40 hover:shadow-[0_0_40px_rgba(99,102,241,0.35)]"
				/>
			</div>
		</section>
	);
}
