/**
 * MLForge AI & Generative AI — 24-Module Metadata & Extensible Model Catalog
 * Includes every syllabus topic across Modules 1–24 and cross-links to existing MLForge lessons.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.modules = [
  {
    moduleNumber: 1,
    stage: 'Foundations',
    level: 'Beginner',
    title: 'Introduction to Artificial Intelligence',
    summary: 'Core AI concepts, history, rule-based and expert systems, classical search (BFS, DFS, A*, Minimax, Alpha-Beta Pruning), real-world apps, and AI limits.',
    topics: [
      'What is Artificial Intelligence?', 'History and evolution of AI', 'How AI works',
      'AI vs Machine Learning vs Deep Learning', 'Generative AI vs Traditional AI',
      'Narrow AI vs General AI vs Super AI', 'Rule-Based Systems', 'Expert Systems',
      'Knowledge-Based Systems', 'Search Algorithms in AI', 'State Space Search',
      'Breadth-First Search (BFS)', 'Depth-First Search (DFS)', 'Heuristic Search',
      'A* Search Algorithm', 'Minimax Algorithm', 'Alpha-Beta Pruning',
      'Real-world applications of AI', 'Limitations and challenges of AI'
    ],
    prerequisites: [
      { label: 'ML Foundations', href: '#ml/topic/ml-intro-ai-ml-dl-ds' },
      { label: 'DSA Graphs (BFS/DFS)', href: '#dsa/dashboard' }
    ]
  },
  {
    moduleNumber: 2,
    stage: 'Foundations',
    level: 'Beginner',
    title: 'Mathematics and Probability for AI',
    summary: 'Linear algebra, matrices, eigenvalues, probability, Bayes theorem, distributions, statistics, hypothesis testing, entropy, cross-entropy, and KL divergence.',
    topics: [
      'Linear Algebra Basics', 'Vectors and Matrices', 'Matrix Operations', 'Dot Product',
      'Matrix Multiplication', 'Vector Spaces', 'Eigenvalues and Eigenvectors',
      'Probability Fundamentals', 'Conditional Probability', "Bayes' Theorem",
      'Random Variables', 'Probability Distributions', 'Normal Distribution',
      'Bernoulli Distribution', 'Binomial Distribution', 'Mean, Median, Mode and Variance',
      'Statistics Fundamentals', 'Hypothesis Testing', 'Information Theory',
      'Entropy', 'Cross Entropy', 'KL Divergence'
    ],
    prerequisites: [
      { label: 'ML Linear Algebra', href: '#ml/topic/ml-math-linear-algebra' },
      { label: 'ML Probability', href: '#ml/topic/ml-math-probability' },
      { label: 'ML Statistics', href: '#ml/topic/ml-math-statistics' }
    ]
  },
  {
    moduleNumber: 3,
    stage: 'Foundations',
    level: 'Beginner',
    title: 'Python for AI Development',
    summary: 'Practical Python skills for AI apps: OOP, JSON, HTTP APIs, async/await, virtual environments, NumPy, Pandas, Matplotlib, regex, typing, and env vars.',
    topics: [
      'Python refresher for AI development', 'Functions and Modules', 'Object-Oriented Programming',
      'Exception Handling', 'File Handling', 'Working with JSON', 'Working with APIs',
      'HTTP Requests', 'Asynchronous Python', 'Virtual Environments', 'NumPy', 'Pandas',
      'Matplotlib', 'Data Processing', 'Working with Text Data', 'Regular Expressions',
      'Python typing and type hints', 'Environment Variables', 'Working with AI-related Python libraries'
    ],
    prerequisites: [
      { label: 'ML Python Functions & OOP', href: '#ml/topic/ml-py-functions-oop' },
      { label: 'NumPy Essentials', href: '#ml/topic/ml-lib-numpy' },
      { label: 'Pandas Essentials', href: '#ml/topic/ml-lib-pandas' }
    ]
  },
  {
    moduleNumber: 4,
    stage: 'Foundations',
    level: 'Beginner',
    title: 'Natural Language Processing (NLP)',
    summary: 'From classic text cleaning, tokenization, stemming, lemmatization, POS/NER, TF-IDF, and Word2Vec/GloVe/FastText to modern NLP tasks and limits.',
    topics: [
      'What is NLP?', 'How NLP Works', 'Text Processing Pipeline', 'Text Cleaning and Normalization',
      'Tokenization', 'Sentence Tokenization', 'Word Tokenization', 'Stop Words Removal',
      'Stemming', 'Lemmatization', 'Part-of-Speech Tagging', 'Named Entity Recognition (NER)',
      'Chunking', 'Bag of Words', 'N-Grams', 'TF-IDF', 'Word Embeddings',
      'Word2Vec', 'GloVe', 'FastText', 'Semantic Similarity', 'Text Classification',
      'Sentiment Analysis', 'Text Summarization', 'Machine Translation', 'Question Answering',
      'Limitations of Traditional NLP'
    ],
    prerequisites: [
      { label: 'ML Text & Dates Prep', href: '#ml/topic/ml-prep-text-dates' },
      { label: 'ML Text Embeddings Intro', href: '#ml/topic/ml-adv-text-embeddings' }
    ]
  },
  {
    moduleNumber: 5,
    stage: 'Core LLMs & Prompting',
    level: 'Intermediate',
    title: 'Transformer Architecture',
    summary: 'Why Transformers replaced RNNs/LSTMs, Self-Attention, Q/K/V, Scaled Dot-Product & Multi-Head Attention, Positional Encoding, Causal Masking, and full diagrams.',
    topics: [
      'Introduction to Transformers', 'Why Transformers Were Introduced', 'Problems with RNN and LSTM',
      'Sequence-to-Sequence Models', 'Attention Mechanism', 'Self-Attention', 'Query, Key and Value',
      'Scaled Dot-Product Attention', 'Multi-Head Attention', 'Positional Encoding',
      'Encoder Architecture', 'Decoder Architecture', 'Encoder-Decoder Architecture',
      'Feed Forward Networks', 'Residual Connections', 'Layer Normalization',
      'Masked Attention', 'Causal Attention', 'Complete Transformer Architecture',
      'How Transformers Generate Text', 'Understanding Transformer Diagrams'
    ],
    prerequisites: [
      { label: 'ML RNN & LSTM', href: '#ml/topic/ml-dl-rnn-lstm' },
      { label: 'ML Transformers Intro', href: '#ml/topic/ml-dl-transformers' }
    ]
  },
  {
    moduleNumber: 6,
    stage: 'Core LLMs & Prompting',
    level: 'Intermediate',
    title: 'Large Language Models (LLMs)',
    summary: 'How GPT, BERT, and T5 work, tokenization, context windows, pretraining, temperature/top-k/top-p sampling, hallucinations, open vs closed, and quantization.',
    topics: [
      'What are Large Language Models?', 'How LLMs Work', 'Evolution of Language Models',
      'GPT Architecture', 'BERT Architecture', 'T5 Architecture', 'Encoder-only Models',
      'Decoder-only Models', 'Encoder-Decoder Models', 'Tokenization in LLMs',
      'Tokens and Vocabulary', 'Context Window', 'Parameters and Model Size',
      'Pretraining', 'Next Token Prediction', 'Training Data', 'Model Inference',
      'Temperature', 'Top-K Sampling', 'Top-P Sampling', 'Repetition Penalty',
      'Maximum Output Tokens', 'Hallucinations', 'Model Limitations',
      'Open-Source vs Closed-Source Models', 'Hosted vs Local LLMs',
      'Quantization', 'Model Size and Performance Trade-offs'
    ],
    prerequisites: [
      { label: 'Deep Learning Foundations', href: '#ml/topic/ml-dl-nn-perceptron' },
      { label: 'Activation Functions', href: '#ml/topic/ml-dl-activations' }
    ]
  },
  {
    moduleNumber: 7,
    stage: 'Core LLMs & Prompting',
    level: 'Intermediate',
    title: 'Popular LLMs and AI Models',
    summary: 'Capabilities, trade-offs, and selection guide for GPT, Gemini, Claude, Llama, Mistral, DeepSeek, Qwen, Phi, Hugging Face, embedding, reranking, and multimodal models.',
    topics: [
      'OpenAI GPT Models', 'Google Gemini Models', 'Anthropic Claude Models', 'Meta Llama Models',
      'Mistral Models', 'DeepSeek Models', 'Qwen Models', 'Microsoft Phi Models',
      'Hugging Face Models', 'Embedding Models', 'Reranking Models', 'Multimodal Models',
      'Choosing the Right LLM for a Project',
      'Comparing Models Based on Cost, Speed, Quality and Context Length'
    ],
    prerequisites: [
      { label: 'Interactive Model Comparator', href: '#genai/labs/model-compare' }
    ]
  },
  {
    moduleNumber: 8,
    stage: 'Core LLMs & Prompting',
    level: 'Beginner',
    title: 'Prompt Engineering',
    summary: 'System/user/assistant roles, zero/one/few-shot, CoT, templates, JSON mode, chaining, self-consistency, ReAct, Tree of Thoughts, prompt injection, and testing.',
    topics: [
      'What is Prompt Engineering?', 'How LLMs Understand Prompts', 'Basic Prompt Structure',
      'System Prompts', 'User Prompts', 'Assistant Messages', 'Context and Instructions',
      'Zero-Shot Prompting', 'One-Shot Prompting', 'Few-Shot Prompting',
      'Chain-of-Thought Prompting', 'Role-Based Prompting', 'Contextual Prompting',
      'Structured Prompting', 'Output Formatting', 'JSON Mode', 'Prompt Templates',
      'Prompt Variables', 'Delimiters', 'Negative Instructions', 'Multi-Step Prompting',
      'Prompt Chaining', 'Self-Consistency', 'ReAct Prompting', 'Tree of Thoughts',
      'Prompt Optimization', 'Prompt Injection', 'Prompt Security',
      'Prompt Testing and Evaluation', 'Common Prompt Engineering Mistakes'
    ],
    prerequisites: [
      { label: 'Prompt Workbench Lab', href: '#genai/labs/prompt-workbench' }
    ]
  },
  {
    moduleNumber: 9,
    stage: 'Core LLMs & Prompting',
    level: 'Intermediate',
    title: 'Working with LLM APIs',
    summary: 'Modern REST & Python SDKs for OpenAI, Gemini, Claude, and Hugging Face: streaming, structured outputs, tool calling, retries, async calls, cost tracking, and security.',
    topics: [
      'What is an LLM API?', 'API Keys and Authentication', 'REST APIs for LLMs',
      'OpenAI API', 'Gemini API', 'Claude API', 'Hugging Face Inference API',
      'Sending Messages to Models', 'Chat Completions', 'System Instructions',
      'Conversation History', 'Maintaining Context', 'Streaming Responses',
      'Structured Outputs', 'Function Calling', 'Tool Calling', 'JSON Responses',
      'Token Usage', 'Rate Limits', 'API Errors', 'Retry Mechanisms',
      'Async API Calls', 'Cost Calculation', 'API Security', 'Environment Variables',
      'Building an LLM-Powered Application'
    ],
    prerequisites: [
      { label: 'REST APIs & Web Data', href: '#ml/topic/ml-data-apis-web' },
      { label: 'FastAPI Hub', href: '#fastapi/dashboard' }
    ]
  },
  {
    moduleNumber: 10,
    stage: 'RAG & Agents',
    level: 'Intermediate',
    title: 'Embeddings and Vector Databases',
    summary: 'Text/sentence/document embeddings, cosine/Euclidean/dot similarity, chunking, HNSW indexing, hybrid search, and Chroma, FAISS, Pinecone, Weaviate, Qdrant, Milvus & pgvector.',
    topics: [
      'What are Embeddings?', 'How Text Embeddings Work', 'Word Embeddings vs Sentence Embeddings',
      'Document Embeddings', 'Semantic Search', 'Cosine Similarity', 'Euclidean Distance',
      'Dot Product Similarity', 'Vector Dimensions', 'Embedding Models', 'Chunking Strategies',
      'Overlapping Chunks', 'Metadata', 'Vector Indexing', 'Approximate Nearest Neighbors (ANN)',
      'HNSW', 'Vector Search', 'Similarity Search', 'Hybrid Search',
      'Vector Database Fundamentals', 'ChromaDB', 'FAISS', 'Pinecone', 'Weaviate',
      'Qdrant', 'Milvus', 'PostgreSQL with pgvector', 'Vector Database Comparison',
      'Choosing the Right Vector Database'
    ],
    prerequisites: [
      { label: 'Chunking & Vector Lab', href: '#genai/labs/chunking' },
      { label: 'SQL & PostgreSQL Hub', href: '#sql/dashboard' }
    ]
  },
  {
    moduleNumber: 11,
    stage: 'RAG & Agents',
    level: 'Intermediate',
    title: 'Retrieval-Augmented Generation (RAG)',
    summary: 'End-to-end Naive & Advanced RAG: parsing, chunking, query rewriting, hybrid search, reranking, compression, Graph RAG, Agentic/Corrective/Self-RAG, evaluation, and 5 practical projects.',
    topics: [
      'What is RAG?', 'Why RAG is Needed', 'Problems RAG Solves', 'RAG Architecture', 'RAG Workflow',
      'Document Loading', 'Document Parsing', 'Data Cleaning', 'Document Splitting', 'Chunking Strategies',
      'Embedding Generation', 'Vector Storage', 'Retrieval Process', 'Similarity Search',
      'Context Retrieval', 'Context Injection', 'Generation', 'Basic RAG Pipeline', 'Advanced RAG',
      'Naive RAG vs Advanced RAG', 'Query Transformation', 'Query Expansion', 'Multi-Query Retrieval',
      'Hybrid Retrieval', 'Metadata Filtering', 'Reranking', 'Contextual Compression',
      'Parent Document Retrieval', 'Multi-Hop RAG', 'Graph RAG', 'Agentic RAG', 'Corrective RAG',
      'Self-RAG', 'RAG Evaluation', 'Retrieval Quality', 'Faithfulness', 'Context Relevance',
      'RAG Optimization', 'Common RAG Problems',
      'Project: Chat with PDF', 'Project: Chat with Multiple Documents',
      'Project: Website Knowledge Base Chatbot', 'Project: Company Documentation Assistant',
      'Project: College Notes Assistant'
    ],
    prerequisites: [
      { label: 'Module 10: Vector DBs', href: '#genai/module/10' },
      { label: 'RAG vs Agentic RAG', href: '#genai/comparison/rag-vs-agentic-rag' }
    ]
  },
  {
    moduleNumber: 12,
    stage: 'RAG & Agents',
    level: 'Intermediate',
    title: 'LangChain',
    summary: 'Modern LangChain (v0.3+ / LCEL): Runnables, ChatModels, Prompts, Structured Output, Loaders, Splitters, Retrievers, Memory, Tool Calling, Streaming, and RAG.',
    topics: [
      'What is LangChain?', 'Why LangChain is Used', 'LangChain Architecture', 'Models', 'Prompts',
      'Output Parsers', 'Chains', 'Runnables', 'LCEL (LangChain Expression Language)',
      'Document Loaders', 'Text Splitters', 'Embeddings', 'Vector Stores', 'Retrievers',
      'Memory and Conversation History', 'Tools', 'Tool Calling', 'Agents', 'Callbacks',
      'Streaming', 'Structured Outputs', 'LangChain RAG', 'LangChain with OpenAI',
      'LangChain with Gemini', 'LangChain with Local Models',
      'Building Complete Applications with LangChain'
    ],
    prerequisites: [
      { label: 'Module 9: LLM APIs', href: '#genai/module/9' },
      { label: 'LangChain vs LangGraph', href: '#genai/comparison/langchain-vs-langgraph' }
    ]
  },
  {
    moduleNumber: 13,
    stage: 'RAG & Agents',
    level: 'Advanced',
    title: 'LangGraph and Stateful AI Workflows',
    summary: 'Cyclic graph workflows, TypedDict state, conditional edges, loops, checkpointing, persistence, human-in-the-loop interrupts, streaming, and stateful RAG/multi-agent graphs.',
    topics: [
      'What is LangGraph?', 'LangChain vs LangGraph', 'Graph-Based AI Workflows',
      'Nodes and Edges', 'State Management', 'Conditional Edges', 'Workflow Execution',
      'Cycles and Loops', 'Checkpointing', 'Persistent State', 'Human-in-the-Loop',
      'Interrupts', 'Multi-Agent Workflows', 'Tool Integration', 'Error Handling',
      'Streaming', 'Memory Management', 'Building Stateful AI Applications',
      'LangGraph with RAG', 'LangGraph with LLM APIs'
    ],
    prerequisites: [
      { label: 'Module 12: LangChain', href: '#genai/module/12' }
    ]
  },
  {
    moduleNumber: 14,
    stage: 'RAG & Agents',
    level: 'Advanced',
    title: 'AI Agents',
    summary: 'ReAct loops, planning, memory types, reflection, tool calling, multi-agent systems, safety, evaluation, and LangGraph, CrewAI, AutoGen, OpenAI Agents SDK & MCP.',
    topics: [
      'What are AI Agents?', 'Traditional AI vs AI Agents', 'LLM-Powered Agents', 'Agent Architecture',
      'Agent Components', 'Planning', 'Reasoning', 'Memory', 'Tools', 'Actions', 'Observation',
      'Agent Execution Loop', 'ReAct Architecture', 'Tool Calling', 'Function Calling',
      'Short-Term Memory', 'Long-Term Memory', 'Working Memory', 'Agent Planning',
      'Task Decomposition', 'Reflection', 'Self-Correction', 'Multi-Agent Systems',
      'Agent Communication', 'Agent Coordination', 'Human Approval', 'Agent Safety',
      'Agent Evaluation', 'Agent Failure Handling', 'Autonomous vs Controlled Agents',
      'Framework: LangGraph', 'Framework: CrewAI', 'Framework: AutoGen',
      'Framework: OpenAI Agents SDK', 'Framework: Model Context Protocol (MCP)'
    ],
    prerequisites: [
      { label: 'AI Chatbots vs AI Agents', href: '#genai/comparison/chatbots-vs-agents' },
      { label: 'Single vs Multi-Agent', href: '#genai/comparison/single-vs-multi-agent' }
    ]
  },
  {
    moduleNumber: 15,
    stage: 'RAG & Agents',
    level: 'Advanced',
    title: 'Model Context Protocol (MCP)',
    summary: 'MCP host/client/server architecture, Tools, Resources, Prompts, JSON-RPC 2.0, stdio & Streamable HTTP transports, custom FastMCP servers, auth, and security.',
    topics: [
      'What is MCP?', 'Why MCP Was Created', 'MCP Architecture', 'MCP Host', 'MCP Client',
      'MCP Server', 'MCP Protocol', 'Tools', 'Resources', 'Prompts', 'Transport Mechanisms',
      'JSON-RPC Basics', 'MCP Server Development', 'MCP Client Development',
      'Connecting MCP Servers to AI Applications', 'Authentication and Security',
      'MCP Tool Execution', 'Error Handling', 'Building Custom MCP Servers',
      'Real-World MCP Applications'
    ],
    prerequisites: [
      { label: 'MCP vs Function Calling', href: '#genai/comparison/mcp-vs-function-calling' }
    ]
  },
  {
    moduleNumber: 16,
    stage: 'Customization & Apps',
    level: 'Advanced',
    title: 'Fine-Tuning and LLM Customization',
    summary: 'When to fine-tune, SFT, instruction tuning, dataset prep, LoRA, QLoRA, quantization, full fine-tuning, Hugging Face PEFT & TRL, model merging, and deployment.',
    topics: [
      'What is Fine-Tuning?', 'Why Fine-Tuning is Needed', 'Prompt Engineering vs RAG vs Fine-Tuning',
      'Pretraining vs Fine-Tuning', 'Supervised Fine-Tuning (SFT)', 'Instruction Tuning',
      'Dataset Preparation', 'Data Formatting', 'Training and Validation Data', 'Tokenization',
      'Training Arguments', 'Loss Functions', 'Training Evaluation', 'Transfer Learning',
      'Parameter-Efficient Fine-Tuning (PEFT)', 'LoRA', 'QLoRA', 'Quantization',
      'Full Fine-Tuning', 'Hugging Face Transformers', 'Hugging Face PEFT', 'TRL',
      'Fine-Tuning Open-Source LLMs', 'Model Merging', 'Model Evaluation',
      'Saving and Deploying Fine-Tuned Models'
    ],
    prerequisites: [
      { label: 'LoRA vs QLoRA vs Full FT', href: '#genai/comparison/lora-vs-qlora-vs-full' },
      { label: 'ML PyTorch & TF', href: '#ml/topic/ml-dl-pytorch-tf' }
    ]
  },
  {
    moduleNumber: 17,
    stage: 'Customization & Apps',
    level: 'Intermediate',
    title: 'Hugging Face Ecosystem',
    summary: 'Hub, Model Cards, Datasets, Tokenizers, Transformers Pipelines, AutoTokenizer/AutoModel, local inference, saving/sharing, Spaces, Gradio, and deployment.',
    topics: [
      'Introduction to Hugging Face', 'Hugging Face Hub', 'Model Cards', 'Datasets', 'Tokenizers',
      'Transformers Library', 'Pipelines', 'AutoTokenizer', 'AutoModel', 'Text Generation',
      'Text Classification', 'Embeddings', 'Loading Pretrained Models', 'Running Local Models',
      'Saving and Sharing Models', 'Spaces', 'Gradio', 'Fine-Tuning with Hugging Face',
      'Model Evaluation', 'Model Deployment'
    ],
    prerequisites: [
      { label: 'Module 6: LLMs', href: '#genai/module/6' }
    ]
  },
  {
    moduleNumber: 18,
    stage: 'Customization & Apps',
    level: 'Advanced',
    title: 'Multimodal Generative AI',
    summary: 'Vision-Language Models, CLIP, ViT, OCR & Document AI, Speech-to-Text/TTS/Speech-to-Speech, video understanding, Diffusion, Latent Diffusion, and real-time multimodal apps.',
    topics: [
      'What is Multimodal AI?', 'Text-to-Text Models', 'Text-to-Image Models', 'Image-to-Text Models',
      'Image Understanding', 'Vision-Language Models', 'Audio-to-Text', 'Speech Recognition',
      'Text-to-Speech', 'Speech-to-Speech', 'Audio Understanding', 'Video Understanding',
      'Video Summarization', 'Document Understanding', 'OCR', 'Visual Question Answering',
      'Image Generation', 'Diffusion Models', 'Latent Diffusion', 'Stable Diffusion',
      'Image Editing with AI', 'Multimodal LLMs', 'CLIP', 'Vision Transformers',
      'Real-Time Multimodal AI', 'Practical Multimodal Applications'
    ],
    prerequisites: [
      { label: 'ML CNN Foundations', href: '#ml/topic/ml-dl-cnn' }
    ]
  },
  {
    moduleNumber: 19,
    stage: 'Customization & Apps',
    level: 'Intermediate',
    title: 'Generative AI Frameworks and Tools',
    summary: 'Purpose, strengths, and when to choose LangChain, LangGraph, LlamaIndex, Haystack, Semantic Kernel, DSPy, HF, Ollama, vLLM, LiteLLM, Gradio, Streamlit, Chainlit, Instructor & Pydantic AI.',
    topics: [
      'LangChain', 'LangGraph', 'LlamaIndex', 'Haystack', 'Semantic Kernel', 'DSPy',
      'Hugging Face', 'Ollama', 'vLLM', 'LiteLLM', 'Gradio', 'Streamlit', 'Chainlit',
      'Instructor', 'Pydantic AI'
    ],
    prerequisites: [
      { label: 'LangChain vs LlamaIndex', href: '#genai/comparison/langchain-vs-llamaindex' },
      { label: 'Ollama vs vLLM', href: '#genai/comparison/ollama-vs-vllm' }
    ]
  },
  {
    moduleNumber: 20,
    stage: 'Customization & Apps',
    level: 'Production',
    title: 'AI Application Development',
    summary: 'Full-stack AI apps: FastAPI & Django backends, auth, chat history schema, Postgres, SSE vs WebSockets, uploads, Redis caching, rate limits, React UI, and deployment.',
    topics: [
      'AI Application Architecture', 'LLM Backend Architecture', 'Integrating LLMs with Django',
      'Integrating LLMs with FastAPI', 'Building AI REST APIs', 'Authentication and Authorization',
      'Conversation Management', 'Chat History', 'Database Design for AI Applications',
      'PostgreSQL for AI Applications', 'Streaming AI Responses', 'Server-Sent Events (SSE)',
      'WebSockets for AI Applications', 'File Upload and Processing', 'Background Tasks',
      'Redis and Caching', 'Async Processing', 'Rate Limiting', 'API Usage Tracking',
      'Token Usage Tracking', 'Cost Management', 'Error Handling', 'Logging',
      'Building AI Chat Interfaces', 'Frontend Integration with React', 'Deploying AI Applications'
    ],
    prerequisites: [
      { label: 'FastAPI Production Hub', href: '#fastapi/dashboard' },
      { label: 'SSE vs WebSockets', href: '#genai/comparison/sse-vs-websockets' },
      { label: 'System Design Hub', href: '#sysdesign/dashboard' }
    ]
  },
  {
    moduleNumber: 21,
    stage: 'Production & Frontier',
    level: 'Production',
    title: 'LLM Evaluation and Observability',
    summary: 'Answer correctness, faithfulness, relevance, context precision/recall, hallucination detection, LLM-as-a-Judge, LangSmith, Langfuse, Arize Phoenix, RAGAS, DeepEval, and CI pipelines.',
    topics: [
      'Why LLM Evaluation is Important', 'Traditional ML Evaluation vs LLM Evaluation',
      'Evaluating Generated Responses', 'Answer Correctness', 'Faithfulness', 'Relevance',
      'Context Precision', 'Context Recall', 'Hallucination Detection', 'RAG Evaluation',
      'Agent Evaluation', 'LLM-as-a-Judge', 'Human Evaluation', 'Evaluation Datasets',
      'Benchmarking', 'Prompt Testing', 'Regression Testing', 'Latency Monitoring',
      'Token Usage Monitoring', 'Cost Monitoring', 'Tracing', 'Logging',
      'LangSmith', 'Langfuse', 'Arize Phoenix', 'RAGAS', 'DeepEval', 'Building Evaluation Pipelines'
    ],
    prerequisites: [
      { label: 'ML Evaluation Metrics', href: '#ml/topic/ml-eval-clf-metrics' }
    ]
  },
  {
    moduleNumber: 22,
    stage: 'Production & Frontier',
    level: 'Production',
    title: 'AI Security and Responsible AI',
    summary: 'Ethics, bias, privacy, governance, prompt & indirect injection, jailbreaking, excessive agency, guardrails, key safety, threat modeling, and OWASP Top 10 for LLM & Agentic AI.',
    topics: [
      'Responsible AI', 'AI Ethics', 'AI Bias', 'Fairness', 'Transparency', 'Explainability',
      'Data Privacy', 'Data Protection', 'AI Governance', 'LLM Security', 'Prompt Injection',
      'Indirect Prompt Injection', 'Jailbreaking', 'Sensitive Data Leakage',
      'Insecure Output Handling', 'Excessive Agency', 'Tool Permission Control',
      'Secure Tool Calling', 'Input Validation', 'Output Validation', 'Guardrails',
      'Content Filtering', 'Rate Limiting', 'Secure API Key Management',
      'AI Application Threat Modeling', 'OWASP Top 10 for LLM Applications',
      'OWASP Agentic AI Security Risks', 'Human Approval for Sensitive Actions'
    ],
    prerequisites: [
      { label: 'Module 8: Prompt Security', href: '#genai/module/8' }
    ]
  },
  {
    moduleNumber: 23,
    stage: 'Production & Frontier',
    level: 'Production',
    title: 'Deploying and Scaling GenAI Applications',
    summary: 'Ollama, vLLM, TGI, quantization, GPU vs CPU inference, continuous batching, KV cache, load balancing, caching, Kubernetes GPU scaling, cost & latency optimization.',
    topics: [
      'Local LLM Deployment', 'Cloud-Based LLM Deployment', 'Ollama', 'vLLM', 'Hugging Face TGI',
      'Model Quantization', 'GPU vs CPU Inference', 'Inference Optimization', 'Batching',
      'Continuous Batching', 'KV Cache', 'Model Serving', 'API Gateway', 'Load Balancing',
      'Caching', 'Database Optimization', 'Horizontal Scaling', 'Kubernetes for AI Workloads',
      'Monitoring', 'Production Logging', 'Cost Optimization', 'Latency Optimization',
      'Scaling AI Applications', 'Production Readiness'
    ],
    prerequisites: [
      { label: 'Cloud & DevOps Hub', href: '#devops/dashboard' },
      { label: 'ML Deployment & MLOps', href: '#ml/topic/ml-ops-docker' }
    ]
  },
  {
    moduleNumber: 24,
    stage: 'Production & Frontier',
    level: 'Advanced',
    title: 'Advanced and Emerging AI Topics',
    summary: 'Reasoning models, test-time compute, world models, GraphRAG & knowledge graphs, neuro-symbolic AI, SLMs, edge/on-device AI, federated learning, coding/computer-use agents, and alignment.',
    topics: [
      'Reasoning Models', 'Test-Time Compute', 'AI Planning', 'Agentic AI', 'Multi-Agent Collaboration',
      'World Models', 'Graph-Based AI', 'Knowledge Graphs', 'Neuro-Symbolic AI',
      'Small Language Models (SLMs)', 'Edge AI', 'On-Device AI', 'Federated Learning',
      'Synthetic Data Generation', 'AI for Software Engineering', 'AI Coding Assistants',
      'AI Research Agents', 'Computer Use Agents', 'AI Automation', 'Long-Term Agent Memory',
      'Advanced RAG Architectures', 'Graph-Based Retrieval', 'Self-Improving AI Systems',
      'AI Alignment', 'Future of Generative AI'
    ],
    prerequisites: [
      { label: 'All Core GenAI Modules', href: '#genai/roadmap' }
    ]
  }
];

/**
 * Extensible Popular AI Models Catalog
 * Add new models by simply appending an object to this array!
 */
