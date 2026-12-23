import DateTime from '@/components/Date';
import Markdown from '@/components/Markdown';
import { ApiError, apiFetch } from '@/lib/fetch';
import { isPage } from '@/types/Page';
import { Metadata } from 'next';
import Link from 'next/link';
import { forbidden, notFound, unauthorized } from 'next/navigation';
import { cache } from 'react';

export const getPage = cache(async (slug: string) => {
    try {
        return await apiFetch(`/pages/${slug}`, { typeGuard: isPage });
    } catch (e) {
        if (e instanceof ApiError) {
            switch (e.status) {
                case 401:
                    unauthorized();
                case 403:
                    forbidden();
                case 404:
                    notFound();
            }
        }
        throw e;
    }
});

export async function generateMetadata(
    props: PageProps<'/pages/[[...slug]]'>,
): Promise<Metadata> {
    const { slug } = await props.params;
    if (slug) {
        const page = await getPage(slug.join('/'));
        return {
            title: page.title,
        };
    } else {
        return {};
    }
}

export default async function SlugPage(props: PageProps<'/pages/[[...slug]]'>) {
    const { slug } = await props.params;
    if (slug) {
        const page = await getPage(slug.join('/'));

        return (
            <article>
                <header>
                    <h1>{page.title}</h1>
                    <p>{page.description}</p>
                    {page.updatedOn && (
                        <p>
                            Last updated on <DateTime value={page.updatedOn} />
                        </p>
                    )}
                    {page.publishedOn && (
                        <p>
                            First published on{' '}
                            <DateTime value={page.publishedOn} />
                        </p>
                    )}
                </header>

                <Markdown>{page.content}</Markdown>
            </article>
        );
    } else {
        return (
            <article>
                <h1>Pages</h1>
                <Link href="/pages/test">Test</Link>
            </article>
        );
    }
}
