import { getTekBySlug, getTeks } from "lib/teks";
import React from "react";
import { PortableText } from "@portabletext/react";
import { urlFor } from "lib/sanity";
import Image from "next/image";
import { getDifficultyColor } from "lib/utils";

export async function generateStaticParams() {
	const teks = await getTeks();
	return teks.map((tek) => ({
		slug: tek.slug.current,
	}));
}

const portableTextComponents = {
	types: {
	  image: ({ value }: { value: any }) => {
		if (!value?.asset?._ref) {
		  return null;
		}
		return (
		  <div className="relative my-6">
			<Image
			  alt={value.alt || ' '}
			  loading="lazy"
			  src={urlFor(value).width(800).auto('format').url()}
			  width={800}
			  height={400}
			  className="rounded-lg object-cover"
			/>
		  </div>
		);
	  },
	},
  };

export default async function TekDetailPage({
	params,
}: {
	params: { slug: string };
}) {
	const tek = await getTekBySlug(params.slug);

	if (!tek) {
		return <div>Tek not found</div>; // Or a 404 page
	}

	const difficultyColor = getDifficultyColor(tek.difficulty);

	return (
		<article className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
			{/* Header */}
			<div className="text-center mb-8">
				<h1 className="text-4xl sm:text-5xl font-bold psychedelic-heading mb-4">{tek.title}</h1>
				<div className="flex items-center justify-center space-x-4">
					<span className={`difficulty-badge ${difficultyColor}`}>{tek.difficulty}</span>
					<div className="flex items-center text-sm text-[var(--color-forest-brown)]/70">
						<svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" /></svg>
						{tek.time}
					</div>
				</div>
			</div>

			{/* Materials List */}
			{tek.materials && tek.materials.length > 0 && (
				<div className="my-8 p-6 organic-card">
					<h2 className="text-2xl font-bold text-[var(--color-forest-brown-dark)] mb-4">Materials Needed</h2>
					<ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
						{tek.materials.map((material, index) => (
							<li key={index} className="flex items-center">
								<svg className="w-4 h-4 mr-2 text-[var(--color-electric-blue)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
								<span className="text-[var(--color-forest-brown)]">{material}</span>
							</li>
						))}
					</ul>
				</div>
			)}

			{/* Main Content */}
			<div className="prose lg:prose-xl max-w-none mx-auto text-[var(--color-forest-brown)]">
				<PortableText value={tek.body} components={portableTextComponents} />
			</div>
		</article>
	);
}
