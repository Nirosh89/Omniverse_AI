const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
require('dotenv').config();
const knowledgeBase = require('./knowledgeBase');

const app = express();
const PORT = process.env.PORT || 5432;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'omniverse_db',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Database connected successfully at:', res.rows[0].now);
  }
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// ======================
// REGISTER
// ======================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { firstname, lastname, email, password } = req.body;

    const existingUser = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        error: 'User already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      `INSERT INTO users 
      (firstname, lastname, email, password)
      VALUES ($1, $2, $3, $4)
      RETURNING id, firstname, lastname, email`,
      [firstname, lastname, email, hashedPassword]
    );

    const token = jwt.sign(
      {
        userId: newUser.rows[0].id,
        email: newUser.rows[0].email
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: newUser.rows[0]
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: 'Registration failed'
    });
  }
});

// ======================
// LOGIN
// ======================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!validPassword) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      {
        userId: user.rows[0].id,
        email: user.rows[0].email
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.rows[0].id,
        firstname: user.rows[0].firstname,
        lastname: user.rows[0].lastname,
        email: user.rows[0].email
      }
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: 'Login failed'
    });
  }
});

// Get user profile
app.get('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const user = await pool.query(
      'SELECT id, email, firstname, lastname, created_at, updated_at FROM users WHERE id = $1',
      [req.user.userId]
    );

    if (user.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      user: {
        id: user.rows[0].id,
        email: user.rows[0].email,
        firstname: user.rows[0].firstname,
        lastname: user.rows[0].lastname,
        name: `${user.rows[0].firstname} ${user.rows[0].lastname}`,
        createdAt: user.rows[0].created_at,
        updatedAt: user.rows[0].updated_at
      }
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user profile
app.put('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const { firstname, lastname, email } = req.body;

    // Update user in database
    const updatedUser = await pool.query(
      'UPDATE users SET firstname = $1, lastname = $2, email = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING id, email, firstname, lastname, created_at, updated_at',
      [firstname, lastname, email, req.user.userId]
    );

    if (updatedUser.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.rows[0].id,
        email: updatedUser.rows[0].email,
        firstname: updatedUser.rows[0].firstname,
        lastname: updatedUser.rows[0].lastname,
        name: `${updatedUser.rows[0].firstname} ${updatedUser.rows[0].lastname}`,
        createdAt: updatedUser.rows[0].created_at,
        updatedAt: updatedUser.rows[0].updated_at
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Server error during profile update' });
  }
});

// Mode configurations with keywords
const modeConfigurations = [
  { 
    id: "Explore", 
    icon: "🔍", 
    text: "Explore Omniverse", 
    description: "Discover and explore new topics",
    keywords: ["explore", "discover", "find", "search", "learn", "what is", "tell me about", "explain", "information", "knowledge", "curious", "wonder", "investigate", "research"]
  },
  { 
    id: "Documentation", 
    icon: "📚", 
    text: "Documentation", 
    description: "Access help and guides",
    keywords: ["documentation", "help", "guide", "tutorial", "how to", "instructions", "manual", "reference", "support", "assist", "explain how", "steps", "walkthrough"]
  },
  { 
    id: "Plans", 
    icon: "📋", 
    text: "Plans", 
    description: "View your subscription plans",
    keywords: ["plan", "subscription", "pricing", "cost", "payment", "upgrade", "downgrade", "billing", "account", "premium", "free", "tier", "package"]
  },
  { 
    id: "Writer", 
    icon: "✍️", 
    text: "Writer", 
    description: "Creative writing assistance",
    keywords: ["write", "writing", "author", "compose", "draft", "create text", "essay", "article", "blog", "content", "edit", "proofread", "improve writing"]
  },
  { 
    id: "Storyteller", 
    icon: "📖", 
    text: "Storyteller", 
    description: "Craft engaging narratives",
    keywords: ["story", "narrative", "tale", "plot", "character", "fiction", "creative story", "tell a story", "once upon", "adventure", "fantasy", "plot twist"]
  },
  { 
    id: "Lyricist", 
    icon: "🎵", 
    text: "Lyricist", 
    description: "Write song lyrics",
    keywords: ["lyrics", "song", "verse", "chorus", "rhyme", "music", "melody", "poem", "poetry", "rhythm", "beat", "sing", "compose song"]
  },
  { 
    id: "Detective", 
    icon: "🔍", 
    text: "Detective", 
    description: "Solve mysteries and puzzles",
    keywords: ["mystery", "detective", "solve", "puzzle", "clue", "investigate", "crime", "suspense", "thriller", "who did", "evidence", "case", "deduce"]
  },
  { 
    id: "GameMaster", 
    icon: "🎮", 
    text: "Game Master", 
    description: "Create and run RPG adventures",
    keywords: ["game", "rpg", "roleplay", "dungeon", "quest", "adventure", "character sheet", "dice", "campaign", "npc", "monster", "fantasy game", "d&d", "dungeons and dragons"]
  },
  { 
    id: "WorldBuilder", 
    icon: "🌍", 
    text: "World Builder", 
    description: "Design fictional worlds",
    keywords: ["world", "universe", "create world", "build world", "map", "geography", "culture", "history", "civilization", "kingdom", "realm", "setting", "lore"]
  }
];

// Quiz database for common quiz questions
const quizDatabase = [
  {
    keywords: ["capital", "france", "paris"],
    question: "What is the capital of France?",
    answer: "The capital of France is Paris."
  },
  {
    keywords: ["capital", "japan", "tokyo"],
    question: "What is the capital of Japan?",
    answer: "The capital of Japan is Tokyo."
  },
  {
    keywords: ["capital", "india", "new delhi"],
    question: "What is the capital of India?",
    answer: "The capital of India is New Delhi."
  },
  {
    keywords: ["capital", "usa", "washington"],
    question: "What is the capital of the United States?",
    answer: "The capital of the United States is Washington, D.C."
  },
  {
    keywords: ["capital", "uk", "london"],
    question: "What is the capital of the United Kingdom?",
    answer: "The capital of the United Kingdom is London."
  },
  {
    keywords: ["largest", "planet", "jupiter"],
    question: "What is the largest planet in our solar system?",
    answer: "Jupiter is the largest planet in our solar system."
  },
  {
    keywords: ["sun", "star"],
    question: "What type of star is the Sun?",
    answer: "The Sun is a G-type main-sequence star (G2V), commonly called a yellow dwarf star."
  },
  {
    keywords: ["water", "cover", "earth"],
    question: "What percentage of Earth's surface is covered by water?",
    answer: "Approximately 71% of Earth's surface is covered by water."
  },
  {
    keywords: ["oxygen", "atmosphere"],
    question: "What percentage of Earth's atmosphere is oxygen?",
    answer: "Oxygen makes up approximately 21% of Earth's atmosphere."
  },
  {
    keywords: ["speed", "light"],
    question: "What is the speed of light?",
    answer: "The speed of light in a vacuum is approximately 299,792,458 meters per second (about 670,616,629 miles per hour)."
  },
  {
    keywords: ["elements", "periodic", "table"],
    question: "How many elements are in the periodic table?",
    answer: "There are 118 known elements in the periodic table."
  },
  {
    keywords: ["human", "bones"],
    question: "How many bones are in the adult human body?",
    answer: "There are 206 bones in the adult human body."
  },
  {
    keywords: ["human", "heart", "chambers"],
    question: "How many chambers does the human heart have?",
    answer: "The human heart has four chambers: two atria and two ventricles."
  },
  {
    keywords: ["dna", "stands"],
    question: "What does DNA stand for?",
    answer: "DNA stands for Deoxyribonucleic Acid."
  },
  {
    keywords: ["python", "programming"],
    question: "What is Python?",
    answer: "Python is a high-level, interpreted programming language known for its simplicity and readability."
  },
  {
    keywords: ["javascript", "programming"],
    question: "What is JavaScript?",
    answer: "JavaScript is a high-level, interpreted programming language primarily used for web development."
  },
  {
    keywords: ["html", "stands"],
    question: "What does HTML stand for?",
    answer: "HTML stands for HyperText Markup Language."
  },
  {
    keywords: ["css", "stands"],
    question: "What does CSS stand for?",
    answer: "CSS stands for Cascading Style Sheets."
  },
  {
    keywords: ["ai", "artificial", "intelligence"],
    question: "What is Artificial Intelligence?",
    answer: "Artificial Intelligence (AI) is the simulation of human intelligence processes by machines, especially computer systems."
  },
  {
    keywords: ["machine", "learning"],
    question: "What is Machine Learning?",
    answer: "Machine Learning is a subset of AI that enables systems to learn and improve from experience without being explicitly programmed."
  }
];

// Response cache for faster responses
const responseCache = new Map();

// Conversation context memory for better follow-ups
const conversationContext = new Map();

// Greeting counter for dynamic responses
const greetingCounters = new Map();

// Store conversation context for a session
function storeConversationContext(sessionId, message, mode, response) {
  if (!conversationContext.has(sessionId)) {
    conversationContext.set(sessionId, []);
  }
  
  const context = conversationContext.get(sessionId);
  context.push({
    message,
    mode,
    response,
    timestamp: Date.now()
  });
  
  // Keep only last 10 messages to avoid memory bloat
  if (context.length > 10) {
    context.shift();
  }
}

// Get conversation context for a session
function getConversationContext(sessionId) {
  return conversationContext.get(sessionId) || [];
}

// Clear conversation context for a session
function clearConversationContext(sessionId) {
  conversationContext.delete(sessionId);
  greetingCounters.delete(sessionId);
}

// Increment greeting counter for a session
function incrementGreetingCounter(sessionId) {
  const currentCount = greetingCounters.get(sessionId) || 0;
  greetingCounters.set(sessionId, currentCount + 1);
  return currentCount + 1;
}

// Get greeting count for a session
function getGreetingCount(sessionId) {
  return greetingCounters.get(sessionId) || 0;
}

// Reset greeting counter for a session
function resetGreetingCounter(sessionId) {
  greetingCounters.set(sessionId, 0);
}

// Generate cache key
function generateCacheKey(message, mode, sessionId) {
  const greetingCount = sessionId ? getGreetingCount(sessionId) : 0;
  return `${mode || 'auto'}:${message.toLowerCase().trim()}:${greetingCount}`;
}

// NLP Processing Functions

// Tokenize and normalize text
function tokenize(text) {
  return text.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(token => token.length > 0);
}

// Calculate keyword match score with improved algorithm
function calculateKeywordScore(message, keywords) {
  const messageTokens = tokenize(message);
  const keywordTokens = keywords.map(k => k.toLowerCase());
  
  let matches = 0;
  let totalKeywords = keywordTokens.length;
  let weightedScore = 0;
  
  for (const keyword of keywordTokens) {
    const keywordTokens = keyword.split(/\s+/);
    let keywordMatched = false;
    let partialMatches = 0;
    
    for (const kt of keywordTokens) {
      if (messageTokens.includes(kt)) {
        keywordMatched = true;
        partialMatches++;
      }
    }
    
    if (keywordMatched) {
      matches++;
      // Weight multi-word keywords higher
      weightedScore += (partialMatches / keywordTokens.length) * (keywordTokens.length > 1 ? 1.5 : 1);
    }
  }
  
  // Return weighted score as percentage
  return (weightedScore / totalKeywords) * 0.8 + (matches / totalKeywords) * 0.2;
}

// Find best matching topic for a mode
function findBestMatch(message, mode) {
  // Convert mode name to match knowledgeBase property names
  const modeMap = {
    'Game Master': 'GameMaster',
    'World Builder': 'WorldBuilder'
  };
  const knowledgeBaseMode = modeMap[mode] || mode;
  
  if (!knowledgeBase[knowledgeBaseMode]) return null;
  
  let bestMatch = null;
  let bestScore = 0;
  
  if (knowledgeBaseMode === 'Explore') {
    for (const topic of knowledgeBase.Explore.topics) {
      const score = calculateKeywordScore(message, topic.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = topic;
      }
    }
  } else if (knowledgeBaseMode === 'Documentation') {
    for (const guide of knowledgeBase.Documentation.guides) {
      const score = calculateKeywordScore(message, guide.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = guide;
      }
    }
  } else if (knowledgeBaseMode === 'Plans') {
    for (const tier of knowledgeBase.Plans.tiers) {
      const score = calculateKeywordScore(message, tier.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = tier;
      }
    }
  } else if (knowledgeBaseMode === 'Writer') {
    for (const assistance of knowledgeBase.Writer.assistance) {
      const score = calculateKeywordScore(message, assistance.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = assistance;
      }
    }
  } else if (knowledgeBaseMode === 'Storyteller') {
    // Check elements first
    for (const element of knowledgeBase.Storyteller.elements) {
      const score = calculateKeywordScore(message, element.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = element;
      }
    }
    // Check genres if no element match
    if (!bestMatch) {
      for (const genre of knowledgeBase.Storyteller.genres) {
        const score = calculateKeywordScore(message, genre.keywords);
        if (score > bestScore && score > 0.2) {
          bestScore = score;
          bestMatch = genre;
        }
      }
    }
  } else if (knowledgeBaseMode === 'Lyricist') {
    for (const element of knowledgeBase.Lyricist.elements) {
      const score = calculateKeywordScore(message, element.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = element;
      }
    }
  } else if (knowledgeBaseMode === 'Detective') {
    // Check elements first
    for (const element of knowledgeBase.Detective.elements) {
      const score = calculateKeywordScore(message, element.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = element;
      }
    }
    // Check subgenres if no element match
    if (!bestMatch) {
      for (const subgenre of knowledgeBase.Detective.subgenres) {
        const score = calculateKeywordScore(message, subgenre.keywords);
        if (score > bestScore && score > 0.2) {
          bestScore = score;
          bestMatch = subgenre;
        }
      }
    }
  } else if (knowledgeBaseMode === 'GameMaster') {
    // Check elements first
    for (const element of knowledgeBase.GameMaster.elements) {
      const score = calculateKeywordScore(message, element.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = element;
      }
    }
    // Check systems if no element match
    if (!bestMatch) {
      for (const system of knowledgeBase.GameMaster.systems) {
        const score = calculateKeywordScore(message, system.keywords);
        if (score > bestScore && score > 0.2) {
          bestScore = score;
          bestMatch = system;
        }
      }
    }
  } else if (knowledgeBaseMode === 'WorldBuilder') {
    for (const element of knowledgeBase.WorldBuilder.elements) {
      const score = calculateKeywordScore(message, element.keywords);
      if (score > bestScore && score > 0.2) {
        bestScore = score;
        bestMatch = element;
      }
    }
  }
  
  return bestMatch;
}

// Generate response based on mode and match with formatting
function generateNLPResponse(message, mode, match, sessionId) {
  if (!match) {
    // No specific match found, use general mode response
    return generateGeneralModeResponse(message, mode, sessionId);
  }
  
  let response = '';
  const messageTokens = tokenize(message);
  
  // Convert mode name to match knowledgeBase property names
  const modeMap = {
    'Game Master': 'GameMaster',
    'World Builder': 'WorldBuilder'
  };
  const knowledgeBaseMode = modeMap[mode] || mode;
  
  if (knowledgeBaseMode === 'Explore') {
    const randomResponse = match.responses[Math.floor(Math.random() * match.responses.length)];
    response = `**${match.keywords[0].charAt(0).toUpperCase() + match.keywords[0].slice(1)}**\n\n${randomResponse}`;
    
    // Add subtopic information if relevant
    for (const [subtopicName, subtopicContent] of Object.entries(match.subtopics || {})) {
      const subtopicScore = calculateKeywordScore(message, subtopicContent);
      if (subtopicScore > 0.3) {
        const randomSubtopic = subtopicContent[Math.floor(Math.random() * subtopicContent.length)];
        response += `\n\n**${subtopicName}**\n${randomSubtopic}`;
      }
    }
  } else if (knowledgeBaseMode === 'Documentation') {
    const randomContent = match.content[Math.floor(Math.random() * match.content.length)];
    response = `**${match.topic}**\n\n${randomContent}`;
    
    if (match.steps) {
      response += '\n\n**Steps:**\n' + match.steps.map((step, i) => `${i + 1}. ${step}`).join('\n');
    }
  } else if (knowledgeBaseMode === 'Plans') {
    response = `**${match.name} Plan** - ${match.price}/${match.period}\n\n`;
    response += '**Features:**\n' + match.features.map(f => `• ${f}`).join('\n');
    if (match.limitations && match.limitations.length > 0) {
      response += '\n\n**Limitations:**\n' + match.limitations.map(l => `• ${l}`).join('\n');
    }
  } else if (knowledgeBaseMode === 'Writer') {
    const randomTemplate = match.templates[Math.floor(Math.random() * match.templates.length)];
    response = `**${match.type} Assistance**\n\n${randomTemplate}\n\n**Tips:**\n` + 
                 match.tips.map(t => `• ${t}`).join('\n');
  } else if (knowledgeBaseMode === 'Storyteller') {
    if (match.content) {
      const randomContent = match.content[Math.floor(Math.random() * match.content.length)];
      response = `**${match.name}**\n\n${randomContent}`;
    } else if (match.characteristics) {
      response = `**${match.name}**\n\n` + match.characteristics.map(c => `• ${c}`).join('\n');
    } else if (match.tropes) {
      response = `**${match.name} Tropes**\n\n` + match.tropes.map(t => `• ${t}`).join('\n');
    }
  } else if (knowledgeBaseMode === 'Lyricist') {
    const randomContent = match.content[Math.floor(Math.random() * match.content.length)];
    response = `**${match.name}**\n\n${randomContent}`;
  } else if (knowledgeBaseMode === 'Detective') {
    if (match.content) {
      const randomContent = match.content[Math.floor(Math.random() * match.content.length)];
      response = `**${match.name}**\n\n${randomContent}`;
    } else if (match.characteristics) {
      response = `**${match.name}**\n\n` + match.characteristics.map(c => `• ${c}`).join('\n');
    }
  } else if (knowledgeBaseMode === 'GameMaster') {
    if (match.content) {
      const randomContent = match.content[Math.floor(Math.random() * match.content.length)];
      response = `**${match.name}**\n\n${randomContent}`;
    }
  } else if (knowledgeBaseMode === 'WorldBuilder') {
    if (match.content) {
      const randomContent = match.content[Math.floor(Math.random() * match.content.length)];
      response = `**${match.name}**\n\n${randomContent}`;
    }
  }
  
  // Add follow-up suggestion from knowledge base
  const followUp = knowledgeBase.Common.follow_ups[Math.floor(Math.random() * knowledgeBase.Common.follow_ups.length)];
  response += `\n\n${followUp}`;
  
  return formatResponse(response);
}

// Generate general mode response when no specific match
function generateGeneralModeResponse(message, mode, sessionId) {
  // Convert mode name to match knowledgeBase property names
  const modeMap = {
    'Game Master': 'GameMaster',
    'World Builder': 'WorldBuilder'
  };
  const knowledgeBaseMode = modeMap[mode] || mode;
  
  let response = `**${knowledgeBaseMode} Mode**\n\nI'm processing your request for "${message}". How can I assist you further?`;
  
  // Add follow-up suggestion from knowledge base
  const followUp = knowledgeBase.Common.follow_ups[Math.floor(Math.random() * knowledgeBase.Common.follow_ups.length)];
  response += `\n\n${followUp}`;
  
  return formatResponse(response);
}

