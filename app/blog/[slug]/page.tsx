import { getBlogPostBySlug, getBlogPosts } from "lib/blog";
import React from "react";
import { PortableText } from "@portabletext/react";
import { urlFor } from "lib/sanity";
import Image from "next/image";

export async function generateStaticParams() {
	const posts = await getBlogPosts();
	return posts.map((post) => ({
		slug: post.slug.current,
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

export default async function BlogPostPage({
	params,
}: {
	params: { slug: string };
}) {
	const post = await getBlogPostBySlug(params.slug);

	if (!post) {
		return <div>Post not found</div>; // Or a 404 page
	}

	const imageUrl = post.featured_image ? urlFor(post.featured_image).width(1200).height(600).url() : '/images/general/hero-mushroom-psychedelic.jpg';


	return (
		<article className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-8">
				<h1 className="text-4xl sm:text-5xl font-bold psychedelic-heading mb-4">{post.title}</h1>
				<div className="text-lg text-[var(--color-forest-brown)]">
					<span>by {post.author?.name || 'Anonymous'}</span>
					<span className="mx-2">•</span>
					<time dateTime={post.publishedAt}>
						{new Date(post.publishedAt).toLocaleDateString("en-US", {
							year: "numeric",
							month: "long",
							day: "numeric",
						})}
					</time>
				</div>
			</div>

			<div className="relative w-full h-96 mb-8 rounded-xl overflow-hidden">
				<Image
					src={imageUrl}
					alt={post.title}
					layout="fill"
					objectFit="cover"
					className="hover-lift"
				/>
			</div>

			<div className="prose lg:prose-xl max-w-none mx-auto text-[var(--color-forest-brown)]">
				<PortableText value={post.body} components={portableTextComponents} />
			</div>
		</article>
	);
}
