
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  Check,
  Clock3,
  Share2,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface Author {
  name: string;
  avatar: string;
}

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageUrl: string;
  author: Author;
}

// -----------------------------------------------------------------------------
// Blog Data
// -----------------------------------------------------------------------------

const featuredPost: BlogPost = {
  id: 1,
  slug: 'evolution-of-digital-marketing',
  title: 'The Evolution of Digital Marketing: From SEO to AI-Powered Strategies',
  excerpt:
    "Explore the journey of digital marketing from traditional SEO tactics to today's sophisticated AI-driven strategies that are transforming how businesses connect with their audiences.",
  category: 'Digital Strategy',
  date: 'April 18, 2023',
  readTime: '12 min read',
  imageUrl:
    'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1600&q=85',
  author: {
    name: 'Daniel Morgan',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80',
  },
};

const trendingPosts: BlogPost[] = [
  {
    id: 2,
    slug: 'influencer-marketing-partnerships',
    title: 'Influencer Marketing: Building Authentic Partnerships That Drive Results',
    excerpt:
      'Learn how to identify, approach, and collaborate with influencers who align with your brand values and reach your target audience.',
    category: 'Marketing',
    date: 'April 15, 2023',
    readTime: '9 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&w=1000&q=85',
    author: {
      name: 'Rebecca Chen',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&q=80',
    },
  },
  {
    id: 3,
    slug: 'mastering-marketing-analytics',
    title: 'Mastering Marketing Analytics: From Data to Actionable Insights',
    excerpt:
      'Discover how to transform raw marketing data into meaningful insights and strategic decisions that drive business growth.',
    category: 'Analytics',
    date: 'April 12, 2023',
    readTime: '11 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
    author: {
      name: 'Michael Wilson',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=128&q=80',
    },
  },
  {
    id: 4,
    slug: 'content-marketing-automation',
    title: 'Content Marketing Automation: Scaling Without Sacrificing Quality',
    excerpt:
      'Explore practical tools and strategies that help marketing teams scale content production while maintaining quality.',
    category: 'Content Strategy',
    date: 'April 8, 2023',
    readTime: '8 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=85',
    author: {
      name: 'Sophia Lee',
      avatar:
        'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?auto=format&fit=crop&w=128&q=80',
    },
  },
];

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function BlogSectionHeroFocus() {
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/blog/${featuredPost.slug}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: featuredPost.title,
          text: featuredPost.excerpt,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error('Unable to share article:', error);
      }
    }
  };

  const handleSave = () => {
    setSaved((previous) => !previous);
  };

  return (
    <section className="container mx-auto space-y-12 px-4 md:px-6 lg:space-y-16">

      {/* Featured Article */}
      <article className="group relative isolate min-h-[520px] overflow-hidden rounded-2xl bg-muted md:min-h-[580px] lg:min-h-[640px]">

        <Image
          src={featuredPost.imageUrl}
          alt={featuredPost.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1400px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />

        {/* Featured Content */}
        <div className="relative flex min-h-[520px] flex-col justify-end p-6 sm:p-10 md:min-h-[580px] md:p-12 lg:min-h-[640px] lg:p-16">

          <div className="max-w-3xl space-y-6">

            <Badge className="border-0 bg-primary px-3 py-1 text-primary-foreground">
              {featuredPost.category}
            </Badge>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              {featuredPost.title}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {featuredPost.excerpt}
            </p>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center gap-5 pt-2">

              <div className="flex items-center gap-3">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-white/70">
                  <Image
                    src={featuredPost.author.avatar}
                    alt={featuredPost.author.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    {featuredPost.author.name}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-white/70">
                    <CalendarDays className="size-3.5" />
                    <span>{featuredPost.date}</span>
                    <span>·</span>
                    <Clock3 className="size-3.5" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleShare}
                  className="gap-2"
                >
                  {shared ? (
                    <Check className="size-4" />
                  ) : (
                    <Share2 className="size-4" />
                  )}
                  {shared ? 'Copied' : 'Share'}
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleSave}
                  aria-pressed={saved}
                  className="gap-2"
                >
                  {saved ? (
                    <Check className="size-4" />
                  ) : (
                    <Bookmark className="size-4" />
                  )}
                  {saved ? 'Saved' : 'Save'}
                </Button>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-3">
              <Button
                size="lg"
                className="gap-2"
                render={
                  <Link href={`/blog/${featuredPost.slug}`} />
                }
                nativeButton={false}
              >
                Read Full Article
                <ArrowRight className="size-4" />
              </Button>
            </div>

          </div>
        </div>
      </article>

      {/* Trending Articles */}
      <section className="space-y-8">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div className="space-y-2">
            <Badge variant="secondary">Explore Our Blog</Badge>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Trending Articles
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Discover our latest insights, expert advice, and stories
              covering digital marketing, business, and technology.
            </p>
          </div>

          <Button
            variant="outline"
            className="w-fit gap-2"
            render={<Link href="/blog" />}
            nativeButton={false}
          >
            View All Articles
            <ArrowRight className="size-4" />
          </Button>

        </div>

        {/* Articles Carousel */}
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">

            {trendingPosts.map((post) => (
              <CarouselItem
                key={post.id}
                className="basis-[90%] pl-4 sm:basis-1/2 lg:basis-1/3"
              >
                <Card className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card p-0 shadow-sm transition-shadow duration-300 hover:shadow-lg">

                  {/* Article Image */}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-muted"
                    aria-label={`Read ${post.title}`}
                  >
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-3 top-3">
                      <Badge variant="secondary" className="shadow-sm">
                        {post.category}
                      </Badge>
                    </div>
                  </Link>

                  {/* Article Content */}
                  <CardContent className="flex flex-1 flex-col gap-4 p-5">

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarDays className="size-3.5" />
                      <span>{post.date}</span>
                      <span>·</span>
                      <Clock3 className="size-3.5" />
                      <span>{post.readTime}</span>
                    </div>

                    <Link href={`/blog/${post.slug}`}>
                      <h3 className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>

                    {/* Author */}
                    <div className="mt-auto flex items-center gap-3 pt-2">
                      <div className="relative size-9 shrink-0 overflow-hidden rounded-full bg-muted">
                        <Image
                          src={post.author.avatar}
                          alt={post.author.name}
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>

                      <span className="text-sm font-medium">
                        {post.author.name}
                      </span>
                    </div>

                  </CardContent>

                  {/* Article Footer */}
                  <CardFooter className="border-t p-5">
                    <Button
                      variant="ghost"
                      className="h-auto w-full justify-between p-0 text-sm font-semibold hover:bg-transparent hover:text-primary"
                      render={
                        <Link href={`/blog/${post.slug}`} />
                      }
                      nativeButton={false}
                    >
                      Read Article
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardFooter>

                </Card>
              </CarouselItem>
            ))}

          </CarouselContent>

          {/* Carousel Controls */}
          <div className="mt-8 flex items-center justify-end gap-2">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>

        </Carousel>
      </section>

    </section>
  );
}
