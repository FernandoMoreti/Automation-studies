'use client';

import { useState } from 'react';

export default function Facta() {
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState<any>(null);

	async function runautomation() {
		setLoading(true);

		try {
			const response = await fetch(
				'http://127.0.0.1:8000/automation/facta',
				{
					method: 'POST',
				},
			);
			const data = await response.json();
			setResult(data);
			console.log(data);
		} catch (error) {
			setResult({ status: 'ERROR', message: 'Erro ao buscar facta' });
		} finally {
			setLoading(false);
		}
	}

	return (
		<section className="h-screen flex flex-col justify-center items-center">
			<button onClick={runautomation} className="border rounded-2xl p-10">
				Executar
			</button>
			{loading && <p>Executando automação</p>}
		</section>
	);
}
