import { getBlog } from '@/server/action'
import { cacheLife, cacheTag } from 'next/cache'
import Link from 'next/link'
import { ViewTransition } from 'react'

export default async function BlogPage({
	params,
}: {
	params: Promise<{ slug: string }>
}) {
	'use cache'
	cacheLife('hours')
	cacheTag('blog')
	const { slug } = await params
	const blog = await getBlog(slug)

	if (!blog) {
		throw new Response('Not Found', { status: 404 })
	}

	return (
		<div className="h-screen w-screen flex justify-center items-center">
			<Link href={'/'}>back</Link>
			<ViewTransition
				enter="via-blur"
				exit="duration-200"
				name={`blog-cover-${blog.id}`}>
				<h1 className="text-4xl text-foreground text-start font-bold">
					{blog.title}
				</h1>
			</ViewTransition>
		</div>
	)
}
