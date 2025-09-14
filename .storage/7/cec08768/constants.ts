import { ContentTemplate } from "@/types";

export const contentCategories = [
  {
    id: 'social-media',
    name: 'Social Media',
    description: 'Content for various social media platforms',
    icon: 'MessageSquare'
  },
  {
    id: 'email',
    name: 'Email Marketing',
    description: 'Newsletters, campaigns, and sequences',
    icon: 'Mail'
  },
  {
    id: 'advertising',
    name: 'Advertising',
    description: 'Ad copy for digital platforms',
    icon: 'Megaphone'
  },
  {
    id: 'blog',
    name: 'Blog Content',
    description: 'Articles, guides, and listicles',
    icon: 'FileText'
  },
  {
    id: 'sales',
    name: 'Sales Copy',
    description: 'Persuasive landing pages and sales letters',
    icon: 'TrendingUp'
  },
  {
    id: 'video',
    name: 'Video Content',
    description: 'Scripts, descriptions, and outlines',
    icon: 'Video'
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    description: 'Product descriptions and category pages',
    icon: 'ShoppingBag'
  }
];

export const popularTemplates: ContentTemplate[] = [
  {
    id: 'instagram-post',
    name: 'Instagram Post',
    description: 'Create engaging captions with relevant hashtags',
    contentType: 'social-media',
    platforms: ['instagram'],
    category: 'social-media',
    popular: true,
    image: '/assets/templates/instagram-post.svg'
  },
  {
    id: 'email-newsletter',
    name: 'Email Newsletter',
    description: 'Weekly updates to engage your subscribers',
    contentType: 'email',
    platforms: ['email'],
    category: 'email',
    popular: true,
    image: '/assets/templates/email-newsletter.svg'
  },
  {
    id: 'blog-article',
    name: 'Blog Article',
    description: 'Comprehensive blog posts with SEO optimization',
    contentType: 'blog',
    platforms: ['website'],
    category: 'blog',
    popular: true,
    image: '/assets/templates/blog-article.svg'
  },
  {
    id: 'linkedin-post',
    name: 'LinkedIn Post',
    description: 'Professional content for business audiences',
    contentType: 'social-media',
    platforms: ['linkedin'],
    category: 'social-media',
    popular: true,
    image: '/assets/templates/linkedin-post.svg'
  },
  {
    id: 'twitter-thread',
    name: 'Twitter Thread',
    description: 'Multi-tweet narratives for complex topics',
    contentType: 'social-media',
    platforms: ['twitter'],
    category: 'social-media',
    popular: true,
    image: '/assets/templates/twitter-thread.svg'
  },
  {
    id: 'product-description',
    name: 'Product Description',
    description: 'Compelling product details that convert',
    contentType: 'ecommerce',
    platforms: ['website'],
    category: 'ecommerce',
    popular: true,
    image: '/assets/templates/product-description.svg'
  }
];

export const allTemplates: ContentTemplate[] = [
  ...popularTemplates,
  {
    id: 'facebook-ad',
    name: 'Facebook Ad',
    description: 'High-converting ad copy for Facebook campaigns',
    contentType: 'advertising',
    platforms: ['facebook'],
    category: 'advertising',
    image: '/assets/templates/facebook-ad.svg'
  },
  {
    id: 'google-ad',
    name: 'Google Ad',
    description: 'Search-optimized ad copy with keywords',
    contentType: 'advertising',
    platforms: ['website'],
    category: 'advertising',
    image: '/assets/templates/google-ad.svg'
  },
  {
    id: 'welcome-email',
    name: 'Welcome Email',
    description: 'First impression email for new subscribers',
    contentType: 'email',
    platforms: ['email'],
    category: 'email',
    image: '/assets/templates/welcome-email.svg'
  },
  {
    id: 'video-script',
    name: 'Video Script',
    description: 'Structured script for engaging videos',
    contentType: 'video',
    platforms: ['youtube'],
    category: 'video',
    image: '/assets/templates/video-script.svg'
  },
  {
    id: 'landing-page',
    name: 'Landing Page',
    description: 'Conversion-focused page copy',
    contentType: 'sales',
    platforms: ['website'],
    category: 'sales',
    image: '/assets/templates/landing-page.svg'
  },
  {
    id: 'tiktok-script',
    name: 'TikTok Script',
    description: 'Short-form video content for TikTok',
    contentType: 'video',
    platforms: ['tiktok'],
    category: 'video',
    new: true,
    image: '/assets/templates/tiktok-script.svg'
  },
  {
    id: 'listicle',
    name: 'Listicle',
    description: 'Numbered list articles that drive engagement',
    contentType: 'blog',
    platforms: ['website'],
    category: 'blog',
    image: '/assets/templates/listicle.svg'
  },
  {
    id: 'case-study',
    name: 'Case Study',
    description: 'Success stories featuring your products or services',
    contentType: 'blog',
    platforms: ['website'],
    category: 'blog',
    image: '/assets/templates/case-study.svg'
  }
];

export const tones = [
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'authoritative', label: 'Authoritative' },
  { value: 'humorous', label: 'Humorous' },
  { value: 'inspirational', label: 'Inspirational' },
  { value: 'educational', label: 'Educational' },
  { value: 'persuasive', label: 'Persuasive' }
];