MLForge.genai.data.modelsCatalog = [
  {
    id: 'openai-gpt', name: 'OpenAI GPT Series (Flagship / Mini / Reasoning)', provider: 'OpenAI',
    category: 'LLM & Multimodal', license: 'Closed (API)', context: '128K – 400K+',
    speed: 'Fast (Mini) / Med', quality: 'Frontier', inputPer1M: 2.50, outputPer1M: 10.00,
    strengths: 'Strong general reasoning, coding, structured outputs, tool calling, and multimodal audio/vision APIs.',
    limitations: 'Closed weights, vendor lock-in risk, recurring token cost at high volume.'
  },
  {
    id: 'google-gemini', name: 'Google Gemini Series (Pro / Flash)', provider: 'Google',
    category: 'Multimodal LLM', license: 'Closed (API)', context: '1M – 2M',
    speed: 'Very Fast (Flash)', quality: 'Frontier', inputPer1M: 0.30, outputPer1M: 2.50,
    strengths: 'Huge context window, native text/image/audio/video understanding, fast low-cost Flash tier, grounding support.',
    limitations: 'Closed weights; long prompts still increase latency and cache design matters.'
  },
  {
    id: 'anthropic-claude', name: 'Anthropic Claude Series (Opus / Sonnet / Haiku)', provider: 'Anthropic',
    category: 'LLM & Coding', license: 'Closed (API)', context: '200K – 1M',
    speed: 'Fast (Haiku) / Med', quality: 'Frontier', inputPer1M: 3.00, outputPer1M: 15.00,
    strengths: 'Excels at software engineering, long-horizon agent tasks, careful instruction following, and safety alignment.',
    limitations: 'Closed weights; higher per-token price on largest reasoning tiers.'
  },
  {
    id: 'meta-llama', name: 'Meta Llama Series (8B / 70B / Maverick)', provider: 'Meta',
    category: 'Open-Weight LLM', license: 'Open Weights', context: '128K+',
    speed: 'Depends on GPU', quality: 'Very High', inputPer1M: 0.0, outputPer1M: 0.0,
    strengths: 'Broad ecosystem support across Ollama, vLLM, Hugging Face; great for private self-hosting and fine-tuning.',
    limitations: 'Custom community license terms for huge enterprises; requires GPU ops to self-host.'
  },
  {
    id: 'mistral', name: 'Mistral & Codestral Series', provider: 'Mistral AI',
    category: 'Open & API LLM', license: 'Open (Apache) + API', context: '32K – 128K',
    speed: 'Fast', quality: 'High', inputPer1M: 0.40, outputPer1M: 1.20,
    strengths: 'Strong efficiency-to-quality ratio, European hosting options, dedicated coding and small deployable models.',
    limitations: 'Top reasoning tiers can lag largest frontier models on hardest benchmarks.'
  },
  {
    id: 'deepseek', name: 'DeepSeek Series (Chat / Reasoning R-Series)', provider: 'DeepSeek',
    category: 'Open-Weight Reasoning', license: 'Open Weights (MIT)', context: '64K – 128K',
    speed: 'Medium', quality: 'Frontier (Math/Code)', inputPer1M: 0.55, outputPer1M: 2.19,
    strengths: 'Impressive math, coding, and MoE efficiency; open weights enable distilled local reasoning models.',
    limitations: 'Check data-residency & compliance rules before sending sensitive data to third-party APIs.'
  },
  {
    id: 'qwen', name: 'Alibaba Qwen Series (Instruct / Coder / VL)', provider: 'Alibaba Cloud',
    category: 'Open-Weight LLM & VL', license: 'Open Weights (Apache 2.0)', context: '32K – 128K+',
    speed: 'Fast', quality: 'Very High', inputPer1M: 0.0, outputPer1M: 0.0,
    strengths: 'Top multilingual, coding, and vision-language models across tiny (0.5B) to massive sizes.',
    limitations: 'Self-hosting large checkpoints requires multi-GPU planning.'
  },
  {
    id: 'microsoft-phi', name: 'Microsoft Phi Series (Mini / Small)', provider: 'Microsoft',
    category: 'Small Language Model (SLM)', license: 'Open Weights (MIT)', context: '16K – 128K',
    speed: 'Very Fast (Edge)', quality: 'High for Size', inputPer1M: 0.0, outputPer1M: 0.0,
    strengths: 'Trained on curated synthetic + textbook data; runs smoothly on laptops, edge devices, and cheap CPUs/GPUs.',
    limitations: 'Smaller factual memory than 70B+ models—pair with RAG for knowledge-heavy apps.'
  },
  {
    id: 'hf-open', name: 'Hugging Face Open Models (Hub Ecosystem)', provider: 'Community / HF',
    category: 'Open Hub', license: 'Varies (MIT/Apache)', context: '512 – 128K+',
    speed: 'Varies', quality: 'Task-Specialized', inputPer1M: 0.0, outputPer1M: 0.0,
    strengths: 'Hundreds of thousands of task-specific checkpoints for NER, translation, OCR, audio, and fine-tuning.',
    limitations: 'Quality varies—always inspect Model Cards, license, and eval benchmarks before production.'
  },
  {
    id: 'embedding-models', name: 'Embedding Models (BGE / E5 / text-embedding-3)', provider: 'OpenAI / BAAI / Cohere',
    category: 'Embeddings', license: 'Open & API', context: '512 – 8K',
    speed: 'Ultra Fast', quality: 'High Retrieval',
    strengths: 'Converts text/code into dense semantic vectors for RAG, clustering, deduplication, and semantic search.',
    limitations: 'Must use the exact same model for indexing and querying; cannot generate prose.'
  },
  {
    id: 'reranking-models', name: 'Reranking Models (BGE-Reranker / Cohere Rerank)', provider: 'BAAI / Cohere / Jina',
    category: 'Rerankers', license: 'Open & API', context: '512 – 8K',
    speed: 'Fast (Top-50)', quality: 'High Precision',
    strengths: 'Cross-encoder reads query + passage together to drastically boost top-K RAG accuracy.',
    limitations: 'Too slow to scan millions of docs—always run after vector/hybrid retrieval.'
  },
  {
    id: 'multimodal-models', name: 'Multimodal Models (Vision / Audio / Diffusion)', provider: 'OpenAI / Google / Stability / Whisper',
    category: 'Multimodal', license: 'Open & API', context: 'Images, Audio, Video',
    speed: 'Varies by media', quality: 'Frontier',
    strengths: 'Understand screenshots, PDFs, speech, and video or generate images/voice in unified workflows.',
    limitations: 'Higher compute/token cost for high-resolution images and long video streams.'
  }
];
