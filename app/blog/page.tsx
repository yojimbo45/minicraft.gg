// pages/blog/index.tsx

import BlogHome from '@/components/BlogHome'; // Import the reusable BlogHome component

export default function BlogPage() {
  return (
    <div className="container mx-auto bg-gray-50 px-4 py-8">
      <BlogHome /> {/* Use the BlogHome component here */}
    </div>
  );
}
