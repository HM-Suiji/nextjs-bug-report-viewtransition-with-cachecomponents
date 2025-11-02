'use server'

import { Blog } from '@/types'
import { cacheLife, cacheTag } from 'next/cache'

const mock_blogs: Blog[] = [
	{
		id: '1',
		title: 'Blog 1',
	},
	{
		id: '2',
		title: 'Blog 2',
	},
	{
		id: '3',
		title: 'Blog 3',
	},
]

export const getBlogs = async () => {
	'use cache'
	cacheLife('hours')
	cacheTag('blog')

	return mock_blogs
}

export const getBlog = async (id: string) => {
	'use cache'
	cacheLife('hours')
	cacheTag('blog')

	return mock_blogs.find((blog) => blog.id === id) || null
}
