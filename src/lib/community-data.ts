export interface Author {
  name: string;
  avatarUrl: string;
}

export interface Post {
  id: number;
  author: Author;
  timeAgo: string;
  title: string;
  content: string;
  tags: string[];
  likes: number;
  dislikes: number;
  comments: number;
}

export const initialPosts: Post[] = [
  {
    id: 1,
    author: {
      name: 'Alice Johnson',
      avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    },
    timeAgo: '2 hours ago',
    title: 'Tips for mastering React Hooks',
    content: 'Just discovered some amazing patterns for using useEffect and useReducer together. It really simplifies state management in complex components. Happy to share some code snippets if anyone is interested!',
    tags: ['React', 'JavaScript', 'WebDev'],
    likes: 42,
    dislikes: 2,
    comments: 8,
  },
  {
    id: 2,
    author: {
      name: 'Bob Williams',
      avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    },
    timeAgo: '5 hours ago',
    title: 'Understanding Async/Await in Python',
    content: "For anyone struggling with asynchronous programming in Python, I've found that breaking down the concepts of coroutines and event loops is key. The `asyncio` library is powerful once you get the hang of it.",
    tags: ['Python', 'Async', 'Backend'],
    likes: 78,
    dislikes: 5,
    comments: 15,
  },
  {
    id: 3,
    author: {
      name: 'Charlie Brown',
      avatarUrl: 'https://i.pravatar.cc/150?u=a04258a2462d826712d',
    },
    timeAgo: '1 day ago',
    title: 'Favorite VS Code Extensions for Productivity',
    content: 'What are your must-have VS Code extensions? Mine are Prettier, ESLint, and GitLens. They have completely changed my workflow and saved me countless hours. Would love to hear your recommendations!',
    tags: ['VSCode', 'Tooling', 'Productivity'],
    likes: 112,
    dislikes: 1,
    comments: 23,
  },
];
