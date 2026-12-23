export interface Page {
    id: number;

    slug: string;
    title: string;
    content: string;

    description?: string;
    publishedOn?: string;
    updatedOn?: string;
    expiresOn?: string;
}

export function isPage(value: unknown): value is Page {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        typeof value.id === 'number' &&
        'slug' in value &&
        typeof value.slug === 'string' &&
        'title' in value &&
        typeof value.title === 'string' &&
        'content' in value &&
        typeof value.content === 'string'
    );
}
