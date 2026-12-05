/**
 * Blog posts. Each entry powers a card on the home page and a real
 * /blog/[slug] route. Keep content here (MDX-ready shape) — no JSX edits.
 */

export type BlogIcon =
  | "cpu"
  | "code"
  | "lightbulb"
  | "bug"
  | "rocket"
  | "terminal";

export type BlogBlock = {
  type: "paragraph" | "quote";
  text: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  icon: BlogIcon;
  content: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-i-love-building-ai-projects",
    title: "Why I Love Building AI Projects",
    category: "AI • Machine Learning",
    icon: "cpu",
    excerpt:
      "AI becomes exciting when theory turns into something useful. Every project teaches me something new about data, models and problem solving.",
    content: [
      {
        type: "paragraph",
        text: "Artificial Intelligence is one of the fields that constantly motivates me to learn and build. What makes AI interesting to me is the ability to take an idea and turn it into a system that can actually solve a problem.",
      },
      {
        type: "paragraph",
        text: "While working with Machine Learning and Deep Learning, I have learned that building a model is only one part of the journey. Understanding the data, preprocessing it, evaluating the model and improving the results are equally important.",
      },
      {
        type: "paragraph",
        text: "Every AI project gives me a new challenge. Sometimes the model works perfectly, and sometimes it doesn't. But both situations teach me something valuable.",
      },
      {
        type: "quote",
        text: "My goal is not just to learn AI. My goal is to use AI to build things that are useful in the real world.",
      },
    ],
  },
  {
    slug: "coding-is-more-than-writing-code",
    title: "Coding Is More Than Writing Code",
    category: "Programming",
    icon: "code",
    excerpt:
      "Programming is not only about syntax. It is about understanding problems, breaking them into smaller pieces and finding better solutions.",
    content: [
      {
        type: "paragraph",
        text: "Programming is often seen as writing lines of code, but I believe coding starts before the first line is written.",
      },
      {
        type: "paragraph",
        text: "The most important part is understanding the problem. Once the problem is clear, it becomes easier to break it into smaller parts and think about possible solutions.",
      },
      {
        type: "paragraph",
        text: "Good programming is also about writing code that another person can understand. Clean structure, meaningful names and simple logic can make a huge difference.",
      },
      {
        type: "quote",
        text: "Code should not only work. It should communicate your thinking.",
      },
    ],
  },
  {
    slug: "learning-one-concept-every-day",
    title: "Learning One Concept Every Day",
    category: "Learning",
    icon: "lightbulb",
    excerpt:
      "You don't need to master everything at once. Consistent small improvements can eventually create a very strong foundation.",
    content: [
      {
        type: "paragraph",
        text: "Technology changes quickly, especially in areas like AI, Machine Learning and software development. Trying to learn everything at once can feel overwhelming.",
      },
      {
        type: "paragraph",
        text: "I prefer to focus on one concept at a time. It could be a Python concept, a Machine Learning algorithm, a new framework or even a debugging technique.",
      },
      {
        type: "paragraph",
        text: "Small improvements may not look significant every day, but after months they create a strong foundation.",
      },
      {
        type: "quote",
        text: "You don't have to become an expert in one day. Just become better than yesterday.",
      },
    ],
  },
  {
    slug: "every-error-has-something-to-teach",
    title: "Every Error Has Something to Teach",
    category: "Problem Solving",
    icon: "bug",
    excerpt:
      "Debugging can sometimes be frustrating, but every error helps you understand your code more deeply.",
    content: [
      {
        type: "paragraph",
        text: "Errors are probably one of the most common parts of programming. A missing variable, wrong data type or unexpected output can completely change the result.",
      },
      {
        type: "paragraph",
        text: "Earlier, errors could feel frustrating. But debugging taught me to look at errors differently. An error is often a clue telling you where your thinking or implementation needs improvement.",
      },
      {
        type: "paragraph",
        text: "Reading error messages carefully and testing small parts of the program can turn a confusing problem into a solvable one.",
      },
      {
        type: "quote",
        text: "Don't be afraid of errors. Learn how to understand them.",
      },
    ],
  },
  {
    slug: "build-before-you-feel-ready",
    title: "Build Before You Feel Ready",
    category: "Motivation",
    icon: "rocket",
    excerpt:
      "Waiting until you know everything can stop you from starting. Building projects is one of the fastest ways to discover what you need to learn.",
    content: [
      {
        type: "paragraph",
        text: "One of the biggest lessons I have learned is that you rarely feel completely ready before starting something new.",
      },
      {
        type: "paragraph",
        text: "You can watch tutorials, read documentation and learn theory for a long time. But eventually, you need to build something.",
      },
      {
        type: "paragraph",
        text: "Projects expose the gaps in your knowledge. They show you what you actually understand and what you still need to learn.",
      },
      {
        type: "quote",
        text: "Don't wait until you know everything. Start building and learn along the way.",
      },
    ],
  },
  {
    slug: "from-beginner-to-developer",
    title: "From Beginner to Developer",
    category: "Developer Life",
    icon: "terminal",
    excerpt:
      "Becoming a developer is a journey of curiosity, practice, mistakes and continuous improvement.",
    content: [
      {
        type: "paragraph",
        text: "Becoming a developer is not a single achievement. It is a continuous journey.",
      },
      {
        type: "paragraph",
        text: "There will be days when the code works perfectly and days when a simple bug takes hours to solve. Both are part of the process.",
      },
      {
        type: "paragraph",
        text: "Curiosity, consistency and the willingness to keep learning are more important than knowing everything from the beginning.",
      },
      {
        type: "quote",
        text: "Keep experimenting. Keep learning. Keep building.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function readingTime(post: BlogPost): number {
  const words = post.content.reduce(
    (total, block) => total + block.text.split(/\s+/).length,
    0,
  );
  return Math.max(1, Math.round(words / 200));
}
