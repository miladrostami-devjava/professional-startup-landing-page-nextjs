import Image from "next/image";

// داده‌های ثابت (مثل دیتابیس کوچک)
const blogPosts = [
    {
        id: 1,
        title: "How Digital Transformation Shapes Businesses",
        description:
            "Discover how adopting digital solutions can help companies improve efficiency, cut costs, and grow faster.",
        date: "Oct 1, 2025",
        author: "Milad Rostami",
        image: "/img/blog1.jpg",
        content: `
     content: \`
Digital transformation is no longer a buzzword — it has become a vital part of business survival. 
Organizations that successfully adapt to digital tools can streamline workflows, increase 
productivity, and build stronger connections with their customers.

One of the most significant benefits is improved efficiency. Automating manual processes reduces 
human error, speeds up operations, and frees employees to focus on higher-value tasks. For example, 
using cloud platforms and AI-powered tools enables real-time collaboration across global teams.

Digital transformation also unlocks new revenue opportunities. Companies can launch innovative 
digital products, enter new markets, and use data analytics to understand customer behavior more 
deeply. Those that ignore these shifts risk being left behind in an increasingly competitive 
environment.

Ultimately, businesses that embrace digital transformation gain a sustainable edge. By 
future-proofing their operations, they remain flexible, resilient, and ready to navigate the 
challenges of tomorrow’s economy.
\`

    `,
    },
    {
        id: 2,
        title: "Top 5 Strategies for Growing Your Startup",
        description:
            "Learn proven strategies to take your startup to the next level with sustainable growth methods.",
        date: "Sep 25, 2025",
        author: "Business Team",
        image: "/img/blog2.jpeg",
        content: `
     content: \`
Growing a startup is never a linear journey. Entrepreneurs often face limited resources, 
intense competition, and the constant challenge of finding product-market fit. However, 
by applying the right strategies, startups can scale faster and more sustainably.

First, focus on solving a real problem for your target audience. Startups that understand 
customer pain points and deliver unique solutions have a much higher chance of success. 
Secondly, prioritize lean operations — cut unnecessary costs and reinvest every dollar 
into growth-driving activities.

Another critical factor is building a strong team and company culture. Hiring passionate 
people who share the company vision creates long-term stability. In addition, marketing 
and branding play a huge role. A consistent online presence helps build trust and credibility.

Finally, never underestimate the power of partnerships and networking. Collaborating with 
other businesses, investors, and mentors can open doors that would otherwise remain closed. 
With discipline and focus, these five strategies can help startups move from survival to 
sustainable growth.
\`

    `,
    },
    {
        id: 3,
        title: "The Future of Remote Work",
        description:
            "Understand the trends shaping the future of work and how companies can adapt to hybrid models.",
        date: "Sep 15, 2025",
        author: "Company Insights",
        image: "/img/blog3.jpeg",
        content: `
      content: \`
Remote work is more than a temporary trend — it has become a defining shift in how businesses 
operate worldwide. With advances in technology and changing employee expectations, companies 
are rethinking traditional office models.

One of the biggest advantages is flexibility. Employees now seek a better work-life balance, 
and remote work offers just that. For businesses, it also reduces overhead costs and widens 
the talent pool, allowing them to hire skilled professionals from anywhere in the world.

However, remote work also brings challenges. Maintaining productivity, communication, and 
team culture in a distributed environment requires new strategies. Tools such as project 
management platforms, video conferencing, and asynchronous communication have become essential.

Looking ahead, hybrid models are likely to dominate. Companies will combine the best of both 
worlds — in-person collaboration for innovation and remote flexibility for efficiency. The 
future of work will belong to organizations that embrace adaptability, technology, and employee 
well-being.
\`

    `,
    },
];

// دریافت مقاله بر اساس id
export default function BlogPostPage({ params }) {
    const post = blogPosts.find((p) => p.id.toString() === params.id);

    if (!post) {
        return <h1 className="text-center mt-20 text-2xl">Post not found</h1>;
    }

    return (
        <article className="container mx-auto px-6 py-20">
            {/* عنوان */}
            <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                {post.title}
            </h1>

            {/* اطلاعات نویسنده و تاریخ */}
            <p className="text-gray-500 dark:text-gray-400 mb-4">
                {post.date} • {post.author}
            </p>

            {/* تصویر اصلی */}
            <div className="relative w-full h-96 mb-10 rounded-2xl overflow-hidden shadow-md">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                />
            </div>

            {/* متن مقاله */}
            <div className="prose dark:prose-invert max-w-3xl mx-auto leading-relaxed">
                <p>{post.content}</p>
            </div>
        </article>
    );
}
