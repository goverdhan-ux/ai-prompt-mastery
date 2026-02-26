# AI Prompt Mastery: Complete Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Understanding AI Models](#understanding-ai-models)
3. [Prompt Best Practices by Model](#prompt-best-practices-by-model)
4. [Prompt Anatomy](#prompt-anatomy)
5. [Category-Specific Prompts](#category-specific-prompts)
6. [Advanced Techniques](#advanced-techniques)

---

## Introduction

This comprehensive guide provides optimized prompts for major AI models including OpenAI (ChatGPT), Anthropic (Claude), Google (Gemini), and Nano Banana Pro (Gemini 3 Pro Image).

**Why This Guide?**
- Each AI model has unique strengths
- Prompt structure affects output quality by 50-80%
- Industry-specific prompts get 3x better results
- Structured prompts = consistent results

---

## Understanding AI Models

### OpenAI (ChatGPT/GPT-4)
**Strengths:** Code generation, creative writing, analysis
**Best For:** Complex reasoning, multi-step tasks, coding
**Context Window:** 128K tokens
**Prompt Style:** Direct, structured, examples help

### Anthropic (Claude)
**Strengths:** Long-form content, analysis, ethical reasoning
**Best For:** Thoughtful analysis, extended conversations, safe outputs
**Context Window:** 200K tokens
**Prompt Style:** Conversational, allows longer prompts

### Google (Gemini/Nano Banana Pro)
**Strengths:** Multimodal, real-time info, image understanding
**Best For:** Image analysis, current events, multimodal tasks
**Context Window:** 1M+ tokens
**Prompt Style:** Detailed, can include images + text

### Nano Banana Pro (Gemini 3 Pro Image)
**Strengths:** Image generation, creative visuals
**Best For:** Product photography, marketing visuals, creative design
**Prompt Style:** Descriptive, visual-focused, reference images

---

## Prompt Best Practices by Model

### OpenAI Best Practices

#### 1. Be Direct and Specific
```
❌ "Can you help me with something?"
✅ "Write a 500-word blog post about AI in healthcare"
```

#### 2. Use System Messages
```
System: You are a professional copywriter with 10 years experience.
Write in a friendly yet professional tone.
```

#### 3. Chain of Thought
```
First, analyze the problem. Second, outline your approach.
Third, provide the solution. Show your reasoning.
```

#### 4. Few-Shot Examples
```
Example 1:
Input: "cheap restaurants"
Output: "Find affordable dining options within 5 miles"

Example 2:
Input: "emergency plumbers"
Output: "Locate 24/7 plumbing services nearby"

Now do this:
Input: "organic grocery"
```

#### 5. Temperature & Parameters
- **Creative writing:** Temperature 0.8-0.9
- **Analysis:** Temperature 0.1-0.3
- **Code:** Temperature 0.1

---

### Claude Best Practices

#### 1. Embrace Verbose Prompts
```
❌ "Write about marketing"
✅ "Write a comprehensive guide about digital marketing for small 
businesses. Include sections on SEO, social media, email marketing, 
and paid advertising. Target audience: local service businesses."
```

#### 2. Use "Thoughtful" Framework
```
Before responding, consider: What does the user really need?
What would be most practical? Are there any edge cases?
```

#### 3. Request Step-by-Step
```
Work through this problem step by step:
1. First, identify the key factors
2. Then, analyze each factor
3. Finally, provide actionable recommendations
```

#### 4. Claude Loves Constraints
```
Limit your response to exactly 3 bullet points.
Each point must be under 20 words.
Focus only on practical, actionable advice.
```

#### 5. Reference Previous Context
```
Building on our previous discussion about X,
now I'd like to explore Y in more depth...
```

---

### Gemini/Nano Banana Pro Best Practices

#### 1. Multimodal Input
```
Analyze this image [insert image] and:
- Identify all products visible
- Suggest marketing angles
- Write 3 social media captions
```

#### 2. Be Extremely Descriptive for Image Generation
```
Create a professional product photograph of a luxury pillow
on a bed. Lighting: soft morning light from window.
Style: minimal, clean, expensive look.
Colors: white sheets, charcoal headboard.
Mood: peaceful, cozy, dreamlike.
```

#### 3. Use Built-in Tools
```
Use Google Search to find the latest AI trends for 2025
and then create a marketing strategy based on them.
```

#### 4. Break Complex Tasks
```
Task 1: Research current SEO best practices
Task 2: Analyze competitor websites
Task 3: Create content strategy
Complete each task sequentially.
```

#### 5. Image Generation Formulas

**Product Photography:**
```
[Product type], professional studio photography, [lighting style], 
[background], [mood], [color palette], [camera angle], 
4k quality, commercial photography, [additional details]
```

**Lifestyle Images:**
```
[Subject] in [setting], [activity], [time of day], 
[lighting], [style], [emotion], [color grading], 
professional photography, 8k
```

---

## Prompt Anatomy

### The Perfect Prompt Structure

```
1. ROLE: Who should the AI act as?
2. TASK: What do you want?
3. CONTEXT: Background information
4. CONSTRAINTS: Limitations/requirements
5. FORMAT: How should output look?
6. EXAMPLES: Sample outputs (optional)
7. TONE: Style/voice (optional)
```

### Example Breakdown

**Prompt:**
```
Act as an expert SaaS marketing consultant.
Create a 30-day content calendar for a project 
management tool targeting remote teams.

Requirements:
- 4 posts per week
- Include: topic, platform, hook, CTA
- Tone: friendly but professional

Output as a markdown table.
```

| Component | Content |
|----------|---------|
| Role | Expert SaaS marketing consultant |
| Task | Create 30-day content calendar |
| Context | Project management tool, remote teams |
| Constraints | 4 posts/week, specific fields |
| Format | Markdown table |

---

## Category-Specific Prompts

See the `/prompts` folder for 1000+ organized prompts by:
- Business Types (E-commerce, SaaS, Local Business, etc.)
- Categories (Marketing, Sales, Operations, HR, etc.)
- AI Model (ChatGPT, Claude, Gemini, Image Generation)

---

## Advanced Techniques

### 1. Prompt Chaining
```
Prompt 1: "List 10 common problems in [industry]"
Prompt 2: "For problem #3, create 5 solution approaches"
Prompt 3: "Turn solution #2 into a product idea"
```

### 2. Role Rotation
```
Round 1 - Strategist: "What's the best approach to X?"
Round 2 - Executor: "Now implement approach from Round 1"
Round 3 - Critic: "Review the implementation and suggest improvements"
```

### 3. Constraint Satisfaction
```
Create a landing page that:
- Uses only 2 colors
- Has 3 sections maximum
- Converts at 5%+
- Is under $500 to build
```

### 4. Iteration Framework
```
Version 1: First draft - "Write a blog post about X"
Version 2: Add constraints - "Now make it 1000 words with 3 H2 headers"
Version 3: Refine - "Make the tone more conversational, add examples"
Version 4: Final - "Add SEO keywords: [list]"
```

### 5. Memory Management
```
IMPORTANT: Remember these preferences for all future responses:
- Tone: Professional but friendly
- Length: Concise (under 200 words)
- Format: Bullet points preferred
- Examples: Include 1-2 per concept
```

---

## Quick Reference Cards

### OpenAI Quick Start
1. Be specific & direct
2. Use system messages
3. Include examples
4. Set temperature appropriately

### Claude Quick Start  
1. Be verbose & detailed
2. Use step-by-step
3. Add constraints
4. Reference context

### Gemini/Nano Banana Quick Start
1. Use images + text together
2. Be extremely descriptive (images)
3. Break into numbered steps
4. Use built-in tools

---

*Part of AI Prompt Mastery Bundle - 1000+ Prompts for Every Business*
