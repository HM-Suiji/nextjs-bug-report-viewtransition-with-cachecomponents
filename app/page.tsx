import { getBlogs } from '@/server/action'
import Link from 'next/link'
import { ViewTransition } from 'react'

export default async function Home() {
	const blogs = await getBlogs()
	return (
		<div>
			<ul>
				{blogs.map((blog) => (
					<li key={blog.id}>
						<Link href={`/blog/${blog.id}`}>
							<ViewTransition
								enter="via-blur"
								exit="duration-200"
								name={`blog-cover-${blog.id}`}>
								<h1 className="text-4xl text-foreground text-start font-bold">
									{blog.title}
								</h1>
							</ViewTransition>
						</Link>
					</li>
				))}
			</ul>
		</div>
	)
}