// Advanced response formatting with markdown support
function formatResponse(text) {
  // Convert markdown-style formatting to HTML
  let formatted = text;
  
  // Bold text: **text** -> <strong>text</strong>
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Italic text: *text* -> <em>text</em>
  formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
  
  // Code blocks: ```code``` -> <pre><code>code</code></pre>
  formatted = formatted.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
  
  // Inline code: `code` -> <code>code</code>
  formatted = formatted.replace(/`(.*?)`/g, '<code>$1</code>');
  
  // Headers: ### Header -> <h3>Header</h3>
  formatted = formatted.replace(/^### (.*$)/gm, '<h3>$1</h3>');
  formatted = formatted.replace(/^## (.*$)/gm, '<h2>$1</h2>');
  formatted = formatted.replace(/^# (.*$)/gm, '<h1>$1</h1>');
  
  // Bullet points: • item -> <li>item</li> wrapped in <ul>
  const lines = formatted.split('\n');
  let inBulletList = false;
  let processedLines = [];
  
  for (const line of lines) {
    if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
      if (!inBulletList) {
        processedLines.push('<ul>');
        inBulletList = true;
      }
      const item = line.replace(/^[•-]\s*/, '').trim();
      processedLines.push(`<li>${item}</li>`);
    } else {
      if (inBulletList) {
        processedLines.push('</ul>');
        inBulletList = false;
      }
      processedLines.push(line);
    }
  }
  
  if (inBulletList) {
    processedLines.push('</ul>');
  }
  
  formatted = processedLines.join('\n');
  
  // Line breaks: \n -> <br>
  formatted = formatted.replace(/\n/g, '<br>');
  
  return formatted;
}

// Enhanced greeting detection with context awareness
function detectGreeting(message) {
  const messageTokens = tokenize(message);
  const lowerMessage = message.toLowerCase();
  
  // Simple greetings
  const simpleGreetings = ['hello', 'hi', 'hey', 'greetings', 'welcome', 'good morning', 'good afternoon', 'good evening'];
  
  // Contextual greetings
  const contextualGreetings = {
    'how are you': ['how are you', 'how do you do', 'how you doing'],
    'nice to meet you': ['nice to meet you', 'pleased to meet you', 'good to meet you'],
    'whats up': ['whats up', "what's up", 'sup', 'wassup'],
    'howdy': ['howdy', 'howdy partner'],
    'yo': ['yo', 'yoo', 'yooo']
  };
  
  // Check simple greetings
  for (const greeting of simpleGreetings) {
    if (messageTokens.includes(greeting) || lowerMessage.includes(greeting)) {
      return { type: 'simple', greeting: greeting };
    }
  }
  
  // Check contextual greetings
  for (const [context, patterns] of Object.entries(contextualGreetings)) {
    for (const pattern of patterns) {
      if (lowerMessage.includes(pattern)) {
        return { type: 'contextual', context: context };
      }
    }
  }
  
  return null;
}

// Generate common response when no mode selected
function generateCommonResponse(message, sessionId) {
  const messageTokens = tokenize(message);
  
  // Enhanced greeting detection
  const greeting = detectGreeting(message);
  if (greeting) {
    const greetingCount = getGreetingCount(sessionId);
    incrementGreetingCounter(sessionId);
    
    // Dynamic greeting based on count
    if (greetingCount === 0) {
      // First greeting - use standard greetings
      const baseGreeting = knowledgeBase.Common.greetings[Math.floor(Math.random() * knowledgeBase.Common.greetings.length)];
      
      if (greeting.type === 'contextual') {
        const contextualResponses = {
          'how are you': "I'm doing great, thank you for asking! " + baseGreeting,
          'nice to meet you': "It's wonderful to meet you too! " + baseGreeting,
          'whats up': "Hey! Not much, just ready to help you. " + baseGreeting,
          'howdy': "Howdy partner! " + baseGreeting,
          'yo': "Yo! " + baseGreeting
        };
        return formatResponse(contextualResponses[greeting.context] || baseGreeting);
      }
      
      return formatResponse(baseGreeting);
    } else if (greetingCount === 1) {
      // Second greeting - follow-up
      const followUpGreetings = [
        "Hi again! Nice to see you back. How can I help you this time?",
        "Hello once more! What would you like to explore today?",
        "Hey there again! Ready for another conversation?",
        "Greetings again! What's on your mind now?",
        "Hi back! Always happy to chat. What can I do for you?"
      ];
      return formatResponse(followUpGreetings[Math.floor(Math.random() * followUpGreetings.length)]);
    } else if (greetingCount === 2) {
      // Third greeting - more casual
      const thirdGreetings = [
        "Hello again! You're quite friendly today. What's new?",
        "Hi once again! I'm here whenever you need me. What's up?",
        "Hey! Third time's the charm, right? How can I assist?",
        "Greetings again! Feeling chatty? I'm all ears!",
        "Hi there! Back for more? Let's get to it!"
      ];
      return formatResponse(thirdGreetings[Math.floor(Math.random() * thirdGreetings.length)]);
    } else if (greetingCount >= 3 && greetingCount < 5) {
      // 4th-5th greeting - playful
      const playfulGreetings = [
        "Hello again! You really like saying hi, don't you? I appreciate the enthusiasm! What can I help with?",
        "Hi once more! You're keeping me company. What shall we discuss?",
        "Hey again! Always good to hear from you. What's on your mind?",
        "Greetings! You're making me feel popular. Thanks for checking in!",
        "Hi there! Persistent greetings - I like it! How can I be of service?"
      ];
      return formatResponse(playfulGreetings[Math.floor(Math.random() * playfulGreetings.length)]);
    } else {
      // 6th+ greeting - friendly acknowledgment
      const frequentGreetings = [
        "Hello again! You're certainly in a greeting mood today. I'm here to help whenever you're ready!",
        "Hi once more! Always good to see you. What would you like to do?",
        "Hey there! You're keeping the conversation going. What's next?",
        "Greetings again! I'm always here for you. What can I assist with?",
        "Hi! You're quite the conversationalist. Let me know what you need!"
      ];
      return formatResponse(frequentGreetings[Math.floor(Math.random() * frequentGreetings.length)]);
    }
  }
  
  // Check for questions
  if (message.includes('?') || messageTokens.includes('what') || messageTokens.includes('how') || messageTokens.includes('why') || messageTokens.includes('when') || messageTokens.includes('where') || messageTokens.includes('who')) {
    const response = knowledgeBase.Common.general_responses[Math.floor(Math.random() * knowledgeBase.Common.general_responses.length)];
    return formatResponse(response + '\n\n**Available Modes:**\n• 🔍 **Explore** - Discover and explore new topics\n• 📚 **Documentation** - Access help and guides\n• 📋 **Plans** - View subscription plans\n• ✍️ **Writer** - Creative writing assistance\n• 📖 **Storyteller** - Craft engaging narratives\n• 🎵 **Lyricist** - Write song lyrics\n• 🔍 **Detective** - Solve mysteries and puzzles\n• 🎮 **Game Master** - Create RPG adventures\n• 🌍 **World Builder** - Design fictional worlds\n\nSelect a mode for more tailored assistance!');
  }
  
  // Default common response
  return knowledgeBase.Common.general_responses[Math.floor(Math.random() * knowledgeBase.Common.general_responses.length)] + 
         '\n\n**Tip:** I can help you more effectively if you select a specific mode. Each mode is optimized for different types of requests.';
}

// Datafeed endpoint with NLP processing
app.post('/api/datafeed', async (req, res) => {
  try {
    const { message, mode, sessionId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Check if this is a greeting - skip cache for dynamic responses
    const isGreeting = detectGreeting(message) !== null;
    
    // Check cache first for faster response (skip for greetings)
    const cacheKey = generateCacheKey(message, mode, sessionId);
    if (!isGreeting && responseCache.has(cacheKey)) {
      const cachedResponse = responseCache.get(cacheKey);
      return res.json(cachedResponse);
    }

    let matchedMode = mode;
    let matchedModeData = null;
    let isQuiz = false;
    let quizAnswer = null;

    // Check quiz database first for common quiz questions
    const lowerMessage = message.toLowerCase();
    for (const quiz of quizDatabase) {
      const keywordMatches = quiz.keywords.filter(keyword => 
        lowerMessage.includes(keyword.toLowerCase())
      ).length;
      
      if (keywordMatches >= 2) {
        isQuiz = true;
        quizAnswer = quiz.answer;
        break;
      }
    }

    // If mode is provided, use it directly
    if (mode) {
      matchedModeData = modeConfigurations.find(m => m.id === mode);
    } else if (!isGreeting) {
      // Auto-detect mode based on keywords using NLP scoring (skip if greeting)
      let bestMatch = null;
      let maxScore = 0;

      for (const modeConfig of modeConfigurations) {
        const score = calculateKeywordScore(message, modeConfig.keywords);

        if (score > maxScore && score > 0.15) {
          maxScore = score;
          bestMatch = modeConfig;
        }
      }

      if (bestMatch) {
        matchedMode = bestMatch.id;
        matchedModeData = bestMatch;
      }
    }

    // Generate response based on quiz, mode, or common
    let response = "";
    if (isQuiz && quizAnswer) {
      response = formatResponse(quizAnswer);
    } else if (matchedMode) {
      // Use NLP-based knowledge base for the mode
      const bestMatch = findBestMatch(message, matchedMode);
      
      // Use conversation context for better follow-up responses
      const context = sessionId ? getConversationContext(sessionId) : [];
      const lastMode = context.length > 0 ? context[context.length - 1].mode : null;
      
      // If continuing in same mode, add transition from knowledgeBase
      if (lastMode === matchedMode && context.length > 0) {
        const transition = knowledgeBase.Common.transitions[Math.floor(Math.random() * knowledgeBase.Common.transitions.length)];
        const baseResponse = generateNLPResponse(message, matchedMode, bestMatch, sessionId);
        response = formatResponse(`${transition}\n\n${baseResponse}`);
      } else {
        response = generateNLPResponse(message, matchedMode, bestMatch, sessionId);
      }
    } else {
      // No mode selected or detected - use common response
      response = generateCommonResponse(message, sessionId);
    }

    // Store conversation context if sessionId provided
    if (sessionId) {
      storeConversationContext(sessionId, message, matchedMode, response);
    }

    const responseData = {
      success: true,
      message: response,
      detectedMode: matchedMode,
      modeData: matchedModeData,
      isQuiz: isQuiz,
      availableModes: modeConfigurations
    };

    // Cache the response for future requests (limit cache size)
    if (responseCache.size < 1000) {
      responseCache.set(cacheKey, responseData);
    }

    res.json(responseData);
  } catch (error) {
    console.error('Datafeed error:', error);
    res.status(500).json({ error: 'Server error during datafeed processing' });
  }
});

// Get available modes endpoint
app.get('/api/modes', (req, res) => {
  res.json({
    modes: modeConfigurations
  });
});

// ======================
// GET ALL SAVED CHATS
// ======================
app.get('/api/saved-chats', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      `SELECT * FROM saved_chats
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    const chats = result.rows.map(chat => ({
      id: chat.id,
      title: chat.title,
      date: chat.date,
      preview: chat.preview,
      mode: chat.mode,
      messageCount: chat.message_count,
      messages: chat.messages,
      sessionId: chat.session_id,
      uploadedFiles: chat.uploaded_files,
      createdAt: chat.created_at
    }));

    res.json({
      success: true,
      chats
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: 'Failed to load chats'
    });
  }
});

// ======================
// AUTO-SAVE CHAT (Upsert - updates if exists, inserts if new)
// ======================
app.post('/api/saved-chats/auto-save', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const {
      title,
      date,
      preview,
      mode,
      messages,
      sessionId,
      uploadedFiles
    } = req.body;

    const messageCount = messages.length;

    // Check if chat with this session_id already exists for this user
    const existingChat = await pool.query(
      `SELECT id FROM saved_chats
       WHERE user_id = $1 AND session_id = $2`,
      [userId, sessionId]
    );

    let result;

    if (existingChat.rows.length > 0) {
      // Update existing chat
      result = await pool.query(
        `UPDATE saved_chats
         SET title = $1,
             date = $2,
             preview = $3,
             mode = $4,
             message_count = $5,
             messages = $6,
             uploaded_files = $7,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $8 AND user_id = $9
         RETURNING *`,
        [
          title,
          date,
          preview,
          mode,
          messageCount,
          JSON.stringify(messages),
          JSON.stringify(uploadedFiles || []),
          existingChat.rows[0].id,
          userId
        ]
      );
    } else {
      // Insert new chat
      result = await pool.query(
        `INSERT INTO saved_chats
        (
          user_id,
          title,
          date,
          preview,
          mode,
          message_count,
          messages,
          session_id,
          uploaded_files
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING *`,
        [
          userId,
          title,
          date,
          preview,
          mode,
          messageCount,
          JSON.stringify(messages),
          sessionId,
          JSON.stringify(uploadedFiles || [])
        ]
      );
    }

    res.json({
      success: true,
      chat: result.rows[0]
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: 'Failed to auto-save chat'
    });
  }
});

// ======================
// SAVE CHAT (Manual save - always creates new entry)
// ======================
app.post('/api/saved-chats', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    const {
      title,
      date,
      preview,
      mode,
      messages,
      sessionId,
      uploadedFiles
    } = req.body;

    const messageCount = messages.length;

    const chatDate = new Date().toLocaleDateString();

    const result = await pool.query(
      `INSERT INTO saved_chats
      (
        user_id,
        title,
        date,
        preview,
        mode,
        message_count,
        messages,
        session_id,
        uploaded_files
      )
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *`,
      [
        userId,
        title,
        date,
        preview,
        mode,
        messageCount,
        JSON.stringify(messages),
        sessionId,
        JSON.stringify(uploadedFiles || [])
      ]
    );

    res.json({
      success: true,
      chat: result.rows[0]
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: 'Failed to save chat'
    });
  }
});


// ======================
// DELETE CHAT
// ======================
app.delete('/api/saved-chats/:id', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const chatId = req.params.id;

    const result = await pool.query(
      `DELETE FROM saved_chats
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [chatId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Chat not found'
      });
    }

    res.json({
      success: true,
      message: 'Chat deleted successfully'
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: 'Failed to delete chat'
    });
  }
});

// ======================
// GET SINGLE CHAT
// ======================
app.get('/api/saved-chats/:id', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const chatId = req.params.id;

    const result = await pool.query(
      `SELECT * FROM saved_chats
       WHERE id = $1 AND user_id = $2`,
      [chatId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Chat not found'
      });
    }

    const chat = result.rows[0];

    res.json({
      success: true,
      chat: {
        id: chat.id,
        title: chat.title,
        date: chat.date,
        preview: chat.preview,
        mode: chat.mode,
        messageCount: chat.message_count,
        messages: chat.messages,
        sessionId: chat.session_id,
        uploadedFiles: chat.uploaded_files,
      }
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: 'Failed to get chat'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

