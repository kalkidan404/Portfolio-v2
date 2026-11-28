const projects = [
  
{
  id: 1,
  title: "Treehouse",
  type: "Book Sharing & Community Platform",

  description:
    "A book-sharing platform where readers can discover books listed by others, offer their own books for borrowing, swapping, selling, or renting, connect with other readers, exchange messages, and participate in reading communities.",

  whyBuilt:
    "I built Treehouse to create a community-driven platform that makes sharing physical books easier while strengthening my full-stack development skills. The project allowed me to work with complex database relationships, authentication, real-time communication, and features that support interactions between users.",

  howBuilt:
    "Built with React, TypeScript, Node.js, and Express.js. Used PostgreSQL with Prisma ORM for relational data management and Supabase for database and storage infrastructure. Implemented JWT-based authentication, book listings, user connections, real-time messaging with Socket.IO, and public and private reading clubs.",

  stack: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma ORM",
    "Supabase",
    "JWT",
    "Socket.IO"
  ],

  features: [
    "User registration and authentication",
    "Guest book discovery",
    "Book listing creation and management",
    "Borrow, swap, sell, and rent listing options",
    "Book availability management",
    "Book discovery and browsing",
    "User profiles",
    "Friend requests and user connections",
    "Direct messaging",
    "Real-time communication",
    "Public reading club discovery",
    "Private invite-only reading clubs",
    "Club membership and approval management",
    "Responsive interface"
  ],

  github: "https://github.com/kalkidan404/Treehouse",
  live: "https://treehouse-black.vercel.app/",
},
  {
  id: 2,
  title: "RoyalView",
  type: "Movie Discovery Web Application",

  description:
    "A movie discovery platform where users can explore movies, search for titles, view detailed movie information, and discover films based on different categories and preferences.",

  whyBuilt:
    "I built RoyalView to strengthen my frontend development skills by creating a real-world application that works with external movie data, handles dynamic content, and provides an engaging user experience.",

  howBuilt:
    "Built with JavaScript and modern frontend development techniques. Integrated a movie API to fetch real-time movie data and implemented dynamic search, movie details, filtering, and responsive user interfaces.",

  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "Movie API"
  ],

  features: [
    "Movie discovery",
    "Movie search",
    "Movie details",
    "Dynamic movie data",
    "Movie categories",
    "API integration",
    "Responsive design",
    "Interactive user interface"
  ],
  github: "https://github.com/kalkidan404/movie-app",
    live: "https://movie-app-qmju.vercel.app/",
},
  {
  id: 3,
  title: "FoodOrder",
  type: "Full-Stack Food Ordering System",
  description:
    "A full-stack food ordering platform where users can browse foods and restaurants, add items to their cart, place orders, and make payments online.",
  whyBuilt:
    "I built FoodOrder to challenge myself to design, build, and deploy a complete full-stack application with authentication, role-based access, order management, and online payment integration.",
  howBuilt:
    "Built with React and React Router on the frontend, and Node.js, Express, PostgreSQL, and Prisma on the backend. Integrated Chapa for online payments and implemented JWT-based authentication with separate user and admin functionality.",
  stack: [
    "React",
    "React Router",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma",
    "JWT",
    "Chapa"
  ],
  features: [
    "User registration and authentication",
    "Browse foods and restaurants",
    "Food and restaurant details",
    "Shopping cart",
    "Order placement and tracking",
    "Online payment with Chapa",
    "Order history",
    "Admin dashboard",
    "Admin food management",
    "Admin restaurant management",
    "Admin order management",
    "Role-based access control",
    "Responsive design"
  ],
   github: "https://github.com/kalkidan404/FoodOrder",
    live: "https://food-order-pled.vercel.app/",
},
  {
    id: 4,
    title: "Kmedia",
    type: "Full-Stack Social Media",
    description:
      "A social media platform where users can create posts, follow other users, like posts, and comment.",
    whyBuilt:
      "I built Kmedia to challenge myself to build and deploy a complete full-stack application.",
    howBuilt:
      "Built with React on the frontend and Node.js, Express, PostgreSQL, and Prisma on the backend.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma"],
    features: [
      "User authentication",
      "User profiles",
      "Create posts",
      "Follow users",
      "Like posts",
      "Comment on posts",
    ],
    github: "https://github.com/kalkidan404/Kmedia",
    live: "https://kmedia-sable.vercel.app/",
  },

  {
    id: 5,
    title: "Blog",
    type: "Full-Stack Blog Platform",
    description:
      "A blog platform with an API-focused backend and separate interfaces for reading and managing content.",
    whyBuilt:
      "I built this project to strengthen my backend development skills and learn how to structure a larger application.",
    howBuilt:
      "Built around a Node.js backend with PostgreSQL and Prisma, with separate frontend experiences for readers and content management.",
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma"],
    features: [
      "User authentication",
      "Blog posts",
      "Comments",
      "Post management",
      "Database relationships",
      "API architecture",
    ],
    github: "https://github.com/kalkidan404/blogProject",
    live: "https://blog-project-ten-tau.vercel.app/",
  },

  {
    id: 6,
    title: "Telegram Community",
    type: "Community Platform",
    description:
      "A Telegram-inspired community platform designed around conversations, anonymous interaction, and community engagement.",
    whyBuilt:
      "I wanted to experiment with building a community-focused application and explore how messaging and community features could work together.",
    howBuilt:
      "Built as a web application with a focus on user interaction, messaging, and community functionality.",
    stack: ["JavaScript", "Node.js", "Express", "PostgreSQL"],
    features: [
      "Community interaction",
      "Messaging",
      "Anonymous questions",
      "User accounts",
      "Community-focused design",
    ],
    github: "https://github.com/kalkidan404/messaging-app",
    live: "https://messaging-app-zeta.vercel.app/",
  },
];

export default projects;