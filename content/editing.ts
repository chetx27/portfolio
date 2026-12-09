export type EditingItem = {
    index: string;
    slug: string;
    title: string;
    category: string;
    year: string;
    role: string;
    spec: string;
    description: string;
    badge: string;
    coverImage: string;
    videoUrl?: string;
    externalUrl?: string;
};

export const editingWork: EditingItem[] = [];
