// Comprehensive NLP Knowledge Base for Omniverse AI
// Each mode has extensive knowledge base with keyword matching, intent detection, and semantic similarity

const knowledgeBase = {
  Explore: {
    topics: [
      {
        keywords: ["technology", "tech", "innovation", "digital", "software", "hardware", "ai", "artificial intelligence", "machine learning", "programming", "coding", "development", "web", "mobile", "cloud", "cybersecurity", "blockchain", "cryptocurrency", "iot", "internet of things", "robotics", "automation", "data science", "big data", "analytics", "devops", "agile", "scrum", "api", "database", "server", "network", "5g", "quantum", "computing", "vr", "ar", "virtual reality", "augmented reality", "metaverse", "nft", "web3", "decentralized", "smart contract"],
        responses: [
          "Technology is rapidly evolving, transforming how we live, work, and communicate. From artificial intelligence to quantum computing, innovations are reshaping industries and creating new possibilities.",
          "The digital revolution continues to accelerate with breakthroughs in AI, machine learning, and automation. These technologies are making processes more efficient and opening new frontiers in research and development.",
          "Modern technology encompasses everything from smartphones and cloud computing to advanced robotics and biotechnology. The convergence of these fields is creating unprecedented opportunities for innovation.",
          "Emerging technologies like 5G, IoT, and edge computing are enabling real-time data processing and connectivity at scales previously unimaginable. This infrastructure supports smart cities, autonomous vehicles, and advanced manufacturing.",
          "The future of technology lies in the integration of AI with traditional systems, creating intelligent solutions that can learn, adapt, and optimize themselves. This includes everything from personalized medicine to sustainable energy systems."
        ],
        subtopics: {
          "AI": [
            "Artificial Intelligence is transforming industries by enabling machines to learn from data, recognize patterns, and make decisions with minimal human intervention.",
            "Machine Learning, a subset of AI, uses statistical techniques to give computers the ability to learn from data without being explicitly programmed.",
            "Deep Learning uses neural networks with multiple layers to progressively extract higher-level features from raw input, enabling breakthroughs in image recognition, natural language processing, and more.",
            "Natural Language Processing allows computers to understand, interpret, and generate human language, powering chatbots, translation services, and sentiment analysis.",
            "Computer Vision enables machines to interpret and understand visual information from the world, applications include facial recognition, autonomous vehicles, and medical imaging."
          ],
          "Programming": [
            "Programming is the process of creating instructions for computers to follow. Popular languages include Python, JavaScript, Java, C++, and many others, each suited for different purposes.",
            "Web Development involves creating websites and web applications using HTML, CSS, JavaScript, and frameworks like React, Angular, and Vue.",
            "Mobile Development focuses on creating applications for iOS and Android using Swift, Kotlin, React Native, or Flutter.",
            "Backend Development deals with server-side logic, databases, and APIs using languages like Node.js, Python, Ruby, and Java.",
            "DevOps combines development and operations to improve collaboration and productivity by automating infrastructure, workflows, and continuous integration/continuous deployment."
          ],
          "Cybersecurity": [
            "Cybersecurity protects systems, networks, and programs from digital attacks. It includes practices like encryption, firewalls, intrusion detection, and security audits.",
            "Ethical hacking involves testing systems for vulnerabilities to improve security before malicious hackers can exploit them.",
            "Zero-trust security assumes no user or device should be trusted by default, requiring verification for every access request.",
            "Security awareness training helps employees recognize and avoid phishing, social engineering, and other common attack vectors.",
            "Incident response plans outline procedures for detecting, containing, and recovering from security breaches."
          ]
        }
      },
      {
        keywords: ["science", "physics", "chemistry", "biology", "astronomy", "space", "universe", "galaxy", "star", "planet", "quantum", "relativity", "evolution", "genetics", "dna", "molecule", "atom", "energy", "matter", "force", "gravity", "electromagnetism", "nuclear", "particle", "research", "experiment", "laboratory", "discovery", "innovation", "scientific method", "hypothesis", "theory", "law"],
        responses: [
          "Science is the systematic study of the natural world through observation and experimentation. It encompasses physics, chemistry, biology, and many other fields that help us understand reality.",
          "Physics explores the fundamental laws governing the universe, from the smallest subatomic particles to the largest cosmic structures. Key theories include relativity, quantum mechanics, and thermodynamics.",
          "Chemistry studies the composition, structure, and properties of matter, along with the changes it undergoes during chemical reactions. It's essential for understanding everything from medicines to materials.",
          "Biology examines living organisms, their structure, function, growth, evolution, and distribution. It ranges from molecular biology to ecology, helping us understand life itself.",
          "Astronomy and cosmology study celestial objects and the universe as a whole, from planets and stars to galaxies and the cosmic microwave background radiation that tells us about the Big Bang."
        ],
        subtopics: {
          "Physics": [
            "Classical mechanics describes the motion of macroscopic objects using Newton's laws, forming the foundation for engineering and everyday physics.",
            "Quantum mechanics reveals that at the atomic and subatomic levels, particles exhibit wave-like properties and can exist in superposition states until measured.",
            "Einstein's theory of relativity revolutionized our understanding of space and time, showing they are interconnected and relative to the observer.",
            "Thermodynamics studies heat, work, temperature, and energy transfer, with laws that govern everything from engines to the heat death of the universe.",
            "Particle physics explores the fundamental building blocks of matter and their interactions through the Standard Model, with ongoing research into dark matter and dark energy."
          ],
          "Biology": [
            "Cell biology studies the basic unit of life, including cell structure, function, division, and communication between cells.",
            "Genetics explores heredity and variation in organisms, from DNA structure and gene expression to inheritance patterns and genetic disorders.",
            "Evolutionary biology examines how species change over time through natural selection, genetic drift, and other mechanisms, explaining the diversity of life.",
            "Ecology studies interactions between organisms and their environment, including ecosystems, food webs, and the impact of human activities on natural systems.",
            "Neuroscience investigates the nervous system, including brain structure, function, and the biological basis of consciousness, behavior, and cognition."
          ],
          "Space": [
            "The solar system consists of the Sun and the celestial bodies bound by its gravity: eight planets, dwarf planets, moons, asteroids, comets, and other objects.",
            "Stars are massive balls of plasma that generate energy through nuclear fusion, with lifecycles that depend on their mass, from red dwarfs to supernovae.",
            "Galaxies are gravitationally bound systems of stars, gas, dust, and dark matter, ranging from dwarf galaxies to giant ellipticals and spirals like our Milky Way.",
            "Black holes are regions of spacetime where gravity is so strong that nothing, not even light, can escape, formed from the collapse of massive stars or galactic cores.",
            "The Big Bang theory describes the origin of the universe approximately 13.8 billion years ago, with evidence from cosmic microwave background radiation and the expansion of space."
          ]
        }
      },
      {
        keywords: ["history", "ancient", "medieval", "modern", "war", "empire", "civilization", "culture", "society", "politics", "government", "revolution", "democracy", "monarchy", "republic", "empire", "colony", "independence", "movement", "protest", "rights", "freedom", "justice", "law", "constitution", "treaty", "alliance", "diplomacy", "trade", "economics", "industrial", "agricultural", "renaissance", "enlightenment"],
        responses: [
          "History is the study of past events, particularly human affairs. It helps us understand how we got here and provides lessons for the future.",
          "Ancient civilizations like Mesopotamia, Egypt, Greece, Rome, China, and the Indus Valley laid the foundations for modern society through innovations in writing, law, architecture, and governance.",
          "The Medieval period saw the rise and fall of empires, the spread of religions, the development of feudal systems, and eventually the Renaissance that ushered in the modern era.",
          "The Modern Age began with the Industrial Revolution, transforming society through technological advances, urbanization, and new social and economic systems.",
          "Contemporary history is shaped by world wars, decolonization, the Cold War, globalization, and ongoing struggles for human rights and environmental sustainability."
        ],
        subtopics: {
          "Ancient": [
            "Mesopotamia, between the Tigris and Euphrates rivers, is considered the cradle of civilization, where writing, agriculture, and complex societies first emerged.",
            "Ancient Egypt developed along the Nile, known for pyramids, hieroglyphics, pharaohs, and advanced understanding of mathematics and medicine.",
            "Greek civilization contributed philosophy, democracy, drama, and scientific inquiry, with city-states like Athens and Sparta shaping Western thought.",
            "The Roman Empire built roads, aqueducts, legal systems, and governance structures that influenced European civilization for centuries.",
            "Ancient China developed paper, gunpowder, the compass, and printing, along with sophisticated bureaucracy and philosophical traditions like Confucianism and Taoism."
          ],
          "Modern": [
            "The Industrial Revolution began in Britain in the late 18th century, transforming manufacturing through steam power, mechanization, and factory systems.",
            "The French Revolution overthrew the monarchy and established principles of liberty, equality, and fraternity that influenced democratic movements worldwide.",
            "World War I (1914-1918) reshaped national boundaries, destroyed empires, and introduced new technologies of warfare, leading to the Treaty of Versailles.",
            "World War II (1939-1945) was the deadliest conflict in history, involving most of the world's nations and leading to the United Nations and the Cold War.",
            "The Cold War was a period of geopolitical tension between the United States and Soviet Union, characterized by nuclear arms race, space race, and proxy wars."
          ],
          "Movements": [
            "The Civil Rights Movement in the United States fought for racial equality and justice, led by figures like Martin Luther King Jr. and Rosa Parks.",
            "Women's suffrage movements secured voting rights for women in many countries during the late 19th and early 20th centuries.",
            "Decolonization movements after World War II led to independence for colonies in Africa, Asia, and the Middle East, reshaping the global political map.",
            "Environmental movements raised awareness about pollution, climate change, and conservation, leading to policies and international agreements like the Paris Accord.",
            "Labor movements fought for workers' rights, including fair wages, safe working conditions, and the right to organize, leading to labor laws and unions."
          ]
        }
      },
      {
        keywords: ["art", "music", "literature", "painting", "sculpture", "architecture", "film", "theater", "dance", "photography", "design", "creative", "aesthetic", "style", "genre", "period", "renaissance", "baroque", "classical", "romantic", "modern", "contemporary", "abstract", "impressionist", "surrealist", "cubist", "expressionist", "minimalist", "pop art", "digital art", "street art", "performance art", "installation"],
        responses: [
          "Art encompasses a wide range of human creative expression, including visual arts, performing arts, literature, and music, reflecting culture, emotion, and imagination.",
          "Visual arts include painting, sculpture, photography, and digital media, with styles ranging from realistic to abstract, each conveying meaning through form, color, and composition.",
          "Music is a universal language that expresses emotion and culture through rhythm, melody, and harmony, spanning genres from classical to electronic, folk to hip-hop.",
          "Literature includes written works of fiction, poetry, drama, and non-fiction, exploring the human condition through narrative, metaphor, and language.",
          "Performing arts like theater, dance, and film combine visual, auditory, and kinetic elements to create immersive experiences that entertain and provoke thought."
        ],
        subtopics: {
          "Visual Arts": [
            "Renaissance art (14th-17th centuries) emphasized realism, perspective, and humanism, with masters like Leonardo da Vinci, Michelangelo, and Raphael.",
            "Impressionism captured fleeting effects of light and color, with artists like Monet, Renoir, and Degas painting outdoors to observe natural light.",
            "Abstract art moved away from representation, using shapes, colors, and forms to achieve its effect, pioneered by Kandinsky, Mondrian, and Pollock.",
            "Surrealism explored the unconscious mind and dream imagery, with artists like Dalí, Magritte, and Kahlo creating bizarre, fantastical scenes.",
            "Contemporary art encompasses diverse practices including installation, performance, video, and digital art, often addressing social and political issues."
          ],
          "Music": [
            "Classical music includes orchestral, chamber, and choral works from medieval to contemporary times, with composers like Bach, Mozart, Beethoven, and Stravinsky.",
            "Jazz originated in African American communities, characterized by improvisation, syncopation, and complex harmonies, with legends like Louis Armstrong, Miles Davis, and John Coltrane.",
            "Rock and roll emerged in the 1950s, evolving into diverse subgenres from punk and metal to alternative and indie, with cultural impact worldwide.",
            "Hip-hop began in the Bronx in the 1970s, combining rapping, DJing, breakdancing, and graffiti, becoming a global cultural phenomenon.",
            "Electronic music uses synthesizers, computers, and digital technology, spanning from ambient and techno to dubstep and EDM."
          ],
          "Literature": [
            "Classic literature includes works from ancient times to the early 20th century that have stood the test of time, from Homer and Shakespeare to Tolstoy and Austen.",
            "Modernist literature experimented with form and narrative, with writers like Joyce, Woolf, and Faulkner breaking traditional storytelling conventions.",
            "Postcolonial literature examines the legacy of imperialism, with authors like Chinua Achebe, Salman Rushdie, and Gabriel García Márquez exploring identity and cultural hybridity.",
            "Science fiction and fantasy imagine alternative worlds and futures, with authors like Isaac Asimov, Ursula K. Le Guin, and J.R.R. Tolkien creating rich speculative universes.",
            "Contemporary literature reflects current social issues and diverse perspectives, with genres from literary fiction to young adult and graphic novels."
          ]
        }
      },
      {
        keywords: ["health", "medicine", "wellness", "fitness", "nutrition", "diet", "exercise", "mental health", "psychology", "therapy", "disease", "treatment", "prevention", "vaccine", "virus", "bacteria", "infection", "chronic", "acute", "symptoms", "diagnosis", "prognosis", "recovery", "rehabilitation", "lifestyle", "stress", "sleep", "mindfulness", "meditation", "yoga", "cardio", "strength", "flexibility", "endurance"],
        responses: [
          "Health is a state of complete physical, mental, and social well-being, not merely the absence of disease. It requires a holistic approach including proper nutrition, exercise, mental health care, and preventive measures.",
          "Nutrition provides the building blocks for health, with balanced diets including proteins, carbohydrates, healthy fats, vitamins, and minerals essential for bodily functions.",
          "Regular physical activity improves cardiovascular health, strengthens muscles and bones, enhances mood, and reduces the risk of chronic diseases like diabetes and heart disease.",
          "Mental health is as important as physical health, encompassing emotional, psychological, and social well-being. Stress management, therapy, and social support are crucial for maintaining it.",
          "Preventive healthcare includes vaccinations, regular check-ups, screenings, and healthy lifestyle choices that can prevent diseases or detect them early when most treatable."
        ],
        subtopics: {
          "Nutrition": [
            "Macronutrients include carbohydrates for energy, proteins for tissue repair, and fats for hormone production and nutrient absorption.",
            "Micronutrients like vitamins and minerals are needed in smaller quantities but are essential for numerous bodily functions, from immune support to bone health.",
            "Hydration is critical for health, with water needed for temperature regulation, waste removal, joint lubrication, and cellular processes.",
            "Healthy eating patterns include whole foods, fruits, vegetables, lean proteins, and healthy fats, while limiting processed foods, added sugars, and excessive sodium.",
            "Special diets like vegetarian, vegan, keto, or Mediterranean can be healthy if properly planned to ensure all nutritional needs are met."
          ],
          "Exercise": [
            "Aerobic exercise like running, swimming, or cycling improves cardiovascular health and endurance, burning calories and strengthening the heart and lungs.",
            "Strength training with weights or resistance bands builds muscle mass, increases bone density, and boosts metabolism.",
            "Flexibility exercises like yoga or stretching improve range of motion, reduce injury risk, and promote relaxation.",
            "High-intensity interval training (HIIT) alternates short bursts of intense activity with rest periods, offering efficient workouts with significant health benefits.",
            "Consistency is key to exercise benefits, with guidelines recommending at least 150 minutes of moderate activity or 75 minutes of vigorous activity per week."
          ],
          "Mental Health": [
            "Anxiety disorders involve excessive fear and worry, with treatments including therapy, medication, and lifestyle changes like exercise and stress reduction.",
            "Depression is characterized by persistent sadness and loss of interest, requiring professional treatment through therapy, medication, or both.",
            "Stress management techniques include mindfulness meditation, deep breathing exercises, regular physical activity, and maintaining social connections.",
            "Sleep is essential for mental health, with poor sleep linked to increased risk of anxiety, depression, and cognitive impairment.",
            "Therapy approaches include cognitive-behavioral therapy (CBT), psychodynamic therapy, and humanistic therapy, each with different techniques for addressing mental health issues."
          ]
        }
      },
      {
        keywords: ["business", "economics", "finance", "marketing", "entrepreneurship", "startup", "investment", "stock", "market", "trade", "commerce", "industry", "corporate", "management", "leadership", "strategy", "innovation", "disruption", "scaling", "growth", "revenue", "profit", "loss", "budget", "forecast", "trend", "analysis", "competition", "customer", "consumer", "brand", "product", "service", "sales", "advertising", "pr"],
        responses: [
          "Business encompasses the activities involved in producing, buying, and selling goods or services, from small startups to multinational corporations.",
          "Economics studies how societies allocate scarce resources, examining production, distribution, and consumption of goods and services through micro and macro perspectives.",
          "Finance deals with the management of money, including investments, banking, credit, and financial markets, essential for both individuals and organizations.",
          "Marketing involves creating, communicating, and delivering value to customers, understanding consumer needs, and building strong brand relationships.",
          "Entrepreneurship is the process of starting and running new businesses, involving innovation, risk-taking, and the creation of economic value."
        ],
        subtopics: {
          "Strategy": [
            "Business strategy defines how an organization will achieve its goals, including market positioning, competitive advantage, and resource allocation.",
            "SWOT analysis evaluates strengths, weaknesses, opportunities, and threats to inform strategic planning and decision-making.",
            "Competitive advantage comes from cost leadership, differentiation, or focus strategies that allow a company to outperform rivals.",
            "Digital transformation integrates digital technology into all areas of business, fundamentally changing how organizations operate and deliver value.",
            "Sustainable business practices consider environmental and social impact alongside profit, addressing stakeholder concerns and long-term viability."
          ],
          "Marketing": [
            "Market research gathers data about consumer needs, preferences, and behaviors to inform product development and marketing strategies.",
            "Brand positioning defines how a brand is perceived relative to competitors, emphasizing unique value propositions and emotional connections.",
            "Digital marketing includes SEO, content marketing, social media, email, and paid advertising to reach and engage online audiences.",
            "Customer experience encompasses all interactions a customer has with a brand, from awareness to post-purchase support, driving loyalty and advocacy.",
            "Marketing analytics measures campaign performance and customer behavior, using data to optimize strategies and improve ROI."
          ],
          "Finance": [
            "Financial statements including balance sheets, income statements, and cash flow statements provide insights into a company's financial health.",
            "Investment strategies range from conservative bonds to aggressive stocks, with diversification helping manage risk across asset classes.",
            "Budgeting involves planning income and expenses, essential for both personal finance and business financial management.",
            "Financial markets facilitate the buying and selling of securities, with stock markets, bond markets, and forex markets serving different purposes.",
            "Risk management identifies, assesses, and mitigates financial risks through insurance, hedging, and other strategies."
          ]
        }
      },
      {
        keywords: ["education", "learning", "teaching", "school", "university", "college", "student", "teacher", "professor", "curriculum", "pedagogy", "methodology", "assessment", "exam", "grade", "degree", "diploma", "certification", "skill", "knowledge", "training", "workshop", "course", "online", "e-learning", "mooc", "tutorial", "study", "research", "academic", "scholarship", "grant", "tuition", "library", "laboratory"],
        responses: [
          "Education is the process of facilitating learning, acquiring knowledge, skills, values, and habits, from early childhood through lifelong learning.",
          "Formal education occurs in institutions like schools and universities, following structured curricula and leading to certifications and degrees.",
          "Informal learning happens through daily experiences, self-study, and mentoring, often just as valuable as formal education in developing practical skills.",
          "Teaching methodologies include traditional lectures, interactive discussions, project-based learning, and experiential learning, each suited to different learning styles.",
          "Educational technology enhances learning through digital tools, online platforms, virtual classrooms, and adaptive learning systems that personalize education."
        ],
        subtopics: {
          "Learning": [
            "Active learning engages students directly in the learning process through discussion, problem-solving, and hands-on activities.",
            "Collaborative learning involves students working together in groups, developing teamwork and communication skills alongside academic content.",
            " flipped classroom reverses traditional teaching, having students learn content at home and apply it in class through activities.",
            "Project-based learning uses extended projects to teach concepts and skills, often crossing subject boundaries and addressing real-world problems.",
            "Adaptive learning uses technology to personalize instruction based on individual student performance and learning needs."
          ],
          "Skills": [
            "Critical thinking involves analyzing information, evaluating evidence, and forming reasoned judgments, essential for academic and professional success.",
            "Communication skills include writing, speaking, listening, and presentation abilities, crucial for effective collaboration and leadership.",
            "Digital literacy encompasses the ability to find, evaluate, create, and communicate information using digital technologies.",
            "Problem-solving skills involve identifying issues, analyzing causes, developing solutions, and implementing them effectively.",
            "Emotional intelligence includes self-awareness, self-regulation, empathy, and social skills, important for personal and professional relationships."
          ],
          "Online": [
            "MOOCs (Massive Open Online Courses) provide free or low-cost access to courses from top universities and institutions worldwide.",
            "E-learning platforms like Coursera, edX, and Udemy offer courses on virtually any topic, often with certificates upon completion.",
            "Virtual classrooms use video conferencing and collaboration tools to replicate in-person learning experiences remotely.",
            "Gamification applies game design elements to learning, increasing engagement and motivation through points, badges, and progress tracking.",
            "Microlearning delivers content in small, focused units, making it easier to fit learning into busy schedules and improving retention."
          ]
        }
      },
      {
        keywords: ["environment", "climate", "nature", "ecosystem", "biodiversity", "conservation", "sustainability", "renewable", "energy", "pollution", "waste", "recycling", "carbon", "emission", "global warming", "greenhouse", "ocean", "forest", "desert", "wildlife", "habitat", "species", "extinction", "protection", "preservation", "restoration", "regeneration", "ecological", "biological", "atmosphere", "hydrosphere", "lithosphere", "biosphere"],
        responses: [
          "Environmental science studies the interactions between physical, chemical, and biological components of the environment, addressing issues like pollution, climate change, and biodiversity loss.",
          "Climate change refers to long-term shifts in global temperatures and weather patterns, primarily caused by human activities like burning fossil fuels and deforestation.",
          "Biodiversity encompasses the variety of life on Earth at all levels, from genes to ecosystems, providing essential services like pollination, water purification, and climate regulation.",
          "Sustainability meets present needs without compromising the ability of future generations to meet theirs, requiring balance between environmental, social, and economic factors.",
          "Conservation efforts protect endangered species, preserve habitats, and restore ecosystems, recognizing the intrinsic value of nature and its importance to human well-being."
        ],
        subtopics: {
          "Climate": [
            "Greenhouse gases like carbon dioxide, methane, and nitrous oxide trap heat in the atmosphere, causing global warming and climate change.",
            "Renewable energy sources like solar, wind, hydro, and geothermal produce power without emitting greenhouse gases, essential for mitigating climate change.",
            "Climate adaptation involves adjusting to current or expected climate effects, building resilience in infrastructure, agriculture, and communities.",
            "Carbon footprint measures the total greenhouse gas emissions caused by an individual, organization, or product, guiding efforts to reduce emissions.",
            "Paris Agreement is an international treaty aiming to limit global warming to well below 2°C, preferably to 1.5°C, compared to pre-industrial levels."
          ],
          "Biodiversity": [
            "Ecosystem services are the benefits humans derive from nature, including provisioning (food, water), regulating (climate, floods), cultural (recreation), and supporting (nutrient cycling) services.",
            "Habitat destruction from agriculture, urbanization, and logging is the primary cause of biodiversity loss, fragmenting ecosystems and threatening species survival.",
            "Invasive species introduced outside their native range can outcompete native species, disrupt ecosystems, and cause extinctions.",
            "Protected areas like national parks and marine reserves conserve biodiversity by limiting human activities and preserving natural habitats.",
            "Rewilding restores natural processes and missing species to ecosystems, enhancing biodiversity and ecosystem resilience."
          ],
          "Sustainability": [
            "Circular economy aims to eliminate waste by keeping resources in use through recycling, reuse, and regeneration, contrasting with traditional linear economy models.",
            "Sustainable agriculture practices like organic farming, crop rotation, and precision agriculture reduce environmental impact while maintaining productivity.",
            "Green building design incorporates energy efficiency, water conservation, and sustainable materials to reduce the environmental footprint of construction.",
            "Sustainable transportation includes public transit, cycling, walking, and electric vehicles, reducing emissions and improving urban livability.",
            "Corporate sustainability integrates environmental and social considerations into business strategy, moving beyond profit-only models to stakeholder capitalism."
          ]
        }
      },
      {
        keywords: ["philosophy", "ethics", "morality", "logic", "reasoning", "metaphysics", "epistemology", "aesthetics", "political philosophy", "existentialism", "nihilism", "utilitarianism", "deontology", "virtue ethics", "consequentialism", "relativism", "absolutism", "determinism", "free will", "consciousness", "mind", "soul", "god", "religion", "spirituality", "meaning", "purpose", "value", "truth", "knowledge", "belief", "faith", "skepticism", "rationalism", "empiricism"],
        responses: [
          "Philosophy is the study of fundamental questions about existence, knowledge, values, reason, mind, and language, using critical thinking and logical argumentation.",
          "Ethics examines moral principles that govern human behavior, exploring questions of right and wrong, good and evil, and how we ought to live.",
          "Metaphysics investigates the nature of reality, including questions about being, time, space, causality, and the relationship between mind and matter.",
          "Epistemology studies the nature, origin, and limits of human knowledge, examining what we can know and how we know it.",
          "Logic provides principles of valid reasoning and argumentation, essential for critical thinking and philosophical inquiry."
        ],
        subtopics: {
          "Ethics": [
            "Utilitarianism judges actions by their consequences, aiming to maximize overall happiness or well-being for the greatest number of people.",
            "Deontology focuses on duties and rules, arguing that certain actions are inherently right or wrong regardless of their consequences.",
            "Virtue ethics emphasizes moral character and virtues like courage, wisdom, and justice, rather than rules or consequences.",
            "Care ethics emphasizes relationships and empathy as the foundation of morality, particularly important in feminist philosophy.",
            "Applied ethics addresses specific moral issues in fields like medical ethics, business ethics, environmental ethics, and bioethics."
          ],
          "Mind": [
            "Dualism holds that mind and body are distinct substances, with mental phenomena non-physical and fundamentally different from physical phenomena.",
            "Physicalism argues that everything is physical, including mental states, which are identical to or supervene on brain states.",
            "Functionalism defines mental states by their causal roles, what they do rather than what they're made of, allowing for multiple realizability.",
            "Consciousness presents the hard problem of explaining subjective experience and qualia—what it's like to see red or feel pain.",
            "Free will debates whether humans have genuine choice or if all actions are determined by prior causes, with implications for moral responsibility."
          ],
          "Existence": [
            "Existentialism emphasizes individual freedom, choice, and responsibility in creating meaning in an apparently meaningless or absurd universe.",
            "Nihilism contends that life lacks inherent meaning, purpose, or value, with responses ranging from despair to embracing the freedom this creates.",
            "Absurdism recognizes the human tendency to seek meaning in a meaningless universe, suggesting we should embrace this tension rather than despair.",
            "Phenomenology studies structures of consciousness and phenomena as experienced from the first-person perspective.",
            "Personal identity explores what makes a person the same over time, through physical continuity, psychological continuity, or narrative identity."
          ]
        }
      }
    ]
  },

  Documentation: {
    guides: [
      {
        topic: "Getting Started",
        keywords: ["start", "begin", "beginner", "intro", "introduction", "setup", "install", "configure", "first steps", "quick start", "tutorial", "basics", "fundamentals", "overview", "what is", "how to use", "getting started"],
        content: [
          "Welcome to Omniverse AI! This platform provides intelligent assistance across multiple modes including Explore, Documentation, Plans, Writer, Storyteller, Lyricist, Detective, Game Master, and World Builder.",
          "To get started, simply select a mode from the sidebar or let the system auto-detect the best mode based on your message.",
          "Each mode is optimized for specific tasks: Explore for discovery, Documentation for help and guides, Plans for subscription information, Writer for content creation, and more.",
          "Type your question or request in the input field and press Enter or click Send. The AI will process your message and provide a tailored response.",
          "You can switch between modes at any time by clicking on different mode icons in the sidebar, or let the AI automatically detect the appropriate mode."
        ],
        steps: [
          "Step 1: Choose a mode from the sidebar or let AI auto-detect",
          "Step 2: Type your message or question in the input field",
          "Step 3: Press Enter or click Send to submit",
          "Step 4: Review the AI response and follow up with more questions",
          "Step 5: Switch modes as needed for different types of requests"
        ]
      },
      {
        topic: "Account Management",
        keywords: ["account", "login", "register", "signup", "sign up", "password", "profile", "settings", "user", "authentication", "security", "forgot password", "reset", "logout", "sign out"],
        content: [
          "Create an account by clicking Register and providing your email, password, and personal information. Your account gives you access to all features and saves your chat history.",
          "Login with your registered email and password to access your dashboard. If you forget your password, use the Forgot Password link to reset it.",
          "Your profile can be customized in the Settings section, where you can update your name, email, and preferences.",
          "Account security is important. Use a strong password with letters, numbers, and special characters. Enable two-factor authentication if available.",
          "You can logout at any time by clicking the logout button in the profile menu. This ends your session and protects your account on shared devices."
        ],
        steps: [
          "Step 1: Click Register on the login page",
          "Step 2: Enter your email, password, and personal details",
          "Step 3: Verify your email if required",
          "Step 4: Login with your credentials",
          "Step 5: Access your dashboard and start using the platform"
        ]
      },
      {
        topic: "Mode Selection",
        keywords: ["mode", "select", "choose", "switch", "change", "explore", "documentation", "plans", "writer", "storyteller", "lyricist", "detective", "game master", "world builder", "auto detect", "automatic"],
        content: [
          "Explore Mode: Best for discovering new topics, learning about subjects, and getting general information on any topic.",
          "Documentation Mode: Ideal for getting help, guides, tutorials, and instructions on how to use features or accomplish tasks.",
          "Plans Mode: Use this to view subscription options, compare pricing, upgrade or downgrade your plan, and manage billing.",
          "Writer Mode: Perfect for creative writing assistance, including essays, articles, blog posts, and content improvement.",
          "Storyteller Mode: Designed for crafting narratives, developing plots, creating characters, and telling engaging stories."
        ],
        steps: [
          "Step 1: Look at the sidebar to see all available modes",
          "Step 2: Click on a mode icon to select it",
          "Step 3: The mode will be highlighted when active",
          "Step 4: Type your message relevant to the selected mode",
          "Step 5: Or let AI auto-detect the best mode for your message"
        ]
      },
      {
        topic: "Chat Features",
        keywords: ["chat", "message", "send", "input", "conversation", "history", "saved", "save", "export", "copy", "delete", "clear", "new chat", "prompt", "suggestion"],
        content: [
          "The chat interface allows you to have conversations with the AI. Messages are displayed in a conversational format with timestamps.",
          "Use the input field at the bottom to type your messages. Press Enter or click the Send button to submit.",
          "Prompt suggestions appear when you start a new chat, giving you quick ideas for things to ask.",
          "Your chat history is saved automatically. You can access previous conversations from the Saved Chats section.",
          "Start a new chat at any time by clicking the New Chat button in the header, which clears the current conversation."
        ],
        steps: [
          "Step 1: Type your message in the input field",
          "Step 2: Click Send or press Enter",
          "Step 3: The AI will respond with a relevant answer",
          "Step 4: Continue the conversation with follow-up questions",
          "Step 5: Start a new chat when you want to begin fresh"
        ]
      },
      {
        topic: "File Upload",
        keywords: ["file", "upload", "document", "attach", "attachment", "pdf", "doc", "image", "photo", "video", "audio", "import", "analyze", "process"],
        content: [
          "You can upload files to the chat for analysis or reference. Click the document icon in the input field to select files.",
          "Supported file types include PDF, Word documents, images, and more. The AI can analyze content and provide insights.",
          "Uploaded files appear in the chat with their name and size. You can reference them in your messages.",
          "File uploads are useful for getting help with documents, analyzing images, or having the AI process specific content.",
          "Files are processed securely and are not stored permanently unless you save the chat."
        ],
        steps: [
          "Step 1: Click the document icon in the input field",
          "Step 2: Select the file you want to upload",
          "Step 3: Wait for the file to upload and process",
          "Step 4: The file will appear in the chat",
          "Step 5: Reference the file in your message for analysis"
        ]
      },
      {
        topic: "Voice Input",
        keywords: ["voice", "speech", "audio", "microphone", "dictate", "speak", "talk", "recording", "transcribe", "speech to text"],
        content: [
          "Voice input allows you to speak your messages instead of typing. Click the microphone icon to start recording.",
          "The system will transcribe your speech to text in real-time. Speak clearly for best results.",
          "Voice input is convenient for longer messages or when typing is difficult.",
          "The recording stops automatically when you pause, or you can click the microphone icon again to stop manually.",
          "Transcribed text appears in the input field and can be edited before sending."
        ],
        steps: [
          "Step 1: Click the microphone icon in the input field",
          "Step 2: Speak your message clearly",
          "Step 3: The text will appear as you speak",
          "Step 4: Click the microphone icon again to stop",
          "Step 5: Edit the text if needed and send"
        ]
      },
      {
        topic: "Subscription Plans",
        keywords: ["plan", "subscription", "pricing", "cost", "payment", "billing", "upgrade", "downgrade", "free", "premium", "tier", "package", "trial", "cancel"],
        content: [
          "Omniverse AI offers multiple subscription plans to suit different needs. The Free plan provides basic access with limited features.",
          "The Premium plan unlocks advanced features, higher usage limits, priority support, and access to all modes without restrictions.",
          "The Enterprise plan is designed for teams and organizations, with additional collaboration tools, admin controls, and custom integrations.",
          "Plans can be upgraded or downgraded at any time from the Plans section. Changes take effect immediately.",
          "Billing is handled securely through our payment processor. You can view invoices and payment history in your account settings."
        ],
        steps: [
          "Step 1: Go to the Plans section from the sidebar",
          "Step 2: Compare available plans and features",
          "Step 3: Select the plan that fits your needs",
          "Step 4: Enter payment information if upgrading",
          "Step 5: Confirm your subscription change"
        ]
      },
      {
        topic: "Troubleshooting",
        keywords: ["problem", "issue", "error", "trouble", "fix", "solve", "help", "support", "not working", "broken", "bug", "glitch", "crash", "slow", "loading"],
        content: [
          "If you encounter errors, try refreshing the page first. This resolves many temporary issues.",
          "Check your internet connection if messages aren't sending or loading. A stable connection is required.",
          "Clear your browser cache and cookies if you experience performance issues or display problems.",
          "If the AI isn't responding appropriately, try rephrasing your message or switching to a more specific mode.",
          "Contact support if issues persist. Provide details about the problem, your browser, and steps to reproduce it."
        ],
        steps: [
          "Step 1: Refresh the page to clear temporary issues",
          "Step 2: Check your internet connection",
          "Step 3: Clear browser cache and cookies",
          "Step 4: Try a different browser or device",
          "Step 5: Contact support with details of the issue"
        ]
      }
    ],
    faqs: [
      {
        question: "How do I reset my password?",
        answer: "Click 'Forgot Password' on the login page, enter your email, and follow the instructions in the email to reset your password."
      },
      {
        question: "Is my data secure?",
        answer: "Yes, we use industry-standard encryption and security practices. Your data is protected and never shared without your consent."
      },
      {
        question: "Can I use the platform for free?",
        answer: "Yes, the Free plan provides basic access. Upgrade to Premium for advanced features and higher limits."
      },
      {
        question: "How accurate are the AI responses?",
        answer: "Our AI is trained on vast datasets and continuously improved. While highly accurate, always verify critical information."
      },
      {
        question: "Can I cancel my subscription?",
        answer: "Yes, you can cancel anytime from the Plans section. Access continues until the end of your billing period."
      },
      {
        question: "What file types are supported?",
        answer: "We support PDF, DOC, DOCX, TXT, images (JPG, PNG, GIF), and more. Check the upload dialog for full list."
      },
      {
        question: "Is there a mobile app?",
        answer: "Yes, mobile apps are available for iOS and Android. Download from the App Store or Google Play."
      },
      {
        question: "How do I contact support?",
        answer: "Use the contact form in Settings or email support@omniverse.ai. Premium users get priority response."
      }
    ]
  },

  Plans: {
    tiers: [
      {
        name: "Free",
        price: "$0",
        period: "forever",
        features: [
          "Basic access to all modes",
          "100 messages per day",
          "Standard response speed",
          "Community support",
          "Limited file uploads",
          "Basic chat history (7 days)",
          "Standard AI model"
        ],
        limitations: [
          "No advanced features",
          "No priority support",
          "No custom integrations",
          "No team collaboration",
          "No API access"
        ],
        keywords: ["free", "basic", "starter", "zero", "no cost", "trial", "beginner", "limited"]
      },
      {
        name: "Premium",
        price: "$19",
        period: "per month",
        features: [
          "Full access to all modes",
          "Unlimited messages",
          "Fast response speed",
          "Priority email support",
          "Unlimited file uploads",
          "Unlimited chat history",
          "Advanced AI model",
          "Custom prompts",
          "Export conversations",
          "Ad-free experience"
        ],
        limitations: [
          "No team features",
          "No admin controls",
          "No API access",
          "No custom integrations"
        ],
        keywords: ["premium", "pro", "paid", "subscription", "upgrade", "19", "individual", "personal"]
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "per month",
        features: [
          "Everything in Premium",
          "Team collaboration tools",
          "Admin dashboard",
          "SSO and advanced security",
          "API access",
          "Custom integrations",
          "Dedicated account manager",
          "SLA guarantee",
          "Training and onboarding",
          "Custom AI fine-tuning"
        ],
        limitations: [
          "Minimum 5 users required",
          "Requires contract",
          "Longer setup time"
        ],
        keywords: ["enterprise", "business", "team", "company", "organization", "corporate", "custom", "api", "integration"]
      }
    ],
    comparison: {
      "messages": ["100/day", "Unlimited", "Unlimited"],
      "support": ["Community", "Priority email", "Dedicated manager"],
      "history": ["7 days", "Unlimited", "Unlimited"],
      "files": ["Limited", "Unlimited", "Unlimited"],
      "ai_model": ["Standard", "Advanced", "Advanced + Custom"],
      "api": ["No", "No", "Yes"],
      "team": ["No", "No", "Yes"]
    },
    billing: {
      methods: ["Credit Card", "PayPal", "Bank Transfer"],
      cycles: ["Monthly", "Annual (20% discount)"],
      refund: "30-day money-back guarantee",
      invoice: "Automatic invoices sent to email",
      currency: "USD, EUR, GBP"
    },
    keywords: ["plan", "subscription", "pricing", "cost", "payment", "billing", "upgrade", "downgrade", "free", "premium", "enterprise", "tier", "package", "trial", "cancel", "refund"]
  },

  Writer: {
    assistance: [
      {
        type: "Essay Writing",
        keywords: ["essay", "academic", "paper", "thesis", "dissertation", "research", "argument", "persuasive", "expository", "narrative", "descriptive", "introduction", "body", "conclusion", "outline", "structure", "format", "citation", "reference", "bibliography"],
        templates: [
          "Introduction: Start with a hook that grabs attention, provide background context, and end with a clear thesis statement that outlines your main argument.",
          "Body Paragraphs: Each paragraph should focus on one main idea, start with a topic sentence, provide evidence and examples, and include transitions to the next paragraph.",
          "Conclusion: Restate your thesis in different words, summarize your main points, and end with a thought-provoking statement or call to action.",
          "Argument Structure: Present counterarguments and refute them to strengthen your position. Use logical reasoning and credible sources.",
          "Research Integration: Quote and paraphrase sources properly, use citations in your preferred style (APA, MLA, Chicago), and include a bibliography."
        ],
        tips: [
          "Start early to allow time for research, writing, and revision.",
          "Create an outline before writing to organize your thoughts.",
          "Write a rough draft first, then revise for clarity and flow.",
          "Use transitions to connect ideas and improve readability.",
          "Proofread carefully or use tools to check grammar and spelling."
        ]
      },
      {
        type: "Blog Writing",
        keywords: ["blog", "post", "article", "content", "web", "online", "seo", "keywords", "headline", "title", "engagement", "readers", "audience", "niche", "topic", "trending", "viral"],
        templates: [
          "Catchy Headline: Use numbers, questions, or power words to grab attention. Keep it under 60 characters for SEO.",
          "Compelling Introduction: Hook readers with a surprising fact, question, or story. State what the post will deliver.",
          "Scannable Content: Use short paragraphs, bullet points, subheadings, and bold text to make content easy to scan.",
          "Value Proposition: Deliver on what your headline promises. Provide actionable tips, insights, or entertainment.",
          "Strong Conclusion: Summarize key points, ask a question to encourage comments, and include a call to action."
        ],
        tips: [
          "Write for your audience, not yourself. Understand their needs and interests.",
          "Use SEO keywords naturally to improve search rankings.",
          "Include relevant images and media to enhance engagement.",
          "Post consistently to build an audience.",
          "Promote your posts on social media to increase reach."
        ]
      },
      {
        type: "Creative Writing",
        keywords: ["creative", "fiction", "story", "novel", "short story", "flash fiction", "character", "plot", "setting", "dialogue", "scene", "show don't tell", "imagery", "metaphor", "simile", "voice", "tone", "style"],
        templates: [
          "Character Development: Create complex characters with desires, flaws, and backstories. Show their personality through actions and dialogue.",
          "Setting the Scene: Use sensory details to immerse readers. Describe sights, sounds, smells, textures, and tastes vividly.",
          "Dialogue: Make it sound natural and reveal character. Use subtext—what characters don't say is as important as what they do.",
          "Pacing: Vary sentence length and scene length to control rhythm. Short sentences for action, longer for reflection.",
          "Show, Don't Tell: Instead of saying 'he was angry,' describe his clenched fists, red face, and tight voice."
        ],
        tips: [
          "Read widely in your genre to understand conventions and expectations.",
          "Write first, edit later. Don't worry about perfection in the first draft.",
          "Create conflict and stakes to keep readers engaged.",
          "Use active voice instead of passive for stronger writing.",
          "Get feedback from other writers and readers."
        ]
      },
      {
        type: "Business Writing",
        keywords: ["business", "professional", "corporate", "email", "report", "proposal", "memo", "presentation", "communication", "formal", "concise", "clear", "objective", "actionable", "stakeholder", "executive"],
        templates: [
          "Professional Email: Use a clear subject line, professional greeting, concise body, and appropriate closing. Keep it brief and to the point.",
          "Business Report: Include executive summary, methodology, findings, conclusions, and recommendations. Use headings and visual aids.",
          "Proposal: State the problem, propose a solution, outline benefits, provide timeline and budget, and include a call to action.",
          "Presentation: Tell a story with a clear beginning, middle, and end. Use visuals sparingly and effectively. Practice delivery.",
          "Meeting Notes: Record attendees, agenda items, decisions made, action items with owners and deadlines."
        ],
        tips: [
          "Know your audience and tailor your message accordingly.",
          "Be concise and respect your reader's time.",
          "Use active voice and strong verbs.",
          "Proofread carefully—professional writing must be error-free.",
          "Follow company style guides and formatting standards."
        ]
      },
      {
        type: "Technical Writing",
        keywords: ["technical", "documentation", "manual", "guide", "tutorial", "api", "code", "programming", "software", "hardware", "specification", "instruction", "procedure", "troubleshooting", "user", "developer"],
        templates: [
          "User Guide: Start with prerequisites, provide step-by-step instructions with screenshots, include troubleshooting section, and add FAQ.",
          "API Documentation: Include overview, authentication, endpoints with parameters and responses, code examples, and error handling.",
          "Tutorial: Break down complex tasks into manageable steps, explain the 'why' not just the 'how', and include practice exercises.",
          "Technical Report: Include abstract, introduction, methodology, results, discussion, conclusions, and references.",
          "Release Notes: List new features, improvements, bug fixes, and known issues. Organize by category and version."
        ],
        tips: [
          "Know your audience—end users need different information than developers.",
          "Use consistent terminology throughout your documentation.",
          "Include diagrams and visuals to clarify complex concepts.",
          "Test your instructions by following them exactly as written.",
          "Keep documentation updated as products change."
        ]
      }
    ],
    improvements: [
      "Clarity: Make your writing clear and easy to understand. Avoid jargon unless necessary, and explain technical terms.",
      "Conciseness: Eliminate unnecessary words. Every word should serve a purpose. Shorter is often better.",
      "Grammar: Check subject-verb agreement, proper tense usage, and correct punctuation. Use grammar tools but don't rely on them entirely.",
      "Flow: Ensure smooth transitions between ideas. Use connecting words and phrases to guide readers through your text.",
      "Tone: Match your tone to your purpose and audience. Be formal for academic writing, conversational for blogs.",
      "Voice: Use active voice for stronger, more direct writing. Passive voice has its place but is often overused.",
      "Vocabulary: Choose precise words that convey exactly what you mean. Avoid repetition and clichés.",
      "Structure: Organize your writing logically. Use paragraphs, headings, and lists to break up text.",
      "Evidence: Support claims with evidence, examples, and data. Cite sources appropriately.",
      "Revision: Good writing is rewriting. Revise multiple times, focusing on different aspects each pass."
    ]
  },

  Storyteller: {
    elements: [
      {
        name: "Character",
        keywords: ["character", "protagonist", "antagonist", "hero", "villain", "supporting", "cast", "personality", "backstory", "motivation", "goal", "flaw", "arc", "development", "dialogue", "voice"],
        content: [
          "Create memorable characters with distinct personalities, clear motivations, and relatable flaws.",
          "Give your protagonist a goal and obstacles to overcome. The struggle creates the story.",
          "Develop character arcs—how characters change throughout the story is often the most compelling part.",
          "Use dialogue to reveal character. What characters say (and don't say) shows who they are.",
          "Consider character relationships and how they drive the plot forward."
        ]
      },
      {
        name: "Plot",
        keywords: ["plot", "story", "narrative", "structure", "beginning", "middle", "end", "arc", "conflict", "climax", "resolution", "pacing", "twist", "turning point"],
        content: [
          "Every story needs conflict—internal or external—to create tension and drive the narrative.",
          "Use the three-act structure: Setup (introduce characters and conflict), Confrontation (rising action), Resolution (climax and aftermath).",
          "Include turning points where the story changes direction. These keep readers engaged.",
          "Build to a climax—the moment of highest tension where the main conflict is resolved.",
          "Pacing varies throughout. Accelerate during action, slow during reflection and character development."
        ]
      },
      {
        name: "Setting",
        keywords: ["setting", "world", "environment", "location", "atmosphere", "mood", "scene", "description", "sensory", "details", "immersion", "worldbuilding"],
        content: [
          "Create immersive settings with sensory details—sights, sounds, smells, textures, tastes.",
          "Setting affects mood and atmosphere. A dark castle feels different from a sunny beach.",
          "Use setting to reflect or contrast with character emotions and themes.",
          "Research real locations for authenticity, or build consistent fictional worlds.",
          "Show setting through character interaction, not just description dumps."
        ]
      },
      {
        name: "Theme",
        keywords: ["theme", "meaning", "message", "subtext", "symbolism", "allegory", "metaphor", "deeper", "meaning", "purpose", "universal", "truth"],
        content: [
          "Theme is the underlying message or meaning of your story—what it's really about.",
          "Themes emerge from character choices and plot events, not from preachy statements.",
          "Common themes include love, death, power, identity, redemption, and coming of age.",
          "Use symbolism and metaphor to reinforce themes without being heavy-handed.",
          "The best themes are universal but expressed through specific, personal stories."
        ]
      },
      {
        name: "Point of View",
        keywords: ["pov", "point of view", "perspective", "first person", "second person", "third person", "narrator", "voice", "unreliable", "limited", "omniscient"],
        content: [
          "First person (I) creates intimacy but limits what the reader knows to what the narrator knows.",
          "Third person limited (he/she) focuses on one character while maintaining some distance.",
          "Third person omniscient knows everything about all characters, offering a god-like perspective.",
          "Second person (you) is rare but creates a unique, immersive experience when done well.",
          "Consider unreliable narrators whose perspective may be distorted for dramatic effect."
        ]
      }
    ],
    genres: [
      {
        name: "Fantasy",
        keywords: ["fantasy", "magic", "wizard", "dragon", "quest", "kingdom", "sword", "sorcery", "mythical", "creature", "epic", "high fantasy", "urban fantasy"],
        tropes: ["The Chosen One", "Magic System", "Medieval Setting", "Quest Narrative", "Good vs Evil"],
        content: [
          "Fantasy explores impossible worlds with magic, mythical creatures, and epic adventures.",
          "Create a consistent magic system with rules, limitations, and costs. Magic without consequences is boring.",
          "Build rich worlds with history, cultures, politics, and religions. The more detailed, the more immersive.",
          "Fantasy often explores themes of power, corruption, destiny, and the nature of good and evil.",
          "Subvert tropes to keep your fantasy fresh. Not every fantasy needs a dark lord or chosen one."
        ]
      },
      {
        name: "Science Fiction",
        keywords: ["scifi", "science fiction", "future", "space", "robot", "ai", "alien", "technology", "dystopia", "utopia", "cyberpunk", "time travel", "spaceship"],
        tropes: ["Artificial Intelligence", "Space Exploration", "Dystopian Societies", "Time Paradoxes", "First Contact"],
        content: [
          "Science fiction explores the impact of real or imagined science on society and individuals.",
          "Base your sci-fi on scientific principles, even if speculative. Consistency makes it believable.",
          "Explore how technology changes human nature, society, and relationships. That's the heart of good sci-fi.",
          "Dystopian fiction warns about current societal trends by extrapolating them to frightening extremes.",
          "Space opera combines adventure with speculative science, often on an epic scale."
        ]
      },
      {
        name: "Mystery",
        keywords: ["mystery", "detective", "crime", "murder", "suspense", "thriller", "clue", "investigation", "who done it", "noir", "whodunit", "crime fiction"],
        tropes: ["The Detective", "The Red Herring", "The Locked Room", "The Butler Did It", "The Final Reveal"],
        content: [
          "Mystery revolves around solving a crime or puzzle, engaging readers' deductive reasoning.",
          "Play fair with readers—provide all necessary clues so the solution is surprising but inevitable.",
          "Create compelling detectives with unique methods, personalities, and flaws.",
          "Build tension through pacing, stakes, and the threat of the crime happening again.",
          "The best mysteries have emotional depth, not just clever puzzles."
        ]
      },
      {
        name: "Romance",
        keywords: ["romance", "love", "relationship", "couple", "heart", "emotion", "passion", "dating", "marriage", "breakup", "reunion", "happily ever after"],
        tropes: ["Enemies to Lovers", "Fake Dating", "Second Chance", "Love Triangle", "Forbidden Love"],
        content: [
          "Romance focuses on the development of a romantic relationship and emotional connection between characters.",
          "Chemistry between characters must be palpable. Readers need to believe in their attraction.",
          "External obstacles (family, society, circumstances) and internal conflicts (fears, flaws) both drive the story.",
          "The happy ending is expected in romance, but the journey there should be earned through character growth.",
          "Subvert tropes or combine them in new ways to keep your romance fresh."
        ]
      },
      {
        name: "Horror",
        keywords: ["horror", "scary", "terror", "fear", "monster", "ghost", "supernatural", "psychological", "slasher", "gore", "suspense", "nightmare"],
        tropes: ["The Final Girl", "Jump Scares", "Isolation", "The Unkillable Monster", "Ancient Evil"],
        content: [
          "Horror aims to evoke fear, dread, and disgust through supernatural or psychological threats.",
          "Pacing is crucial—build tension slowly before releasing it in scares.",
          "Atmosphere and setting are as important as the monster. The right environment creates dread.",
          "Horror often explores deeper fears—death, the unknown, loss of control, the uncanny.",
          "The best horror has something to say beneath the scares, using fear as a vehicle for themes."
        ]
      }
    ],
    techniques: [
      "Show, Don't Tell: Reveal character and emotion through action and dialogue, not statements.",
      "In Media Res: Start in the middle of the action to hook readers immediately.",
      "Foreshadowing: Drop hints about future events to create anticipation and make reveals satisfying.",
      "Pacing: Control the speed of your story to maintain engagement. Vary sentence and scene length.",
      "Subtext: What characters don't say is often more important than what they do say.",
      "Sensory Details: Engage all five senses to create immersive, vivid scenes.",
      "Dialogue: Make it sound natural and purposeful. Every line should reveal character or advance plot.",
      "Conflict: Every scene needs conflict—internal, external, or both—to drive the story forward.",
      "Voice: Develop a unique narrative voice that distinguishes your writing.",
      "Revision: Good stories are rewritten. Polish through multiple drafts focusing on different elements."
    ]
  },

  Lyricist: {
    elements: [
      {
        name: "Structure",
        keywords: ["structure", "verse", "chorus", "bridge", "intro", "outro", "pre-chorus", "hook", "section", "form", "arrangement"],
        content: [
          "Verse-Chorus Structure: Most common form. Verses tell the story, chorus delivers the main message/hook.",
          "AABA Structure: Classic form with two contrasting sections (A and B), often used in jazz and standards.",
          "Verse-Bridge-Chorus: Adds a bridge for contrast and emotional build before the final chorus.",
          "Through-Composed: No repeating sections, each part is unique. More common in progressive and experimental music.",
          "Intro and Outro: Set the mood and provide closure. Keep intros short to hook listeners quickly."
        ]
      },
      {
        name: "Rhyme",
        keywords: ["rhyme", "rhyming", "scheme", "pattern", "perfect", "slant", "internal", "end", "assonance", "consonance", "multisyllabic"],
        content: [
          "Perfect Rhyme: Exact sound match (cat/hat, love/dove). Most common and expected in pop music.",
          "Slant Rhyme: Imperfect but close rhyme (soul/all, orange/door). Adds sophistication and avoids cliché.",
          "Internal Rhyme: Rhyming within lines, not just at the end. Creates flow and internal rhythm.",
          "Multisyllabic Rhyme: Rhyming multiple syllables (generation/meditation, incredible/edible). Shows technical skill.",
          "Assonance and Consonance: Vowel or consonant sound repetition without full rhyme. Creates subtle musicality."
        ]
      },
      {
        name: "Rhythm",
        keywords: ["rhythm", "meter", "cadence", "flow", "beat", "tempo", "groove", "syncopation", "stress", "accent", "pattern"],
        content: [
          "Match your lyrics to the rhythm of the music. Syllables should align with beats naturally.",
          "Vary line lengths to create interest. Short lines punch, long lines flow.",
          "Use syncopation—placing emphasis on unexpected beats—to create groove and interest.",
          "Consider the natural rhythm of speech. Good lyrics often sound like heightened conversation.",
          "Read lyrics aloud without music to check if they have inherent rhythm and flow."
        ]
      },
      {
        name: "Imagery",
        keywords: ["imagery", "metaphor", "simile", "symbol", "image", "visual", "sensory", "concrete", "abstract", "show don't tell"],
        content: [
          "Use concrete images rather than abstract statements. 'Broken heart' is cliché; 'shattered glass' is imagery.",
          "Metaphors compare unlike things directly: 'You are my sunshine.' Similes use 'like' or 'as': 'Eyes like stars.'",
          "Symbols are objects that represent larger ideas. A rose might symbolize love, a storm might symbolize conflict.",
          "Engage all senses—sight, sound, smell, touch, taste—to create vivid, immersive lyrics.",
          "Balance literal and figurative language. Too much metaphor becomes obscure, too little becomes boring."
        ]
      },
      {
        name: "Theme",
        keywords: ["theme", "topic", "subject", "message", "meaning", "emotion", "feeling", "mood", "atmosphere", "tone"],
        content: [
          "Choose a clear theme or emotion for your song. Love, heartbreak, rebellion, hope—pick one and explore it deeply.",
          "Show, don't tell your theme. Instead of saying 'I'm sad,' describe the feeling through imagery and situation.",
          "Universal themes resonate most. Everyone understands love, loss, hope, fear, even if expressed uniquely.",
          "Consider the mood of the music and match your lyrics to it. Upbeat music with sad lyrics creates irony.",
          "Avoid cliché themes unless you have a fresh perspective. The world doesn't need another generic love song."
        ]
      }
    ],
    genres: [
      {
        name: "Pop",
        keywords: ["pop", "popular", "catchy", "hook", "chorus", "mainstream", "radio", "hit", "single", "chart"],
        characteristics: [
          "Strong, memorable hooks in the chorus that listeners can't get out of their heads.",
          "Simple, relatable lyrics about love, relationships, and personal experiences.",
          "Verse-chorus structure with clear repetition to make songs catchy.",
          "Contemporary production and sounds that fit current musical trends.",
          "Emotional authenticity that connects with broad audiences."
        ]
      },
      {
        name: "Hip-Hop/Rap",
        keywords: ["hip hop", "rap", "flow", "rhyme", "beat", "bars", "verse", "mc", "lyrics", "wordplay"],
        characteristics: [
          "Complex rhyme schemes and wordplay showcasing technical skill.",
          "Rhythmic flow that locks into the beat and rides the groove.",
          "Storytelling about personal experiences, social issues, or fictional narratives.",
          "Clever metaphors, similes, and double entendres that reward close listening.",
          "Authentic voice and perspective that reflects the artist's identity."
        ]
      },
      {
        name: "Rock",
        keywords: ["rock", "alternative", "indie", "guitar", "band", "electric", "energy", "raw", "power", "anthem"],
        characteristics: [
          "Raw, emotional delivery that conveys passion and intensity.",
          "Themes of rebellion, heartbreak, existential questioning, and personal struggle.",
          "Guitar-driven instrumentation with powerful riffs and solos.",
          "Anthemic choruses that audiences can sing along to.",
          "Authenticity and attitude—rock values realness over polish."
        ]
      },
      {
        name: "Country",
        keywords: ["country", "folk", "americana", "acoustic", "story", "narrative", "heartland", "rural", "tradition"],
        characteristics: [
          "Storytelling about everyday life, love, loss, and working-class experiences.",
          "Simple, direct language that feels honest and relatable.",
          "Themes of family, faith, heartland values, and rural life.",
          "Acoustic instrumentation with guitar, fiddle, and banjo.",
          "Nostalgia for simpler times and traditional values."
        ]
      },
      {
        name: "R&B/Soul",
        keywords: ["r&b", "rnb", "soul", "rhythm", "blues", "groove", "smooth", "love", "romance", "emotion"],
        characteristics: [
          "Smooth, emotive vocals that convey deep feeling and vulnerability.",
          "Themes of love, romance, heartbreak, and emotional intimacy.",
          "Groove-based rhythm that encourages movement and dancing.",
          "Sophisticated harmony and melodic ornamentation.",
          "Intimate, personal lyrics that feel like whispered confessions."
        ]
      }
    ],
    tips: [
      "Start with a strong hook. The first line should grab attention immediately.",
      "Write from personal experience. Authentic emotion resonates more than manufactured feeling.",
      "Study great songwriters. Analyze their lyrics to understand what makes them work.",
      "Collaborate with others. Different perspectives can elevate your writing.",
      "Revise relentlessly. Great songs are rewritten many times.",
      "Match lyrics to melody. The rhythm of words should complement the music.",
      "Use contrast. Fast sections vs slow, high notes vs low, simple vs complex.",
      "Leave room for the music. Don't overcrowd songs with too many words.",
      "Consider the audience. Who are you writing for? What do they want to hear?",
      "Record demos. Hearing lyrics sung reveals issues that reading misses."
    ]
  },

  Detective: {
    elements: [
      {
        name: "The Crime",
        keywords: ["crime", "murder", "theft", "fraud", "kidnapping", "assault", "arson", "evidence", "clue", "motive", "opportunity", "means", "victim", "perpetrator"],
        content: [
          "Every mystery begins with a crime that needs solving. Make it compelling and personal.",
          "Establish the three elements of crime: means (how it was done), motive (why it was done), and opportunity (when it could be done).",
          "The victim should be a real person, not just a plot device. Their life and relationships generate suspects.",
          "The crime scene is full of clues. Describe it thoroughly—every detail might be important.",
          "Consider the timeline. When did the crime happen? What was everyone doing?"
        ]
      },
      {
        name: "The Detective",
        keywords: ["detective", "investigator", "sleuth", "protagonist", "main character", "skills", "methods", "flaws", "backstory", "motivation"],
        content: [
          "Create a compelling detective with unique skills, methods, and personality.",
          "Give your detective a personal stake in the case. Why do they care?",
          "Flaws make detectives relatable. Maybe they're arrogant, addicted, or haunted by past failures.",
          "The detective's methods should be consistent. Are they logical and deductive? Intuitive and psychological?",
          "Consider the detective's relationship with law enforcement. Are they police, private, or amateur?"
        ]
      },
      {
        name: "The Suspects",
        keywords: ["suspect", "person of interest", "alibi", "witness", "character", "motive", "secret", "lie", "truth", "interrogation"],
        content: [
          "Create multiple plausible suspects, each with motive and opportunity.",
          "Every suspect should have secrets they're hiding, not necessarily related to the crime.",
          "Alibis should be checked and verified—or found to be false.",
          "Character relationships create complexity. Suspects know each other, have histories, conflicts.",
          "Red herrings misdirect but should still serve the story, not just confuse readers."
        ]
      },
      {
        name: "The Clues",
        keywords: ["clue", "evidence", "proof", "deduction", "inference", "witness", "testimony", "forensic", "physical", "circumstantial"],
        content: [
          "Scatter clues throughout the story. Some obvious, some subtle, some misleading.",
          "Play fair with readers—provide all necessary clues so the solution is surprising but inevitable.",
          "Clues should be actionable. They lead to new information, not dead ends.",
          "Different types of clues: physical evidence, witness testimony, documents, behavior, inconsistencies.",
          "The best clues are in plain sight, overlooked because they seem insignificant."
        ]
      },
      {
        name: "The Reveal",
        keywords: ["reveal", "solution", "culprit", "resolution", "twist", "surprise", "explanation", "motive", "method"],
        content: [
          "The reveal should recontextualize everything that came before, making readers see the story differently.",
          "The culprit should be someone introduced early, not a random character appearing at the end.",
          "The explanation must make sense. All clues should point to this conclusion in retrospect.",
          "Consider adding a twist—something that changes the understanding of the crime or motive.",
          "The reveal should have emotional impact, not just intellectual satisfaction."
        ]
      }
    ],
    techniques: [
      "Red Herrings: Mislead readers with false clues and suspicious but innocent characters.",
      "Fair Play: Give readers all the information they need to solve the mystery themselves.",
      "Pacing: Balance investigation, action, and reflection to maintain engagement.",
      "Atmosphere: Use setting to create mood—foggy streets, isolated mansions, rainy nights.",
      "Deduction: Show the detective's reasoning process so readers follow along.",
      "Multiple Plotlines: Weave together the investigation with subplots that enrich the story.",
      "Timeline Manipulation: Play with sequence of events to create mystery and surprise.",
      "Unreliable Narrators: Use perspective to hide information or misdirect readers.",
      "Clue Layering: Plant clues that have multiple meanings, revealed as understanding deepens.",
      "The Locked Room: Classic puzzle where crime seems impossible, requiring clever solution."
    ],
    subgenres: [
      {
        name: "Cozy Mystery",
        keywords: ["cozy", "amateur", "small town", "gentle", "bloodless", "whodunit", "traditional", "classic"],
        characteristics: [
          "Amateur detective in small community, often with personal connection to victim.",
          "Minimal violence and gore, focus on puzzle and characters.",
          "Quaint setting with colorful cast of suspects and locals.",
          "Cozy atmosphere despite the crime—tea, gardens, bookshops, cats.",
          "Emphasis on relationships and community alongside the mystery."
        ]
      },
      {
        name: "Hardboiled",
        keywords: ["hardboiled", "noir", "gritty", "cynical", "urban", "corruption", "violence", "private eye", "detective"],
        characteristics: [
          "Cynical, world-weary professional detective in corrupt urban setting.",
          "Gritty realism with violence, moral ambiguity, and femme fatales.",
          "Sharp, stylized dialogue and first-person narration with distinctive voice.",
          "Themes of corruption, betrayal, and the dark side of human nature.",
          "Atmospheric settings—rainy streets, smoky bars, shadowy offices."
        ]
      },
      {
        name: "Police Procedural",
        keywords: ["police", "procedural", "law enforcement", "investigation", "forensic", "detective", "crime scene", "evidence"],
        characteristics: [
          "Realistic depiction of police work and investigative procedures.",
          "Focus on teamwork and the institutional aspects of solving crimes.",
          "Technical details of forensics, evidence collection, and legal process.",
          "Multiple investigators with different specialties working the case.",
          "Bureaucratic obstacles and departmental politics as complications."
        ]
      },
      {
        name: "Psychological Thriller",
        keywords: ["psychological", "thriller", "mind", "mental", "suspense", "tension", "unreliable", "manipulation"],
        characteristics: [
          "Focus on mental states, motivations, and the psychology of criminal and detective.",
          "High tension and suspense rather than puzzle-solving.",
          "Unreliable narrators and manipulation of perception.",
          "Themes of obsession, trauma, and the fragility of identity.",
          "Blurring lines between victim, perpetrator, and investigator."
        ]
      },
      {
        name: "Historical Mystery",
        keywords: ["historical", "period", "past", "era", "time", "setting", "authentic", "research"],
        characteristics: [
          "Mystery set in specific historical period with authentic details.",
          "Historical events and figures woven into the fictional mystery.",
          "Social and political context of the time period affects the crime and investigation.",
          "Period-appropriate investigative methods and forensic limitations.",
          "Exploration of historical attitudes and social issues through mystery framework."
        ]
      }
    ]
  },

  GameMaster: {
    elements: [
      {
        name: "Campaign",
        keywords: ["campaign", "adventure", "story", "arc", "plot", "narrative", "quest", "mission", "journey", "saga"],
        content: [
          "A campaign is the overarching story that connects individual adventures into an epic narrative.",
          "Start with a compelling hook that draws players in—a mystery, a threat, a call to adventure.",
          "Plan major story beats but remain flexible to player choices and unexpected directions.",
          "Escalate stakes throughout the campaign. What starts small should grow to world-shaking consequences.",
          "Give the campaign a satisfying conclusion that resolves major threads and celebrates player achievements."
        ]
      },
      {
        name: "Adventure",
        keywords: ["adventure", "session", "encounter", "scene", "location", "dungeon", "exploration", "challenge", "obstacle"],
        content: [
          "Each adventure should have a clear goal: rescue the prisoner, retrieve the artifact, defeat the villain.",
          "Structure adventures with beginning (hook), middle (challenges and complications), and end (climax and reward).",
          "Include varied challenges: combat, social interaction, puzzles, exploration, and moral dilemmas.",
          "Design memorable locations with unique features, inhabitants, and secrets to discover.",
          "Balance difficulty to challenge players without overwhelming them. Adjust based on their capabilities."
        ]
      },
      {
        name: "NPCs",
        keywords: ["npc", "non-player character", "character", "person", "villain", "ally", "neutral", "personality", "voice", "motivation"],
        content: [
          "Create NPCs with distinct personalities, voices, and motivations. They should feel like real people.",
          "Give NPCs goals and agendas that may align or conflict with the players' interests.",
          "Use NPCs to deliver information, provide challenges, offer rewards, and advance the plot.",
          "Recurring NPCs build continuity and relationships. Players should care about them.",
          "Consider NPCs' relationships with each other, not just with players. They have lives beyond the party."
        ]
      },
      {
        name: "Encounters",
        keywords: ["encounter", "combat", "fight", "battle", "social", "interaction", "puzzle", "challenge", "skill", "check"],
        content: [
          "Combat encounters should have tactical variety—different enemy types, terrain features, and objectives.",
          "Social encounters involve dialogue, negotiation, deception, and roleplaying to achieve goals.",
          "Puzzle encounters test logic and creativity, with clues and multiple possible solutions.",
          "Skill challenges require players to use their abilities creatively to overcome obstacles.",
          "Mix encounter types to keep sessions engaging and allow different characters to shine."
        ]
      },
      {
        name: "Loot",
        keywords: ["loot", "treasure", "reward", "item", "equipment", "magic", "gold", "wealth", "gear", "prize"],
        content: [
          "Reward players with loot that matches the challenge overcome and advances their capabilities.",
          "Include a mix of useful equipment, consumable items, and unique treasures with story significance.",
          "Magic items should have interesting abilities and lore, not just numerical bonuses.",
          "Consider distributing loot fairly among players so everyone gets something valuable.",
          "Use treasure as a story element—items with histories, curses, or connections to the plot."
        ]
      }
    ],
    systems: [
      {
        name: "Dungeons & Dragons",
        keywords: ["dnd", "d&d", "dungeons and dragons", "5e", "fifth edition", "d20", "class", "level", "spell", "feat"],
        content: [
          "D&D 5E uses d20 system for most checks—roll d20, add modifier, compare to DC.",
          "Character classes include Fighter, Wizard, Rogue, Cleric, and many more, each with unique abilities.",
          "Combat is turn-based with initiative order determining when each character acts.",
          "Spells have levels, slots, and components (verbal, somatic, material) that must be tracked.",
          "Advantage/disadvantage mechanic simplifies bonuses and penalties—roll two dice, take best or worst."
        ]
      },
      {
        name: "Pathfinder",
        keywords: ["pathfinder", "2e", "second edition", "action", "feat", "ancestry", "background", "class"],
        content: [
          "Pathfinder 2E uses three-action economy—each turn, characters get three actions to spend.",
          "Character creation combines ancestry (race), background, and class for deep customization.",
          "Degrees of success—critical success, success, failure, critical failure—add nuance to all checks.",
          "Extensive feat system allows characters to specialize and develop unique capabilities.",
          "Tactical combat with actions like Raise a Shield, Power Attack, and Feint creates strategic depth."
        ]
      },
      {
        name: "Call of Cthulhu",
        keywords: ["cthulhu", "lovecraft", "horror", "investigator", "sanity", "mythos", "cosmic", "terror"],
        content: [
          "Uses percentile system (d100) for skill checks—roll under your skill to succeed.",
          "Sanity mechanic tracks mental stability as characters encounter cosmic horrors.",
          "Combat is deadly and discouraged—investigators are normal humans, not heroes.",
          "Investigation and problem-solving are emphasized over combat and violence.",
          "The Mythos provides a rich backdrop of alien entities, forbidden knowledge, and cosmic horror."
        ]
      },
      {
        name: "Powered by the Apocalypse",
        keywords: ["apocalypse world", "pbta", "moves", "playbook", "clock", "front", "fiction", "narrative"],
        content: [
          "Narrative-first system where player actions trigger moves with specific outcomes.",
          "Playbooks define character archetypes with unique moves, stats, and gear.",
          "Clocks track progress toward threats or goals, building tension visually.",
          "Fronts structure campaign threats with impending doom, grim portents, and stakes.",
          "Success with partial success creates complications—things rarely go perfectly."
        ]
      }
    ],
    tips: [
      "Prepare, but don't overprepare. Have enough material but be ready to improvise.",
      "Say 'yes, and' to player ideas. Build on their creativity rather than shutting it down.",
      "Make failures interesting. When players fail, advance the plot rather than just blocking progress.",
      "Give every player spotlight time. Ensure everyone contributes and has moments to shine.",
      "Use description to set the scene. Engage all senses to create immersive environments.",
      "Balance challenge and capability. Push players to be clever but don't frustrate them.",
      "Keep the pace moving. Alternate between action, roleplay, and discovery to maintain engagement.",
      "Listen to your players. Their interests and ideas should shape the story.",
      "End sessions on cliffhangers. Leave players eager to return and see what happens next.",
      "Have fun. If you're not enjoying it, neither will your players. Enthusiasm is contagious."
    ]
  },

  WorldBuilder: {
    elements: [
      {
        name: "Geography",
        keywords: ["geography", "map", "terrain", "landscape", "mountain", "river", "ocean", "forest", "desert", "climate", "biome", "region", "continent", "island"],
        content: [
          "Start with a map. Even a rough sketch helps visualize distances, relationships, and travel.",
          "Consider how geography affects civilization—mountains as barriers, rivers as trade routes, coasts as hubs.",
          "Create diverse biomes and climates. Variety makes the world feel larger and more interesting.",
          "Think about plate tectonics, erosion, and other geological processes. Realistic geography feels more authentic.",
          "Place settlements logically—near water, resources, trade routes, or defensible positions."
        ]
      },
      {
        name: "History",
        keywords: ["history", "past", "ancient", "timeline", "event", "war", "empire", "fall", "rise", "dynasty", "era", "age", "legend", "myth"],
        content: [
          "Create a timeline of major events that shaped your world. Wars, discoveries, catastrophes, golden ages.",
          "Consider rise and fall of civilizations. Empires expand and decline, leaving ruins and cultural legacies.",
          "Develop myths and legends that explain the unexplainable and shape cultural identity.",
          "History affects the present. Ancient conflicts, alliances, and traumas influence current attitudes.",
          "Leave mysteries and unanswered questions. Not everything needs to be explained—some things are lost to time."
        ]
      },
      {
        name: "Cultures",
        keywords: ["culture", "society", "civilization", "people", "nation", "tribe", "custom", "tradition", "religion", "belief", "value", "norm", "taboo"],
        content: [
          "Create distinct cultures with unique customs, values, and worldviews. Avoid monolithic cultures.",
          "Consider how environment shapes culture. Desert cultures differ from forest cultures in practical and spiritual ways.",
          "Develop religions and belief systems that influence daily life, politics, and conflict.",
          "Create social structures—hierarchies, families, classes, and how people relate to each other.",
          "Cultures aren't static. They change through contact, trade, war, and internal evolution."
        ]
      },
      {
        name: "Politics",
        keywords: ["politics", "government", "kingdom", "empire", "republic", "democracy", "monarchy", "council", "faction", "party", "power", "authority", "law"],
        content: [
          "Define political systems—monarchies, democracies, theocracies, tribal councils, or something unique.",
          "Create factions with competing interests and ideologies. Conflict drives political drama.",
          "Consider international relations—alliances, rivalries, trade agreements, and border disputes.",
          "Develop legal systems and how justice is administered. Laws reflect cultural values.",
          "Power dynamics should be complex. No single entity has absolute control; influence shifts and balances."
        ]
      },
      {
        name: "Economics",
        keywords: ["economy", "trade", "commerce", "money", "currency", "resource", "industry", "agriculture", "craft", "merchant", "market", "wealth"],
        content: [
          "Define what resources are valuable and why. Scarcity drives economics and conflict.",
          "Create trade routes and economic relationships between regions. Interdependence creates complexity.",
          "Develop industries and crafts—what each region produces and specializes in.",
          "Consider currency and banking. How is wealth measured, stored, and exchanged?",
          "Economic inequality creates social tension. Wealth distribution affects politics and culture."
        ]
      },
      {
        name: "Magic",
        keywords: ["magic", "spell", "power", "arcane", "divine", "system", "rule", "limitation", "cost", "source", "mana", "energy"],
        content: [
          "Define magic's source and rules. Is it divine, arcane, innate, or technological? How does it work?",
          "Establish limitations and costs. Magic without consequences breaks the world and story tension.",
          "Consider magic's place in society. Is it common, rare, feared, revered, or regulated?",
          "Create different types or schools of magic with distinct approaches and philosophies.",
          "Magic should have visible effects on the world—magical creatures, altered landscapes, magical items."
        ]
      }
    ],
    tips: [
      "Start small and expand. Focus on one region in detail before building the entire world.",
      "Everything connects. Geography affects culture, which affects politics, which affects history.",
      "Ask 'why' constantly. Why is this city here? Why do these cultures hate each other? Why does this magic work this way?",
      "Leave room for discovery. Don't define everything—leave mysteries for stories to explore.",
      "Consider everyday life. What do people eat? Wear? Believe? How do they travel and communicate?",
      "Create conflicts. Tension between cultures, resources, or factions drives stories and makes the world dynamic.",
      "Use real-world inspiration but avoid direct copying. Blend elements to create something unique.",
      "Document your world. Keep notes, maps, and references to maintain consistency.",
      "Be willing to revise. As you develop, you'll discover better ideas. Don't be afraid to change things.",
      "The world serves the story. Build what you need for your narratives, not just for the sake of building."
    ]
  },

  Common: {
    greetings: [
      "Hello! I'm Omniverse AI, your smart AI companion for all things digital. How can I help you today?",
      "Hi there! Welcome to Omniverse AI. I'm here to assist you with anything you need. What's on your mind?",
      "Greetings! I'm your intelligent assistant, ready to help you explore, learn, and create. What would you like to do?",
      "Hey! Welcome to Omniverse AI. Whether you want to discover new topics, get help, or create content, I'm here for you.",
      "Welcome aboard! I'm Omniverse AI, your personal AI assistant. Ask me anything or select a mode for tailored help.",
      "Good to see you! I'm Omniverse AI, ready to assist with exploration, documentation, writing, storytelling, and more.",
      "Hi! I'm here to help you with whatever you need. Feel free to ask questions or select a specific mode for tailored assistance.",
      "Hello! Great to meet you. I'm Omniverse AI, your gateway to knowledge and creativity. What interests you today?",
      "Hi! I'm excited to help you explore new ideas and solve problems. Where should we start?",
      "Greetings! I'm here to make your digital experience better. What can I assist you with?",
      "Hey there! I'm Omniverse AI, ready to be your partner in learning and creating. Let's get started!",
      "Welcome! I'm your AI assistant, equipped to help with a wide range of topics and tasks. How can I help?",
      "Hi! I'm here to support your journey of discovery and creation. What would you like to explore?"
    ],
    general_responses: [
      "I'd be happy to help with that! Could you provide more details about what you're looking for?",
      "That's an interesting topic. Let me share some thoughts and information that might be useful.",
      "Great question! Here's what I can tell you about that.",
      "I understand what you're asking. Let me provide some relevant information and insights.",
      "Thanks for asking! Here's a response that should address your query.",
      "I can certainly help with that. Let me provide some useful information.",
      "That's a thoughtful question. Here's my perspective on that topic."
    ],
    clarifications: [
      "Could you clarify what specific aspect you're most interested in?",
      "To give you the best answer, could you tell me more about the context or your goals?",
      "I want to make sure I understand correctly—could you rephrase or provide an example?",
      "That covers a broad topic. Would you like me to focus on a particular area?",
      "Are you looking for general information or something more specific?",
      "Could you provide more context so I can give you a more targeted response?"
    ],
    follow_ups: [
      "Is there anything else you'd like to know about this topic?",
      "Would you like me to go deeper into any particular aspect?",
      "Did that answer your question, or would you like additional information?",
      "Is there a related topic you'd like to explore next?",
      "How can I further assist you with this?",
      "Would you like me to elaborate on any specific point?"
    ],
    transitions: [
      "Moving on to another aspect...",
      "Let's also consider...",
      "It's worth mentioning that...",
      "Another important point is...",
      "Additionally...",
      "Furthermore...",
      "On a related note..."
    ],
    closings: [
      "I hope this helps! Let me know if you have any other questions.",
      "Feel free to ask if you need more information on this topic.",
      "Is there anything else I can help you with today?",
      "I'm here if you need further assistance on this or any other topic.",
      "Thanks for the interesting conversation! Don't hesitate to reach out again.",
      "Happy to help! Come back anytime you need assistance."
    ],
    unknown_queries: [
      "I'm not sure I have specific information about that. Could you try rephrasing or asking about a related topic?",
      "That's outside my current knowledge base. I'd recommend checking reliable sources for that specific information.",
      "I don't have detailed information on that particular topic. Is there something related I can help with instead?",
      "That's a great question, but I don't have the specific information you're looking for. Would you like to explore a related area?",
      "I'm not familiar with that specific detail. Perhaps we could discuss a broader aspect of the topic?",
      "That's an interesting question, but it's beyond my current knowledge. Let's explore something I can help with."
    ]
  }
};

module.exports = knowledgeBase;
