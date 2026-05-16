# Omniverse Backend API - Manual Test Plan & Test Cases

## Overview
This document provides comprehensive manual test cases and test functions for the Omniverse Chat Application Backend API.

## Prerequisites
- Backend server running on configured port (default: 5432)
- PostgreSQL database running and accessible
- Postman or similar API testing tool
- Valid JWT tokens for authenticated endpoints

## Test Environment Setup

### 1. Start the Backend Server
```bash
cd Backend
npm install
npm start
```
**Expected Result:** Server starts successfully on configured port

### 2. Verify Database Connection
**Check:** Server console shows "Database connected successfully"
**Expected Result:** Database connection message displayed with timestamp

---

## Test Cases

## Module 1: Authentication

### Test Case 1.1: User Registration - Success
**Endpoint:** `POST /api/auth/register`

**Pre-conditions:**
- Database is accessible
- User email does not already exist

**Test Steps:**
1. Open Postman or API testing tool
2. Set method to POST
3. Set URL to `http://localhost:5432/api/auth/register`
4. Set Content-Type header to `application/json`
5. Send request with valid user data:
```json
{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john.doe@example.com",
  "password": "SecurePass123!"
}
```

**Expected Results:**
- Status Code: 201 Created
- Response body contains:
  - `message`: "User registered successfully"
  - `token`: JWT token string
  - `user` object with:
    - `id`: User ID number
    - `email`: User email
    - `name`: Full name (firstname + lastname)

**Test Data:**
- Valid email format
- Password minimum 8 characters
- First name and last name non-empty

---

### Test Case 1.2: User Registration - Duplicate Email
**Endpoint:** `POST /api/auth/register`

**Pre-conditions:**
- User with email already exists in database

**Test Steps:**
1. Send registration request with existing email:
```json
{
  "firstname": "Jane",
  "lastname": "Smith",
  "email": "john.doe@example.com",
  "password": "AnotherPass123!"
}
```

**Expected Results:**
- Status Code: 400 Bad Request
- Response body contains:
  - `error`: "User already exists"

---

### Test Case 1.3: User Registration - Missing Fields
**Endpoint:** `POST /api/auth/register`

**Test Steps:**
1. Send registration request with missing fields:
```json
{
  "firstname": "John",
  "email": "test@example.com"
}
```

**Expected Results:**
- Status Code: 400 Bad Request or 500 Internal Server Error
- Response contains error message about missing fields

---

### Test Case 1.4: User Login - Success
**Endpoint:** `POST /api/auth/login`

**Pre-conditions:**
- User account exists in database

**Test Steps:**
1. Set method to POST
2. Set URL to `http://localhost:5432/api/auth/login`
3. Send request with valid credentials:
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePass123!"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `message`: "Login successful"
  - `token`: JWT token string
  - `user` object with:
    - `id`: User ID
    - `email`: User email
    - `name`: Full name

---

### Test Case 1.5: User Login - Invalid Credentials
**Endpoint:** `POST /api/auth/login`

**Test Steps:**
1. Send login request with wrong password:
```json
{
  "email": "john.doe@example.com",
  "password": "WrongPassword123!"
}
```

**Expected Results:**
- Status Code: 401 Unauthorized
- Response body contains:
  - `error`: "Invalid credentials"

---

### Test Case 1.6: User Login - Non-existent User
**Endpoint:** `POST /api/auth/login`

**Test Steps:**
1. Send login request with non-existent email:
```json
{
  "email": "nonexistent@example.com",
  "password": "SomePass123!"
}
```

**Expected Results:**
- Status Code: 401 Unauthorized
- Response body contains:
  - `error`: "Invalid credentials"

---

### Test Case 1.7: Get User Profile - Success
**Endpoint:** `GET /api/user/profile`

**Pre-conditions:**
- User is logged in and has valid JWT token

**Test Steps:**
1. Set method to GET
2. Set URL to `http://localhost:5432/api/user/profile`
3. Add Authorization header: `Bearer <your_jwt_token>`
4. Send request

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `user` object with:
    - `id`: User ID
    - `email`: User email
    - `firstname`: First name
    - `lastname`: Last name
    - `name`: Full name
    - `createdAt`: Account creation timestamp
    - `updatedAt`: Last update timestamp

