(function (global) {
  'use strict';

  global.SKILLS_DATA = {
    hero: {
      eyebrow: 'HARD & SOFT SKILLS',
      titleStart: 'Tools and',
      titleEmphasis: 'craft.',
      intro:
        'A structured inventory of technical knowledge, development tools, and personal skills across software, AI, and leadership.',
    },
    sectionLabel: '01 / INVENTORY',
    filters: [
      { id: 'all', label: 'All skills' },
      { id: 'hard', label: 'Hard skills' },
      { id: 'soft', label: 'Soft skills' },
    ],
    groups: [
      {
        id: 'hard',
        label: 'Part 1: Hard Skills',
        categories: [
          {
            id: 'programming',
            title: 'Programming & Software Development',
            skills: [
              {
                name: 'Python',
                description:
                  'Proficient in Python programming, problem-solving, scripting, automation and developing applications.',
              },
              {
                name: 'C Programming',
                description:
                  'Understanding of procedural programming, programming logic, memory concepts and computational problem-solving.',
              },
              {
                name: 'JavaScript',
                description:
                  'Knowledge of client-side programming, interactive web development and application logic.',
              },
              {
                name: 'HTML',
                description:
                  'Understanding of web page structure, semantic elements and frontend development.',
              },
              {
                name: 'SQL',
                description:
                  'Ability to write database queries, retrieve, filter, manipulate and manage relational data.',
              },
              {
                name: 'Git',
                description:
                  'Understanding of version control and source code management.',
              },
              {
                name: 'GitHub',
                description:
                  'Managing repositories, hosting projects, maintaining code and collaborating through version control.',
              },
              {
                name: 'Debugging',
                description:
                  'Identifying, analysing and resolving programming errors in Python and C.',
              },
            ],
          },
          {
            id: 'ai-ml',
            title: 'Artificial Intelligence & Machine Learning',
            skills: [
              {
                name: 'Machine Learning',
                description:
                  'Understanding and implementing machine learning concepts, algorithms and predictive modelling techniques.',
              },
              {
                name: 'Deep Learning',
                description:
                  'Foundational understanding of neural networks and deep learning concepts.',
              },
              {
                name: 'Supervised Learning',
                description:
                  'Understanding regression and classification techniques for labelled datasets.',
              },
              {
                name: 'Unsupervised Learning',
                description:
                  'Understanding clustering and pattern discovery in unlabelled datasets.',
              },
              {
                name: 'Linear Regression',
                description:
                  'Understanding predictive modelling for continuous numerical variables.',
              },
              {
                name: 'Logistic Regression',
                description:
                  'Understanding classification through probabilistic modelling.',
              },
              {
                name: 'Decision Trees',
                description:
                  'Understanding tree-based classification and regression algorithms.',
              },
              {
                name: 'K-Nearest Neighbours (KNN)',
                description:
                  'Understanding distance-based classification and prediction.',
              },
              {
                name: 'Naive Bayes',
                description:
                  'Understanding probabilistic classification techniques.',
              },
              {
                name: 'Support Vector Machines (SVM)',
                description:
                  'Understanding margin-based classification algorithms.',
              },
              {
                name: 'Ensemble Learning',
                description:
                  'Understanding the combination of multiple models to improve prediction performance.',
              },
              {
                name: 'Feature Engineering',
                description:
                  'Transforming existing variables and creating meaningful features to improve model performance.',
              },
              {
                name: 'Model Evaluation',
                description:
                  'Understanding model performance assessment using evaluation metrics and validation techniques.',
              },
              {
                name: 'Scikit-learn',
                description:
                  "Using Python's machine learning library to implement algorithms and build predictive models.",
              },
              {
                name: 'Natural Language Processing (NLP)',
                description:
                  'Exposure to processing and extracting information from textual data through AI applications.',
              },
            ],
          },
          {
            id: 'genai-llm',
            title: 'Generative AI & LLM Engineering',
            skills: [
              {
                name: 'Large Language Models (LLMs)',
                description:
                  'Understanding and experimenting with language models for AI applications.',
              },
              {
                name: 'Prompt Engineering',
                description:
                  'Designing structured prompts to guide AI models towards accurate and context-aware outputs.',
              },
              {
                name: 'Retrieval-Augmented Generation (RAG)',
                description:
                  'Building systems that combine information retrieval with language models to generate knowledge-grounded responses.',
              },
              {
                name: 'Vector Embeddings',
                description:
                  'Understanding the conversion of text into numerical representations for semantic search.',
              },
              {
                name: 'Sentence Transformers',
                description:
                  'Working with embedding models for semantic similarity and document retrieval.',
              },
              {
                name: 'Vector Databases',
                description:
                  'Understanding vector storage, similarity search and semantic information retrieval.',
              },
              {
                name: 'ChromaDB',
                description:
                  'Implementing persistent vector storage for document-based RAG applications.',
              },
              {
                name: 'Ollama',
                description:
                  'Running and experimenting with locally hosted open-source language models.',
              },
              {
                name: 'Qwen Models',
                description:
                  'Experimenting with lightweight open-source language models.',
              },
              {
                name: 'Groq API',
                description:
                  'Exploring high-speed LLM inference through API integration.',
              },
              {
                name: 'OpenRouter',
                description:
                  'Exploring and integrating different AI models through a unified API.',
              },
              {
                name: 'AI Workflow Automation',
                description:
                  'Designing workflows that combine AI models, APIs and application components.',
              },
              {
                name: 'Document Intelligence',
                description:
                  'Extracting, processing and retrieving information from structured and unstructured documents.',
              },
              {
                name: 'Speech-to-Text',
                description:
                  'Exploring voice-based input and speech recognition integration.',
              },
            ],
          },
          {
            id: 'data-science',
            title: 'Data Science & Data Analytics',
            skills: [
              {
                name: 'Data Analysis',
                description:
                  'Analysing datasets to identify trends, patterns, relationships and meaningful insights.',
              },
              {
                name: 'Exploratory Data Analysis (EDA)',
                description:
                  'Investigating datasets through statistical summaries and visual exploration.',
              },
              {
                name: 'Data Preprocessing',
                description:
                  'Cleaning datasets, handling missing values, encoding categorical variables and scaling features.',
              },
              {
                name: 'Data Visualization',
                description:
                  'Representing complex information through charts, graphs and visual analytical techniques.',
              },
              {
                name: 'Pandas',
                description:
                  'Manipulating, cleaning and analysing structured datasets using DataFrames.',
              },
              {
                name: 'NumPy',
                description:
                  'Performing numerical computations and working with multidimensional arrays.',
              },
              {
                name: 'Matplotlib',
                description:
                  'Creating customized charts, plots and graphical representations of data.',
              },
              {
                name: 'Seaborn',
                description:
                  'Creating statistical visualizations and exploring relationships between variables.',
              },
              {
                name: 'Outlier Detection',
                description:
                  'Identifying unusual data observations and analysing their impact.',
              },
              {
                name: 'Statistical Analysis',
                description:
                  'Applying statistical concepts to understand datasets and interpret results.',
              },
              {
                name: 'Data Interpretation',
                description:
                  'Converting analytical results into meaningful conclusions.',
              },
            ],
          },
          {
            id: 'database',
            title: 'Database Management & Engineering',
            skills: [
              {
                name: 'MySQL',
                description:
                  'Working with relational databases and database management operations.',
              },
              {
                name: 'Database Design',
                description:
                  'Designing structured databases with appropriate entities, attributes and relationships.',
              },
              {
                name: 'ER Modelling',
                description:
                  'Creating Entity-Relationship diagrams to represent database structures and relationships.',
              },
              {
                name: 'Database Normalisation',
                description:
                  'Understanding techniques for reducing data redundancy and improving database consistency.',
              },
              {
                name: 'SQL Query Development',
                description:
                  'Writing queries for data retrieval, insertion, updating and deletion.',
              },
              {
                name: 'Stored Procedures',
                description:
                  'Understanding reusable database procedures and SQL-based operations.',
              },
              {
                name: 'Database Architecture',
                description:
                  'Understanding how databases organise, store and retrieve information.',
              },
              {
                name: 'Data Ingestion',
                description:
                  'Building workflows to extract and load information from Excel and Word documents.',
              },
              {
                name: 'Persistent Storage',
                description:
                  'Working with databases that retain information between application sessions.',
              },
            ],
          },
          {
            id: 'cs-fundamentals',
            title: 'Computer Science Fundamentals',
            skills: [
              {
                name: 'Data Structures and Algorithms (DSA)',
                description:
                  'Understanding data structures, algorithmic approaches and computational problem-solving.',
              },
              {
                name: 'Operating Systems',
                description:
                  'Understanding process management, memory management and operating system architecture.',
              },
              {
                name: 'Computer Networks',
                description:
                  'Understanding network communication, networking protocols and data transmission.',
              },
              {
                name: 'Database Management Systems (DBMS)',
                description:
                  'Understanding database concepts, architecture and data management.',
              },
              {
                name: 'Computer Architecture',
                description:
                  'Understanding processors, memory organisation, registers, cache and digital systems.',
              },
              {
                name: 'Software Engineering',
                description:
                  'Understanding software development methodologies, software lifecycle and engineering principles.',
              },
              {
                name: 'Cybersecurity',
                description:
                  'Foundational understanding of information security and digital protection.',
              },
              {
                name: 'Computational Thinking',
                description:
                  'Applying logical and systematic approaches to computational problems.',
              },
            ],
          },
          {
            id: 'web-dev',
            title: 'Web Development & Application Development',
            skills: [
              {
                name: 'Frontend Development',
                description:
                  'Developing user-facing web interfaces using HTML, CSS and JavaScript.',
              },
              {
                name: 'Backend Development',
                description:
                  'Understanding server-side application logic and backend architecture.',
              },
              {
                name: 'React.js',
                description:
                  'Foundational knowledge of component-based frontend development.',
              },
              {
                name: 'Node.js',
                description:
                  'Foundational understanding of JavaScript-based server-side development.',
              },
              {
                name: 'REST API',
                description:
                  'Understanding API communication and integration between software applications.',
              },
              {
                name: 'FastAPI',
                description:
                  'Developing Python-based backend services and REST APIs.',
              },
              {
                name: 'Uvicorn',
                description:
                  'Running and serving Python-based ASGI applications.',
              },
              {
                name: 'Website Deployment',
                description:
                  'Deploying static websites using GitHub Pages.',
              },
              {
                name: 'JSON',
                description:
                  'Working with structured data formats for application communication and configuration.',
              },
              {
                name: 'JSON-LD',
                description:
                  'Implementing structured metadata for search engine understanding.',
              },
              {
                name: 'Web Animations',
                description:
                  'Implementing interactive visual elements and product presentation animations.',
              },
            ],
          },
          {
            id: 'mathematics',
            title: 'Mathematics & Analytical Foundations',
            skills: [
              {
                name: 'Algebra',
                description:
                  'Applying algebraic concepts to mathematical and computational problems.',
              },
              {
                name: 'Linear Algebra',
                description:
                  'Understanding matrices, vectors, linear transformations and their applications in machine learning.',
              },
              {
                name: 'Probability',
                description:
                  'Applying probability theory to uncertainty, statistics and predictive modelling.',
              },
              {
                name: 'Discrete Mathematics',
                description:
                  'Understanding logic, sets, relations and mathematical structures.',
              },
              {
                name: 'Calculus',
                description:
                  'Foundational understanding of differentiation, integration and mathematical optimisation.',
              },
              {
                name: 'Logical Reasoning',
                description:
                  'Applying mathematical and logical reasoning to solve complex problems.',
              },
            ],
          },
          {
            id: 'architecture',
            title: 'Software Architecture & Technical Project Development',
            skills: [
              {
                name: 'Software Architecture',
                description:
                  'Understanding application structures, system components and their interactions.',
              },
              {
                name: 'API Integration',
                description:
                  'Connecting third-party services and APIs with software applications.',
              },
              {
                name: 'System Design',
                description:
                  'Understanding how software components, databases and services work together.',
              },
              {
                name: 'Data Pipeline Development',
                description:
                  'Creating workflows for extracting, transforming and loading information.',
              },
              {
                name: 'Local-First Architecture',
                description:
                  'Designing applications that prioritise local data storage and processing.',
              },
              {
                name: 'Privacy-Oriented Design',
                description:
                  'Understanding data minimisation, encryption and privacy-conscious application development.',
              },
              {
                name: 'Technical Documentation',
                description:
                  'Creating PRDs, architecture documents, project specifications and development roadmaps.',
              },
              {
                name: 'Performance Benchmarking',
                description:
                  'Evaluating application and model performance to identify bottlenecks.',
              },
              {
                name: 'Application Deployment',
                description:
                  'Understanding software hosting, deployment and infrastructure requirements.',
              },
              {
                name: 'AI-Assisted Development',
                description:
                  'Using AI development environments such as Antigravity to accelerate software development.',
              },
            ],
          },
          {
            id: 'tools',
            title: 'Development Tools & Technologies',
            skills: [
              {
                name: 'Visual Studio Code',
                description:
                  'Using an integrated development environment for programming and project development.',
              },
              {
                name: 'Antigravity IDE',
                description:
                  'Experimenting with AI-assisted coding, project development and automated workflows.',
              },
              {
                name: 'GitHub',
                description:
                  'Managing source code and project repositories.',
              },
              {
                name: 'Ollama',
                description:
                  'Managing and experimenting with locally hosted AI models.',
              },
              {
                name: 'ChromaDB',
                description:
                  'Managing vector databases and semantic retrieval.',
              },
              {
                name: 'MySQL',
                description:
                  'Managing relational databases.',
              },
              {
                name: 'FastAPI',
                description:
                  'Building backend applications and APIs.',
              },
              {
                name: 'Uvicorn',
                description:
                  'Serving Python backend applications.',
              },
              {
                name: 'Google Speech Recognition',
                description:
                  'Exploring speech recognition and voice-based application input.',
              },
            ],
          },
          {
            id: 'research',
            title: 'Research, Innovation & Technical Knowledge',
            skills: [
              {
                name: 'Technical Research',
                description:
                  'Exploring emerging technologies, software solutions and technical concepts.',
              },
              {
                name: 'Problem Research',
                description:
                  'Investigating real-world problems and identifying potential technological solutions.',
              },
              {
                name: 'Product Research',
                description:
                  'Exploring software products, their features, feasibility and market opportunities.',
              },
              {
                name: 'Technology Evaluation',
                description:
                  'Comparing technologies, frameworks, APIs and development approaches.',
              },
              {
                name: 'Research Documentation',
                description:
                  'Organising technical findings and communicating them through structured documents.',
              },
              {
                name: 'Innovation Development',
                description:
                  'Converting ideas and identified problems into technology-driven solutions.',
              },
            ],
          },
        ],
      },
      {
        id: 'soft',
        label: 'Part 2: Soft Skills',
        categories: [
          {
            id: 'leadership',
            title: 'Leadership & Management',
            skills: [
              {
                name: 'Leadership',
                description:
                  'Taking responsibility, guiding people and coordinating activities towards common objectives.',
              },
              {
                name: 'Team Coordination',
                description:
                  'Organising team activities, distributing responsibilities and maintaining collaboration.',
              },
              {
                name: 'Event Management',
                description:
                  'Planning, organising and coordinating technical events and institutional activities.',
              },
              {
                name: 'Project Management',
                description:
                  'Organising project tasks, defining objectives, tracking progress and managing development phases.',
              },
              {
                name: 'Decision-Making',
                description:
                  'Evaluating available information and selecting appropriate courses of action.',
              },
              {
                name: 'Strategic Thinking',
                description:
                  'Understanding long-term objectives and identifying effective approaches to achieve them.',
              },
              {
                name: 'Delegation',
                description:
                  'Distributing responsibilities according to team requirements and individual capabilities.',
              },
              {
                name: 'Resource Management',
                description:
                  'Understanding how to utilise available time, people and technical resources effectively.',
              },
              {
                name: 'Conflict Resolution',
                description:
                  'Identifying disagreements and working towards practical solutions.',
              },
            ],
          },
          {
            id: 'communication',
            title: 'Communication & Interpersonal Skills',
            skills: [
              {
                name: 'Verbal Communication',
                description:
                  'Expressing ideas, information and opinions clearly through spoken communication.',
              },
              {
                name: 'Written Communication',
                description:
                  'Communicating information through structured and understandable written content.',
              },
              {
                name: 'Public Speaking',
                description:
                  'Presenting ideas and engaging audiences in academic and professional environments.',
              },
              {
                name: 'Presentation Skills',
                description:
                  'Organising and delivering information through presentations and visual communication.',
              },
              {
                name: 'Active Listening',
                description:
                  "Understanding other people's perspectives, requirements and feedback.",
              },
              {
                name: 'Interpersonal Skills',
                description:
                  'Building effective professional relationships and interacting with different individuals.',
              },
              {
                name: 'Team Collaboration',
                description:
                  'Working with others to achieve shared objectives.',
              },
              {
                name: 'Technical Communication',
                description:
                  'Explaining technical concepts and software-related ideas in an understandable manner.',
              },
              {
                name: 'Multilingual Communication',
                description:
                  'Communicating fluently in English and Hindi, with basic knowledge of German and French.',
              },
            ],
          },
          {
            id: 'problem-solving',
            title: 'Problem-Solving & Critical Thinking',
            skills: [
              {
                name: 'Analytical Thinking',
                description:
                  'Breaking down complex information and identifying meaningful patterns.',
              },
              {
                name: 'Critical Thinking',
                description:
                  'Evaluating information, assumptions and possible solutions before reaching conclusions.',
              },
              {
                name: 'Problem-Solving',
                description:
                  'Identifying problems, analysing their causes and developing practical solutions.',
              },
              {
                name: 'Logical Reasoning',
                description:
                  'Applying structured reasoning to solve technical and non-technical problems.',
              },
              {
                name: 'Decision Analysis',
                description:
                  'Comparing alternatives based on their advantages, limitations and expected outcomes.',
              },
              {
                name: 'Root Cause Analysis',
                description:
                  'Investigating underlying causes rather than addressing only visible symptoms.',
              },
              {
                name: 'Creative Problem-Solving',
                description:
                  'Developing alternative approaches to overcome challenges.',
              },
            ],
          },
          {
            id: 'entrepreneurship',
            title: 'Entrepreneurship & Business Skills',
            skills: [
              {
                name: 'Entrepreneurial Thinking',
                description:
                  'Identifying opportunities and exploring ways to create value through products and services.',
              },
              {
                name: 'Business Ideation',
                description:
                  'Generating software and technology-based business ideas.',
              },
              {
                name: 'Opportunity Identification',
                description:
                  'Recognising market gaps, customer problems and potential business opportunities.',
              },
              {
                name: 'Product Thinking',
                description:
                  'Understanding user needs and translating them into useful software products.',
              },
              {
                name: 'Innovation',
                description:
                  'Exploring new approaches, technologies and ideas to solve existing problems.',
              },
              {
                name: 'Strategic Planning',
                description:
                  'Establishing objectives and developing structured approaches to achieve them.',
              },
              {
                name: 'Value Creation',
                description:
                  'Focusing on solutions that provide practical value to individuals and businesses.',
              },
              {
                name: 'Market Awareness',
                description:
                  'Exploring industry trends, customer needs and emerging technological opportunities.',
              },
            ],
          },
          {
            id: 'personal-effectiveness',
            title: 'Personal Effectiveness & Work Ethics',
            skills: [
              {
                name: 'Adaptability',
                description:
                  'Adjusting to new technologies, environments, requirements and challenges.',
              },
              {
                name: 'Independent Learning',
                description:
                  'Learning unfamiliar technologies and concepts through research and experimentation.',
              },
              {
                name: 'Self-Motivation',
                description:
                  'Taking initiative to learn, develop projects and improve capabilities.',
              },
              {
                name: 'Time Management',
                description:
                  'Organising tasks and allocating time according to priorities.',
              },
              {
                name: 'Discipline',
                description:
                  'Maintaining consistency in learning and completing responsibilities.',
              },
              {
                name: 'Accountability',
                description:
                  'Taking ownership of assigned responsibilities and outcomes.',
              },
              {
                name: 'Perseverance',
                description:
                  'Continuing to work towards objectives despite difficulties.',
              },
              {
                name: 'Attention to Detail',
                description:
                  'Identifying errors, inconsistencies and areas requiring improvement.',
              },
              {
                name: 'Continuous Improvement',
                description:
                  'Actively identifying skill gaps and working towards professional development.',
              },
              {
                name: 'Curiosity',
                description:
                  'Exploring new subjects, technologies and opportunities for learning.',
              },
            ],
          },
          {
            id: 'creativity',
            title: 'Creativity & Content Development',
            skills: [
              {
                name: 'Creative Thinking',
                description:
                  'Generating original ideas and exploring unconventional approaches.',
              },
              {
                name: 'Content Development',
                description:
                  'Creating structured content for books, presentations and digital platforms.',
              },
              {
                name: 'Technical Writing',
                description:
                  'Communicating technical concepts through organised written material.',
              },
              {
                name: 'Research Writing',
                description:
                  'Exploring subjects and presenting findings in a structured format.',
              },
              {
                name: 'Storytelling',
                description:
                  'Communicating ideas through engaging and logically structured narratives.',
              },
              {
                name: 'Visual Communication',
                description:
                  'Presenting information through diagrams, presentations and visual elements.',
              },
              {
                name: 'Idea Generation',
                description:
                  'Developing concepts for software applications, products and innovative solutions.',
              },
            ],
          },
        ],
      },
    ],
    summary: {
      label: '02 / PROFILE SUMMARY',
      items: [
        {
          label: 'Technical identity',
          text: 'AI/ML-oriented software developer with interests in data science, Generative AI, RAG systems, backend development, database engineering and software architecture.',
        },
        {
          label: 'Professional identity',
          text: 'Aspiring technology entrepreneur with interests in innovation, business development, product ideation, leadership, project coordination and problem-solving.',
        },
        {
          label: 'Core strengths',
          text: 'Analytical thinking, programming, machine learning fundamentals, data analysis, technical exploration, independent learning, innovation and software project development.',
        },
        {
          label: 'Practical orientation',
          text: 'Interested in applying technology to solve real-world problems, building useful software products and exploring commercially viable AI solutions.',
        },
      ],
      note: 'This inventory distinguishes demonstrated project exposure, foundational knowledge and self-rated proficiency. It does not imply advanced proficiency in every listed technology or competency.',
    },
    cta: {
      lines: ['Want to see the credentials', 'behind the learning?'],
      action: { label: 'View certificates', href: '#/achievements' },
    },
  };
})(window);
