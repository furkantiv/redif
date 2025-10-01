export type ImageFormat = {
  url: string;
  width: number;
  height: number;
  size: number;
  ext?: string;
  mime?: string;
};
export type UploadFile = {
  url: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: Record<string, ImageFormat>;
};

export type Article = {
  id: number;
  attributes: {
    title: string;
    slug: string;
    excerpt?: string;
    content?: string; // Rich Text HTML
    publishedAt: string;
    coverImage?: { data?: { attributes: UploadFile } };
  };
};