---

### Test Case 1.8: Get User Profile - No Token
**Endpoint:** `GET /api/user/profile`

**Test Steps:**
1. Send GET request without Authorization header
2. Send GET request with invalid token

**Expected Results:**
- Status Code: 401 Unauthorized (no token)
- Status Code: 403 Forbidden (invalid token)
- Response body contains:
  - `error`: "Access token required" or "Invalid token"

---

### Test Case 1.9: Update User Profile - Success
**Endpoint:** `PUT /api/user/profile`

**Pre-conditions:**
- User is logged in with valid JWT token

**Test Steps:**
1. Set method to PUT
2. Set URL to `http://localhost:5432/api/user/profile`
3. Add Authorization header: `Bearer <your_jwt_token>`
4. Send request with updated data:
```json
{
  "firstname": "John Updated",
  "lastname": "Doe Updated",
  "email": "john.updated@example.com"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `message`: "Profile updated successfully"
  - `user` object with updated values
  - `updatedAt` timestamp updated

---

### Test Case 1.10: Update User Profile - Missing Fields
**Endpoint:** `PUT /api/user/profile`

**Test Steps:**
1. Send PUT request with incomplete data:
```json
{
  "firstname": "John"
}
```

**Expected Results:**
- Status Code: 500 Internal Server Error or 400 Bad Request
- Response contains error message

---

## Module 2: Chat & Datafeed

### Test Case 2.1: Get Available Modes
**Endpoint:** `GET /api/modes`

**Test Steps:**
1. Set method to GET
2. Set URL to `http://localhost:5432/api/modes`
3. Send request

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `modes` array with 9 modes:
    - Explore (🔍)
    - Documentation (📚)
    - Plans (📋)
    - Writer (✍️)
    - Storyteller (📖)
    - Lyricist (🎵)
    - Detective (🔍)
    - Game Master (🎮)
    - World Builder (🌍)
  - Each mode has: id, icon, text, description, keywords

---

