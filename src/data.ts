export const profile = {
  name: 'Vamshi Yarragorla', email: 'vamshi.yx298@gmail.com', city: 'Ghaziabad, Delhi NCR',
  github: 'https://github.com/vamshi10296', linkedin: 'https://www.linkedin.com/in/vamshi-yarragorla/'
}
export const navigation = ['Work','About','Education','Journey','Skills','Coding practice','Open Source','Freelancing','Contact']
export const anchor = (name:string) => name.toLowerCase().replaceAll(' ', '-')
export interface Project {
  name: string
  field: string
  stack: string
  status: string
  overview: string
  detail: string
  repo?: string
  demo?: string
  cover?: 'tutor' | 'commerce' | 'field' | 'crop' | 'calculator' | 'analytics'
}

export const projects: Project[] = [
  {
    name: 'StudyMate AI', field: 'Generative AI tutor', status: 'Student project',
    stack: 'Python · LangChain · Gemini API · Streamlit', repo: 'GENAI', cover: 'tutor',
    overview: 'I built a tutor chatbot that explains a concept at the student’s level, then asks a quick question to check their understanding.',
    detail: 'Students choose a subject and a difficulty level in Streamlit. I pass those choices, the question, and up to 20 recent messages through a LangChain prompt to Gemini. That lets a learner ask for a simpler analogy or a code example while staying on the same topic.'
  },
  {
    name: 'Data Analytics with Python', field: 'Exploratory data analysis', status: 'Practice notebook',
    stack: 'Python · pandas · Google Colab', repo: 'DATA-ANALYTIC_PY', cover: 'analytics',
    overview: 'I used pandas to explore student records, comparing average exam scores across sleep-hour groups and placement status.',
    detail: 'In a separate exercise, I joined two sample tables by ID and compared inner, outer, left, right, and cross joins. I also stacked records, removed duplicate ID and name pairs, and built a pivot table of average assignments completed by study hours and sleep hours.'
  },
  {name:'ShopMIP', field:'Web commerce', stack:'Node.js · Express · MongoDB · EJS', status:'Codebase study', overview:'Exploring how an online shop connects product pages, user sessions, and stored inventory.', detail:'I’m studying the ShopMIP codebase credited to Samip Poudel in the repository. Following a product through the Express server helped me understand how image uploads, validation, and a database-backed session fit into one request.', repo:'SHOPMIP-APP', cover:'commerce'},
  {name:'RythuRakshak', field:'Agricultural technology', stack:'React · JavaScript · Vite', status:'Interface prototype', overview:'A Telugu-first farmer dashboard that brings crop health, market prices, and schemes into one place.', detail:'I explored how to organize a mobile dashboard for farmers. Switching between Telugu and English and navigating sample market data helped me think about component state, translation, and the information a farmer needs first.', repo:'RythuRakshak-app', cover:'field'},
  {name:'Smart Crop Management', field:'Full-stack application', stack:'Express · EJS · MongoDB', status:'Student project', overview:'A crop record follows a planting from sowing through farm activities and harvest planning.', detail:'Working with registration, sessions, crop routes, and activity records taught me how a database model shapes the screens people use. Separate routes connect a farmer’s dashboard, crop records, and cost estimates.', repo:'SmartCrop_management',cover:'crop',demo:'https://smartcrop-management.onrender.com'},
  {name:'Student Management System', field:'Backend development', stack:'Node.js · Express · MongoDB', status:'Academic project', overview:'A REST API for creating, reading, updating, and deleting student records.', detail:'I built the record operations and connected them to persistent storage. This project helped me understand how an HTTP request becomes a database change.'},
  {name:'Library Book Manager', field:'Frontend development', stack:'React · React Router · JavaScript', status:'Academic project', overview:'Browse a catalogue, open a book, and keep track of issued copies.', detail:'I used shared React state to keep book details and issue counts consistent across routes. Issuing and returning a book updates its availability during the session.', repo:'Assignment---7'},
  {name:'Omnivera', field:'Software experiment', stack:'Next.js · FastAPI', status:'Experimental prototype', overview:'An experiment in organizing multiple knowledge domains within a single interface.', detail:'My focus is the boundary between a web interface and its API. I’m exploring how separate subject areas could share navigation and data structures.'},
  {name:'Weather Report', field:'API integration', stack:'HTML · CSS · JavaScript', status:'Student project', overview:'A responsive interface for location-based weather reports.', detail:'I integrated a weather API and practiced handling asynchronous responses, user input, and dynamic updates.'},
  {name:'Calculator Clone', cover:'calculator', field:'JavaScript application', stack:'HTML · CSS · JavaScript', status:'Student project', overview:'A browser calculator with mathematical operations and input handling.', detail:'Implementing the calculator helped me connect button events with arithmetic logic and handle invalid inputs in a responsive grid.'},
  {name:'Document Q&A with RAG', field:'Generative AI', stack:'Python · LangChain · ChromaDB', status:'Learning experiment', overview:'Exploring how document retrieval can ground answers in an HR policy manual.', detail:'The repository documents PDF loading, chunking, embeddings, and similarity search with page references. My next learning goal is comparing retrieval strategies, including BM25 and multi-query search.', repo:'-HR-Policy-Assistant'},
  {name:'DSA in C++', field:'Computer science fundamentals', stack:'C++ · STL', status:'Ongoing practice', overview:'A growing collection of exercises in data structures and algorithms.', detail:'I practice with arrays, strings, recursion, trees, and hashing. Comparing time and space costs helps me explain why one approach fits a problem better than another.',repo:'DSA-CPP'}
]
export const skills = [
  ['Programming','C++ and the STL are my strongest foundation. I use JavaScript in web projects, know the fundamentals of C, and am building fluency in Python.','C++ · JavaScript · C · Python'],
  ['Data analytics','I use pandas in Google Colab to load CSV files, combine tables, remove duplicates, and compare group averages with pivot tables.','Python · pandas · DataFrames · Joins · Pivot tables'],
  ['Algorithms','I work through arrays, strings, sorting, binary search, recursion, linked lists, stacks, queues, trees, and hashing. I compare time and space complexity in my practice sessions.','Data structures · Complexity · Problem-solving'],
  ['Frontend','I build responsive interfaces with semantic HTML and CSS, then use React components, hooks, routing, and state to connect screens and API data.','HTML5 · CSS3 · React · JavaScript ES6+'],
  ['Backend & data','I use routing and middleware to build CRUD APIs, model data, and connect applications to persistent storage. My projects also introduce authentication and sessions.','Node.js · Express · MongoDB · Atlas · REST'],
  ['Generative AI','I built StudyMate AI with Gemini, LangChain, and Streamlit. I’m now exploring document loading, semantic chunking, embeddings, vector search, BM25, multi-query retrieval, prompt templates, and grounded answers.','Python · LangChain · ChromaDB · Sentence Transformers · Streamlit'],
  ['Tools & collaboration','I use Git branches, API requests, and runtime testing to understand changes. Explaining a bug and responding to feedback are part of my development practice.','Git · GitHub · VS Code · Postman · Vite · npm · Render · macOS']
]
export const story = [
  ['My curiosity','Growing up in Telangana, I wanted to understand what happened after clicking a button on a website. Following a request from the interface to the server and database still gives me that same sense of discovery.'],
  ['How I think','I break problems into smaller pieces and trace a simple example by hand. Practicing C++ and DSA taught me to ask what my code assumes and how its cost changes with the input.'],
  ['How I learn','A concept sticks when I build something with it. Debugging a route, inspecting data, and asking for feedback each reveal gaps that reading alone can miss.'],
  ['What I want to build','I’m interested in useful full-stack products and intelligent applications, especially tools that make information easier to find and understand.'],
  ['Beyond academics','Independent projects, open-source communities, and competitive programming give me room to experiment. I speak Telugu natively, use English for professional communication, and speak conversational Hindi.']
]

export const codingProfiles = [
  ['Codeforces', 'vamshiyadav_0784', 'https://codeforces.com/profile/vamshiyadav_0784'],
  ['LeetCode', 'VAMSHI_0784', 'https://leetcode.com/u/VAMSHI_0784/'],
  ['HackerRank', 'vamshi_29', 'https://www.hackerrank.com/profile/vamshi_29'],
  ['CodeChef', 'vamshi_029', 'https://www.codechef.com/users/vamshi_029']
] as const