export const goals = [
  { value: 'awareness', label: 'Brand Awareness' },
  { value: 'consideration', label: 'Consideration' },
  { value: 'conversion', label: 'Conversion' },
  { value: 'engagement', label: 'Engagement' },
  { value: 'loyalty', label: 'Customer Loyalty' },
  { value: 'advocacy', label: 'Brand Advocacy' }
];

export const platforms = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'twitter', label: 'Twitter' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'website', label: 'Website' },
  { value: 'email', label: 'Email' }
];

export const contentLengths = [
  { value: 'short', label: 'Short (50-150 words)' },
  { value: 'medium', label: 'Medium (150-300 words)' },
  { value: 'long', label: 'Long (300-600 words)' },
  { value: 'comprehensive', label: 'Comprehensive (600+ words)' }
];

export const industries = [
  { value: 'tech', label: 'Technology' },
  { value: 'finance', label: 'Finance & Banking' },
  { value: 'health', label: 'Healthcare' },
  { value: 'education', label: 'Education' },
  { value: 'retail', label: 'Retail & E-commerce' },
  { value: 'travel', label: 'Travel & Hospitality' },
  { value: 'food', label: 'Food & Beverage' },
  { value: 'entertainment', label: 'Entertainment & Media' },
  { value: 'realestate', label: 'Real Estate' },
  { value: 'beauty', label: 'Beauty & Cosmetics' },
  { value: 'fitness', label: 'Fitness & Wellness' },
  { value: 'saas', label: 'SaaS & Software' },
  { value: 'agency', label: 'Marketing Agency' },
  { value: 'nonprofit', label: 'Non-profit' },
  { value: 'other', label: 'Other' }
];

export const mockUser = {
  id: 'user-1',
  name: 'Jane Smith',
  email: 'jane@example.com',
  avatar: '/assets/avatar.png',
  plan: 'professional' as const,
  creditsUsed: 352,
  creditsTotal: 500
};

export const mockProjects = [
  {
    id: 'proj-1',
    title: 'Summer Product Launch',
    description: 'Campaign for new summer product line',
    contentType: 'social-media' as const,
    platform: 'instagram' as const,
    createdAt: '2025-07-15T10:30:00Z',
    updatedAt: '2025-07-20T15:45:00Z',
    status: 'published' as const,
    content: 'Summer is here and so is our new collection! 🌞 Discover refreshing styles that keep you cool while looking hot. Shop now with code SUMMER25 for 25% off!',
    stats: {
      views: 2340,
      clicks: 432,
      engagement: 5.2,
      conversions: 28
    }
  },
  {
    id: 'proj-2',
    title: 'Monthly Newsletter',
    description: 'July industry insights newsletter',
    contentType: 'email' as const,
    platform: 'email' as const,
    createdAt: '2025-07-01T09:15:00Z',
    updatedAt: '2025-07-02T11:20:00Z',
    status: 'published' as const,
    content: 'Subject: July Industry Insights: What\'s Trending This Month\n\nHello [Name],\n\nWe\'ve compiled the most important industry trends for July...',
    stats: {
      views: 1850,
      clicks: 312,
      engagement: 4.8,
      conversions: 15
    }
  },
  {
    id: 'proj-3',
    title: 'Product Feature Blog',
    description: 'In-depth blog about new features',
    contentType: 'blog' as const,
    platform: 'website' as const,
    createdAt: '2025-07-10T14:20:00Z',
    updatedAt: '2025-07-22T16:30:00Z',
    status: 'draft' as const,
    content: '# Introducing Our Game-Changing Features\n\nIn today\'s competitive market, staying ahead requires continuous innovation...',
  },
  {
    id: 'proj-4',
    title: 'Upcoming Webinar Promo',
    description: 'Promotional content for August webinar',
    contentType: 'social-media' as const,
    platform: 'linkedin' as const,
    createdAt: '2025-07-18T08:45:00Z',
    updatedAt: '2025-07-18T08:45:00Z',
    status: 'scheduled' as const,
    content: 'Join us for an exclusive webinar on "Future-Proofing Your Marketing Strategy" with industry experts. August 15th at 2PM EST. Limited spots available - register now! #MarketingStrategy #Webinar',
  }
];

export const analyticsData = {
  period: 'monthly' as const,
  contentGenerated: [42, 56, 67, 89, 120, 145],
  contentPublished: [38, 45, 52, 76, 98, 123],
  engagement: [3.2, 3.6, 3.9, 4.2, 4.8, 5.1],
  conversions: [12, 15, 19, 24, 28, 35],
  labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
};

export const pricingPlans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for individuals and small businesses just getting started',
    features: [
      '100 content generations/month',
      '20 basic templates',
      '1 brand profile',
      'Basic analytics',
      'Email support'
    ],
    popular: false,
    buttonText: 'Start with Starter'
  },
  {
    name: 'Professional',
    price: 99,
    description: 'For growing businesses with regular content needs',
    features: [
      '500 content generations/month',
      '100+ templates',
      '5 brand profiles',
      'Advanced analytics',
      'Team collaboration (5 users)',
      'Priority support',
      'All integrations'
    ],
    popular: true,
    buttonText: 'Go Professional'
  },
  {
    name: 'Business',
    price: 299,
    description: 'For established businesses with high-volume content needs',
    features: [
      '2,000 content generations/month',
      'Custom templates',
      'Unlimited brand profiles',
      'Full analytics suite',
      'Unlimited team members',
      'White-label options',
      'Custom integrations',
      'Phone support'
    ],
    popular: false,
    buttonText: 'Choose Business'
  }
];