### Test Case 2.2: Send Message - No Mode (Auto-detect)
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Set method to POST
2. Set URL to `http://localhost:5432/api/datafeed`
3. Send request with message only:
```json
{
  "message": "What is artificial intelligence?",
  "sessionId": "test-session-001"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `message`: Response text (HTML formatted)
  - `detectedMode`: Mode ID (auto-detected)
  - `modeData`: Mode configuration object
  - `isQuiz`: false (or true if matches quiz database)
  - `availableModes`: Array of all modes

---

### Test Case 2.3: Send Message - With Specific Mode
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send request with mode specified:
```json
{
  "message": "Tell me about space exploration",
  "mode": "Explore",
  "sessionId": "test-session-002"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `message`: Mode-specific response
  - `detectedMode`: "Explore"
  - `modeData`: Explore mode configuration
  - `isQuiz`: false

---

### Test Case 2.4: Send Message - Greeting Detection
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send greeting message:
```json
{
  "message": "Hello",
  "sessionId": "test-session-003"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response contains dynamic greeting
- Greeting changes based on greeting count for session
- First greeting: Standard greeting
- Second greeting: Follow-up greeting
- Third+ greeting: More casual/playful

---

### Test Case 2.5: Send Message - Quiz Question
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send quiz question:
```json
{
  "message": "What is the capital of France?",
  "sessionId": "test-session-004"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `message`: "The capital of France is Paris."
  - `isQuiz`: true

---

### Test Case 2.6: Send Message - Missing Message Field
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send request without message:
```json
{
  "mode": "Explore",
  "sessionId": "test-session-005"
}
```

**Expected Results:**
- Status Code: 400 Bad Request
- Response body contains:
  - `error`: "Message is required"

---

### Test Case 2.7: Send Message - Writer Mode
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send writing request:
```json
{
  "message": "Help me write an essay about climate change",
  "mode": "Writer",
  "sessionId": "test-session-006"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response contains writing assistance
- Includes templates and tips
- Mode detected as "Writer"

---

### Test Case 2.8: Send Message - Storyteller Mode
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send storytelling request:
```json
{
  "message": "Create a fantasy story about dragons",
  "mode": "Storyteller",
  "sessionId": "test-session-007"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response contains storytelling elements
- Includes character, plot, setting suggestions
- Mode detected as "Storyteller"

---

### Test Case 2.9: Send Message - Game Master Mode
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send RPG request:
```json
{
  "message": "Create a dungeon adventure for level 5 players",
  "mode": "Game Master",
  "sessionId": "test-session-008"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response contains RPG adventure elements
- Includes NPCs, encounters, rewards
- Mode detected as "Game Master"

---

### Test Case 2.10: Send Message - Context Continuation
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send first message in Explore mode
2. Send follow-up message in same mode with same sessionId
```json
{
  "message": "Tell me more about that",
  "mode": "Explore",
  "sessionId": "test-session-009"
}
```

**Expected Results:**
- Status Code: 200 OK
- Response includes transition phrase
- Context maintained from previous messages
- Follow-up suggestions included

---

## Module 3: Saved Chats

### Test Case 3.1: Save Chat - Success
**Endpoint:** `POST /api/saved-chats`

**Pre-conditions:**
- User is logged in with valid JWT token

**Test Steps:**
1. Set method to POST
2. Set URL to `http://localhost:5432/api/saved-chats`
3. Add Authorization header: `Bearer <your_jwt_token>`
4. Send request:
```json
{
  "title": "My First Chat",
  "date": "2025-01-16",
  "preview": "Discussion about AI...",
  "mode": "Explore",
  "messageCount": 5,
  "messages": [
    {
      "role": "user",
      "content": "Hello"
    },
    {
      "role": "assistant",
      "content": "Hi there!"
    }
  ],
  "sessionId": "chat-session-001",
  "uploadedFiles": []
}
```

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `chat` object with:
    - `id`: Chat ID
    - All fields from request
    - `created_at`: Timestamp

---

### Test Case 3.2: Get All Saved Chats
**Endpoint:** `GET /api/saved-chats`

**Pre-conditions:**
- User is logged in with valid JWT token
- User has saved chats

**Test Steps:**
1. Set method to GET
2. Set URL to `http://localhost:5432/api/saved-chats`
3. Add Authorization header: `Bearer <your_jwt_token>`
4. Send request

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `chats` array with all user's saved chats
  - Chats ordered by created_at DESC
  - Each chat includes all fields

---

### Test Case 3.3: Get Specific Saved Chat
**Endpoint:** `GET /api/saved-chats/:id`

**Pre-conditions:**
- User is logged in with valid JWT token
- Chat ID exists and belongs to user

**Test Steps:**
1. Set method to GET
2. Set URL to `http://localhost:5432/api/saved-chats/1`
3. Add Authorization header: `Bearer <your_jwt_token>`
4. Send request

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `chat` object with all details
  - Messages array parsed from JSON

---

### Test Case 3.4: Get Specific Chat - Not Found
**Endpoint:** `GET /api/saved-chats/:id`

**Test Steps:**
1. Send GET request with non-existent chat ID:
```
http://localhost:5432/api/saved-chats/99999
```

**Expected Results:**
- Status Code: 404 Not Found
- Response body contains:
  - `error`: "Chat not found"

---

### Test Case 3.5: Auto-save Chat - New Chat
**Endpoint:** `POST /api/saved-chats/auto-save`

**Pre-conditions:**
- User is logged in with valid JWT token
- Session ID does not exist

**Test Steps:**
1. Set method to POST
2. Set URL to `http://localhost:5432/api/saved-chats/auto-save`
3. Add Authorization header: `Bearer <your_jwt_token>`
4. Send request with new sessionId:
```json
{
  "title": "Auto-saved Chat",
  "date": "2025-01-16",
  "preview": "Auto-save test",
  "mode": "Explore",
  "messageCount": 3,
  "messages": [{"role": "user", "content": "Test"}],
  "sessionId": "new-session-001",
  "uploadedFiles": []
}
```

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `chat` object with new chat data
  - `isNew`: true

---

### Test Case 3.6: Auto-save Chat - Update Existing
**Endpoint:** `POST /api/saved-chats/auto-save`

**Pre-conditions:**
- User is logged in with valid JWT token
- Session ID already exists

**Test Steps:**
1. Send auto-save request with existing sessionId
2. Update messageCount and messages

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `chat` object with updated data
  - `isNew`: false
  - `updated_at` timestamp updated

---

### Test Case 3.7: Delete Saved Chat
**Endpoint:** `DELETE /api/saved-chats/:id`

**Pre-conditions:**
- User is logged in with valid JWT token
- Chat ID exists and belongs to user

**Test Steps:**
1. Set method to DELETE
2. Set URL to `http://localhost:5432/api/saved-chats/1`
3. Add Authorization header: `Bearer <your_jwt_token>`
4. Send request

**Expected Results:**
- Status Code: 200 OK
- Response body contains:
  - `success`: true
  - `message`: "Chat deleted successfully"

---

### Test Case 3.8: Delete Chat - Not Found
**Endpoint:** `DELETE /api/saved-chats/:id`

**Test Steps:**
1. Send DELETE request with non-existent chat ID:
```
http://localhost:5432/api/saved-chats/99999
```

**Expected Results:**
- Status Code: 404 Not Found
- Response body contains:
  - `error`: "Chat not found"

---

### Test Case 3.9: Get Saved Chats - No Token
**Endpoint:** `GET /api/saved-chats`

**Test Steps:**
1. Send GET request without Authorization header

**Expected Results:**
- Status Code: 401 Unauthorized
- Response body contains:
  - `error`: "Access token required"

---

### Test Case 3.10: Save Chat - Missing Required Fields
**Endpoint:** `POST /api/saved-chats`

**Test Steps:**
1. Send POST request with missing fields:
```json
{
  "title": "Test Chat"
}
```

**Expected Results:**
- Status Code: 500 Internal Server Error
- Response contains error message about missing fields

---

## Module 4: Response Caching

### Test Case 4.1: Response Cache Hit
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send identical message twice with same mode and sessionId
2. Note response time for first request
3. Note response time for second request

**Expected Results:**
- Both requests return 200 OK
- Second request is faster (cache hit)
- Responses are identical
- Cache key based on: mode:message:greetingCount

---

### Test Case 4.2: Response Cache - Greeting Bypass
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send greeting message: "Hello"
2. Send same greeting message again

**Expected Results:**
- Both requests bypass cache (greetings are dynamic)
- Responses may differ (greeting count changes)
- Cache not used for greeting detection

---

## Module 5: Conversation Context

### Test Case 5.1: Context Storage
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send multiple messages with same sessionId
2. Send follow-up question referencing previous context

**Expected Results:**
- System maintains conversation context
- Context includes last 10 messages
- Follow-up responses reference previous messages
- Transition phrases used for same-mode continuation

---

### Test Case 5.2: Context Clearing
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send messages with sessionId "test-001"
2. Send messages with different sessionId "test-002"

**Expected Results:**
- Each sessionId maintains separate context
- Context does not leak between sessions
- Context limited to 10 messages per session

---

## Module 6: NLP Processing

### Test Case 6.1: Mode Auto-detection - Explore
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send message without mode:
```json
{
  "message": "Tell me about quantum computing",
  "sessionId": "nlp-test-001"
}
```

**Expected Results:**
- Status Code: 200 OK
- `detectedMode`: "Explore"
- Response contains exploration content
- Mode auto-detected based on keywords

---

### Test Case 6.2: Mode Auto-detection - Writer
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send message:
```json
{
  "message": "Help me write a blog post",
  "sessionId": "nlp-test-002"
}
```

**Expected Results:**
- Status Code: 200 OK
- `detectedMode`: "Writer"
- Response contains writing assistance

---

### Test Case 6.3: Mode Auto-detection - Storyteller
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send message:
```json
{
  "message": "Tell me a story about space",
  "sessionId": "nlp-test-003"
}
```

**Expected Results:**
- Status Code: 200 OK
- `detectedMode`: "Storyteller"
- Response contains narrative elements

---

### Test Case 6.4: Keyword Scoring
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send message with multiple keywords:
```json
{
  "message": "I want to write and create a story",
  "sessionId": "nlp-test-004"
}
```

**Expected Results:**
- System calculates keyword scores
- Best matching mode selected
- Score threshold: > 0.15 for auto-detection

---

## Module 7: Response Formatting

### Test Case 7.1: Markdown - Bold Text
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send message that triggers bold text response

**Expected Results:**
- Response contains `<strong>` tags
- `**text**` converted to `<strong>text</strong>`

---

### Test Case 7.2: Markdown - Bullet Points
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send message that triggers list response

**Expected Results:**
- Response contains `<ul>` and `<li>` tags
- Bullet points properly formatted
- Lists wrapped correctly

---

### Test Case 7.3: Markdown - Headers
**Endpoint:** `POST /api/datafeed`

**Test Steps:**
1. Send message that triggers header response

**Expected Results:**
- Response contains `<h1>`, `<h2>`, `<h3>` tags
- Headers properly formatted
- Hierarchy maintained

---

## Module 8: Error Handling

### Test Case 8.1: Invalid JSON
**Endpoint:** `POST /api/auth/register`

**Test Steps:**
1. Send request with malformed JSON

**Expected Results:**
- Status Code: 400 Bad Request
- Response contains error message

---

### Test Case 8.2: Database Connection Failure
**Pre-conditions:**
- Stop PostgreSQL database

**Test Steps:**
1. Attempt any database-dependent endpoint

**Expected Results:**
- Status Code: 500 Internal Server Error
- Error logged to console
- Appropriate error message returned

---

### Test Case 8.3: Malformed JWT Token
**Endpoint:** `GET /api/user/profile`

**Test Steps:**
1. Send request with invalid JWT token:
```
Authorization: Bearer invalid.token.here
```

**Expected Results:**
- Status Code: 403 Forbidden
- Response body contains:
  - `error`: "Invalid token"

---

## Test Data Reference

### Valid User Credentials
```
Email: john.doe@example.com
Password: SecurePass123!
```

### Valid JWT Token Format
```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Session ID Format
```
test-session-001
chat-session-123
user-session-abc
```

### Available Modes
- Explore
- Documentation
- Plans
- Writer
- Storyteller
- Lyricist
- Detective
- Game Master
- World Builder

---

## Test Execution Checklist

- [ ] Server starts successfully
- [ ] Database connection established
- [ ] All authentication endpoints tested
- [ ] All chat/datafeed endpoints tested
- [ ] All saved chat endpoints tested
- [ ] Response caching verified
- [ ] Context management verified
- [ ] NLP auto-detection tested
- [ ] Response formatting verified
- [ ] Error handling tested
- [ ] Edge cases covered
- [ ] Security tested (unauthorized access)

---

## Test Results Template

| Test Case ID | Test Case Name | Status | Pass/Fail | Notes |
|--------------|----------------|--------|-----------|-------|
| 1.1 | User Registration - Success | ✅ | Pass | - |
| 1.2 | User Registration - Duplicate Email | ✅ | Pass | - |
| ... | ... | ... | ... | ... |

---

## Known Issues & Limitations

1. **Cache Size Limit:** Response cache limited to 1000 entries
2. **Context Limit:** Conversation context limited to 10 messages per session
3. **JWT Expiry:** Tokens expire after 24 hours
4. **Greeting Variations:** Limited to 6+ greeting variations before repeating

---

## Conclusion

This test plan covers all major API endpoints and functionality. Execute test cases systematically and document results. Report any failures with detailed error messages and reproduction steps.

For automated testing, consider using tools like:
- Jest for unit tests
- Supertest for API integration tests
- Postman Collections for manual regression testing
