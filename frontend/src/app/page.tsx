import Link from 'next/link';
import LinkCard from './_components/LinkCard';

export default function Home() {
	return (
		<main className="relative flex min-h-screen items-center justify-center bg-black overflow-hidden">
			{/* Background decorativo */}
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#1f2937,_transparent_60%)] opacity-70" />
			<div className="absolute inset-0 bg-grid-white/[0.03]" />

			{/* Conteúdo */}
			<section className="relative z-10 text-center">
				<h1 className="mb-12 text-4xl md:text-5xl font-bold text-white tracking-tight">
					Escolha o <span className="text-zinc-400">universo</span>
				</h1>

				<div className="flex flex-col md:flex-row gap-8">
					{/* Card MMoreti */}
					<LinkCard
						endpoint="/Moreti"
						title="Moreti"
						text="Projetos • Frontend • Backend"
						classname="group cursor-pointer w-72 h-48 rounded-3xl bg-linear-to-br from-zinc-800 to-zinc-900 border border-white/10 flex flex-col items-center justify-center transition-all duration-500 hover:scale-105 hover:border-white/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]"
					/>

					{/* Card Matheus */}
					<LinkCard
						endpoint="/Matheus"
						title="Matheus"
						text="Projetos • Frontend • Backend"
						classname="group cursor-pointer w-72 h-48 rounded-3xl bg-linear-to-br from-indigo-800 to-indigo-950 border border-white/10 flex flex-col items-center justify-center transition-all duration-500 hover:scale-105 hover:border-indigo-400/40 hover:shadow-[0_0_40px_rgba(99,102,241,0.35)]"
					/>
				</div>
			</section>
		</main>
	);
}
