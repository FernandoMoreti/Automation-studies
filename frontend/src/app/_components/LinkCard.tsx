import Link from 'next/link';

interface CardProps {
	endpoint: string;
	title: string;
	text: string;
	classname: string;
}

export default function LinkCard({
	endpoint,
	title,
	text,
	classname,
}: CardProps) {
	return (
		<Link href={endpoint} className={classname}>
			<h2 className="text-2xl font-semibold text-white">{title}</h2>
			<p className="mt-2 text-sm text-indigo-300 opacity-0 group-hover:opacity-100 transition">
				{text}
			</p>
		</Link>
	);
}
