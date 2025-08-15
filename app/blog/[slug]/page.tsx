import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, FolderIcon } from 'lucide-react';

// Function to find the correct image extension
function findImageWithExtension(relativePath: string): string {
  const extensions = ['.webp', '.jpg', '.png'];
  const publicDir = path.join(process.cwd(), 'public');

  for (const ext of extensions) {
    const fullPath = path.join(publicDir, relativePath + ext);
    if (fs.existsSync(fullPath)) {
      return `/${relativePath}${ext}`;
    }
  }

  return '/images/placeholder.svg'; // Fallback image
}

// Function to fetch a single post based on the slug
async function getPost(slug: string) {
  const postsDirectory = path.join(process.cwd(), 'posts');
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // Parse the post's frontmatter and content using gray-matter
  const { data, content } = matter(fileContents);

  // Convert the Markdown content to HTML using remark
  const processedContent = await remark().use(html).process(content);
  const contentHtml = processedContent.toString();

  // Remove leading slash from thumbnail path if present
  const thumbnailRelativePath =
    data.thumbnail?.replace(/^\/+/, '') || 'images/placeholder';

  // Find the correct image with an extension or use placeholder
  const thumbnail = findImageWithExtension(thumbnailRelativePath);

  return {
    title: data.title,
    date: data.date,
    contentHtml,
    category: data.category || 'Uncategorized',
    thumbnail
  };
}

// The dynamic blog post [region] component
export default async function BlogPost({
  params
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const post = await getPost(slug);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card>
        <CardHeader>
          <div className="relative mb-4 h-64 w-full">
            <Image
              src={post.thumbnail}
              alt={`Cover image for ${post.title}`}
              layout="fill"
              objectFit="cover"
              className="rounded-t-lg"
            />
          </div>
          <div className="mb-2 flex items-center justify-between">
            <Badge variant="secondary" className="text-sm">
              <FolderIcon className="mr-1 h-4 w-4" />
              {post.category}
            </Badge>
            <div className="flex items-center text-sm text-muted-foreground">
              <CalendarIcon className="mr-1 h-4 w-4" />
              {post.date}
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">{post.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </CardContent>
      </Card>
    </div>
  );
}

// Function to generate all the possible slugs for blog posts (static generation)
export async function generateStaticParams() {
  const postsDirectory = path.join(process.cwd(), 'posts');
  const filenames = fs.readdirSync(postsDirectory);

  return filenames.map((filename) => ({
    slug: filename.replace(/\.md$/, '') // Remove .md extension to generate slugs
  }));
}
