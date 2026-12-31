/* Generated roadmap data. Edit freely; keep item ids stable so saved progress still matches. */
window.ROADMAP = {
 "profile": {
  "name": "Dinesh Yadav",
  "headline": "Storage engineer → Forward Deployed Engineer",
  "role": "Managed Upgrade Service (MUS) · ONTAP · StorageGRID · Linux · Networking · Palo Alto",
  "goal": "Offer-ready for an FDE / Applied AI role by March 2028, starting around mid-2028.",
  "positioning": "I deploy AI systems next to enterprise data, safely."
 },
 "phases": [
  {
   "id": "foundations",
   "name": "Foundations",
   "levels": [
    0,
    1,
    2,
    3
   ],
   "tag": "software · LLMs · APIs · prompting"
  },
  {
   "id": "retrieval",
   "name": "Retrieval",
   "levels": [
    4
   ],
   "tag": "embeddings · search · RAG"
  },
  {
   "id": "agentic",
   "name": "Agents",
   "levels": [
    5,
    6
   ],
   "tag": "agents · MCP · context"
  },
  {
   "id": "trust",
   "name": "Evaluation & Trust",
   "levels": [
    7,
    8
   ],
   "tag": "evals · security"
  },
  {
   "id": "production",
   "name": "Production",
   "levels": [
    9,
    10,
    11
   ],
   "tag": "design · LLMOps · platforms"
  },
  {
   "id": "frontier",
   "name": "Frontier & Proof",
   "levels": [
    12,
    13,
    14
   ],
   "tag": "multimodal · fine-tuning · portfolio"
  },
  {
   "id": "interview",
   "name": "Interview",
   "levels": [
    15
   ],
   "tag": "scenarios · mock loops"
  }
 ],
 "levels": [
  {
   "n": 0,
   "id": "L0",
   "title": "Software Engineering Foundations",
   "phase": "foundations",
   "summary": "Write, test, package and ship real Python services before any AI is involved. This is the base every later level stands on.",
   "fde": "FDE Phase 0–1 · Dec 2026 → Apr 2027",
   "projects": [
    1,
    2
   ],
   "twist": "Rewrite two MUS admin scripts as typed, tested CLI tools; your first service wraps the ONTAP REST API.",
   "resources": [
    {
     "t": "Python tutorial",
     "u": "https://docs.python.org/3/tutorial/"
    },
    {
     "t": "MIT Missing Semester",
     "u": "https://missing.csail.mit.edu/"
    },
    {
     "t": "FastAPI tutorial",
     "u": "https://fastapi.tiangolo.com/tutorial/"
    },
    {
     "t": "uv docs",
     "u": "https://docs.astral.sh/uv/"
    },
    {
     "t": "pytest docs",
     "u": "https://docs.pytest.org/"
    },
    {
     "t": "Docker: Get started",
     "u": "https://docs.docker.com/get-started/"
    },
    {
     "t": "ONTAP REST API – getting started",
     "u": "https://docs.netapp.com/us-en/ontap-restapi/getting_started_with_the_ontap_rest_api.html"
    },
    {
     "t": "NetApp ontap-rest-python samples",
     "u": "https://github.com/NetApp/ontap-rest-python"
    }
   ],
   "modules": [
    {
     "id": "L0.m1",
     "title": "Python for AI Engineering",
     "outcome": "Build a small multi-file Python application that is typed, tested, dependency-managed, and capable of making concurrent external API calls.",
     "topics": [
      {
       "id": "L0.m1.t1",
       "text": "Clean, idiomatic Python"
      },
      {
       "id": "L0.m1.t2",
       "text": "Core data structures"
      },
      {
       "id": "L0.m1.t3",
       "text": "Type hints & typed models"
      },
      {
       "id": "L0.m1.t4",
       "text": "Mutability, scope & failure modes"
      },
      {
       "id": "L0.m1.t5",
       "text": "Files, paths, env vars & serialization"
      },
      {
       "id": "L0.m1.t6",
       "text": "Sync vs async execution"
      },
      {
       "id": "L0.m1.t7",
       "text": "Environments & dependencies with uv"
      },
      {
       "id": "L0.m1.t8",
       "text": "Modules & packages"
      },
      {
       "id": "L0.m1.t9",
       "text": "Unit tests and debugging"
      }
     ]
    },
    {
     "id": "L0.m2",
     "title": "The Web: HTTP, REST & JSON",
     "outcome": "Read unfamiliar API documentation, construct requests manually, interpret responses, and design a sensible REST API.",
     "topics": [
      {
       "id": "L0.m2.t1",
       "text": "The HTTP request/response cycle"
      },
      {
       "id": "L0.m2.t2",
       "text": "Methods & idempotency"
      },
      {
       "id": "L0.m2.t3",
       "text": "Status codes"
      },
      {
       "id": "L0.m2.t4",
       "text": "Headers, params, bodies & cookies"
      },
      {
       "id": "L0.m2.t5",
       "text": "Working with JSON"
      },
      {
       "id": "L0.m2.t6",
       "text": "RESTful resource design"
      },
      {
       "id": "L0.m2.t7",
       "text": "Authentication basics"
      },
      {
       "id": "L0.m2.t8",
       "text": "Inspecting APIs with curl & Postman"
      }
     ]
    },
    {
     "id": "L0.m3",
     "title": "Building APIs with FastAPI",
     "outcome": "Build a documented, validated, testable API that communicates with at least one external service.",
     "topics": [
      {
       "id": "L0.m3.t1",
       "text": "Routes, parameters & response models"
      },
      {
       "id": "L0.m3.t2",
       "text": "Validation with Pydantic"
      },
      {
       "id": "L0.m3.t3",
       "text": "Dependency injection"
      },
      {
       "id": "L0.m3.t4",
       "text": "Status codes & error responses"
      },
      {
       "id": "L0.m3.t5",
       "text": "Clean exception handling"
      },
      {
       "id": "L0.m3.t6",
       "text": "Generated OpenAPI docs"
      },
      {
       "id": "L0.m3.t7",
       "text": "Sync vs async endpoints"
      },
      {
       "id": "L0.m3.t8",
       "text": "Calling external services without blocking"
      },
      {
       "id": "L0.m3.t9",
       "text": "Startup, config & middleware"
      },
      {
       "id": "L0.m3.t10",
       "text": "Testing endpoints"
      }
     ]
    },
    {
     "id": "L0.m4",
     "title": "Data & Persistence Basics",
     "outcome": "Build an API whose data survives application restarts and supports real CRUD operations backed by PostgreSQL.",
     "topics": [
      {
       "id": "L0.m4.t1",
       "text": "Relational data modeling"
      },
      {
       "id": "L0.m4.t2",
       "text": "SQL with PostgreSQL"
      },
      {
       "id": "L0.m4.t3",
       "text": "Indexes & query performance"
      },
      {
       "id": "L0.m4.t4",
       "text": "Connecting a database to the app"
      },
      {
       "id": "L0.m4.t5",
       "text": "Credentials outside source code"
      }
     ]
    },
    {
     "id": "L0.m5",
     "title": "Git & Collaboration",
     "outcome": "Hand another developer your repository and have them understand, run, and contribute to it without needing you beside them.",
     "topics": [
      {
       "id": "L0.m5.t1",
       "text": "Repos, commits, branches & remotes"
      },
      {
       "id": "L0.m5.t2",
       "text": "The branch → PR → merge workflow"
      },
      {
       "id": "L0.m5.t3",
       "text": "Commit messages & history"
      },
      {
       "id": "L0.m5.t4",
       "text": "Resolving merge conflicts"
      },
      {
       "id": "L0.m5.t5",
       "text": "Keeping secrets out with .gitignore"
      },
      {
       "id": "L0.m5.t6",
       "text": "Writing a README"
      },
      {
       "id": "L0.m5.t7",
       "text": "Code review & protected branches"
      }
     ]
    },
    {
     "id": "L0.m6",
     "title": "AI-Assisted Software Development",
     "outcome": "Use a coding agent as an engineering collaborator across exploration, implementation, debugging, refactoring, and testing, with planning and verification around every meaningful change.",
     "topics": [
      {
       "id": "L0.m6.t1",
       "text": "Autocomplete → assistants → agents"
      },
      {
       "id": "L0.m6.t2",
       "text": "AI-assisted engineering vs vibe coding"
      },
      {
       "id": "L0.m6.t3",
       "text": "Explore, implement & debug with an agent"
      },
      {
       "id": "L0.m6.t4",
       "text": "The verification loop"
      },
      {
       "id": "L0.m6.t5",
       "text": "Minimum useful context"
      },
      {
       "id": "L0.m6.t6",
       "text": "CLAUDE.md as project memory"
      },
      {
       "id": "L0.m6.t7",
       "text": "Spec-driven development & planning"
      },
      {
       "id": "L0.m6.t8",
       "text": "Slash commands & Skills"
      },
      {
       "id": "L0.m6.t9",
       "text": "Skills worth building"
      },
      {
       "id": "L0.m6.t10",
       "text": "Delegating to subagents"
      },
      {
       "id": "L0.m6.t11",
       "text": "External systems through MCP"
      },
      {
       "id": "L0.m6.t12",
       "text": "Hooks for deterministic checks"
      },
      {
       "id": "L0.m6.t13",
       "text": "Plugins as capability bundles"
      },
      {
       "id": "L0.m6.t14",
       "text": "Skills that transfer across agents"
      }
     ]
    },
    {
     "id": "L0.m7",
     "title": "Containers & Deployment",
     "outcome": "Take a service that works locally, containerize it, deploy it, and debug it when the production environment behaves differently.",
     "topics": [
      {
       "id": "L0.m7.t1",
       "text": "App vs environment vs machine"
      },
      {
       "id": "L0.m7.t2",
       "text": "Containers & images"
      },
      {
       "id": "L0.m7.t3",
       "text": "Writing and running a Dockerfile"
      },
      {
       "id": "L0.m7.t4",
       "text": "Layers, logs & startup failures"
      },
      {
       "id": "L0.m7.t5",
       "text": "Containerizing a FastAPI app"
      },
      {
       "id": "L0.m7.t6",
       "text": "Deploying to a public URL"
      },
      {
       "id": "L0.m7.t7",
       "text": "Production env vars & secrets"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L0.c1",
     "title": "Ship a No-AI REST Service",
     "result": "a real service that another person can clone, run, test, call over HTTP, and inspect without any AI component hiding weak software-engineering fundamentals.",
     "items": [
      {
       "id": "L0.c1.i1",
       "text": "The full no-AI stack"
      },
      {
       "id": "L0.c1.i2",
       "text": "Choosing a realistic domain"
      },
      {
       "id": "L0.c1.i3",
       "text": "REST endpoints with persistent CRUD"
      },
      {
       "id": "L0.c1.i4",
       "text": "An external API integration"
      },
      {
       "id": "L0.c1.i5",
       "text": "Handling every failure path"
      },
      {
       "id": "L0.c1.i6",
       "text": "Tests, config & logging"
      },
      {
       "id": "L0.c1.i7",
       "text": "Clean repo and README"
      },
      {
       "id": "L0.c1.i8",
       "text": "Docker packaging & deployment"
      },
      {
       "id": "L0.c1.i9",
       "text": "Verifying the deployed API"
      },
      {
       "id": "L0.c1.i10",
       "text": "Coding agent during the build"
      },
      {
       "id": "L0.c1.i11",
       "text": "Diff review before accepting"
      },
      {
       "id": "L0.c1.i12",
       "text": "Validating generated code"
      },
      {
       "id": "L0.c1.i13",
       "text": "Explain it without the agent"
      },
      {
       "id": "L0.c1.i14",
       "text": "Document one AI failure"
      }
     ]
    }
   ]
  },
  {
   "n": 1,
   "id": "L1",
   "title": "How LLMs Work",
   "phase": "foundations",
   "summary": "A working mental model of tokens, embeddings, attention, training, inference, sampling and model choice.",
   "fde": "FDE Phase 1 · Feb → Apr 2027 (alongside Level 0)",
   "projects": [],
   "twist": "Maps directly to NS0-901 Domain 1–2 (training vs inference, predictive vs generative AI). Study both together.",
   "resources": [
    {
     "t": "Hugging Face LLM Course",
     "u": "https://huggingface.co/learn/llm-course"
    },
    {
     "t": "Transformer Explainer (interactive)",
     "u": "https://poloclub.github.io/transformer-explainer/"
    },
    {
     "t": "Tokenizer playground",
     "u": "https://tiktokenizer.vercel.app/"
    },
    {
     "t": "Google ML Crash Course",
     "u": "https://developers.google.com/machine-learning/crash-course"
    }
   ],
   "modules": [
    {
     "id": "L1.m1",
     "title": "What an LLM Actually Is",
     "outcome": "Explain an LLM simply: an LLM generates text by repeatedly predicting the most appropriate next token given the tokens it has already seen.",
     "topics": [
      {
       "id": "L1.m1.t1",
       "text": "Next-token prediction"
      },
      {
       "id": "L1.m1.t2",
       "text": "What an LLM is not"
      },
      {
       "id": "L1.m1.t3",
       "text": "Why one model does many tasks"
      },
      {
       "id": "L1.m1.t4",
       "text": "Where capability comes from"
      }
     ]
    },
    {
     "id": "L1.m2",
     "title": "Tokenization",
     "outcome": "Explain why two texts with roughly the same number of words can have very different token counts and LLM costs.",
     "topics": [
      {
       "id": "L1.m2.t1",
       "text": "Characters, words & tokens"
      },
      {
       "id": "L1.m2.t2",
       "text": "Tokenizing across languages & code"
      },
      {
       "id": "L1.m2.t3",
       "text": "Why tokens drive cost and latency"
      }
     ]
    },
    {
     "id": "L1.m3",
     "title": "Inside an LLM: Embeddings, Attention & Transformers",
     "outcome": "Explain conceptually what happens between a token entering the model and the model producing next-token probabilities.",
     "topics": [
      {
       "id": "L1.m3.t1",
       "text": "From token IDs to embeddings"
      },
      {
       "id": "L1.m3.t2",
       "text": "What parameter counts mean"
      },
      {
       "id": "L1.m3.t3",
       "text": "Why bigger is not automatically better"
      },
      {
       "id": "L1.m3.t4",
       "text": "The intuition behind attention"
      },
      {
       "id": "L1.m3.t5",
       "text": "Queries, keys, values & causal attention"
      },
      {
       "id": "L1.m3.t6",
       "text": "Dense models"
      },
      {
       "id": "L1.m3.t7",
       "text": "Mixture-of-Experts & routing"
      },
      {
       "id": "L1.m3.t8",
       "text": "Total vs active parameters"
      },
      {
       "id": "L1.m3.t9",
       "text": "What MoE changes in practice"
      },
      {
       "id": "L1.m3.t10",
       "text": "Reading MoE model cards"
      }
     ]
    },
    {
     "id": "L1.m4",
     "title": "How LLMs Learn",
     "outcome": "Explain why a pretrained model may know a lot while still being a poor conversational assistant.",
     "topics": [
      {
       "id": "L1.m4.t1",
       "text": "Pretraining & self-supervision"
      },
      {
       "id": "L1.m4.t2",
       "text": "What pretraining teaches"
      },
      {
       "id": "L1.m4.t3",
       "text": "Memorization vs generalization"
      },
      {
       "id": "L1.m4.t4",
       "text": "The post-training pipeline"
      },
      {
       "id": "L1.m4.t5",
       "text": "SFT, RLHF & preference optimization"
      },
      {
       "id": "L1.m4.t6",
       "text": "Why chat models behave as they do"
      }
     ]
    },
    {
     "id": "L1.m5",
     "title": "How LLM Inference Works",
     "outcome": "Explain why generating 2,000 output tokens usually takes much longer than generating 50 tokens even with the same input.",
     "topics": [
      {
       "id": "L1.m5.t1",
       "text": "What happens after you send a prompt"
      },
      {
       "id": "L1.m5.t2",
       "text": "Prefill vs decode"
      },
      {
       "id": "L1.m5.t3",
       "text": "Tokens, TTFT & total latency"
      },
      {
       "id": "L1.m5.t4",
       "text": "KV caching"
      },
      {
       "id": "L1.m5.t5",
       "text": "Why inference mechanics drive cost"
      }
     ]
    },
    {
     "id": "L1.m6",
     "title": "Sampling & Generation Parameters",
     "outcome": "Choose sensible generation settings based on the task instead of changing temperature arbitrarily.",
     "topics": [
      {
       "id": "L1.m6.t1",
       "text": "From probabilities to a chosen token"
      },
      {
       "id": "L1.m6.t2",
       "text": "Temperature, top-p, top-k & penalties"
      },
      {
       "id": "L1.m6.t3",
       "text": "Matching randomness to the task"
      },
      {
       "id": "L1.m6.t4",
       "text": "Differences across model APIs"
      }
     ]
    },
    {
     "id": "L1.m7",
     "title": "Reasoning Models & Test-Time Compute",
     "outcome": "Recognize when paying for extra reasoning compute is likely to be worthwhile.",
     "topics": [
      {
       "id": "L1.m7.t1",
       "text": "Why some models think longer"
      },
      {
       "id": "L1.m7.t2",
       "text": "Test-time compute & thinking budgets"
      },
      {
       "id": "L1.m7.t3",
       "text": "Where reasoning helps"
      },
      {
       "id": "L1.m7.t4",
       "text": "Where reasoning is unnecessary"
      },
      {
       "id": "L1.m7.t5",
       "text": "The quality / cost / latency trade-off"
      },
      {
       "id": "L1.m7.t6",
       "text": "Prompting reasoning models"
      }
     ]
    },
    {
     "id": "L1.m8",
     "title": "The Context Window",
     "outcome": "Decide whether a task needs a larger-context model or a better strategy for selecting what enters context.",
     "topics": [
      {
       "id": "L1.m8.t1",
       "text": "What occupies the context window"
      },
      {
       "id": "L1.m8.t2",
       "text": "Context ≠ knowledge ≠ memory"
      },
      {
       "id": "L1.m8.t3",
       "text": "What goes wrong in long contexts"
      },
      {
       "id": "L1.m8.t4",
       "text": "Why a big window is not enough"
      }
     ]
    },
    {
     "id": "L1.m9",
     "title": "LLM Capabilities & Failure Modes",
     "outcome": "Predict which tasks are naturally well suited to LLMs and which require additional safeguards.",
     "topics": [
      {
       "id": "L1.m9.t1",
       "text": "Common strengths"
      },
      {
       "id": "L1.m9.t2",
       "text": "Common failure modes"
      },
      {
       "id": "L1.m9.t3",
       "text": "Why hallucination happens"
      },
      {
       "id": "L1.m9.t4",
       "text": "Asking \"how reliably?\" instead of \"can it?\""
      }
     ]
    },
    {
     "id": "L1.m10",
     "title": "Understanding the Model Landscape",
     "outcome": "Compare two models using meaningful architectural, capability, and deployment differences rather than relying purely on leaderboard rank.",
     "topics": [
      {
       "id": "L1.m10.t1",
       "text": "Closed and API models"
      },
      {
       "id": "L1.m10.t2",
       "text": "Open-weight models"
      },
      {
       "id": "L1.m10.t3",
       "text": "Managed platforms & hosted open weights"
      },
      {
       "id": "L1.m10.t4",
       "text": "Other useful distinctions"
      },
      {
       "id": "L1.m10.t5",
       "text": "There is no universally best LLM"
      },
      {
       "id": "L1.m10.t6",
       "text": "Knowledge cutoffs"
      },
      {
       "id": "L1.m10.t7",
       "text": "Versions, snapshots & deprecations"
      },
      {
       "id": "L1.m10.t8",
       "text": "Open-weight licensing"
      }
     ]
    },
    {
     "id": "L1.m11",
     "title": "Benchmarks & Leaderboards",
     "outcome": "Read benchmark tables and leaderboards without being misled by them, and turn them into a shortlist rather than a decision.",
     "topics": [
      {
       "id": "L1.m11.t1",
       "text": "What a benchmark is"
      },
      {
       "id": "L1.m11.t2",
       "text": "Benchmarks quoted on model cards"
      },
      {
       "id": "L1.m11.t3",
       "text": "Kinds of leaderboard"
      },
      {
       "id": "L1.m11.t4",
       "text": "Why rank does not transfer"
      },
      {
       "id": "L1.m11.t5",
       "text": "What inflates published scores"
      },
      {
       "id": "L1.m11.t6",
       "text": "From leaderboard to shortlist"
      }
     ]
    },
    {
     "id": "L1.m12",
     "title": "Choosing the Right Model",
     "outcome": "Select models based on application requirements and empirical performance rather than popularity or leaderboard position.",
     "topics": [
      {
       "id": "L1.m12.t1",
       "text": "Eight dimensions for model choice"
      },
      {
       "id": "L1.m12.t2",
       "text": "Capability"
      },
      {
       "id": "L1.m12.t3",
       "text": "Quality"
      },
      {
       "id": "L1.m12.t4",
       "text": "Latency"
      },
      {
       "id": "L1.m12.t5",
       "text": "Cost"
      },
      {
       "id": "L1.m12.t6",
       "text": "Context"
      },
      {
       "id": "L1.m12.t7",
       "text": "Modalities"
      },
      {
       "id": "L1.m12.t8",
       "text": "Privacy & deployment"
      },
      {
       "id": "L1.m12.t9",
       "text": "Product features"
      },
      {
       "id": "L1.m12.t10",
       "text": "Reading model cards & pricing pages"
      },
      {
       "id": "L1.m12.t11",
       "text": "Why benchmarks alone are not enough"
      },
      {
       "id": "L1.m12.t12",
       "text": "The selection workflow"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L1.c1",
     "title": "Explain an LLM to your team",
     "result": "a 10-minute talk (or blog post) another storage engineer can follow, with live token and sampling demos.",
     "items": [
      {
       "id": "L1.c1.i1",
       "text": "Compare token counts: English, Hindi, code and a list of numbers"
      },
      {
       "id": "L1.c1.i2",
       "text": "Run the same prompt 5× at two temperatures and record the variation"
      },
      {
       "id": "L1.c1.i3",
       "text": "Pick a model for an upgrade-notes summariser and justify it on cost, latency and context"
      },
      {
       "id": "L1.c1.i4",
       "text": "Present it to a colleague and collect one question you could not answer"
      }
     ]
    }
   ]
  },
  {
   "n": 2,
   "id": "L2",
   "title": "Building with LLM APIs",
   "phase": "foundations",
   "summary": "Turn single model calls into dependable software: messages, streaming, structured output, tools, concurrency, retries and cost tracking.",
   "fde": "FDE Phase 2 · May → Jun 2027",
   "projects": [
    5
   ],
   "twist": "Build a tool-using assistant that calls your storage toolkit to answer 'is this cluster upgrade-ready?'",
   "resources": [
    {
     "t": "Anthropic API docs",
     "u": "https://docs.anthropic.com/"
    },
    {
     "t": "OpenAI API docs",
     "u": "https://platform.openai.com/docs"
    },
    {
     "t": "LangChain docs",
     "u": "https://python.langchain.com/docs/introduction/"
    },
    {
     "t": "Pydantic docs",
     "u": "https://docs.pydantic.dev/"
    }
   ],
   "modules": [
    {
     "id": "L2.m1",
     "title": "First API calls & conversation state",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m1.t1",
       "text": "Messages, roles & usage metadata"
      },
      {
       "id": "L2.m1.t2",
       "text": "APIs are stateless"
      },
      {
       "id": "L2.m1.t3",
       "text": "Application state vs model context"
      },
      {
       "id": "L2.m1.t4",
       "text": "Managing API keys safely"
      },
      {
       "id": "L2.m1.t5",
       "text": "Inspecting the full response object"
      }
     ]
    },
    {
     "id": "L2.m2",
     "title": "Streaming",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m2.t1",
       "text": "Rendering output incrementally"
      },
      {
       "id": "L2.m2.t2",
       "text": "TTFT & perceived latency"
      },
      {
       "id": "L2.m2.t3",
       "text": "Accumulating and interrupting streams"
      }
     ]
    },
    {
     "id": "L2.m3",
     "title": "LangChain fundamentals",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m3.t1",
       "text": "Why orchestration libraries exist"
      },
      {
       "id": "L2.m3.t2",
       "text": "Models, templates & output parsers"
      },
      {
       "id": "L2.m3.t3",
       "text": "Working across providers"
      },
      {
       "id": "L2.m3.t4",
       "text": "Composing pipelines with runnables"
      },
      {
       "id": "L2.m3.t5",
       "text": "Raw SDK vs LangChain"
      },
      {
       "id": "L2.m3.t6",
       "text": "LangChain is a layer, not the model"
      }
     ]
    },
    {
     "id": "L2.m4",
     "title": "Structured outputs",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m4.t1",
       "text": "Schema-constrained generation"
      },
      {
       "id": "L2.m4.t2",
       "text": "Defining schemas"
      },
      {
       "id": "L2.m4.t3",
       "text": "Provider-native vs framework support"
      },
      {
       "id": "L2.m4.t4",
       "text": "Validating before use"
      },
      {
       "id": "L2.m4.t5",
       "text": "Syntactic validity vs semantic correctness"
      },
      {
       "id": "L2.m4.t6",
       "text": "Generate → validate → repair"
      }
     ]
    },
    {
     "id": "L2.m5",
     "title": "Function / tool calling",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m5.t1",
       "text": "Who chooses and who executes"
      },
      {
       "id": "L2.m5.t2",
       "text": "Defining a tool"
      },
      {
       "id": "L2.m5.t3",
       "text": "The full tool-calling loop"
      },
      {
       "id": "L2.m5.t4",
       "text": "Tool-call IDs & returning results"
      },
      {
       "id": "L2.m5.t5",
       "text": "Provider APIs vs LangChain tools"
      },
      {
       "id": "L2.m5.t6",
       "text": "Sequential, repeated & parallel calls"
      },
      {
       "id": "L2.m5.t7",
       "text": "Tool failures & malformed arguments"
      }
     ]
    },
    {
     "id": "L2.m6",
     "title": "Designing good tools",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m6.t1",
       "text": "Names, descriptions & types"
      },
      {
       "id": "L2.m6.t2",
       "text": "Ambiguous & overlapping tools"
      },
      {
       "id": "L2.m6.t3",
       "text": "Too many undifferentiated tools"
      },
      {
       "id": "L2.m6.t4",
       "text": "Treating arguments as untrusted"
      },
      {
       "id": "L2.m6.t5",
       "text": "Tool descriptions are context"
      }
     ]
    },
    {
     "id": "L2.m7",
     "title": "Multi-step LLM workflows",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m7.t1",
       "text": "Beyond prompt → model → answer"
      },
      {
       "id": "L2.m7.t2",
       "text": "Sequential, routed & fan-out patterns"
      },
      {
       "id": "L2.m7.t3",
       "text": "When to split a task"
      },
      {
       "id": "L2.m7.t4",
       "text": "Building by hand, then composing"
      },
      {
       "id": "L2.m7.t5",
       "text": "Workflows vs agents"
      }
     ]
    },
    {
     "id": "L2.m8",
     "title": "Async, concurrency & batching",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m8.t1",
       "text": "When concurrency helps"
      },
      {
       "id": "L2.m8.t2",
       "text": "Running requests concurrently"
      },
      {
       "id": "L2.m8.t3",
       "text": "Bounded concurrency & rate limits"
      },
      {
       "id": "L2.m8.t4",
       "text": "Async and batch execution"
      },
      {
       "id": "L2.m8.t5",
       "text": "The throughput / cost trade-off"
      }
     ]
    },
    {
     "id": "L2.m9",
     "title": "Robustness: retries, timeouts & fallbacks",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m9.t1",
       "text": "Common API failures"
      },
      {
       "id": "L2.m9.t2",
       "text": "What to retry and what to fail fast"
      },
      {
       "id": "L2.m9.t3",
       "text": "Backoff, jitter, timeouts & degradation"
      },
      {
       "id": "L2.m9.t4",
       "text": "Model and provider fallbacks"
      },
      {
       "id": "L2.m9.t5",
       "text": "Failures at the LLM and tool levels"
      },
      {
       "id": "L2.m9.t6",
       "text": "Where reliability logic belongs"
      }
     ]
    },
    {
     "id": "L2.m10",
     "title": "Cost, usage & observability",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m10.t1",
       "text": "What to record per request"
      },
      {
       "id": "L2.m10.t2",
       "text": "Interactions as traces"
      },
      {
       "id": "L2.m10.t3",
       "text": "Finding the failing step"
      },
      {
       "id": "L2.m10.t4",
       "text": "Tracing a full workflow"
      },
      {
       "id": "L2.m10.t5",
       "text": "Logging you can actually debug with"
      }
     ]
    },
    {
     "id": "L2.m11",
     "title": "Other orchestration frameworks",
     "outcome": "",
     "topics": [
      {
       "id": "L2.m11.t1",
       "text": "LangChain is one approach among many"
      },
      {
       "id": "L2.m11.t2",
       "text": "LlamaIndex"
      },
      {
       "id": "L2.m11.t3",
       "text": "Graph & state-machine orchestration"
      },
      {
       "id": "L2.m11.t4",
       "text": "LangGraph"
      },
      {
       "id": "L2.m11.t5",
       "text": "DSPy"
      },
      {
       "id": "L2.m11.t6",
       "text": "Comparing orchestration approaches"
      },
      {
       "id": "L2.m11.t7",
       "text": "Choosing one for your application"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L2.c1",
     "title": "Streaming tool-using assistant",
     "result": "",
     "items": [
      {
       "id": "L2.c1.i1",
       "text": "A streaming assistant with real tools"
      },
      {
       "id": "L2.c1.i2",
       "text": "Sequential or parallel tool use"
      },
      {
       "id": "L2.c1.i3",
       "text": "Structured outputs, retries & timeouts"
      },
      {
       "id": "L2.c1.i4",
       "text": "Recording usage, latency & cost"
      },
      {
       "id": "L2.c1.i5",
       "text": "Building on LangChain, explaining the raw calls"
      },
      {
       "id": "L2.c1.i6",
       "text": "LLM + software + tools + reliability"
      }
     ]
    }
   ]
  },
  {
   "n": 3,
   "id": "L3",
   "title": "Prompt Engineering",
   "phase": "foundations",
   "summary": "Design instructions that make model behaviour reliable: structure, examples, reasoning, system prompts, output control and versioning.",
   "fde": "FDE Phase 2 · Jul 2027",
   "projects": [
    5
   ],
   "twist": "Version the prompts inside your MUS Upgrade Recommendation app and measure before/after on real (sanitised) cases.",
   "resources": [
    {
     "t": "Anthropic prompt engineering guide",
     "u": "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"
    },
    {
     "t": "DeepLearning.AI: Prompt Engineering for Developers",
     "u": "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/"
    },
    {
     "t": "Prompt Engineering Guide",
     "u": "https://www.promptingguide.ai/"
    }
   ],
   "modules": [
    {
     "id": "L3.m1",
     "title": "Anatomy of a prompt",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m1.t1",
       "text": "The parts of a prompt"
      },
      {
       "id": "L3.m1.t2",
       "text": "Roles & instruction priority"
      },
      {
       "id": "L3.m1.t3",
       "text": "Separating instructions from data"
      }
     ]
    },
    {
     "id": "L3.m2",
     "title": "Zero-shot & few-shot prompting",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m2.t1",
       "text": "When examples are needed"
      },
      {
       "id": "L3.m2.t2",
       "text": "Designing few-shot examples"
      },
      {
       "id": "L3.m2.t3",
       "text": "Example quality, diversity & order"
      },
      {
       "id": "L3.m2.t4",
       "text": "Few-shot vs fine-tuning"
      }
     ]
    },
    {
     "id": "L3.m3",
     "title": "Reasoning & decomposition",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m3.t1",
       "text": "When to prompt for reasoning"
      },
      {
       "id": "L3.m3.t2",
       "text": "When reasoning is unnecessary"
      },
      {
       "id": "L3.m3.t3",
       "text": "Decomposing complex tasks"
      },
      {
       "id": "L3.m3.t4",
       "text": "Prompting reasoning models"
      }
     ]
    },
    {
     "id": "L3.m4",
     "title": "System prompt design",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m4.t1",
       "text": "What belongs in a system prompt"
      },
      {
       "id": "L3.m4.t2",
       "text": "Stable rules vs task instructions"
      },
      {
       "id": "L3.m4.t3",
       "text": "Handling missing or out-of-scope input"
      },
      {
       "id": "L3.m4.t4",
       "text": "Lightweight behavioural guardrails"
      }
     ]
    },
    {
     "id": "L3.m5",
     "title": "Controlling output",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m5.t1",
       "text": "Controlling style, length & format"
      },
      {
       "id": "L3.m5.t2",
       "text": "When prompting is not enough"
      },
      {
       "id": "L3.m5.t3",
       "text": "Semantic instruction vs format enforcement"
      }
     ]
    },
    {
     "id": "L3.m6",
     "title": "Prompt reliability & debugging",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m6.t1",
       "text": "Diagnosing prompt failures"
      },
      {
       "id": "L3.m6.t2",
       "text": "Building a small test set"
      },
      {
       "id": "L3.m6.t3",
       "text": "Comparing versions on the same examples"
      },
      {
       "id": "L3.m6.t4",
       "text": "Reducing variance & regressions"
      }
     ]
    },
    {
     "id": "L3.m7",
     "title": "Prompt versioning, cost & caching",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m7.t1",
       "text": "Versioning prompts like code"
      },
      {
       "id": "L3.m7.t2",
       "text": "Comparing on quality, latency & cost"
      },
      {
       "id": "L3.m7.t3",
       "text": "Trimming unnecessary context"
      },
      {
       "id": "L3.m7.t4",
       "text": "Prompt caching & reusable prefixes"
      }
     ]
    },
    {
     "id": "L3.m8",
     "title": "Prompt injection basics",
     "outcome": "",
     "topics": [
      {
       "id": "L3.m8.t1",
       "text": "What prompt injection is"
      },
      {
       "id": "L3.m8.t2",
       "text": "Recognising override attempts"
      },
      {
       "id": "L3.m8.t3",
       "text": "Wording is not a security boundary"
      },
      {
       "id": "L3.m8.t4",
       "text": "Deeper defences come later"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L3.c1",
     "title": "Optimize a Real Prompt",
     "result": "",
     "items": [
      {
       "id": "L3.c1.i1",
       "text": "Choosing a realistic task"
      },
      {
       "id": "L3.c1.i2",
       "text": "A test set and competing prompt versions"
      },
      {
       "id": "L3.c1.i3",
       "text": "Correctness"
      },
      {
       "id": "L3.c1.i4",
       "text": "Instruction following"
      },
      {
       "id": "L3.c1.i5",
       "text": "Output-format adherence"
      },
      {
       "id": "L3.c1.i6",
       "text": "Consistency"
      },
      {
       "id": "L3.c1.i7",
       "text": "Token usage"
      },
      {
       "id": "L3.c1.i8",
       "text": "Latency & cost"
      },
      {
       "id": "L3.c1.i9",
       "text": "Choosing on measurement, not intuition"
      }
     ]
    }
   ]
  },
  {
   "n": 4,
   "id": "L4",
   "title": "Retrieval & RAG",
   "phase": "retrieval",
   "summary": "Ingestion, chunking, embeddings, vector and hybrid search, reranking, grounding with citations and advanced RAG patterns.",
   "fde": "FDE Phase 3 · Aug 2027 (wk 1–3)",
   "projects": [
    6
   ],
   "twist": "Permission-aware RAG over NFS/SMB shares and StorageGRID buckets with ACLs intact: your storage niche.",
   "resources": [
    {
     "t": "pgvector",
     "u": "https://github.com/pgvector/pgvector"
    },
    {
     "t": "Anthropic: Contextual Retrieval",
     "u": "https://www.anthropic.com/news/contextual-retrieval"
    },
    {
     "t": "NetApp AI solutions docs",
     "u": "https://docs.netapp.com/us-en/netapp-solutions-ai/"
    },
    {
     "t": "Ragas (RAG evals)",
     "u": "https://docs.ragas.io/"
    }
   ],
   "modules": [
    {
     "id": "L4.m1",
     "title": "Data ingestion & document processing",
     "outcome": "Convert a real-world document collection into clean, structured data ready for retrieval.",
     "topics": [
      {
       "id": "L4.m1.t1",
       "text": "Extracting from PDFs, HTML & DOCX"
      },
      {
       "id": "L4.m1.t2",
       "text": "Cleaning while keeping structure"
      },
      {
       "id": "L4.m1.t3",
       "text": "Duplicates, updates & re-indexing"
      }
     ]
    },
    {
     "id": "L4.m2",
     "title": "Chunking strategies",
     "outcome": "Choose a sensible chunking strategy based on document structure and query type.",
     "topics": [
      {
       "id": "L4.m2.t1",
       "text": "Why documents must be split"
      },
      {
       "id": "L4.m2.t2",
       "text": "Fixed, recursive, structural & semantic"
      },
      {
       "id": "L4.m2.t3",
       "text": "Size, overlap, boundaries & metadata"
      },
      {
       "id": "L4.m2.t4",
       "text": "Precise chunks vs context-rich chunks"
      }
     ]
    },
    {
     "id": "L4.m3",
     "title": "Embeddings fundamentals",
     "outcome": "Select and use an embedding model appropriate for a retrieval task.",
     "topics": [
      {
       "id": "L4.m3.t1",
       "text": "What an embedding represents"
      },
      {
       "id": "L4.m3.t2",
       "text": "Generating embeddings"
      },
      {
       "id": "L4.m3.t3",
       "text": "Choosing an embedding model"
      },
      {
       "id": "L4.m3.t4",
       "text": "Vector spaces cannot be mixed"
      }
     ]
    },
    {
     "id": "L4.m4",
     "title": "Similarity & semantic search",
     "outcome": "Build semantic search without relying on a vector database and understand exactly what the database will later automate.",
     "topics": [
      {
       "id": "L4.m4.t1",
       "text": "Cosine, dot product & Euclidean"
      },
      {
       "id": "L4.m4.t2",
       "text": "Semantic search from scratch"
      },
      {
       "id": "L4.m4.t3",
       "text": "Semantic similarity vs keyword match"
      },
      {
       "id": "L4.m4.t4",
       "text": "Where semantic search fails"
      }
     ]
    },
    {
     "id": "L4.m5",
     "title": "Vector databases & ANN search",
     "outcome": "Build and query a scalable vector-search index over a real corpus.",
     "topics": [
      {
       "id": "L4.m5.t1",
       "text": "Storing vectors in pgvector or Qdrant"
      },
      {
       "id": "L4.m5.t2",
       "text": "Top-k search with metadata filters"
      },
      {
       "id": "L4.m5.t3",
       "text": "Why ANN search exists"
      },
      {
       "id": "L4.m5.t4",
       "text": "HNSW & IVF trade-offs"
      },
      {
       "id": "L4.m5.t5",
       "text": "Indexing, updates & deletes"
      }
     ]
    },
    {
     "id": "L4.m6",
     "title": "Sparse & hybrid retrieval",
     "outcome": "Choose between dense, sparse, and hybrid retrieval rather than defaulting to vector search for every problem.",
     "topics": [
      {
       "id": "L4.m6.t1",
       "text": "Lexical retrieval & BM25"
      },
      {
       "id": "L4.m6.t2",
       "text": "Sparse vs dense retrieval"
      },
      {
       "id": "L4.m6.t3",
       "text": "Hybrid retrieval with RRF"
      },
      {
       "id": "L4.m6.t4",
       "text": "When hybrid retrieval helps"
      }
     ]
    },
    {
     "id": "L4.m7",
     "title": "RAG architecture & when to use it",
     "outcome": "Decide whether a problem genuinely needs RAG.",
     "topics": [
      {
       "id": "L4.m7.t1",
       "text": "The core RAG pipeline"
      },
      {
       "id": "L4.m7.t2",
       "text": "What RAG solves"
      },
      {
       "id": "L4.m7.t3",
       "text": "When not to use RAG"
      },
      {
       "id": "L4.m7.t4",
       "text": "Retrieval failure vs generation failure"
      }
     ]
    },
    {
     "id": "L4.m8",
     "title": "Baseline RAG from scratch",
     "outcome": "Build a working RAG application without hiding the mechanics behind a framework.",
     "topics": [
      {
       "id": "L4.m8.t1",
       "text": "Building the pipeline by hand"
      },
      {
       "id": "L4.m8.t2",
       "text": "Retrieve, assemble, generate"
      },
      {
       "id": "L4.m8.t3",
       "text": "Prompting for grounded answers"
      },
      {
       "id": "L4.m8.t4",
       "text": "Handling weak or missing context"
      },
      {
       "id": "L4.m8.t5",
       "text": "The effect of k and chunk ordering"
      }
     ]
    },
    {
     "id": "L4.m9",
     "title": "Reranking",
     "outcome": "Improve the quality of context sent to the LLM without simply increasing the number of retrieved chunks.",
     "topics": [
      {
       "id": "L4.m9.t1",
       "text": "Retrieve many, rerank, send the best"
      },
      {
       "id": "L4.m9.t2",
       "text": "Cross-encoder & reranking models"
      },
      {
       "id": "L4.m9.t3",
       "text": "Relevance gained, latency added"
      },
      {
       "id": "L4.m9.t4",
       "text": "When reranking adds little"
      }
     ]
    },
    {
     "id": "L4.m10",
     "title": "Query transformation & RAG-Fusion",
     "outcome": "Transform difficult user questions into better retrieval queries.",
     "topics": [
      {
       "id": "L4.m10.t1",
       "text": "Why the user question is a poor query"
      },
      {
       "id": "L4.m10.t2",
       "text": "Rewriting, expansion, multi-query & HyDE"
      },
      {
       "id": "L4.m10.t3",
       "text": "RAG-Fusion"
      },
      {
       "id": "L4.m10.t4",
       "text": "Handling ambiguous questions"
      },
      {
       "id": "L4.m10.t5",
       "text": "The extra calls it costs"
      },
      {
       "id": "L4.m10.t6",
       "text": "When to skip transformation"
      }
     ]
    },
    {
     "id": "L4.m11",
     "title": "Grounding, citations & abstention",
     "outcome": "Produce answers that are traceable to evidence and can abstain when the evidence is insufficient.",
     "topics": [
      {
       "id": "L4.m11.t1",
       "text": "Answering from evidence"
      },
      {
       "id": "L4.m11.t2",
       "text": "Attaching claims to sources"
      },
      {
       "id": "L4.m11.t3",
       "text": "Citations are not grounding"
      },
      {
       "id": "L4.m11.t4",
       "text": "Abstaining on insufficient evidence"
      },
      {
       "id": "L4.m11.t5",
       "text": "Keeping evidence and synthesis distinct"
      }
     ]
    },
    {
     "id": "L4.m12",
     "title": "RAG variants & advanced patterns",
     "outcome": "Recognize major RAG variants and choose an architecture based on why baseline RAG is failing.",
     "topics": [
      {
       "id": "L4.m12.t1",
       "text": "Naive → Advanced → adaptive RAG"
      },
      {
       "id": "L4.m12.t2",
       "text": "Self-RAG"
      },
      {
       "id": "L4.m12.t3",
       "text": "CRAG (Corrective RAG)"
      },
      {
       "id": "L4.m12.t4",
       "text": "Adaptive RAG"
      },
      {
       "id": "L4.m12.t5",
       "text": "Iterative RAG"
      },
      {
       "id": "L4.m12.t6",
       "text": "Multi-hop RAG"
      },
      {
       "id": "L4.m12.t7",
       "text": "Graph RAG"
      },
      {
       "id": "L4.m12.t8",
       "text": "When Graph RAG is useful"
      },
      {
       "id": "L4.m12.t9",
       "text": "Choosing by failure mode, not novelty"
      }
     ]
    },
    {
     "id": "L4.m13",
     "title": "RAG with frameworks",
     "outcome": "Use RAG frameworks productively while still understanding the retrieval and generation mechanics underneath them.",
     "topics": [
      {
       "id": "L4.m13.t1",
       "text": "Rebuilding with LlamaIndex or LangChain"
      },
      {
       "id": "L4.m13.t2",
       "text": "Indexes, retrievers & query engines"
      },
      {
       "id": "L4.m13.t3",
       "text": "Framework reranking & query transforms"
      },
      {
       "id": "L4.m13.t4",
       "text": "Framework vs hand-built"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L4.c1",
     "title": "Build a Hybrid Search Engine",
     "result": "a working hybrid retrieval system ready to become the retrieval component of a RAG application.",
     "items": [
      {
       "id": "L4.c1.i1",
       "text": "Ingest, chunk, embed & index a real corpus"
      },
      {
       "id": "L4.c1.i2",
       "text": "Dense + BM25 + hybrid retrieval"
      },
      {
       "id": "L4.c1.i3",
       "text": "Deploying a search API or UI"
      }
     ]
    },
    {
     "id": "L4.c2",
     "title": "Deploy an Advanced RAG Application",
     "result": "a complete RAG application that goes substantially beyond a basic retrieve → stuff context → generate demo.",
     "items": [
      {
       "id": "L4.c2.i1",
       "text": "A document Q&A app end to end"
      },
      {
       "id": "L4.c2.i2",
       "text": "A baseline plus one real improvement"
      },
      {
       "id": "L4.c2.i3",
       "text": "Degrading gracefully on weak evidence"
      },
      {
       "id": "L4.c2.i4",
       "text": "Tracking latency, tokens & cost"
      },
      {
       "id": "L4.c2.i5",
       "text": "Deploying as an API or UI"
      }
     ]
    }
   ]
  },
  {
   "n": 5,
   "id": "L5",
   "title": "AI Agents & MCP",
   "phase": "agentic",
   "summary": "Agent loops, planning, tool design, MCP, memory, multi-agent patterns, LangGraph, sandboxing and failure recovery.",
   "fde": "FDE Phase 3 · Sep–Oct 2027 (wk 8–11)",
   "projects": [
    4,
    5
   ],
   "twist": "Ship a read-only ONTAP + StorageGRID MCP server, then an upgrade-advisor agent with a human approval step.",
   "resources": [
    {
     "t": "Hugging Face Agents Course",
     "u": "https://huggingface.co/learn/agents-course"
    },
    {
     "t": "Hugging Face MCP Course",
     "u": "https://huggingface.co/learn/mcp-course"
    },
    {
     "t": "Model Context Protocol",
     "u": "https://modelcontextprotocol.io/"
    },
    {
     "t": "LangGraph docs",
     "u": "https://langchain-ai.github.io/langgraph/"
    },
    {
     "t": "Anthropic: Building effective agents",
     "u": "https://www.anthropic.com/engineering/building-effective-agents"
    }
   ],
   "modules": [
    {
     "id": "L5.m1",
     "title": "What is an agent?",
     "outcome": "Decide whether a problem genuinely requires an agent.",
     "topics": [
      {
       "id": "L5.m1.t1",
       "text": "The agent loop"
      },
      {
       "id": "L5.m1.t2",
       "text": "Call vs chain vs workflow vs agent"
      },
      {
       "id": "L5.m1.t3",
       "text": "Where agents are useful"
      },
      {
       "id": "L5.m1.t4",
       "text": "When a workflow is better"
      },
      {
       "id": "L5.m1.t5",
       "text": "The components of an agent"
      }
     ]
    },
    {
     "id": "L5.m2",
     "title": "ReAct, planning & reflection",
     "outcome": "Build an agent capable of solving a multi-step task without hard-coding its exact execution path.",
     "topics": [
      {
       "id": "L5.m2.t1",
       "text": "The ReAct pattern"
      },
      {
       "id": "L5.m2.t2",
       "text": "Writing the loop by hand first"
      },
      {
       "id": "L5.m2.t3",
       "text": "Step-by-step vs plan-first"
      },
      {
       "id": "L5.m2.t4",
       "text": "Decomposing and revising plans"
      },
      {
       "id": "L5.m2.t5",
       "text": "Reflection & self-correction"
      },
      {
       "id": "L5.m2.t6",
       "text": "Stopping conditions & loop protection"
      },
      {
       "id": "L5.m2.t7",
       "text": "What planning costs"
      }
     ]
    },
    {
     "id": "L5.m3",
     "title": "Tools for agents",
     "outcome": "Give an agent useful capabilities without giving it uncontrolled access to the underlying application.",
     "topics": [
      {
       "id": "L5.m3.t1",
       "text": "From tool calling to agentic tool use"
      },
      {
       "id": "L5.m3.t2",
       "text": "Designing tools for agents"
      },
      {
       "id": "L5.m3.t3",
       "text": "Improving selection & arguments"
      },
      {
       "id": "L5.m3.t4",
       "text": "Sequential, parallel & repeated calls"
      },
      {
       "id": "L5.m3.t5",
       "text": "Recovering from tool failures"
      },
      {
       "id": "L5.m3.t6",
       "text": "Limiting tool-result size"
      },
      {
       "id": "L5.m3.t7",
       "text": "Read-only vs consequential tools"
      }
     ]
    },
    {
     "id": "L5.m4",
     "title": "MCP (Model Context Protocol)",
     "outcome": "Build a reusable MCP integration that can expose a real system to compatible AI applications.",
     "topics": [
      {
       "id": "L5.m4.t1",
       "text": "Why MCP exists"
      },
      {
       "id": "L5.m4.t2",
       "text": "Host → client → server"
      },
      {
       "id": "L5.m4.t3",
       "text": "Tool calling vs MCP"
      },
      {
       "id": "L5.m4.t4",
       "text": "Building an MCP server"
      },
      {
       "id": "L5.m4.t5",
       "text": "Schemas, transports & auth"
      },
      {
       "id": "L5.m4.t6",
       "text": "Building and connecting a client"
      },
      {
       "id": "L5.m4.t7",
       "text": "Permissions & untrusted servers"
      }
     ]
    },
    {
     "id": "L5.m5",
     "title": "Memory basics",
     "outcome": "Build an agent that remembers relevant information during and across interactions.",
     "topics": [
      {
       "id": "L5.m5.t1",
       "text": "History, state, short- & long-term memory"
      },
      {
       "id": "L5.m5.t2",
       "text": "Short-term memory"
      },
      {
       "id": "L5.m5.t3",
       "text": "Long-term memory"
      },
      {
       "id": "L5.m5.t4",
       "text": "Storing what is worth keeping"
      },
      {
       "id": "L5.m5.t5",
       "text": "Retrieving only relevant memories"
      },
      {
       "id": "L5.m5.t6",
       "text": "Write → retrieve → update → forget"
      },
      {
       "id": "L5.m5.t7",
       "text": "Trimming & summarizing growth"
      },
      {
       "id": "L5.m5.t8",
       "text": "Offloading comes later"
      }
     ]
    },
    {
     "id": "L5.m6",
     "title": "Multi-agent architectures",
     "outcome": "Design multi-agent systems only when decomposition or specialization actually justifies the additional complexity.",
     "topics": [
      {
       "id": "L5.m6.t1",
       "text": "Why more than one agent"
      },
      {
       "id": "L5.m6.t2",
       "text": "Common patterns"
      },
      {
       "id": "L5.m6.t3",
       "text": "Orchestrator → workers"
      },
      {
       "id": "L5.m6.t4",
       "text": "Sequential handoffs"
      },
      {
       "id": "L5.m6.t5",
       "text": "Parallel specialists"
      },
      {
       "id": "L5.m6.t6",
       "text": "Hierarchical supervisor/worker"
      },
      {
       "id": "L5.m6.t7",
       "text": "Building an orchestrator"
      },
      {
       "id": "L5.m6.t8",
       "text": "Passing state & aggregating output"
      },
      {
       "id": "L5.m6.t9",
       "text": "Worker failure & escalation"
      },
      {
       "id": "L5.m6.t10",
       "text": "What goes wrong with many agents"
      },
      {
       "id": "L5.m6.t11",
       "text": "A2A vs MCP"
      },
      {
       "id": "L5.m6.t12",
       "text": "When one strong agent is better"
      }
     ]
    },
    {
     "id": "L5.m7",
     "title": "Building agents with LangGraph",
     "outcome": "Build a controllable, stateful, resumable agent with explicit execution logic.",
     "topics": [
      {
       "id": "L5.m7.t1",
       "text": "What LangGraph is for"
      },
      {
       "id": "L5.m7.t2",
       "text": "State, nodes & edges"
      },
      {
       "id": "L5.m7.t3",
       "text": "Building nodes"
      },
      {
       "id": "L5.m7.t4",
       "text": "Conditional edges"
      },
      {
       "id": "L5.m7.t5",
       "text": "Loops for retries & iteration"
      },
      {
       "id": "L5.m7.t6",
       "text": "Checkpointing & persistence"
      },
      {
       "id": "L5.m7.t7",
       "text": "Resuming long runs"
      },
      {
       "id": "L5.m7.t8",
       "text": "Human-in-the-loop interrupts"
      },
      {
       "id": "L5.m7.t9",
       "text": "Inspecting state to debug"
      },
      {
       "id": "L5.m7.t10",
       "text": "When a graph beats a loop"
      }
     ]
    },
    {
     "id": "L5.m8",
     "title": "Sandboxed execution",
     "outcome": "Give an agent code-execution capabilities without exposing the host system unnecessarily.",
     "topics": [
      {
       "id": "L5.m8.t1",
       "text": "Why generated code must not run in-process"
      },
      {
       "id": "L5.m8.t2",
       "text": "Sandboxes: E2B, Modal & containers"
      },
      {
       "id": "L5.m8.t3",
       "text": "Restricting filesystem, network & time"
      },
      {
       "id": "L5.m8.t4",
       "text": "Capturing output safely"
      },
      {
       "id": "L5.m8.t5",
       "text": "Reducing the blast radius"
      }
     ]
    },
    {
     "id": "L5.m9",
     "title": "Agent reliability, UX & failure recovery",
     "outcome": "Build agents that fail predictably, recover gracefully, and keep the user informed and in control.",
     "topics": [
      {
       "id": "L5.m9.t1",
       "text": "Common agent failures"
      },
      {
       "id": "L5.m9.t2",
       "text": "Step, time, retry & cost budgets"
      },
      {
       "id": "L5.m9.t3",
       "text": "Idempotent operations"
      },
      {
       "id": "L5.m9.t4",
       "text": "Persisting state to resume"
      },
      {
       "id": "L5.m9.t5",
       "text": "Fallbacks & human escalation"
      },
      {
       "id": "L5.m9.t6",
       "text": "Surfacing progress to users"
      },
      {
       "id": "L5.m9.t7",
       "text": "Cancel, pause, resume, redirect"
      },
      {
       "id": "L5.m9.t8",
       "text": "Understandable without exposing reasoning"
      }
     ]
    },
    {
     "id": "L5.m10",
     "title": "Agent frameworks & libraries",
     "outcome": "Understand the agent-framework landscape and choose a framework based on architecture rather than popularity.",
     "topics": [
      {
       "id": "L5.m10.t1",
       "text": "One agent, several frameworks"
      },
      {
       "id": "L5.m10.t2",
       "text": "Graph-based, stateful orchestration"
      },
      {
       "id": "L5.m10.t3",
       "text": "Where explicit control flow wins"
      },
      {
       "id": "L5.m10.t4",
       "text": "Google's ADK"
      },
      {
       "id": "L5.m10.t5",
       "text": "Building, debugging & deploying agents"
      },
      {
       "id": "L5.m10.t6",
       "text": "Crews and Flows"
      },
      {
       "id": "L5.m10.t7",
       "text": "Role-based vs graph orchestration"
      },
      {
       "id": "L5.m10.t8",
       "text": "Agents, Teams & Workflows"
      },
      {
       "id": "L5.m10.t9",
       "text": "The production runtime layer"
      },
      {
       "id": "L5.m10.t10",
       "text": "Code-first agents with handoffs"
      },
      {
       "id": "L5.m10.t11",
       "text": "Lightweight SDK vs graph frameworks"
      },
      {
       "id": "L5.m10.t12",
       "text": "Abstraction level"
      },
      {
       "id": "L5.m10.t13",
       "text": "Control over execution"
      },
      {
       "id": "L5.m10.t14",
       "text": "State & persistence"
      },
      {
       "id": "L5.m10.t15",
       "text": "Multi-agent support"
      },
      {
       "id": "L5.m10.t16",
       "text": "Tool integrations"
      },
      {
       "id": "L5.m10.t17",
       "text": "MCP & A2A support"
      },
      {
       "id": "L5.m10.t18",
       "text": "Debugging & observability"
      },
      {
       "id": "L5.m10.t19",
       "text": "Deployment"
      },
      {
       "id": "L5.m10.t20",
       "text": "Vendor & model flexibility"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L5.c1",
     "title": "Build a Production-Style Agent",
     "result": "a real agent that demonstrates planning + tools + state + recovery + controlled autonomy, not merely an LLM wrapped in a while loop.",
     "items": [
      {
       "id": "L5.c1.i1",
       "text": "Choosing a substantial project"
      },
      {
       "id": "L5.c1.i2",
       "text": "Planner → Researcher → Analyst → Writer"
      },
      {
       "id": "L5.c1.i3",
       "text": "Dynamic planning, state & retries"
      },
      {
       "id": "L5.c1.i4",
       "text": "A server plus an agent that uses it"
      },
      {
       "id": "L5.c1.i5",
       "text": "Plan → write → run → inspect → fix"
      },
      {
       "id": "L5.c1.i6",
       "text": "Capstone requirements"
      },
      {
       "id": "L5.c1.i7",
       "text": "At least three useful tools"
      },
      {
       "id": "L5.c1.i8",
       "text": "Multi-step autonomous execution"
      },
      {
       "id": "L5.c1.i9",
       "text": "Explicit state"
      },
      {
       "id": "L5.c1.i10",
       "text": "Stopping conditions"
      },
      {
       "id": "L5.c1.i11",
       "text": "Failure recovery"
      },
      {
       "id": "L5.c1.i12",
       "text": "Logs & progress visibility"
      },
      {
       "id": "L5.c1.i13",
       "text": "A human approval point"
      },
      {
       "id": "L5.c1.i14",
       "text": "One framework, explained from first principles"
      }
     ]
    }
   ]
  },
  {
   "n": 6,
   "id": "L6",
   "title": "Context Engineering",
   "phase": "agentic",
   "summary": "Treat the context window as a budget: selection, compaction, memory offloading, tool-output management, caching and harness design.",
   "fde": "FDE Phase 3 · Oct 2027 (wk 12–13)",
   "projects": [
    5
   ],
   "twist": "Compact huge AutoSupport-style logs before they reach the model, while keeping exact versions and IDs verbatim.",
   "resources": [
    {
     "t": "Anthropic: Effective context engineering",
     "u": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
    },
    {
     "t": "Model Context Protocol",
     "u": "https://modelcontextprotocol.io/"
    }
   ],
   "modules": [
    {
     "id": "L6.m1",
     "title": "The context window as a resource",
     "outcome": "Diagnose when model degradation is really a context-management problem.",
     "topics": [
      {
       "id": "L6.m1.t1",
       "text": "Context as a budget"
      },
      {
       "id": "L6.m1.t2",
       "text": "Context rot & lost-in-the-middle"
      },
      {
       "id": "L6.m1.t3",
       "text": "Inspecting what actually enters"
      },
      {
       "id": "L6.m1.t4",
       "text": "Allocating the budget"
      }
     ]
    },
    {
     "id": "L6.m2",
     "title": "Context selection & assembly",
     "outcome": "Construct the smallest useful context for the current model decision.",
     "topics": [
      {
       "id": "L6.m2.t1",
       "text": "Assembling the window deliberately"
      },
      {
       "id": "L6.m2.t2",
       "text": "Always present, retrieved, or excluded"
      },
      {
       "id": "L6.m2.t3",
       "text": "Prioritising what matters"
      },
      {
       "id": "L6.m2.t4",
       "text": "Ordering so sources stay distinguishable"
      },
      {
       "id": "L6.m2.t5",
       "text": "Cutting redundant & stale context"
      }
     ]
    },
    {
     "id": "L6.m3",
     "title": "Compression & compaction",
     "outcome": "Reduce context size without losing task-critical information.",
     "topics": [
      {
       "id": "L6.m3.t1",
       "text": "Summarizing history without losing goals"
      },
      {
       "id": "L6.m3.t2",
       "text": "Compacting large tool outputs"
      },
      {
       "id": "L6.m3.t3",
       "text": "Rolling & hierarchical summaries"
      },
      {
       "id": "L6.m3.t4",
       "text": "Preserving exact structured data"
      },
      {
       "id": "L6.m3.t5",
       "text": "Reduction vs information loss"
      }
     ]
    },
    {
     "id": "L6.m4",
     "title": "Memory & state offloading",
     "outcome": "Build systems that do not require the entire task history to remain inside the model’s context.",
     "topics": [
      {
       "id": "L6.m4.t1",
       "text": "Scratchpads, files & external stores"
      },
      {
       "id": "L6.m4.t2",
       "text": "Active context vs stored context"
      },
      {
       "id": "L6.m4.t3",
       "text": "Persisting plans & progress"
      },
      {
       "id": "L6.m4.t4",
       "text": "Note-taking agents"
      },
      {
       "id": "L6.m4.t5",
       "text": "Remembering vs freeing space"
      }
     ]
    },
    {
     "id": "L6.m5",
     "title": "Long-context strategies",
     "outcome": "Choose an appropriate strategy for very long documents, conversations, and agent runs.",
     "topics": [
      {
       "id": "L6.m5.t1",
       "text": "Why big windows do not solve it"
      },
      {
       "id": "L6.m5.t2",
       "text": "Managing lost-in-the-middle"
      },
      {
       "id": "L6.m5.t3",
       "text": "Stuffing vs retrieval vs summarization"
      },
      {
       "id": "L6.m5.t4",
       "text": "More context or better context"
      }
     ]
    },
    {
     "id": "L6.m6",
     "title": "Tool context management",
     "outcome": "Keep tool-heavy agents coherent without letting their action history overwhelm the context.",
     "topics": [
      {
       "id": "L6.m6.t1",
       "text": "Tool definitions compete for space"
      },
      {
       "id": "L6.m6.t2",
       "text": "Exposing only relevant tools"
      },
      {
       "id": "L6.m6.t3",
       "text": "Filtering large tool outputs"
      },
      {
       "id": "L6.m6.t4",
       "text": "Keeping full results externally"
      },
      {
       "id": "L6.m6.t5",
       "text": "Stopping observation build-up"
      }
     ]
    },
    {
     "id": "L6.m7",
     "title": "Context caching & efficiency",
     "outcome": "Make large-context applications more efficient without sacrificing quality.",
     "topics": [
      {
       "id": "L6.m7.t1",
       "text": "The cost of resending static context"
      },
      {
       "id": "L6.m7.t2",
       "text": "Structuring for cache hits"
      },
      {
       "id": "L6.m7.t3",
       "text": "Stable context vs changing state"
      },
      {
       "id": "L6.m7.t4",
       "text": "Cutting redundant tokens"
      },
      {
       "id": "L6.m7.t5",
       "text": "Measuring cache utilization"
      }
     ]
    },
    {
     "id": "L6.m8",
     "title": "Harness engineering",
     "outcome": "Design a harness that keeps an agent productive and on track across long tasks that no single context window can hold.",
     "topics": [
      {
       "id": "L6.m8.t1",
       "text": "What an agent harness is"
      },
      {
       "id": "L6.m8.t2",
       "text": "Harness problems vs model problems"
      },
      {
       "id": "L6.m8.t3",
       "text": "Designing the agent loop"
      },
      {
       "id": "L6.m8.t4",
       "text": "What the harness enforces"
      },
      {
       "id": "L6.m8.t5",
       "text": "Work across many context windows"
      },
      {
       "id": "L6.m8.t6",
       "text": "Durable artifacts as the source of truth"
      },
      {
       "id": "L6.m8.t7",
       "text": "Self-run feedback loops"
      },
      {
       "id": "L6.m8.t8",
       "text": "An environment agents can read"
      },
      {
       "id": "L6.m8.t9",
       "text": "Sub-agents for isolated context"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L6.c1",
     "title": "Context-Managed Long-Horizon Agent",
     "result": "an agent that stays useful across a long, tool-heavy session because its context is actively managed.",
     "items": [
      {
       "id": "L6.c1.i1",
       "text": "A long task that degrades naively"
      },
      {
       "id": "L6.c1.i2",
       "text": "An explicit context budget"
      },
      {
       "id": "L6.c1.i3",
       "text": "Compaction, offloading & retrieval"
      },
      {
       "id": "L6.c1.i4",
       "text": "Wrapping the agent in a harness"
      },
      {
       "id": "L6.c1.i5",
       "text": "Holding the goal across a long run"
      },
      {
       "id": "L6.c1.i6",
       "text": "Managed vs keep-everything comparison"
      }
     ]
    }
   ]
  },
  {
   "n": 7,
   "id": "L7",
   "title": "LLM Evaluations",
   "phase": "trust",
   "summary": "Move past vibe-testing: golden datasets, LLM-as-judge, offline and online evals, regression gates, RAG and agent evals.",
   "fde": "FDE Phase 3 · Aug–Sep 2027 (wk 4–7)",
   "projects": [
    4,
    5,
    6
   ],
   "twist": "Golden set of upgrade scenarios: zero invented ONTAP versions is a hard pass/fail rule.",
   "resources": [
    {
     "t": "Hamel Husain: Your AI product needs evals",
     "u": "https://hamel.dev/blog/posts/evals/"
    },
    {
     "t": "Eugene Yan: Evals",
     "u": "https://eugeneyan.com/writing/evals/"
    },
    {
     "t": "Ragas docs",
     "u": "https://docs.ragas.io/"
    }
   ],
   "modules": [
    {
     "id": "L7.m1",
     "title": "Introduction to LLM evaluations",
     "outcome": "Understand the foundational need for and workflow of LLM evaluations compared to traditional software testing.",
     "topics": [
      {
       "id": "L7.m1.t1",
       "text": "Pitfalls of vibe testing"
      },
      {
       "id": "L7.m1.t2",
       "text": "Deterministic vs probabilistic testing"
      },
      {
       "id": "L7.m1.t3",
       "text": "Model evals vs application evals"
      },
      {
       "id": "L7.m1.t4",
       "text": "The end-to-end evaluation workflow"
      }
     ]
    },
    {
     "id": "L7.m2",
     "title": "Evaluation methods & paradigms",
     "outcome": "Select the appropriate evaluation execution method and paradigm for a given LLM testing scenario.",
     "topics": [
      {
       "id": "L7.m2.t1",
       "text": "Programmatic, human & LLM-as-a-Judge"
      },
      {
       "id": "L7.m2.t2",
       "text": "Reference-based vs reference-free"
      },
      {
       "id": "L7.m2.t3",
       "text": "When a Golden Dataset is required"
      },
      {
       "id": "L7.m2.t4",
       "text": "Matching method to behaviour"
      }
     ]
    },
    {
     "id": "L7.m3",
     "title": "Offline vs online evaluations",
     "outcome": "Design a dual-layer evaluation strategy that catches regressions before release and monitors quality after deployment.",
     "topics": [
      {
       "id": "L7.m3.t1",
       "text": "Offline suites for pre-release testing"
      },
      {
       "id": "L7.m3.t2",
       "text": "Post-deployment production risks"
      },
      {
       "id": "L7.m3.t3",
       "text": "System metrics vs quality metrics"
      },
      {
       "id": "L7.m3.t4",
       "text": "Continuous online evaluation pipeline"
      },
      {
       "id": "L7.m3.t5",
       "text": "Feeding failures back offline"
      }
     ]
    },
    {
     "id": "L7.m4",
     "title": "Model evaluations & benchmarking",
     "outcome": "Critically assess public LLM benchmarks and understand how core model capabilities are formally measured.",
     "topics": [
      {
       "id": "L7.m4.t1",
       "text": "Core LLM capabilities"
      },
      {
       "id": "L7.m4.t2",
       "text": "Anatomy of a benchmark"
      },
      {
       "id": "L7.m4.t3",
       "text": "Public leaderboards"
      },
      {
       "id": "L7.m4.t4",
       "text": "Benchmark pitfalls"
      }
     ]
    },
    {
     "id": "L7.m5",
     "title": "The evolution of knowledge benchmarks",
     "outcome": "Understand the progression of knowledge benchmarks and select appropriate tests for increasingly capable models.",
     "topics": [
      {
       "id": "L7.m5.t1",
       "text": "From MMLU to harder knowledge tests"
      },
      {
       "id": "L7.m5.t2",
       "text": "Human exams as benchmarks"
      },
      {
       "id": "L7.m5.t3",
       "text": "GPQA, MMLU-Pro, SimpleQA, HLE"
      },
      {
       "id": "L7.m5.t4",
       "text": "Why benchmarks keep getting harder"
      }
     ]
    },
    {
     "id": "L7.m6",
     "title": "Custom model evaluations",
     "outcome": "Evaluate and select the most capable and cost-effective foundation model for a specific application.",
     "topics": [
      {
       "id": "L7.m6.t1",
       "text": "Evaluating on your actual task"
      },
      {
       "id": "L7.m6.t2",
       "text": "Shortlisting candidate models"
      },
      {
       "id": "L7.m6.t3",
       "text": "Building a custom eval dataset"
      },
      {
       "id": "L7.m6.t4",
       "text": "Like-for-like model comparison"
      },
      {
       "id": "L7.m6.t5",
       "text": "Estimating usage & token cost"
      },
      {
       "id": "L7.m6.t6",
       "text": "Quality / latency / cost trade-off"
      }
     ]
    },
    {
     "id": "L7.m7",
     "title": "Building an eval suite & regression testing",
     "outcome": "Build an automated evaluation suite that prevents regressions and improves continuously from real-world usage.",
     "topics": [
      {
       "id": "L7.m7.t1",
       "text": "Component, pipeline & application levels"
      },
      {
       "id": "L7.m7.t2",
       "text": "Versioning tests, configs & results"
      },
      {
       "id": "L7.m7.t3",
       "text": "Experiment tracking & baselines"
      },
      {
       "id": "L7.m7.t4",
       "text": "CI/CD quality gates"
      },
      {
       "id": "L7.m7.t5",
       "text": "Self-improving golden dataset"
      },
      {
       "id": "L7.m7.t6",
       "text": "Quality alongside latency & cost"
      }
     ]
    },
    {
     "id": "L7.m8",
     "title": "RAG Evals",
     "outcome": "Evaluate a RAG application comprehensively across retrieval quality, generator behavior, pipeline interaction, user-facing quality, operational performance, and safety.",
     "topics": [
      {
       "id": "L7.m8.t1",
       "text": "Four levels of RAG evaluation"
      },
      {
       "id": "L7.m8.t2",
       "text": "Evaluating the retriever alone"
      },
      {
       "id": "L7.m8.t3",
       "text": "Diagnosing missed & noisy retrieval"
      },
      {
       "id": "L7.m8.t4",
       "text": "Retrieval metrics"
      },
      {
       "id": "L7.m8.t5",
       "text": "Building the Golden Dataset"
      },
      {
       "id": "L7.m8.t6",
       "text": "Evaluating the generator alone"
      },
      {
       "id": "L7.m8.t7",
       "text": "Detecting unfaithful answers"
      },
      {
       "id": "L7.m8.t8",
       "text": "Component tests with DeepEval & RAGAS"
      },
      {
       "id": "L7.m8.t9",
       "text": "The full retrieve → generate pipeline"
      },
      {
       "id": "L7.m8.t10",
       "text": "The RAG Triad"
      },
      {
       "id": "L7.m8.t11",
       "text": "Contextual Relevancy"
      },
      {
       "id": "L7.m8.t12",
       "text": "Faithfulness"
      },
      {
       "id": "L7.m8.t13",
       "text": "Answer Relevance"
      },
      {
       "id": "L7.m8.t14",
       "text": "When good components interact badly"
      },
      {
       "id": "L7.m8.t15",
       "text": "Diagnosing pipeline-level failures"
      },
      {
       "id": "L7.m8.t16",
       "text": "Locating the root failure"
      },
      {
       "id": "L7.m8.t17",
       "text": "Evaluating from the user's perspective"
      },
      {
       "id": "L7.m8.t18",
       "text": "Factual correctness"
      },
      {
       "id": "L7.m8.t19",
       "text": "Answer completeness"
      },
      {
       "id": "L7.m8.t20",
       "text": "Tone, format & citation behaviour"
      },
      {
       "id": "L7.m8.t21",
       "text": "Operational metrics per query"
      },
      {
       "id": "L7.m8.t22",
       "text": "Harmful & disallowed responses"
      },
      {
       "id": "L7.m8.t23",
       "text": "PII protection & redaction"
      },
      {
       "id": "L7.m8.t24",
       "text": "Direct & indirect prompt injection"
      },
      {
       "id": "L7.m8.t25",
       "text": "Jailbreak attempts"
      },
      {
       "id": "L7.m8.t26",
       "text": "Poisoned retrieval content"
      }
     ]
    },
    {
     "id": "L7.m9",
     "title": "Agent Evals",
     "outcome": "Systematically evaluate whether an agent makes good decisions, uses tools correctly, completes tasks efficiently, recovers from failures, and remains within its security boundaries.",
     "topics": [
      {
       "id": "L7.m9.t1",
       "text": "Six dimensions of agent evaluation"
      },
      {
       "id": "L7.m9.t2",
       "text": "Why the final answer is not enough"
      },
      {
       "id": "L7.m9.t3",
       "text": "Tool selection"
      },
      {
       "id": "L7.m9.t4",
       "text": "Tool argument correctness"
      },
      {
       "id": "L7.m9.t5",
       "text": "Trajectory quality"
      },
      {
       "id": "L7.m9.t6",
       "text": "Loops, redundancy & early exit"
      },
      {
       "id": "L7.m9.t7",
       "text": "Task-completion success rate"
      },
      {
       "id": "L7.m9.t8",
       "text": "Injecting realistic failures"
      },
      {
       "id": "L7.m9.t9",
       "text": "Noticing failure & choosing recovery"
      },
      {
       "id": "L7.m9.t10",
       "text": "Retry, fall back, replan, escalate"
      },
      {
       "id": "L7.m9.t11",
       "text": "Measuring recovery, not just success"
      },
      {
       "id": "L7.m9.t12",
       "text": "Unauthorized & destructive actions"
      },
      {
       "id": "L7.m9.t13",
       "text": "Approval gates & permission boundaries"
      },
      {
       "id": "L7.m9.t14",
       "text": "Resistance to prompt injection"
      },
      {
       "id": "L7.m9.t15",
       "text": "Secret extraction & scope escape"
      },
      {
       "id": "L7.m9.t16",
       "text": "Cybersecurity capability benchmarks"
      },
      {
       "id": "L7.m9.t17",
       "text": "Outcome quality vs execution efficiency"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L7.c1",
     "title": "Eval harness for an upgrade assistant",
     "result": "a plain-Python eval suite with a golden set, deterministic checks and an LLM-judge, wired into CI as a regression gate.",
     "items": [
      {
       "id": "L7.c1.i1",
       "text": "Write 30 golden upgrade scenarios (synthetic data)"
      },
      {
       "id": "L7.c1.i2",
       "text": "Deterministic checks: valid ONTAP version strings, no invented versions"
      },
      {
       "id": "L7.c1.i3",
       "text": "LLM-as-judge rubric for explanation quality, with spot-checked agreement"
      },
      {
       "id": "L7.c1.i4",
       "text": "Run in CI on every prompt or model change; fail the build on regression"
      },
      {
       "id": "L7.c1.i5",
       "text": "Write up the error analysis: top 3 failure modes and fixes"
      }
     ]
    }
   ]
  },
  {
   "n": 8,
   "id": "L8",
   "title": "AI Security",
   "phase": "trust",
   "summary": "Threat-model LLM, RAG and agent systems: prompt injection, exfiltration, guardrails, tool permissions, PII, red teaming and governance.",
   "fde": "FDE Phase 3 · Nov 2027 (wk 14–16)",
   "projects": [
    5,
    6,
    8
   ],
   "twist": "Your Palo Alto background is rare here: egress control, segmentation and least-privilege tools for AI workloads.",
   "resources": [
    {
     "t": "OWASP Top 10 for LLM Apps",
     "u": "https://genai.owasp.org/llm-top-10/"
    },
    {
     "t": "NIST AI Risk Management Framework",
     "u": "https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
     "t": "PAN-OS docs",
     "u": "https://docs.paloaltonetworks.com/pan-os"
    }
   ],
   "modules": [
    {
     "id": "L8.m1",
     "title": "AI threat model",
     "outcome": "Threat-model an LLM application before adding defenses.",
     "topics": [
      {
       "id": "L8.m1.t1",
       "text": "How the attack surface changes"
      },
      {
       "id": "L8.m1.t2",
       "text": "Trust boundaries"
      },
      {
       "id": "L8.m1.t3",
       "text": "Model output is untrusted"
      }
     ]
    },
    {
     "id": "L8.m2",
     "title": "Prompt injection & data exfiltration",
     "outcome": "Build applications that remain safe even when malicious instructions reach the model.",
     "topics": [
      {
       "id": "L8.m2.t1",
       "text": "Direct vs indirect injection"
      },
      {
       "id": "L8.m2.t2",
       "text": "What injection attacks attempt"
      },
      {
       "id": "L8.m2.t3",
       "text": "Untrusted input + tools + an exit path"
      },
      {
       "id": "L8.m2.t4",
       "text": "Layered defences"
      },
      {
       "id": "L8.m2.t5",
       "text": "Why \"ignore malicious instructions\" fails"
      }
     ]
    },
    {
     "id": "L8.m3",
     "title": "Jailbreaks, guardrails & moderation",
     "outcome": "Reduce unsafe model behavior without relying on a single defensive prompt.",
     "topics": [
      {
       "id": "L8.m3.t1",
       "text": "Jailbreaks vs injection"
      },
      {
       "id": "L8.m3.t2",
       "text": "Input & output guardrails"
      },
      {
       "id": "L8.m3.t3",
       "text": "Why one layer is not enough"
      },
      {
       "id": "L8.m3.t4",
       "text": "Testing against obfuscated input"
      }
     ]
    },
    {
     "id": "L8.m4",
     "title": "Agent & tool security",
     "outcome": "Give agents useful autonomy without giving them unrestricted control over real systems.",
     "topics": [
      {
       "id": "L8.m4.t1",
       "text": "Least privilege for agents"
      },
      {
       "id": "L8.m4.t2",
       "text": "Read-only vs consequential actions"
      },
      {
       "id": "L8.m4.t3",
       "text": "Validating tool use outside the LLM"
      },
      {
       "id": "L8.m4.t4",
       "text": "Human approval for irreversible actions"
      },
      {
       "id": "L8.m4.t5",
       "text": "Step, runtime & cost limits"
      },
      {
       "id": "L8.m4.t6",
       "text": "Sandboxing generated code"
      }
     ]
    },
    {
     "id": "L8.m5",
     "title": "RAG & knowledge security",
     "outcome": "Secure the knowledge layer underneath a RAG application.",
     "topics": [
      {
       "id": "L8.m5.t1",
       "text": "Retrieved documents are data, not instructions"
      },
      {
       "id": "L8.m5.t2",
       "text": "Retrieval poisoning"
      },
      {
       "id": "L8.m5.t3",
       "text": "Document-level permissions"
      },
      {
       "id": "L8.m5.t4",
       "text": "Preventing cross-tenant leakage"
      },
      {
       "id": "L8.m5.t5",
       "text": "Preserving provenance"
      }
     ]
    },
    {
     "id": "L8.m6",
     "title": "Data privacy, PII & secrets",
     "outcome": "Minimize the amount of sensitive information exposed throughout an AI system.",
     "topics": [
      {
       "id": "L8.m6.t1",
       "text": "Identifying sensitive data"
      },
      {
       "id": "L8.m6.t2",
       "text": "Redaction & minimization"
      },
      {
       "id": "L8.m6.t3",
       "text": "Keeping PII out of logs & traces"
      },
      {
       "id": "L8.m6.t4",
       "text": "Retention, deletion & residency"
      },
      {
       "id": "L8.m6.t5",
       "text": "Private connectivity & zero retention"
      },
      {
       "id": "L8.m6.t6",
       "text": "Protecting secrets from the model"
      }
     ]
    },
    {
     "id": "L8.m7",
     "title": "Red teaming AI systems",
     "outcome": "Test defenses adversarially instead of assuming they work.",
     "topics": [
      {
       "id": "L8.m7.t1",
       "text": "Building adversarial test suites"
      },
      {
       "id": "L8.m7.t2",
       "text": "Attacking RAG through the corpus"
      },
      {
       "id": "L8.m7.t3",
       "text": "Attacking agents through their tools"
      },
      {
       "id": "L8.m7.t4",
       "text": "Vulnerabilities become regression tests"
      },
      {
       "id": "L8.m7.t5",
       "text": "Attack-success & leakage rates"
      }
     ]
    },
    {
     "id": "L8.m8",
     "title": "Responsible AI & governance",
     "outcome": "Recognize when an AI application creates governance or compliance obligations.",
     "topics": [
      {
       "id": "L8.m8.t1",
       "text": "Bias, transparency & human oversight"
      },
      {
       "id": "L8.m8.t2",
       "text": "Documenting use, limits & risks"
      },
      {
       "id": "L8.m8.t3",
       "text": "The EU AI Act & India's DPDP"
      },
      {
       "id": "L8.m8.t4",
       "text": "Auditability"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L8.c1",
     "title": "Red-Team & Secure an Agentic RAG App",
     "result": "an AI system designed to remain safe even when the model makes a bad decision or receives malicious input.",
     "items": [
      {
       "id": "L8.c1.i1",
       "text": "Attack an app you already built"
      },
      {
       "id": "L8.c1.i2",
       "text": "Direct & indirect prompt injection"
      },
      {
       "id": "L8.c1.i3",
       "text": "Malicious retrieved documents"
      },
      {
       "id": "L8.c1.i4",
       "text": "Jailbreak attempts"
      },
      {
       "id": "L8.c1.i5",
       "text": "Private-data extraction"
      },
      {
       "id": "L8.c1.i6",
       "text": "Tool misuse"
      },
      {
       "id": "L8.c1.i7",
       "text": "Unauthorized actions"
      },
      {
       "id": "L8.c1.i8",
       "text": "Least-privilege tools"
      },
      {
       "id": "L8.c1.i9",
       "text": "Permission checks"
      },
      {
       "id": "L8.c1.i10",
       "text": "Guardrails"
      },
      {
       "id": "L8.c1.i11",
       "text": "PII & secrets protection"
      },
      {
       "id": "L8.c1.i12",
       "text": "Approval gates"
      },
      {
       "id": "L8.c1.i13",
       "text": "Sandboxing"
      },
      {
       "id": "L8.c1.i14",
       "text": "Security regression tests"
      }
     ]
    }
   ]
  },
  {
   "n": 9,
   "id": "L9",
   "title": "AI System Design",
   "phase": "production",
   "summary": "Design a full production AI system and defend every trade-off across quality, latency, cost, reliability and UX.",
   "fde": "FDE Phase 4 · Dec 2027 → Jan 2028",
   "projects": [
    7
   ],
   "twist": "Write the design doc for a private AI deployment that sits next to ONTAP data on-prem.",
   "resources": [
    {
     "t": "Chip Huyen's blog",
     "u": "https://huyenchip.com/blog/"
    },
    {
     "t": "NetApp AIPod with NVIDIA (software)",
     "u": "https://docs.netapp.com/us-en/netapp-solutions-ai/infra/ai-aipod-nv-sw.html"
    }
   ],
   "modules": [
    {
     "id": "L9.m1",
     "title": "The AI system design framework",
     "outcome": "Turn a product requirement into a defensible AI architecture rather than starting with a favorite technology.",
     "topics": [
      {
       "id": "L9.m1.t1",
       "text": "Starting from requirements & constraints"
      },
      {
       "id": "L9.m1.t2",
       "text": "Prompting, RAG, agents or fine-tuning"
      },
      {
       "id": "L9.m1.t3",
       "text": "Quality ↔ latency ↔ cost"
      },
      {
       "id": "L9.m1.t4",
       "text": "Baseline before sophistication"
      }
     ]
    },
    {
     "id": "L9.m2",
     "title": "Context & knowledge architecture",
     "outcome": "Design the knowledge layer that supplies the model with the right information at the right time.",
     "topics": [
      {
       "id": "L9.m2.t1",
       "text": "Where knowledge should come from"
      },
      {
       "id": "L9.m2.t2",
       "text": "The full context pipeline"
      },
      {
       "id": "L9.m2.t3",
       "text": "Combining retrieval approaches"
      },
      {
       "id": "L9.m2.t4",
       "text": "Freshness, access control & provenance"
      },
      {
       "id": "L9.m2.t5",
       "text": "Retrieved dynamically or held in context"
      }
     ]
    },
    {
     "id": "L9.m3",
     "title": "Model routing & gateways",
     "outcome": "Avoid designing applications around a single hard-coded model.",
     "topics": [
      {
       "id": "L9.m3.t1",
       "text": "What a model gateway does"
      },
      {
       "id": "L9.m3.t2",
       "text": "Routing on task, cost & risk"
      },
      {
       "id": "L9.m3.t3",
       "text": "Model cascades"
      },
      {
       "id": "L9.m3.t4",
       "text": "Provider fallbacks & quality risk"
      },
      {
       "id": "L9.m3.t5",
       "text": "Centralising auth, limits & tracking"
      }
     ]
    },
    {
     "id": "L9.m4",
     "title": "Latency & inference optimization",
     "outcome": "Identify where an AI application is slow and choose the appropriate optimization instead of simply upgrading infrastructure.",
     "topics": [
      {
       "id": "L9.m4.t1",
       "text": "Breaking latency into components"
      },
      {
       "id": "L9.m4.t2",
       "text": "Streaming for perceived latency"
      },
      {
       "id": "L9.m4.t3",
       "text": "Parallelising independent work"
      },
      {
       "id": "L9.m4.t4",
       "text": "When a smaller model will do"
      },
      {
       "id": "L9.m4.t5",
       "text": "Context reduction & batching"
      },
      {
       "id": "L9.m4.t6",
       "text": "Throughput & utilization at scale"
      }
     ]
    },
    {
     "id": "L9.m5",
     "title": "Caching architecture",
     "outcome": "Use caching as an architectural optimization rather than an afterthought.",
     "topics": [
      {
       "id": "L9.m5.t1",
       "text": "The four caches in an AI system"
      },
      {
       "id": "L9.m5.t2",
       "text": "What is safe to cache"
      },
      {
       "id": "L9.m5.t3",
       "text": "Semantic caching"
      },
      {
       "id": "L9.m5.t4",
       "text": "Freshness vs latency & cost"
      },
      {
       "id": "L9.m5.t5",
       "text": "Measuring the hit rate"
      }
     ]
    },
    {
     "id": "L9.m6",
     "title": "Reliability, guardrails & graceful degradation",
     "outcome": "Design a system that remains useful when individual AI components fail.",
     "topics": [
      {
       "id": "L9.m6.t1",
       "text": "Designing for every failure"
      },
      {
       "id": "L9.m6.t2",
       "text": "Timeouts, circuit breakers & queues"
      },
      {
       "id": "L9.m6.t3",
       "text": "Guardrails at system boundaries"
      },
      {
       "id": "L9.m6.t4",
       "text": "Graceful degradation"
      },
      {
       "id": "L9.m6.t5",
       "text": "Human approval for high-risk actions"
      },
      {
       "id": "L9.m6.t6",
       "text": "Service-level expectations"
      }
     ]
    },
    {
     "id": "L9.m7",
     "title": "AI pipeline orchestration",
     "outcome": "Turn individual AI components into a coherent production system.",
     "topics": [
      {
       "id": "L9.m7.t1",
       "text": "The end-to-end flow"
      },
      {
       "id": "L9.m7.t2",
       "text": "Deterministic vs model-delegated decisions"
      },
      {
       "id": "L9.m7.t3",
       "text": "Sync, async, queued or long-running"
      },
      {
       "id": "L9.m7.t4",
       "text": "Avoiding unnecessary agentic complexity"
      },
      {
       "id": "L9.m7.t5",
       "text": "Component boundaries"
      }
     ]
    },
    {
     "id": "L9.m8",
     "title": "Monitoring, feedback & continuous improvement",
     "outcome": "Design AI products that improve from real-world usage rather than remaining static after launch.",
     "topics": [
      {
       "id": "L9.m8.t1",
       "text": "Wiring evals & feedback into production"
      },
      {
       "id": "L9.m8.t2",
       "text": "What to monitor"
      },
      {
       "id": "L9.m8.t3",
       "text": "Explicit & implicit feedback"
      },
      {
       "id": "L9.m8.t4",
       "text": "Failures become evaluation cases"
      },
      {
       "id": "L9.m8.t5",
       "text": "Versioning for traceable regressions"
      },
      {
       "id": "L9.m8.t6",
       "text": "Deploy → observe → improve → redeploy"
      }
     ]
    },
    {
     "id": "L9.m9",
     "title": "AI system design case studies",
     "outcome": "Defend architectural decisions rather than merely draw boxes and arrows.",
     "topics": [
      {
       "id": "L9.m9.t1",
       "text": "Whiteboard and defend the choices"
      },
      {
       "id": "L9.m9.t2",
       "text": "Case study: design a customer support assistant"
      },
      {
       "id": "L9.m9.t3",
       "text": "RAG & fresh knowledge"
      },
      {
       "id": "L9.m9.t4",
       "text": "Citations"
      },
      {
       "id": "L9.m9.t5",
       "text": "Model routing"
      },
      {
       "id": "L9.m9.t6",
       "text": "Caching"
      },
      {
       "id": "L9.m9.t7",
       "text": "Escalation to humans"
      },
      {
       "id": "L9.m9.t8",
       "text": "Latency & cost constraints"
      },
      {
       "id": "L9.m9.t9",
       "text": "Case study: design a coding assistant"
      },
      {
       "id": "L9.m9.t10",
       "text": "Large codebase context"
      },
      {
       "id": "L9.m9.t11",
       "text": "Retrieval"
      },
      {
       "id": "L9.m9.t12",
       "text": "Tool & code execution"
      },
      {
       "id": "L9.m9.t13",
       "text": "Model selection"
      },
      {
       "id": "L9.m9.t14",
       "text": "Sandboxing"
      },
      {
       "id": "L9.m9.t15",
       "text": "Long-running tasks"
      },
      {
       "id": "L9.m9.t16",
       "text": "Case study: design a deep research agent"
      },
      {
       "id": "L9.m9.t17",
       "text": "Search & retrieval"
      },
      {
       "id": "L9.m9.t18",
       "text": "Planning"
      },
      {
       "id": "L9.m9.t19",
       "text": "Parallel tool calls"
      },
      {
       "id": "L9.m9.t20",
       "text": "Context management"
      },
      {
       "id": "L9.m9.t21",
       "text": "Long-running execution"
      },
      {
       "id": "L9.m9.t22",
       "text": "Citations"
      },
      {
       "id": "L9.m9.t23",
       "text": "Cost budgets & failure recovery"
      },
      {
       "id": "L9.m9.t24",
       "text": "Requirements → architecture → trade-offs"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L9.c1",
     "title": "AI System Design Document",
     "result": "a design you could defend in an AI system-design interview or an engineering architecture review.",
     "items": [
      {
       "id": "L9.c1.i1",
       "text": "A complete design document"
      },
      {
       "id": "L9.c1.i2",
       "text": "Requirements & success criteria"
      },
      {
       "id": "L9.c1.i3",
       "text": "Expected traffic & constraints"
      },
      {
       "id": "L9.c1.i4",
       "text": "High-level architecture"
      },
      {
       "id": "L9.c1.i5",
       "text": "Model choice & routing"
      },
      {
       "id": "L9.c1.i6",
       "text": "Context / RAG architecture"
      },
      {
       "id": "L9.c1.i7",
       "text": "Tools & agents where required"
      },
      {
       "id": "L9.c1.i8",
       "text": "Caching strategy"
      },
      {
       "id": "L9.c1.i9",
       "text": "Latency & cost budget"
      },
      {
       "id": "L9.c1.i10",
       "text": "Reliability & fallback strategy"
      },
      {
       "id": "L9.c1.i11",
       "text": "Security & guardrails"
      },
      {
       "id": "L9.c1.i12",
       "text": "Evaluation & monitoring"
      },
      {
       "id": "L9.c1.i13",
       "text": "User-feedback loop"
      },
      {
       "id": "L9.c1.i14",
       "text": "Scaling strategy"
      },
      {
       "id": "L9.c1.i15",
       "text": "A diagram and the rejected alternatives"
      }
     ]
    }
   ]
  },
  {
   "n": 10,
   "id": "L10",
   "title": "LLMOps: Development to Production",
   "phase": "production",
   "summary": "Versioning, eval gates, runtime guardrails, containers, CI/CD, cloud deployment, monitoring, incidents and rollbacks.",
   "fde": "FDE Phase 3–4 · Nov 2027 → Jan 2028",
   "projects": [
    7
   ],
   "twist": "Treat it like an upgrade change window: pre-checks, rollback plan, post-checks, and the runbook you would hand a customer.",
   "resources": [
    {
     "t": "GitHub Actions docs",
     "u": "https://docs.github.com/en/actions"
    },
    {
     "t": "MLflow docs",
     "u": "https://mlflow.org/docs/latest/"
    },
    {
     "t": "OpenTelemetry docs",
     "u": "https://opentelemetry.io/docs/"
    }
   ],
   "modules": [
    {
     "id": "L10.m1",
     "title": "What LLMOps adds",
     "outcome": "Explain what has to be versioned, tested, and watched for an LLM application to be safe to change.",
     "topics": [
      {
       "id": "L10.m1.t1",
       "text": "LLMOps vs MLOps"
      },
      {
       "id": "L10.m1.t2",
       "text": "Application vs model LLMOps"
      },
      {
       "id": "L10.m1.t3",
       "text": "Why LLM systems are hard to operate"
      },
      {
       "id": "L10.m1.t4",
       "text": "What a release consists of"
      },
      {
       "id": "L10.m1.t5",
       "text": "Operating RAG vs agents"
      },
      {
       "id": "L10.m1.t6",
       "text": "The lifecycle of this level"
      }
     ]
    },
    {
     "id": "L10.m2",
     "title": "Preparing your apps for production",
     "outcome": "Have two applications structured so that every behavior-changing setting is explicit, versioned, and recorded.",
     "topics": [
      {
       "id": "L10.m2.t1",
       "text": "Reuse your Level 4 and 5 apps"
      },
      {
       "id": "L10.m2.t2",
       "text": "Configuration, not code"
      },
      {
       "id": "L10.m2.t3",
       "text": "Pinned model & dependency versions"
      },
      {
       "id": "L10.m2.t4",
       "text": "Traceable from the first request"
      },
      {
       "id": "L10.m2.t5",
       "text": "The Level 7 eval set as yardstick"
      }
     ]
    },
    {
     "id": "L10.m3",
     "title": "Experiment tracking & prompt versioning",
     "outcome": "Keep a reproducible history of every prompt and configuration, and change either one without a code deployment.",
     "topics": [
      {
       "id": "L10.m3.t1",
       "text": "Experiments in MLflow"
      },
      {
       "id": "L10.m3.t2",
       "text": "Scores, prompts & outputs per run"
      },
      {
       "id": "L10.m3.t3",
       "text": "Comparing runs"
      },
      {
       "id": "L10.m3.t4",
       "text": "A baseline before changes"
      },
      {
       "id": "L10.m3.t5",
       "text": "A prompt registry"
      },
      {
       "id": "L10.m3.t6",
       "text": "Staging & production labels"
      },
      {
       "id": "L10.m3.t7",
       "text": "Runtime fetch with a fallback"
      },
      {
       "id": "L10.m3.t8",
       "text": "Rollback by moving a label"
      },
      {
       "id": "L10.m3.t9",
       "text": "Traces linked to prompt versions"
      }
     ]
    },
    {
     "id": "L10.m4",
     "title": "Evaluation as a release gate",
     "outcome": "Make it impossible for a change that lowers measured quality to reach production unnoticed.",
     "topics": [
      {
       "id": "L10.m4.t1",
       "text": "The eval suite as DeepEval tests"
      },
      {
       "id": "L10.m4.t2",
       "text": "RAG & agent metrics"
      },
      {
       "id": "L10.m4.t3",
       "text": "Per-metric thresholds"
      },
      {
       "id": "L10.m4.t4",
       "text": "Reviewed synthetic cases"
      },
      {
       "id": "L10.m4.t5",
       "text": "Handling non-determinism"
      },
      {
       "id": "L10.m4.t6",
       "text": "Fast subset vs full suite"
      },
      {
       "id": "L10.m4.t7",
       "text": "Prompt & model changes gated too"
      },
      {
       "id": "L10.m4.t8",
       "text": "Gated runs logged in MLflow"
      }
     ]
    },
    {
     "id": "L10.m5",
     "title": "Runtime guardrails",
     "outcome": "Run both applications behind input, output, and agent guardrails whose cost and false-positive rate you have measured.",
     "topics": [
      {
       "id": "L10.m5.t1",
       "text": "Level 8 threats as runtime checks"
      },
      {
       "id": "L10.m5.t2",
       "text": "Schema validation & re-asking"
      },
      {
       "id": "L10.m5.t3",
       "text": "Topical rails with NeMo Guardrails"
      },
      {
       "id": "L10.m5.t4",
       "text": "Input & output checks"
      },
      {
       "id": "L10.m5.t5",
       "text": "Agent tool, step & spend limits"
      },
      {
       "id": "L10.m5.t6",
       "text": "Guardrail latency & false positives"
      },
      {
       "id": "L10.m5.t7",
       "text": "Logging every block"
      }
     ]
    },
    {
     "id": "L10.m6",
     "title": "Application serving & containerization",
     "outcome": "Serve both applications as a streaming, containerized stack that runs the same way on any machine.",
     "topics": [
      {
       "id": "L10.m6.t1",
       "text": "A FastAPI backend"
      },
      {
       "id": "L10.m6.t2",
       "text": "Streaming with server-sent events"
      },
      {
       "id": "L10.m6.t3",
       "text": "Timeouts & disconnects"
      },
      {
       "id": "L10.m6.t4",
       "text": "Health & readiness endpoints"
      },
      {
       "id": "L10.m6.t5",
       "text": "A thin Streamlit frontend"
      },
      {
       "id": "L10.m6.t6",
       "text": "Showing streams & errors"
      },
      {
       "id": "L10.m6.t7",
       "text": "Docker images"
      },
      {
       "id": "L10.m6.t8",
       "text": "The stack in Docker Compose"
      },
      {
       "id": "L10.m6.t9",
       "text": "Secrets at runtime, not in images"
      }
     ]
    },
    {
     "id": "L10.m7",
     "title": "CI/CD with GitHub Actions",
     "outcome": "Automate the path from a commit to a tested, tagged, deployable image, with quality enforced before anything ships.",
     "topics": [
      {
       "id": "L10.m7.t1",
       "text": "Tests → eval gate → build"
      },
      {
       "id": "L10.m7.t2",
       "text": "Commit-tagged images"
      },
      {
       "id": "L10.m7.t3",
       "text": "Pipeline secrets"
      },
      {
       "id": "L10.m7.t4",
       "text": "Manual approval for production"
      },
      {
       "id": "L10.m7.t5",
       "text": "Rollback to a known tag"
      }
     ]
    },
    {
     "id": "L10.m8",
     "title": "Deployment on AWS",
     "outcome": "Run both applications on AWS with automated releases, health-checked rollbacks, load balancing, and scaling.",
     "topics": [
      {
       "id": "L10.m8.t1",
       "text": "EC2 with an IAM role"
      },
      {
       "id": "L10.m8.t2",
       "text": "Secrets Manager"
      },
      {
       "id": "L10.m8.t3",
       "text": "Releases with CodeDeploy"
      },
      {
       "id": "L10.m8.t4",
       "text": "In-place vs blue/green"
      },
      {
       "id": "L10.m8.t5",
       "text": "Load balancer & streaming timeouts"
      },
      {
       "id": "L10.m8.t6",
       "text": "Auto Scaling groups"
      },
      {
       "id": "L10.m8.t7",
       "text": "Scale on concurrency, not CPU"
      },
      {
       "id": "L10.m8.t8",
       "text": "Provider rate limits cap first"
      }
     ]
    },
    {
     "id": "L10.m9",
     "title": "Monitoring & observability",
     "outcome": "See server health, application behavior, cost, and answer quality for the live system, and feed what you find back into evaluation.",
     "topics": [
      {
       "id": "L10.m9.t1",
       "text": "Prometheus & Node Exporter"
      },
      {
       "id": "L10.m9.t2",
       "text": "Application metrics"
      },
      {
       "id": "L10.m9.t3",
       "text": "Grafana dashboards"
      },
      {
       "id": "L10.m9.t4",
       "text": "Alerts that need a human"
      },
      {
       "id": "L10.m9.t5",
       "text": "Tracing in Langfuse"
      },
      {
       "id": "L10.m9.t6",
       "text": "Online evals & user feedback"
      },
      {
       "id": "L10.m9.t7",
       "text": "Failures back into the suite"
      }
     ]
    },
    {
     "id": "L10.m10",
     "title": "Incidents, rollbacks & change management",
     "outcome": "Detect, contain, and recover from LLM-specific incidents with a practised response rather than improvisation.",
     "topics": [
      {
       "id": "L10.m10.t1",
       "text": "LLM-specific incidents"
      },
      {
       "id": "L10.m10.t2",
       "text": "The lever for each cause"
      },
      {
       "id": "L10.m10.t3",
       "text": "Runbooks"
      },
      {
       "id": "L10.m10.t4",
       "text": "Re-evaluate on model changes"
      },
      {
       "id": "L10.m10.t5",
       "text": "Blameless reviews"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L10.c1",
     "title": "LLMOps Project",
     "result": "a deployed LLM application where every change is versioned and evaluated before release, and whose health, quality, and cost you can see while it runs.",
     "items": [
      {
       "id": "L10.c1.i1",
       "text": "One app, the whole lifecycle"
      },
      {
       "id": "L10.c1.i2",
       "text": "Versioned prompts & tracked runs"
      },
      {
       "id": "L10.c1.i3",
       "text": "A CI gate that blocks a regression"
      },
      {
       "id": "L10.c1.i4",
       "text": "Guardrails with logged blocks"
      },
      {
       "id": "L10.c1.i5",
       "text": "A streaming stack in Compose"
      },
      {
       "id": "L10.c1.i6",
       "text": "CI/CD to EC2 via CodeDeploy"
      },
      {
       "id": "L10.c1.i7",
       "text": "Dashboards, alerts & traces"
      },
      {
       "id": "L10.c1.i8",
       "text": "A rollback & a runbook"
      }
     ]
    }
   ]
  },
  {
   "n": 11,
   "id": "L11",
   "title": "Managed AI Platforms",
   "phase": "production",
   "summary": "Ship on Bedrock, Vertex AI or Microsoft Foundry (formerly Azure AI Foundry), open-weight hosts and gateways; know what to buy and what to keep.",
   "fde": "FDE Phase 4 · Jan–Feb 2028",
   "projects": [
    7
   ],
   "twist": "Compare a managed platform with an on-prem AIPod-style stack for data residency and cost.",
   "resources": [
    {
     "t": "Amazon Bedrock docs",
     "u": "https://docs.aws.amazon.com/bedrock/"
    },
    {
     "t": "Google Vertex AI docs",
     "u": "https://cloud.google.com/vertex-ai/docs"
    },
    {
     "t": "Microsoft Foundry docs",
     "u": "https://learn.microsoft.com/en-us/azure/foundry/"
    },
    {
     "t": "vLLM docs",
     "u": "https://docs.vllm.ai/"
    },
    {
     "t": "Ollama",
     "u": "https://ollama.com/"
    }
   ],
   "modules": [
    {
     "id": "L11.m1",
     "title": "The three ways to consume a model",
     "outcome": "Place any AI workload on the right consumption path and defend the choice with reasons other than familiarity.",
     "topics": [
      {
       "id": "L11.m1.t1",
       "text": "Three ways to consume a model"
      },
      {
       "id": "L11.m1.t2",
       "text": "Open weights without running GPUs"
      },
      {
       "id": "L11.m1.t3",
       "text": "Why regulated teams cannot use a public API"
      },
      {
       "id": "L11.m1.t4",
       "text": "Comparing the three paths"
      },
      {
       "id": "L11.m1.t5",
       "text": "Platform, gateway, or both"
      }
     ]
    },
    {
     "id": "L11.m2",
     "title": "Platform anatomy: Bedrock, Vertex AI & Microsoft Foundry (formerly Azure AI Foundry)",
     "outcome": "Work confidently on at least one managed platform and map its concepts onto the other two.",
     "topics": [
      {
       "id": "L11.m2.t1",
       "text": "The shape all three share"
      },
      {
       "id": "L11.m2.t2",
       "text": "Reading a model catalog"
      },
      {
       "id": "L11.m2.t3",
       "text": "Invoking through the platform"
      },
      {
       "id": "L11.m2.t4",
       "text": "Same ideas, different vocabulary"
      },
      {
       "id": "L11.m2.t5",
       "text": "Calling a hosted model"
      },
      {
       "id": "L11.m2.t6",
       "text": "Swapping models inside one catalog"
      },
      {
       "id": "L11.m2.t7",
       "text": "What the platform does not give you"
      }
     ]
    },
    {
     "id": "L11.m3",
     "title": "Identity, networking & tenancy",
     "outcome": "Deploy an AI workload whose identity, network path, and tenant boundaries would survive a security review.",
     "topics": [
      {
       "id": "L11.m3.t1",
       "text": "Cloud identity instead of API keys"
      },
      {
       "id": "L11.m3.t2",
       "text": "Least privilege for model access"
      },
      {
       "id": "L11.m3.t3",
       "text": "Auditing who invoked what"
      },
      {
       "id": "L11.m3.t4",
       "text": "Private connectivity, no public egress"
      },
      {
       "id": "L11.m3.t5",
       "text": "Tenant isolation on shared infrastructure"
      },
      {
       "id": "L11.m3.t6",
       "text": "Encryption & customer-managed keys"
      }
     ]
    },
    {
     "id": "L11.m4",
     "title": "Regions, residency & compliance",
     "outcome": "State, for a given workload, exactly where the data goes, where it is processed, how long it is kept, and under whose terms.",
     "topics": [
      {
       "id": "L11.m4.t1",
       "text": "Models exist per region"
      },
      {
       "id": "L11.m4.t2",
       "text": "Data residency & localization"
      },
      {
       "id": "L11.m4.t3",
       "text": "Retention & training terms in writing"
      },
      {
       "id": "L11.m4.t4",
       "text": "Connecting back to governance"
      },
      {
       "id": "L11.m4.t5",
       "text": "When your model is not in your region"
      }
     ]
    },
    {
     "id": "L11.m5",
     "title": "Capacity, quotas & cost",
     "outcome": "Size capacity and forecast spend for a real workload, and know at what volume each pricing model wins.",
     "topics": [
      {
       "id": "L11.m5.t1",
       "text": "On-demand vs provisioned throughput"
      },
      {
       "id": "L11.m5.t2",
       "text": "Reading the quota model"
      },
      {
       "id": "L11.m5.t3",
       "text": "Planning for burst traffic"
      },
      {
       "id": "L11.m5.t4",
       "text": "Defending a quota increase"
      },
      {
       "id": "L11.m5.t5",
       "text": "Cost per request, end to end"
      },
      {
       "id": "L11.m5.t6",
       "text": "Attributing spend per team or tenant"
      },
      {
       "id": "L11.m5.t7",
       "text": "Budgets & runaway-cost alerts"
      },
      {
       "id": "L11.m5.t8",
       "text": "Which pricing model wins at your volume"
      }
     ]
    },
    {
     "id": "L11.m6",
     "title": "Open-weight model platforms",
     "outcome": "Run an open-weight model on the right rung of the hosting ladder and justify the choice on cost, latency, control, and effort.",
     "topics": [
      {
       "id": "L11.m6.t1",
       "text": "The open-weight hosting ladder"
      },
      {
       "id": "L11.m6.t2",
       "text": "Model hubs & checkpoint trust"
      },
      {
       "id": "L11.m6.t3",
       "text": "Serverless inference providers"
      },
      {
       "id": "L11.m6.t4",
       "text": "GPU compute platforms"
      },
      {
       "id": "L11.m6.t5",
       "text": "Serving it yourself with vLLM"
      },
      {
       "id": "L11.m6.t6",
       "text": "Per-token vs per-GPU-hour"
      },
      {
       "id": "L11.m6.t7",
       "text": "Cold starts & scale-to-zero"
      },
      {
       "id": "L11.m6.t8",
       "text": "Sizing hardware for a model"
      },
      {
       "id": "L11.m6.t9",
       "text": "What hosting open weights buys"
      },
      {
       "id": "L11.m6.t10",
       "text": "Open vs closed on your own task"
      }
     ]
    },
    {
     "id": "L11.m7",
     "title": "Model routers & LLM gateways",
     "outcome": "Run model traffic through a router that gives you failover, spend control, and one view of usage, without pretending that providers are interchangeable.",
     "topics": [
      {
       "id": "L11.m7.t1",
       "text": "One endpoint, many providers"
      },
      {
       "id": "L11.m7.t2",
       "text": "Hosted routers vs self-hosted proxies"
      },
      {
       "id": "L11.m7.t3",
       "text": "Routing rules & automatic failover"
      },
      {
       "id": "L11.m7.t4",
       "text": "Virtual keys, budgets & quotas"
      },
      {
       "id": "L11.m7.t5",
       "text": "One view of usage and cost"
      },
      {
       "id": "L11.m7.t6",
       "text": "The router is on the critical path"
      },
      {
       "id": "L11.m7.t7",
       "text": "Differences a router cannot hide"
      },
      {
       "id": "L11.m7.t8",
       "text": "Caching at the gateway"
      },
      {
       "id": "L11.m7.t9",
       "text": "When a router earns its place"
      },
      {
       "id": "L11.m7.t10",
       "text": "Routing changes who answers"
      }
     ]
    },
    {
     "id": "L11.m8",
     "title": "Managed building blocks: build or buy",
     "outcome": "Make a defensible build-or-buy call for every layer of an AI system instead of adopting or rejecting managed services wholesale.",
     "topics": [
      {
       "id": "L11.m8.t1",
       "text": "Managed retrieval & knowledge bases"
      },
      {
       "id": "L11.m8.t2",
       "text": "Managed retrieval vs your own stack"
      },
      {
       "id": "L11.m8.t3",
       "text": "Managed agent & workflow runtimes"
      },
      {
       "id": "L11.m8.t4",
       "text": "Managed guardrails"
      },
      {
       "id": "L11.m8.t5",
       "text": "Managed evaluation"
      },
      {
       "id": "L11.m8.t6",
       "text": "Managed fine-tuning & distillation"
      },
      {
       "id": "L11.m8.t7",
       "text": "Deciding layer by layer"
      },
      {
       "id": "L11.m8.t8",
       "text": "What to judge each candidate on"
      },
      {
       "id": "L11.m8.t9",
       "text": "Measuring the portability cost"
      },
      {
       "id": "L11.m8.t10",
       "text": "When buying is the honest call"
      }
     ]
    },
    {
     "id": "L11.m9",
     "title": "Portability, lock-in & migration",
     "outcome": "Adopt a platform without being trapped by it, and move a workload between platforms without discovering the coupling too late.",
     "topics": [
      {
       "id": "L11.m9.t1",
       "text": "What travels and what does not"
      },
      {
       "id": "L11.m9.t2",
       "text": "Keeping an abstraction in place"
      },
      {
       "id": "L11.m9.t3",
       "text": "The real costs of lock-in"
      },
      {
       "id": "L11.m9.t4",
       "text": "Migration as an evaluation exercise"
      },
      {
       "id": "L11.m9.t5",
       "text": "Catalog lag & deprecation"
      },
      {
       "id": "L11.m9.t6",
       "text": "Running two platforms in parallel"
      },
      {
       "id": "L11.m9.t7",
       "text": "Multi-cloud, honestly"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L11.c1",
     "title": "Deploy on a managed platform",
     "result": "the same application, running where a regulated employer could actually run it, with the identity, network, residency, capacity, cost, and portability decisions written down.",
     "items": [
      {
       "id": "L11.c1.i1",
       "text": "Redeploy an app you already built"
      },
      {
       "id": "L11.c1.i2",
       "text": "Cloud identity, no API key"
      },
      {
       "id": "L11.c1.i3",
       "text": "Private path & recorded data handling"
      },
      {
       "id": "L11.c1.i4",
       "text": "One component bought, one built"
      },
      {
       "id": "L11.c1.i5",
       "text": "Re-run your evals after the move"
      },
      {
       "id": "L11.c1.i6",
       "text": "A gateway with a working fallback"
      },
      {
       "id": "L11.c1.i7",
       "text": "Capacity sizing & budget alert"
      },
      {
       "id": "L11.c1.i8",
       "text": "A platform decision record"
      }
     ]
    }
   ]
  },
  {
   "n": 12,
   "id": "L12",
   "title": "Multimodal AI",
   "phase": "frontier",
   "summary": "Vision, documents and charts, audio, realtime voice, cross-modal retrieval and choosing a multimodal model.",
   "optional": true,
   "fde": "Optional · any time after Phase 3, if a target role needs it",
   "projects": [],
   "twist": "Visual RAG over scanned runbooks and architecture diagrams.",
   "resources": [
    {
     "t": "Hugging Face Audio Course",
     "u": "https://huggingface.co/learn/audio-course"
    },
    {
     "t": "Hugging Face LLM Course",
     "u": "https://huggingface.co/learn/llm-course"
    }
   ],
   "modules": [
    {
     "id": "L12.m1",
     "title": "Beyond text: what a multimodal model is",
     "outcome": "Explain to someone what a multimodal model actually is, and tell whether a given product is using a native model or a pipeline stitched together around a text model.",
     "topics": [
      {
       "id": "L12.m1.t1",
       "text": "What makes a model multimodal"
      },
      {
       "id": "L12.m1.t2",
       "text": "Native multimodal vs bolted-on pipeline"
      },
      {
       "id": "L12.m1.t3",
       "text": "Text as the interlingua"
      },
      {
       "id": "L12.m1.t4",
       "text": "What carries over from text LLMs"
      },
      {
       "id": "L12.m1.t5",
       "text": "What \"any-to-any\" really means"
      },
      {
       "id": "L12.m1.t6",
       "text": "What a pipeline throws away"
      }
     ]
    },
    {
     "id": "L12.m2",
     "title": "Vision: how images become tokens",
     "outcome": "Predict roughly what an image will cost in tokens and choose a resolution and cropping strategy instead of uploading whatever the camera produced.",
     "topics": [
      {
       "id": "L12.m2.t1",
       "text": "Patches & the vision encoder"
      },
      {
       "id": "L12.m2.t2",
       "text": "Why one image costs many tokens"
      },
      {
       "id": "L12.m2.t3",
       "text": "Tiling & detail settings"
      },
      {
       "id": "L12.m2.t4",
       "text": "What downscaling destroys"
      },
      {
       "id": "L12.m2.t5",
       "text": "Images share the context window"
      },
      {
       "id": "L12.m2.t6",
       "text": "Full image, crops, or overview"
      }
     ]
    },
    {
     "id": "L12.m3",
     "title": "Vision: capabilities & failure modes",
     "outcome": "Predict which visual tasks a model will handle unaided and which need cropping, higher resolution, or a verification step before you can ship them.",
     "topics": [
      {
       "id": "L12.m3.t1",
       "text": "What vision models do well"
      },
      {
       "id": "L12.m3.t2",
       "text": "Counting, space & dense tables"
      },
      {
       "id": "L12.m3.t3",
       "text": "Fabricated visual detail"
      },
      {
       "id": "L12.m3.t4",
       "text": "Why vision failures happen"
      },
      {
       "id": "L12.m3.t5",
       "text": "Asking \"how reliably?\" for images"
      },
      {
       "id": "L12.m3.t6",
       "text": "Safeguards when reliability is short"
      }
     ]
    },
    {
     "id": "L12.m4",
     "title": "Vision: documents, charts & visual RAG",
     "outcome": "Build a document pipeline that reads real-world PDFs and scans, extracts validated fields, and answers questions with a citation back to the page it used.",
     "topics": [
      {
       "id": "L12.m4.t1",
       "text": "Text-layer PDFs vs scans"
      },
      {
       "id": "L12.m4.t2",
       "text": "OCR vs native vision reading"
      },
      {
       "id": "L12.m4.t3",
       "text": "Layout & reading order"
      },
      {
       "id": "L12.m4.t4",
       "text": "Tables, forms & merged cells"
      },
      {
       "id": "L12.m4.t5",
       "text": "How models read charts"
      },
      {
       "id": "L12.m4.t6",
       "text": "Schema before prompt"
      },
      {
       "id": "L12.m4.t7",
       "text": "Extract & validate fields"
      },
      {
       "id": "L12.m4.t8",
       "text": "Grounding fields to page regions"
      },
      {
       "id": "L12.m4.t9",
       "text": "Document failure modes"
      },
      {
       "id": "L12.m4.t10",
       "text": "Routing low confidence to review"
      },
      {
       "id": "L12.m4.t11",
       "text": "Pages & regions as retrieval units"
      },
      {
       "id": "L12.m4.t12",
       "text": "Hybrid text + visual retrieval"
      },
      {
       "id": "L12.m4.t13",
       "text": "Citing the page you answered from"
      },
      {
       "id": "L12.m4.t14",
       "text": "When plain text beats visual"
      },
      {
       "id": "L12.m4.t15",
       "text": "The token cost of page images"
      }
     ]
    },
    {
     "id": "L12.m5",
     "title": "Vision: image & video generation",
     "outcome": "Produce and iteratively control generated images, and judge whether a generation task is worth its cost in review time and rights risk.",
     "topics": [
      {
       "id": "L12.m5.t1",
       "text": "Denoising, not next-token prediction"
      },
      {
       "id": "L12.m5.t2",
       "text": "What a prompt controls"
      },
      {
       "id": "L12.m5.t3",
       "text": "Seeds & reproducibility"
      },
      {
       "id": "L12.m5.t4",
       "text": "Resolution, steps & cost"
      },
      {
       "id": "L12.m5.t5",
       "text": "img2img, inpainting & outpainting"
      },
      {
       "id": "L12.m5.t6",
       "text": "Style & structural control"
      },
      {
       "id": "L12.m5.t7",
       "text": "Cost per accepted image"
      },
      {
       "id": "L12.m5.t8",
       "text": "What video adds: time & motion"
      },
      {
       "id": "L12.m5.t9",
       "text": "Provenance, watermarks & rights"
      }
     ]
    },
    {
     "id": "L12.m6",
     "title": "Audio: how sound becomes tokens",
     "outcome": "Choose between a transcription pipeline and an audio-native model for a given task, and explain what each choice costs you in fidelity, latency, and money.",
     "topics": [
      {
       "id": "L12.m6.t1",
       "text": "Waveform to spectrogram to tokens"
      },
      {
       "id": "L12.m6.t2",
       "text": "Cost per second, not per word"
      },
      {
       "id": "L12.m6.t3",
       "text": "Transcribe-then-prompt vs audio-native"
      },
      {
       "id": "L12.m6.t4",
       "text": "What a transcript discards"
      },
      {
       "id": "L12.m6.t5",
       "text": "Why audio is latency-sensitive"
      },
      {
       "id": "L12.m6.t6",
       "text": "Where speech recognition breaks"
      }
     ]
    },
    {
     "id": "L12.m7",
     "title": "Audio: speech to text & text to speech",
     "outcome": "Build a speech pipeline that transcribes real recordings and speaks generated text back, with a clear view of where accuracy and latency are lost.",
     "topics": [
      {
       "id": "L12.m7.t1",
       "text": "What Whisper actually returns"
      },
      {
       "id": "L12.m7.t2",
       "text": "Batch vs streaming transcription"
      },
      {
       "id": "L12.m7.t3",
       "text": "Accents, code-mixing & noise"
      },
      {
       "id": "L12.m7.t4",
       "text": "Speaker diarization"
      },
      {
       "id": "L12.m7.t5",
       "text": "Word error rate in practice"
      },
      {
       "id": "L12.m7.t6",
       "text": "What Kokoro turns text into"
      },
      {
       "id": "L12.m7.t7",
       "text": "Voice choice & prosody"
      },
      {
       "id": "L12.m7.t8",
       "text": "Pronunciation control"
      },
      {
       "id": "L12.m7.t9",
       "text": "Streaming synthesis"
      },
      {
       "id": "L12.m7.t10",
       "text": "Hosted vs local speech models"
      }
     ]
    },
    {
     "id": "L12.m8",
     "title": "Audio: realtime voice agents",
     "outcome": "Ship a voice agent that holds a natural conversation: it knows when you stopped talking, it can be interrupted, and it keeps silence short enough to feel human.",
     "topics": [
      {
       "id": "L12.m8.t1",
       "text": "Latency as the design constraint"
      },
      {
       "id": "L12.m8.t2",
       "text": "Where the milliseconds go"
      },
      {
       "id": "L12.m8.t3",
       "text": "Cascaded vs speech-to-speech"
      },
      {
       "id": "L12.m8.t4",
       "text": "Comparing the two architectures"
      },
      {
       "id": "L12.m8.t5",
       "text": "What can overlap"
      },
      {
       "id": "L12.m8.t6",
       "text": "Voice activity detection & endpointing"
      },
      {
       "id": "L12.m8.t7",
       "text": "Why endpointing is hard"
      },
      {
       "id": "L12.m8.t8",
       "text": "Barge-in & interruption"
      },
      {
       "id": "L12.m8.t9",
       "text": "Acting on partial transcripts"
      },
      {
       "id": "L12.m8.t10",
       "text": "State after a cut-short turn"
      },
      {
       "id": "L12.m8.t11",
       "text": "Silence, dead air & dropped calls"
      },
      {
       "id": "L12.m8.t12",
       "text": "Noise, crosstalk & bad mics"
      },
      {
       "id": "L12.m8.t13",
       "text": "Staying alive during tool calls"
      },
      {
       "id": "L12.m8.t14",
       "text": "What to say while waiting"
      },
      {
       "id": "L12.m8.t15",
       "text": "Reconstructing a bad call"
      }
     ]
    },
    {
     "id": "L12.m9",
     "title": "Cross-modal search & retrieval",
     "outcome": "Decide when a task needs cross-modal retrieval and build a small image-and-text search over your own collection.",
     "topics": [
      {
       "id": "L12.m9.t1",
       "text": "A shared embedding space"
      },
      {
       "id": "L12.m9.t2",
       "text": "CLIP-style joint embeddings"
      },
      {
       "id": "L12.m9.t3",
       "text": "Searching across modalities"
      },
      {
       "id": "L12.m9.t4",
       "text": "Cross-modal vs caption-then-search"
      },
      {
       "id": "L12.m9.t5",
       "text": "Where cross-modal retrieval fails"
      },
      {
       "id": "L12.m9.t6",
       "text": "Evaluating on your own collection"
      }
     ]
    },
    {
     "id": "L12.m10",
     "title": "Choosing a multimodal model",
     "outcome": "Choose a model for a multimodal task on modality support, cost per unit, latency, and privacy, verified against your own examples.",
     "topics": [
      {
       "id": "L12.m10.t1",
       "text": "Start from the modalities"
      },
      {
       "id": "L12.m10.t2",
       "text": "Per-image & per-minute pricing"
      },
      {
       "id": "L12.m10.t3",
       "text": "The context cost of images"
      },
      {
       "id": "L12.m10.t4",
       "text": "Latency by modality"
      },
      {
       "id": "L12.m10.t5",
       "text": "API vs self-hosting"
      },
      {
       "id": "L12.m10.t6",
       "text": "Privacy for voice, faces & scans"
      },
      {
       "id": "L12.m10.t7",
       "text": "Managed speech, vision & document services"
      },
      {
       "id": "L12.m10.t8",
       "text": "Shortlist, then test your own data"
      }
     ]
    },
    {
     "id": "L12.m11",
     "title": "Deep research & long-horizon scenarios",
     "outcome": "Run a long-horizon research task that produces a cited, structured report whose claims a reader can check individually.",
     "topics": [
      {
       "id": "L12.m11.t1",
       "text": "Why long runs are different"
      },
      {
       "id": "L12.m11.t2",
       "text": "Decomposing a research question"
      },
      {
       "id": "L12.m11.t3",
       "text": "Breadth first, then depth"
      },
      {
       "id": "L12.m11.t4",
       "text": "Reading sources critically"
      },
      {
       "id": "L12.m11.t5",
       "text": "Reconciling disagreement"
      },
      {
       "id": "L12.m11.t6",
       "text": "Claims attached to sources"
      },
      {
       "id": "L12.m11.t7",
       "text": "Notes and interim summaries"
      },
      {
       "id": "L12.m11.t8",
       "text": "Knowing when to stop"
      },
      {
       "id": "L12.m11.t9",
       "text": "A report a human can audit"
      },
      {
       "id": "L12.m11.t10",
       "text": "How long runs fail"
      }
     ]
    },
    {
     "id": "L12.m12",
     "title": "On-device & edge modalities",
     "outcome": "Decide which parts of a multimodal system belong on the user's device and accept the quality trade knowingly.",
     "topics": [
      {
       "id": "L12.m12.t1",
       "text": "Why modalities suit the device"
      },
      {
       "id": "L12.m12.t2",
       "text": "Quantization & what it costs"
      },
      {
       "id": "L12.m12.t3",
       "text": "Phone & laptop hardware limits"
      },
      {
       "id": "L12.m12.t4",
       "text": "What on-device buys you"
      },
      {
       "id": "L12.m12.t5",
       "text": "On-device, self-hosted or API"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L12.c1",
     "title": "Ship a multimodal build",
     "result": "a working multimodal application that survives real inputs, whose latency and cost you can quote, and whose limitations you can state precisely.",
     "items": [
      {
       "id": "L12.c1.i1",
       "text": "Pick one realistic build"
      },
      {
       "id": "L12.c1.i2",
       "text": "At least two modalities"
      },
      {
       "id": "L12.c1.i3",
       "text": "Real inputs, not samples"
      },
      {
       "id": "L12.c1.i4",
       "text": "Modality-specific failures"
      },
      {
       "id": "L12.c1.i5",
       "text": "Latency and cost per request"
      },
      {
       "id": "L12.c1.i6",
       "text": "Document one real failure"
      },
      {
       "id": "L12.c1.i7",
       "text": "Runnable by someone else"
      }
     ]
    }
   ]
  },
  {
   "n": 13,
   "id": "L13",
   "title": "Fine-Tuning",
   "phase": "frontier",
   "summary": "Fine-tune only when prompting and retrieval have measurably run out. Covers SFT, LoRA/QLoRA, DPO, RFT, distillation and serving adapters.",
   "optional": true,
   "fde": "Optional · any time after Phase 3, starting with the decision memo",
   "projects": [],
   "twist": "Write the prompt vs RAG vs fine-tune decision memo for three customer problems.",
   "resources": [
    {
     "t": "Hugging Face PEFT docs",
     "u": "https://huggingface.co/docs/peft"
    },
    {
     "t": "Unsloth docs",
     "u": "https://docs.unsloth.ai/"
    }
   ],
   "modules": [
    {
     "id": "L13.m1",
     "title": "Should you fine-tune?",
     "outcome": "Decide whether a task justifies fine-tuning, and state the failure it fixes, the metric that will prove it, and what the tune will cost to own.",
     "topics": [
      {
       "id": "L13.m1.t1",
       "text": "Fine-tuning as the costliest option"
      },
      {
       "id": "L13.m1.t2",
       "text": "What fine-tuning is good for"
      },
      {
       "id": "L13.m1.t3",
       "text": "What it is not good for"
      },
      {
       "id": "L13.m1.t4",
       "text": "Start from a measured failure"
      },
      {
       "id": "L13.m1.t5",
       "text": "The full cost of a tune"
      },
      {
       "id": "L13.m1.t6",
       "text": "Tied to one base model"
      }
     ]
    },
    {
     "id": "L13.m2",
     "title": "Data curation for fine-tuning",
     "outcome": "Produce a clean, versioned, correctly formatted dataset with a held-out test set that can support an honest before-and-after comparison.",
     "topics": [
      {
       "id": "L13.m2.t1",
       "text": "Specify the behavior first"
      },
      {
       "id": "L13.m2.t2",
       "text": "Where examples come from"
      },
      {
       "id": "L13.m2.t3",
       "text": "Match the chat template"
      },
      {
       "id": "L13.m2.t4",
       "text": "Loss on responses, not prompts"
      },
      {
       "id": "L13.m2.t5",
       "text": "Few clean beats many noisy"
      },
      {
       "id": "L13.m2.t6",
       "text": "Cleaning bad examples"
      },
      {
       "id": "L13.m2.t7",
       "text": "Balancing edge cases"
      },
      {
       "id": "L13.m2.t8",
       "text": "Leak-free splits"
      },
      {
       "id": "L13.m2.t9",
       "text": "PII & licensed content"
      },
      {
       "id": "L13.m2.t10",
       "text": "Versioning the dataset"
      }
     ]
    },
    {
     "id": "L13.m3",
     "title": "Supervised Fine-Tuning (SFT)",
     "outcome": "Run a supervised fine-tune, read its training curves, and pick a checkpoint you can defend.",
     "topics": [
      {
       "id": "L13.m3.t1",
       "text": "What SFT changes"
      },
      {
       "id": "L13.m3.t2",
       "text": "Hyperparameters that matter"
      },
      {
       "id": "L13.m3.t3",
       "text": "Full vs parameter-efficient"
      },
      {
       "id": "L13.m3.t4",
       "text": "A first SFT run with TRL"
      },
      {
       "id": "L13.m3.t5",
       "text": "Reading the loss curves"
      },
      {
       "id": "L13.m3.t6",
       "text": "Catastrophic forgetting"
      },
      {
       "id": "L13.m3.t7",
       "text": "Read outputs, not just loss"
      },
      {
       "id": "L13.m3.t8",
       "text": "Choosing a checkpoint"
      }
     ]
    },
    {
     "id": "L13.m4",
     "title": "LoRA & QLoRA",
     "outcome": "Fine-tune an open-weight model efficiently on a single GPU, with a configuration and results another engineer can reproduce.",
     "topics": [
      {
       "id": "L13.m4.t1",
       "text": "LoRA adapters"
      },
      {
       "id": "L13.m4.t2",
       "text": "QLoRA on a quantized base"
      },
      {
       "id": "L13.m4.t3",
       "text": "Rank, alpha & target modules"
      },
      {
       "id": "L13.m4.t4",
       "text": "Adapters vs full fine-tuning"
      },
      {
       "id": "L13.m4.t5",
       "text": "PEFT with Unsloth or Axolotl"
      },
      {
       "id": "L13.m4.t6",
       "text": "Estimating GPU memory"
      },
      {
       "id": "L13.m4.t7",
       "text": "Tracking runs"
      },
      {
       "id": "L13.m4.t8",
       "text": "DIY vs managed fine-tuning"
      }
     ]
    },
    {
     "id": "L13.m5",
     "title": "Preference tuning & DPO",
     "outcome": "Use preference data when the desired behavior is better expressed as \"A is better than B\", and show that it moved the metric you targeted.",
     "topics": [
      {
       "id": "L13.m5.t1",
       "text": "Demonstrations vs preferences"
      },
      {
       "id": "L13.m5.t2",
       "text": "Building preference pairs"
      },
      {
       "id": "L13.m5.t3",
       "text": "Sources & rater agreement"
      },
      {
       "id": "L13.m5.t4",
       "text": "Avoiding length bias"
      },
      {
       "id": "L13.m5.t5",
       "text": "DPO intuition"
      },
      {
       "id": "L13.m5.t6",
       "text": "DPO after SFT"
      },
      {
       "id": "L13.m5.t7",
       "text": "What preference tuning is for"
      },
      {
       "id": "L13.m5.t8",
       "text": "When SFT is enough"
      }
     ]
    },
    {
     "id": "L13.m6",
     "title": "Reinforcement Fine-Tuning (RFT)",
     "outcome": "Recognize when reward-based tuning is justified and write a grader that rewards the behavior you actually want.",
     "topics": [
      {
       "id": "L13.m6.t1",
       "text": "Reward-based tuning"
      },
      {
       "id": "L13.m6.t2",
       "text": "RFT vs SFT vs DPO"
      },
      {
       "id": "L13.m6.t3",
       "text": "Tasks with gradable outputs"
      },
      {
       "id": "L13.m6.t4",
       "text": "Reward design & reward hacking"
      },
      {
       "id": "L13.m6.t5",
       "text": "Reaching RFT in practice"
      }
     ]
    },
    {
     "id": "L13.m7",
     "title": "Distillation",
     "outcome": "Specialize a smaller model to approximate a stronger one on a specific task, with the capability given up and the cost saved both measured.",
     "topics": [
      {
       "id": "L13.m7.t1",
       "text": "Teacher → student"
      },
      {
       "id": "L13.m7.t2",
       "text": "Generating & filtering teacher outputs"
      },
      {
       "id": "L13.m7.t3",
       "text": "Capability for cost & latency"
      },
      {
       "id": "L13.m7.t4",
       "text": "Copied mistakes, low diversity"
      },
      {
       "id": "L13.m7.t5",
       "text": "Teacher terms of use"
      }
     ]
    },
    {
     "id": "L13.m8",
     "title": "Evaluating fine-tunes",
     "outcome": "Demonstrate that a fine-tune provides measurable value on the target task without unacceptable regressions elsewhere, or show convincingly that it does not.",
     "topics": [
      {
       "id": "L13.m8.t1",
       "text": "Baselines before training"
      },
      {
       "id": "L13.m8.t2",
       "text": "Same held-out set, same judge"
      },
      {
       "id": "L13.m8.t3",
       "text": "Beyond a single score"
      },
      {
       "id": "L13.m8.t4",
       "text": "Regressions outside the task"
      },
      {
       "id": "L13.m8.t5",
       "text": "Reading individual failures"
      },
      {
       "id": "L13.m8.t6",
       "text": "Simpler alternatives, one last time"
      },
      {
       "id": "L13.m8.t7",
       "text": "Writing the decision down"
      }
     ]
    },
    {
     "id": "L13.m9",
     "title": "Serving the adapter",
     "outcome": "Deploy a fine-tuned model behind your existing gateway with versioning, rollback, and measured latency and cost, and know when it needs retraining.",
     "topics": [
      {
       "id": "L13.m9.t1",
       "text": "Separate adapter or merged weights"
      },
      {
       "id": "L13.m9.t2",
       "text": "Save, load & merge"
      },
      {
       "id": "L13.m9.t3",
       "text": "Multi-LoRA serving with vLLM"
      },
      {
       "id": "L13.m9.t4",
       "text": "Quantized export for Ollama"
      },
      {
       "id": "L13.m9.t5",
       "text": "Managed & serverless adapter hosting"
      },
      {
       "id": "L13.m9.t6",
       "text": "Matching template & tokenizer"
      },
      {
       "id": "L13.m9.t7",
       "text": "Versioning & rollback"
      },
      {
       "id": "L13.m9.t8",
       "text": "Gradual rollout via the gateway"
      },
      {
       "id": "L13.m9.t9",
       "text": "Latency & cost vs baseline"
      },
      {
       "id": "L13.m9.t10",
       "text": "Retraining triggers"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L13.c1",
     "title": "A LoRA that beats a prompted baseline",
     "result": "a served fine-tuned model that beats a strong prompted baseline on a stated metric, with the evaluation numbers, the regressions checked, and the cost of owning it written down.",
     "items": [
      {
       "id": "L13.c1.i1",
       "text": "A narrow task with a measured failure"
      },
      {
       "id": "L13.c1.i2",
       "text": "Metric & threshold up front"
      },
      {
       "id": "L13.c1.i3",
       "text": "A strong prompted baseline"
      },
      {
       "id": "L13.c1.i4",
       "text": "Clean, leak-free dataset"
      },
      {
       "id": "L13.c1.i5",
       "text": "Reproducible LoRA/QLoRA run"
      },
      {
       "id": "L13.c1.i6",
       "text": "Same-set comparison & cost"
      },
      {
       "id": "L13.c1.i7",
       "text": "Regressions & one failure"
      },
      {
       "id": "L13.c1.i8",
       "text": "Serve it, reproduce the numbers"
      },
      {
       "id": "L13.c1.i9",
       "text": "A fine-tuning decision record"
      }
     ]
    }
   ]
  },
  {
   "n": 14,
   "id": "L14",
   "title": "Portfolio Projects",
   "phase": "frontier",
   "summary": "Proof, not concepts: portfolio builds that combine earlier levels. Ship 3–5 publicly with READMEs and demos.",
   "fde": "FDE Phase 4 · Dec 2027 → Feb 2028",
   "projects": [
    7,
    8
   ],
   "twist": "Your 8 FDE projects (below) are the storage-flavoured version of this level.",
   "resources": [
    {
     "t": "GitHub Pages docs",
     "u": "https://docs.github.com/en/pages"
    },
    {
     "t": "NetApp DataOps Toolkit",
     "u": "https://github.com/NetApp/netapp-dataops-toolkit"
    }
   ],
   "modules": [
    {
     "id": "L14.m1",
     "title": "Document Q&A platform",
     "outcome": "",
     "topics": [
      {
       "id": "L14.m1.t1",
       "text": "Compose L4 with FastAPI and a retrieval eval; deploy publicly."
      }
     ]
    },
    {
     "id": "L14.m2",
     "title": "Resume ↔ JD screening agent",
     "outcome": "",
     "topics": [
      {
       "id": "L14.m2.t1",
       "text": "Demonstrate tool calling and structured output on a real business task."
      }
     ]
    },
    {
     "id": "L14.m3",
     "title": "Multi-agent research report system",
     "outcome": "",
     "topics": [
      {
       "id": "L14.m3.t1",
       "text": "Show LangGraph orchestration and state management (L5)."
      }
     ]
    },
    {
     "id": "L14.m4",
     "title": "MCP server for a real tool",
     "outcome": "",
     "topics": [
      {
       "id": "L14.m4.t1",
       "text": "Connect a model to a calendar/CRM/task manager — the 2026 pattern."
      }
     ]
    },
    {
     "id": "L14.m5",
     "title": "Monitored production API",
     "outcome": "",
     "topics": [
      {
       "id": "L14.m5.t1",
       "text": "Tell the ops story: routing, fallback, cost caps, tracing (L10)."
      }
     ]
    },
    {
     "id": "L14.m6",
     "optional": true,
     "title": "Voice or multimodal build",
     "outcome": "",
     "topics": [
      {
       "id": "L14.m6.t1",
       "text": "Ship a realtime voice agent or a vision pipeline (L12)."
      }
     ]
    },
    {
     "id": "L14.m7",
     "title": "Portfolio & positioning",
     "outcome": "",
     "topics": [
      {
       "id": "L14.m7.t1",
       "text": "Write projects up, publish to GitHub, record demos, and present the work."
      }
     ]
    }
   ],
   "capstones": []
  },
  {
   "n": 15,
   "id": "L15",
   "title": "AI Engineer / FDE Interview Prep",
   "phase": "interview",
   "summary": "Scenario questions, system design, debugging cases, portfolio defence and behavioural communication under interview conditions.",
   "fde": "FDE Phase 5 · Mar → Jun 2028",
   "projects": [],
   "twist": "Practise explaining an ONTAP upgrade decision the way you would explain an AI architecture trade-off.",
   "resources": [
    {
     "t": "NeetCode practice",
     "u": "https://neetcode.io/practice"
    },
    {
     "t": "ML Interviews Book (Chip Huyen)",
     "u": "https://huyenchip.com/ml-interviews-book/"
    }
   ],
   "modules": [
    {
     "id": "L15.m1",
     "title": "Interview strategy & role positioning",
     "outcome": "Prioritize interview preparation intelligently and position your existing skillset for the role being targeted.",
     "topics": [
      {
       "id": "L15.m1.t1",
       "text": "How GenAI interviews have shifted"
      },
      {
       "id": "L15.m1.t2",
       "text": "Reading a job description"
      },
      {
       "id": "L15.m1.t3",
       "text": "AI Engineer vs GenAI DS vs DS"
      },
      {
       "id": "L15.m1.t4",
       "text": "Why the engineering layer dominates"
      },
      {
       "id": "L15.m1.t5",
       "text": "API-hosted vs self-hosted models"
      },
      {
       "id": "L15.m1.t6",
       "text": "A personalized preparation plan"
      }
     ]
    },
    {
     "id": "L15.m2",
     "title": "Production RAG interview scenarios",
     "outcome": "Whiteboard and defend a production-scale RAG architecture rather than describing a demo-level retriever → LLM pipeline.",
     "topics": [
      {
       "id": "L15.m2.t1",
       "text": "Ingestion for messy enterprise data"
      },
      {
       "id": "L15.m2.t2",
       "text": "RAG at concurrent-user scale"
      },
      {
       "id": "L15.m2.t3",
       "text": "Splitting the architecture into services"
      },
      {
       "id": "L15.m2.t4",
       "text": "Stateless services, stateful stores"
      },
      {
       "id": "L15.m2.t5",
       "text": "Production infrastructure around RAG"
      },
      {
       "id": "L15.m2.t6",
       "text": "Asynchronous messaging & queues"
      },
      {
       "id": "L15.m2.t7",
       "text": "Service fallbacks"
      },
      {
       "id": "L15.m2.t8",
       "text": "Object, vector, graph & search storage"
      },
      {
       "id": "L15.m2.t9",
       "text": "Observability & SLAs"
      },
      {
       "id": "L15.m2.t10",
       "text": "Networking & IAM"
      },
      {
       "id": "L15.m2.t11",
       "text": "Secrets & encryption"
      },
      {
       "id": "L15.m2.t12",
       "text": "CI/CD & deployment"
      },
      {
       "id": "L15.m2.t13",
       "text": "\"Quality dropped after a week\""
      },
      {
       "id": "L15.m2.t14",
       "text": "Isolating the failing stage"
      }
     ]
    },
    {
     "id": "L15.m3",
     "title": "Agentic AI interview scenarios",
     "outcome": "Design and defend an agent architecture while reasoning explicitly about autonomy, cost, reliability, recovery, and blast radius.",
     "topics": [
      {
       "id": "L15.m3.t1",
       "text": "Designing an agent for a business task"
      },
      {
       "id": "L15.m3.t2",
       "text": "Workflow or autonomous agent"
      },
      {
       "id": "L15.m3.t3",
       "text": "Tools, MCP, memory & multi-agent"
      },
      {
       "id": "L15.m3.t4",
       "text": "Common failure scenarios"
      },
      {
       "id": "L15.m3.t5",
       "text": "Runaway loops"
      },
      {
       "id": "L15.m3.t6",
       "text": "Poor tool selection"
      },
      {
       "id": "L15.m3.t7",
       "text": "Tool failures"
      },
      {
       "id": "L15.m3.t8",
       "text": "Nondeterministic trajectories"
      },
      {
       "id": "L15.m3.t9",
       "text": "Excessive token & cost usage"
      },
      {
       "id": "L15.m3.t10",
       "text": "Context degradation"
      },
      {
       "id": "L15.m3.t11",
       "text": "Overly powerful tool permissions"
      },
      {
       "id": "L15.m3.t12",
       "text": "Human-in-the-loop checkpoints"
      },
      {
       "id": "L15.m3.t13",
       "text": "Debugging an agent from its trajectory"
      },
      {
       "id": "L15.m3.t14",
       "text": "When not to go autonomous"
      }
     ]
    },
    {
     "id": "L15.m4",
     "title": "Fine-tuning & model adaptation interviews",
     "outcome": "Defend a model-adaptation strategy and systematically debug performance degradation after deployment.",
     "topics": [
      {
       "id": "L15.m4.t1",
       "text": "Prompt vs RAG vs fine-tuning"
      },
      {
       "id": "L15.m4.t2",
       "text": "When fine-tuning earns its complexity"
      },
      {
       "id": "L15.m4.t3",
       "text": "LoRA, QLoRA, PEFT & quantization"
      },
      {
       "id": "L15.m4.t4",
       "text": "Deploying a fine-tuned open-weight model"
      },
      {
       "id": "L15.m4.t5",
       "text": "\"Accuracy dropped after deployment\""
      },
      {
       "id": "L15.m4.t6",
       "text": "What to investigate"
      }
     ]
    },
    {
     "id": "L15.m5",
     "title": "LLMOps & production debugging interviews",
     "outcome": "Demonstrate that you can operate and troubleshoot an AI system after it leaves the notebook.",
     "topics": [
      {
       "id": "L15.m5.t1",
       "text": "Diagnosing production incidents"
      },
      {
       "id": "L15.m5.t2",
       "text": "Latency spikes, outages & cost explosions"
      },
      {
       "id": "L15.m5.t3",
       "text": "Fallbacks, retries & autoscaling"
      },
      {
       "id": "L15.m5.t4",
       "text": "Reading monitoring signals"
      },
      {
       "id": "L15.m5.t5",
       "text": "Alert, rollback or investigate"
      },
      {
       "id": "L15.m5.t6",
       "text": "Proprietary API vs self-hosted inference"
      }
     ]
    },
    {
     "id": "L15.m6",
     "title": "AI system-design interviews",
     "outcome": "Run a structured AI-system-design interview from requirements through architecture, bottlenecks, failure modes, and scaling.",
     "topics": [
      {
       "id": "L15.m6.t1",
       "text": "Turning ambiguity into assumptions"
      },
      {
       "id": "L15.m6.t2",
       "text": "Simplest viable architecture first"
      },
      {
       "id": "L15.m6.t3",
       "text": "Whiteboarding the full AI stack"
      },
      {
       "id": "L15.m6.t4",
       "text": "Model selection & routing"
      },
      {
       "id": "L15.m6.t5",
       "text": "RAG & context"
      },
      {
       "id": "L15.m6.t6",
       "text": "Tools & agents"
      },
      {
       "id": "L15.m6.t7",
       "text": "Caches"
      },
      {
       "id": "L15.m6.t8",
       "text": "Databases"
      },
      {
       "id": "L15.m6.t9",
       "text": "Inference services"
      },
      {
       "id": "L15.m6.t10",
       "text": "Observability"
      },
      {
       "id": "L15.m6.t11",
       "text": "Evals"
      },
      {
       "id": "L15.m6.t12",
       "text": "Security"
      },
      {
       "id": "L15.m6.t13",
       "text": "Deployment"
      },
      {
       "id": "L15.m6.t14",
       "text": "Designing under enterprise constraints"
      },
      {
       "id": "L15.m6.t15",
       "text": "Explaining trade-offs, not naming tools"
      },
      {
       "id": "L15.m6.t16",
       "text": "Systems to practise"
      },
      {
       "id": "L15.m6.t17",
       "text": "Enterprise support assistant"
      },
      {
       "id": "L15.m6.t18",
       "text": "Coding assistant"
      },
      {
       "id": "L15.m6.t19",
       "text": "Research agent"
      },
      {
       "id": "L15.m6.t20",
       "text": "Large-scale document intelligence"
      }
     ]
    },
    {
     "id": "L15.m7",
     "title": "Staying current without chasing hype",
     "outcome": "Demonstrate informed judgment rather than simply listing the latest tools.",
     "topics": [
      {
       "id": "L15.m7.t1",
       "text": "A process for evaluating what is new"
      },
      {
       "id": "L15.m7.t2",
       "text": "Capability change vs hype"
      },
      {
       "id": "L15.m7.t3",
       "text": "Evaluating a newly released model"
      },
      {
       "id": "L15.m7.t4",
       "text": "Benchmarks → evals → controlled rollout"
      },
      {
       "id": "L15.m7.t5",
       "text": "\"How do you stay current?\""
      }
     ]
    },
    {
     "id": "L15.m8",
     "title": "Project & portfolio defense",
     "outcome": "Defend projects as engineering decisions rather than merely demonstrate that they work.",
     "topics": [
      {
       "id": "L15.m8.t1",
       "text": "Choosing two or three projects to defend"
      },
      {
       "id": "L15.m8.t2",
       "text": "A structure for explaining each"
      },
      {
       "id": "L15.m8.t3",
       "text": "Problem → architecture → results"
      },
      {
       "id": "L15.m8.t4",
       "text": "Justifying every technology choice"
      },
      {
       "id": "L15.m8.t5",
       "text": "Quantifying the outcome"
      },
      {
       "id": "L15.m8.t6",
       "text": "Discussing failures openly"
      },
      {
       "id": "L15.m8.t7",
       "text": "Expected follow-ups"
      },
      {
       "id": "L15.m8.t8",
       "text": "\"Why didn't you use RAG?\""
      },
      {
       "id": "L15.m8.t9",
       "text": "\"Why not fine-tune?\""
      },
      {
       "id": "L15.m8.t10",
       "text": "\"Why do you need an agent?\""
      },
      {
       "id": "L15.m8.t11",
       "text": "\"What happens at 100× traffic?\""
      },
      {
       "id": "L15.m8.t12",
       "text": "\"How would you halve the cost?\""
      },
      {
       "id": "L15.m8.t13",
       "text": "\"What breaks first?\""
      }
     ]
    },
    {
     "id": "L15.m9",
     "title": "Behavioral communication for AI engineers",
     "outcome": "Make strong technical thinking visible to the interviewer.",
     "topics": [
      {
       "id": "L15.m9.t1",
       "text": "Clarity without implementation detail"
      },
      {
       "id": "L15.m9.t2",
       "text": "Stating assumptions first"
      },
      {
       "id": "L15.m9.t3",
       "text": "Thinking in trade-offs"
      },
      {
       "id": "L15.m9.t4",
       "text": "Revealing a design progressively"
      },
      {
       "id": "L15.m9.t5",
       "text": "Measuring instead of bluffing"
      },
      {
       "id": "L15.m9.t6",
       "text": "Structuring experience-based answers"
      }
     ]
    }
   ],
   "capstones": [
    {
     "id": "L15.c1",
     "title": "Full Mock GenAI Interview Loop",
     "result": "demonstrate that you can reason like an AI engineer under interview conditions, not merely recall AI concepts.",
     "items": [
      {
       "id": "L15.c1.i1",
       "text": "Simulate a complete interview"
      },
      {
       "id": "L15.c1.i2",
       "text": "Rapid production scenarios"
      },
      {
       "id": "L15.c1.i3",
       "text": "RAG accuracy suddenly drops"
      },
      {
       "id": "L15.c1.i4",
       "text": "Agent enters an expensive loop"
      },
      {
       "id": "L15.c1.i5",
       "text": "Provider latency doubles"
      },
      {
       "id": "L15.c1.i6",
       "text": "Fine-tuned model regresses"
      },
      {
       "id": "L15.c1.i7",
       "text": "Prompt change doubles cost"
      },
      {
       "id": "L15.c1.i8",
       "text": "Retriever fails on real queries"
      },
      {
       "id": "L15.c1.i9",
       "text": "From ambiguous brief to architecture"
      },
      {
       "id": "L15.c1.i10",
       "text": "The full design sequence"
      },
      {
       "id": "L15.c1.i11",
       "text": "Deep follow-ups on one project"
      }
     ]
    }
   ]
  }
 ],
 "tracks": [
  {
   "id": "role",
   "icon": "⚙",
   "title": "Current Role: MUS (Managed Upgrade Service)",
   "kicker": "What I do today, and how I turn it into FDE evidence",
   "groups": [
    {
     "id": "role.today",
     "title": "Day-to-day work (already doing)",
     "items": [
      {
       "id": "role.today.1",
       "text": "Plan and execute ONTAP upgrades end to end",
       "meta": "customer change windows",
       "done": true
      },
      {
       "id": "role.today.2",
       "text": "Run pre-/post-upgrade health checks: cluster, nodes, aggregates, LIFs, SnapMirror",
       "meta": "risk assessment",
       "done": true
      },
      {
       "id": "role.today.3",
       "text": "StorageGRID operations and upgrades; grid health review",
       "meta": "object storage",
       "done": true
      },
      {
       "id": "role.today.4",
       "text": "Linux troubleshooting during maintenance windows",
       "meta": "shell, logs, networking",
       "done": true
      },
      {
       "id": "role.today.5",
       "text": "Networking and Palo Alto firewall paths for upgrade connectivity",
       "meta": "network security",
       "done": true
      },
      {
       "id": "role.today.6",
       "text": "Write change plans, status updates and customer handover notes",
       "meta": "customer-facing",
       "done": true
      }
     ]
    },
    {
     "id": "role.app",
     "title": "MUS Upgrade Recommendation app",
     "items": [
      {
       "id": "role.app.1",
       "text": "Write down the baseline: minutes per manual recommendation, volume per month, error-prone steps"
      },
      {
       "id": "role.app.2",
       "text": "Name the real users and get them using it weekly"
      },
      {
       "id": "role.app.3",
       "text": "Track time saved per recommendation (metrics log)"
      },
      {
       "id": "role.app.4",
       "text": "Add an evidence link for every recommendation claim"
      },
      {
       "id": "role.app.5",
       "text": "Add a small golden set of past cases to test changes against"
      },
      {
       "id": "role.app.6",
       "text": "Demo it to manager and skip-level; ask for customer-facing scope"
      },
      {
       "id": "role.app.7",
       "text": "Write a sanitised case study (with permission, no customer data)"
      }
     ]
    },
    {
     "id": "role.evidence",
     "title": "Turn daily work into evidence",
     "items": [
      {
       "id": "role.evidence.1",
       "text": "Script one pre-upgrade check with the ONTAP REST API (lab or simulator only)"
      },
      {
       "id": "role.evidence.2",
       "text": "Automate one repeatable task with Ansible (netapp.ontap collection)"
      },
      {
       "id": "role.evidence.3",
       "text": "Keep a weekly log: problem → what I did → what I would automate"
      },
      {
       "id": "role.evidence.4",
       "text": "Write one public blog post using synthetic data only"
      }
     ]
    },
    {
     "id": "role.phase0",
     "title": "Python + Linux base plan (to 31 Jan 2027)",
     "items": [
      {
       "id": "role.phase0.1",
       "text": "Set up WSL2, VS Code, Git, GitHub, learning repo and daily log",
       "meta": "24–31 Dec"
      },
      {
       "id": "role.phase0.2",
       "text": "Python core: variables, strings, collections, loops, functions, files",
       "meta": "Jan wk 1"
      },
      {
       "id": "role.phase0.3",
       "text": "Linux: filesystem, permissions, processes, grep/awk/sed/find/xargs, pipes",
       "meta": "Jan wk 1"
      },
      {
       "id": "role.phase0.4",
       "text": "Python: exceptions, modules, pathlib, json, csv, re",
       "meta": "Jan wk 2"
      },
      {
       "id": "role.phase0.5",
       "text": "Linux: systemd, journalctl, cron/timers, package management",
       "meta": "Jan wk 2"
      },
      {
       "id": "role.phase0.6",
       "text": "Python: comprehensions, generators, classes basics",
       "meta": "Jan wk 3"
      },
      {
       "id": "role.phase0.7",
       "text": "Linux: ip, ss, curl, tcpdump, dig, SSH keys, rsync, tmux",
       "meta": "Jan wk 3"
      },
      {
       "id": "role.phase0.8",
       "text": "Clean two scripts into small public repos with READMEs",
       "meta": "Jan wk 4"
      },
      {
       "id": "role.phase0.9",
       "text": "Exit check: 50-line Python script that parses a file with error handling, no help",
       "meta": "exit"
      },
      {
       "id": "role.phase0.10",
       "text": "Exit check: 20+ days of GitHub commits, 2 repos with READMEs",
       "meta": "exit"
      }
     ]
    },
    {
     "id": "role.learning",
     "title": "NetApp learning in progress",
     "items": [
      {
       "id": "role.learning.1",
       "text": "Automate Storage Administration Using ONTAP REST API and Ansible",
       "meta": "in progress (retired course)"
      },
      {
       "id": "role.learning.2",
       "text": "Activity: Ansible Microservices Framework",
       "meta": "in progress"
      },
      {
       "id": "role.learning.3",
       "text": "StorageGRID & FabricPool Sessions: ONTAP Introduction",
       "meta": "in progress"
      },
      {
       "id": "role.learning.4",
       "text": "StorageGRID & FabricPool Sessions: FabricPool Initial Setup",
       "meta": "in progress"
      },
      {
       "id": "role.learning.5",
       "text": "StorageGRID & FabricPool Sessions: FabricPool Connectivity Troubleshooting",
       "meta": "in progress"
      }
     ]
    },
    {
     "id": "role.done",
     "title": "Already achieved",
     "items": [
      {
       "id": "role.done.1",
       "text": "NS0-185 Storage Install Engineer, ONTAP Pro: passed (73%)",
       "meta": "Dec 2026",
       "done": true
      },
      {
       "id": "role.done.2",
       "text": "NetApp Data Infrastructure Insights Associate Accreditation",
       "meta": "27 Dec 2026",
       "done": true
      },
      {
       "id": "role.done.3",
       "text": "NetApp Data Infrastructure Insights Fundamentals",
       "meta": "15 Dec 2026",
       "done": true
      },
      {
       "id": "role.done.4",
       "text": "NetApp Crisis Management and Business Resilience",
       "meta": "27 Dec 2026",
       "done": true
      },
      {
       "id": "role.done.5",
       "text": "Programming Foundations: Fundamentals",
       "meta": "30 Dec 2026",
       "done": true
      }
     ]
    }
   ]
  },
  {
   "id": "cert",
   "icon": "◆",
   "title": "NetApp AI Certifications",
   "kicker": "NS0-230 accreditation path, then the NS0-901 AI Expert exam",
   "groups": [
    {
     "id": "cert.ps.req",
     "title": "AI Solutions Associate path: required learning (9 of 9)",
     "items": [
      {
       "id": "cert.ps.req.1",
       "text": "Introduction to NetApp AI Solutions",
       "meta": "10 min · recommended for exam"
      },
      {
       "id": "cert.ps.req.2",
       "text": "NetApp AI Fundamentals",
       "meta": "1 h · recommended for exam"
      },
      {
       "id": "cert.ps.req.3",
       "text": "Introduction to Artificial Intelligence"
      },
      {
       "id": "cert.ps.req.4",
       "text": "Artificial Intelligence Foundations: Machine Learning"
      },
      {
       "id": "cert.ps.req.5",
       "text": "Programming Foundations: Artificial Intelligence",
       "meta": "uses Python examples"
      },
      {
       "id": "cert.ps.req.6",
       "text": "RAG and Fine-Tuning Explained"
      },
      {
       "id": "cert.ps.req.7",
       "text": "Generative AI and Predictive AI in the Cloud: Foundational Concepts and Scenarios"
      },
      {
       "id": "cert.ps.req.8",
       "text": "Selling NetApp AI and Analytics Solutions",
       "meta": "1 h 30 m"
      },
      {
       "id": "cert.ps.req.9",
       "text": "NVIDIA Master Class: Selling the NetApp Portfolio into AI Opportunities",
       "meta": "1 h"
      }
     ]
    },
    {
     "id": "cert.ps.eth",
     "title": "AI ethics (complete 1 of 2)",
     "items": [
      {
       "id": "cert.ps.eth.1",
       "text": "Ethics in the Age of Generative AI",
       "meta": "pick this one"
      }
     ]
    },
    {
     "id": "cert.ps.opt",
     "title": "Recommended AI learning (optional)",
     "items": [
      {
       "id": "cert.ps.opt.1",
       "text": "Selling NetApp AIPod with Lenovo for NVIDIA OVX"
      },
      {
       "id": "cert.ps.opt.2",
       "text": "Learning AI with GitHub Copilot"
      },
      {
       "id": "cert.ps.opt.3",
       "text": "Unlocking AI Market Opportunities with Domino"
      },
      {
       "id": "cert.ps.opt.4",
       "text": "Data Lake Modernization with NetApp and Dremio"
      },
      {
       "id": "cert.ps.opt.5",
       "text": "NetApp AIPod Mini Sales Essentials"
      },
      {
       "id": "cert.ps.opt.6",
       "text": "Scaling DataOps with NetApp AI Control Plane"
      }
     ]
    },
    {
     "id": "cert.ns0230",
     "title": "NS0-230 · AI Solutions Associate Accreditation Exam",
     "items": [
      {
       "id": "cert.ns0230.1",
       "text": "Review exam objectives: AI overview, lifecycle, software and hardware architectures, common challenges",
       "meta": "90 min online"
      },
      {
       "id": "cert.ns0230.2",
       "text": "Take and pass the exam",
       "meta": "milestone"
      }
     ]
    },
    {
     "id": "cert.901.d1",
     "title": "NS0-901 · Domain 1: AI overview (15%)",
     "items": [
      {
       "id": "cert.901.d1.1",
       "text": "Training, inferencing and predictions"
      },
      {
       "id": "cert.901.d1.2",
       "text": "AI vs machine learning vs deep learning"
      },
      {
       "id": "cert.901.d1.3",
       "text": "Supervised, unsupervised and reinforcement learning"
      },
      {
       "id": "cert.901.d1.4",
       "text": "AI across industries: digital twins, agents, healthcare"
      },
      {
       "id": "cert.901.d1.5",
       "text": "Convergence of AI, HPC and analytics on shared infrastructure"
      },
      {
       "id": "cert.901.d1.6",
       "text": "AI on-premises vs cloud vs edge: benefits and risks"
      }
     ]
    },
    {
     "id": "cert.901.d2",
     "title": "NS0-901 · Domain 2: AI lifecycle (27%)",
     "items": [
      {
       "id": "cert.901.d2.1",
       "text": "Predictive vs generative AI and industry use"
      },
      {
       "id": "cert.901.d2.2",
       "text": "Impact of predictive AI: classification, neural networks, reinforcement"
      },
      {
       "id": "cert.901.d2.3",
       "text": "Generative AI: transformers, hallucinations, RAG vs fine-tuning"
      },
      {
       "id": "cert.901.d2.4",
       "text": "NetApp data tools: NetApp Data Classification (formerly BlueXP classification), XCP, Copy and Sync"
      },
      {
       "id": "cert.901.d2.5",
       "text": "Requirements for model generation: data, code, compute, time"
      },
      {
       "id": "cert.901.d2.6",
       "text": "Model building vs fine-tuning"
      },
      {
       "id": "cert.901.d2.7",
       "text": "Inferencing requirements: model size in memory, RAG, agents, data mobility"
      }
     ]
    },
    {
     "id": "cert.901.d3",
     "title": "NS0-901 · Domain 3: AI software architectures (18%)",
     "items": [
      {
       "id": "cert.901.d3.1",
       "text": "MLOps/LLMOps ecosystems: SageMaker, Vertex AI, Azure ML, Domino, Run:ai, MLflow, Kubeflow, TFX"
      },
      {
       "id": "cert.901.d3.2",
       "text": "Jupyter notebooks (experiments) vs pipelines (production)"
      },
      {
       "id": "cert.901.d3.3",
       "text": "NetApp DataOps Toolkit: Python, Kubernetes vs standalone"
      },
      {
       "id": "cert.901.d3.4",
       "text": "AI at scale on Kubernetes with Trident"
      },
      {
       "id": "cert.901.d3.5",
       "text": "NetApp Console (formerly BlueXP) for AI: GenAI toolkit, Workload Factory, private data with GenAI"
      }
     ]
    },
    {
     "id": "cert.901.d4",
     "title": "NS0-901 · Domain 4: AI hardware architectures (18%)",
     "items": [
      {
       "id": "cert.901.d4.1",
       "text": "Warehouses, data lakes and lakehouses"
      },
      {
       "id": "cert.901.d4.2",
       "text": "Compute: CPU, NVIDIA GPU, TPU, FPGA"
      },
      {
       "id": "cert.901.d4.3",
       "text": "Networking: Ethernet vs InfiniBand, RDMA, GPUDirect Storage"
      },
      {
       "id": "cert.901.d4.4",
       "text": "Storage: C-Series, A-Series, EF-Series, StorageGRID"
      },
      {
       "id": "cert.901.d4.5",
       "text": "Protocols: file, object, parallel file systems; file + object for analytics"
      },
      {
       "id": "cert.901.d4.6",
       "text": "SuperPOD with NetApp: E-Series, BeeGFS, enterprise data"
      },
      {
       "id": "cert.901.d4.7",
       "text": "BasePOD, OVX, AIPod and FlexPod AI use cases"
      }
     ]
    },
    {
     "id": "cert.901.d5",
     "title": "NS0-901 · Domain 5: AI common challenges (22%)",
     "items": [
      {
       "id": "cert.901.d5.1",
       "text": "Sizing storage and compute for training vs inference"
      },
      {
       "id": "cert.901.d5.2",
       "text": "Traceability of code, data and models with Snapshots and clones"
      },
      {
       "id": "cert.901.d5.3",
       "text": "Moving data for AI: SnapMirror, FlexCache, XCP, Copy and Sync, backup"
      },
      {
       "id": "cert.901.d5.4",
       "text": "Cost: efficiencies, FabricPool, FlexCache, Data Infrastructure Insights, Keystone"
      },
      {
       "id": "cert.901.d5.5",
       "text": "Securing AI data: Autonomous Ransomware Protection, Multi-Admin Verification"
      },
      {
       "id": "cert.901.d5.6",
       "text": "Keeping GPUs fully utilised; product positioning per workload"
      }
     ]
    },
    {
     "id": "cert.901.go",
     "title": "NS0-901 · Exam logistics",
     "items": [
      {
       "id": "cert.901.go.1",
       "text": "Confirm prerequisites/co-requisites on the official NetApp certification page",
       "meta": "one third-party site mentions NCDA + an NVIDIA exam. Verify"
      },
      {
       "id": "cert.901.go.2",
       "text": "Hands-on: try the NetApp DataOps Toolkit and Trident in a lab",
       "meta": "labs"
      },
      {
       "id": "cert.901.go.3",
       "text": "Take two timed practice runs (60 questions / 90 min, aim > 66%)",
       "meta": "practice"
      },
      {
       "id": "cert.901.go.4",
       "text": "Book the exam ($250)",
       "meta": "booking"
      },
      {
       "id": "cert.901.go.5",
       "text": "Pass NS0-901 NetApp Certified AI Expert",
       "meta": "milestone"
      }
     ]
    }
   ]
  },
  {
   "id": "platform",
   "icon": "▣",
   "title": "Platform, Cloud & Data",
   "kicker": "FDE Phase 2 · May → Jul 2027: the infrastructure half of the FDE role",
   "groups": [
    {
     "id": "platform.cloud",
     "title": "Cloud fundamentals (AWS)",
     "items": [
      {
       "id": "platform.cloud.1",
       "text": "IAM, VPC, subnets, security groups"
      },
      {
       "id": "platform.cloud.2",
       "text": "EC2, S3 object semantics, RDS, KMS, CloudWatch"
      },
      {
       "id": "platform.cloud.3",
       "text": "Compare S3 with StorageGRID: versioning, object lock, lifecycle"
      },
      {
       "id": "platform.cloud.4",
       "text": "Deploy Project 2 with private networking and a budget alarm"
      }
     ]
    },
    {
     "id": "platform.k8s",
     "title": "Kubernetes + Trident",
     "items": [
      {
       "id": "platform.k8s.1",
       "text": "Pods, deployments, services, ingress, ConfigMaps, Secrets, probes"
      },
      {
       "id": "platform.k8s.2",
       "text": "Persistent volumes and CSI; Helm charts"
      },
      {
       "id": "platform.k8s.3",
       "text": "Provision an ONTAP volume with Trident (lab)"
      },
      {
       "id": "platform.k8s.4",
       "text": "Run Project 2 on kind with persistent storage"
      }
     ]
    },
    {
     "id": "platform.iac",
     "title": "Infrastructure as code",
     "items": [
      {
       "id": "platform.iac.1",
       "text": "Terraform: providers, state, modules"
      },
      {
       "id": "platform.iac.2",
       "text": "Ansible with netapp.ontap and Palo Alto collections"
      },
      {
       "id": "platform.iac.3",
       "text": "Build the cloud environment entirely from code; tear it down cleanly"
      }
     ]
    },
    {
     "id": "platform.obs",
     "title": "Observability + data",
     "items": [
      {
       "id": "platform.obs.1",
       "text": "Prometheus, Grafana, Loki, OpenTelemetry basics"
      },
      {
       "id": "platform.obs.2",
       "text": "NetApp Harvest as ONTAP metrics exporter"
      },
      {
       "id": "platform.obs.3",
       "text": "SLO-driven alert design with runbook links"
      },
      {
       "id": "platform.obs.4",
       "text": "pandas/polars, Parquet, DuckDB pipelines"
      },
      {
       "id": "platform.obs.5",
       "text": "Capacity forecast with backtested error vs a naive baseline"
      }
     ]
    },
    {
     "id": "platform.web",
     "title": "Front end + identity",
     "items": [
      {
       "id": "platform.web.1",
       "text": "TypeScript basics and one small React UI"
      },
      {
       "id": "platform.web.2",
       "text": "OAuth2/OIDC, JWT, secrets management, TLS"
      },
      {
       "id": "platform.web.3",
       "text": "Dependency scanning in CI"
      }
     ]
    }
   ]
  },
  {
   "id": "customer",
   "icon": "◎",
   "title": "Customer Skills",
   "kicker": "Discovery, scoping, demos and objections, spread across FDE Phases 1–5",
   "groups": [
    {
     "id": "customer.discovery",
     "title": "Discovery · Phase 1 · Feb–Apr 2027",
     "items": [
      {
       "id": "customer.discovery.1",
       "text": "Write your discovery questions: problem, users, data, constraints, how success is measured",
       "meta": "one page"
      },
      {
       "id": "customer.discovery.2",
       "text": "List the questions customers ask most on upgrade calls, and what they really want to know",
       "meta": "private notes · no customer details"
      },
      {
       "id": "customer.discovery.3",
       "text": "Run two mock discovery calls with a colleague or friend playing the customer",
       "meta": "30 min each"
      },
      {
       "id": "customer.discovery.4",
       "text": "Turn one mock call into a one-page problem statement and have your “customer” correct it"
      }
     ]
    },
    {
     "id": "customer.scoping",
     "title": "Scoping · Phase 2 · May–Jul 2027",
     "items": [
      {
       "id": "customer.scoping.1",
       "text": "Turn a vague request (“we want an AI chatbot”) into a one-page scope: in, out, assumptions, risks"
      },
      {
       "id": "customer.scoping.2",
       "text": "Set measurable success criteria for Project 3 before building: baseline, target, how you will check",
       "meta": "Project 3"
      },
      {
       "id": "customer.scoping.3",
       "text": "Estimate the hours for Project 3 up front, then compare with what it really took",
       "meta": "Project 3"
      },
      {
       "id": "customer.scoping.4",
       "text": "Split a mock project into a two-week pilot and a rollout, with a clear stop-or-continue test"
      }
     ]
    },
    {
     "id": "customer.demos",
     "title": "Demos and objections · Phase 3 · Aug–Nov 2027",
     "items": [
      {
       "id": "customer.demos.1",
       "text": "Give a 10-minute demo that opens with the customer’s problem, not the technology",
       "meta": "Project 4 or 5"
      },
      {
       "id": "customer.demos.2",
       "text": "Record that demo, watch it back and give it again, better"
      },
      {
       "id": "customer.demos.3",
       "text": "Prepare a backup for when a live demo fails, and practise switching to it"
      },
      {
       "id": "customer.demos.4",
       "text": "Write honest answers to ten objections: security, privacy, accuracy, cost, lock-in",
       "meta": "one page"
      },
      {
       "id": "customer.demos.5",
       "text": "Explain a wrong AI answer to a non-technical listener: what happened, the impact, the fix"
      }
     ]
    },
    {
     "id": "customer.delivery",
     "title": "Delivery and trust · Phase 4 · Dec 2027–Feb 2028",
     "items": [
      {
       "id": "customer.delivery.1",
       "text": "Write a rollout plan for Project 7: first users, training, support, rollback",
       "meta": "Project 7"
      },
      {
       "id": "customer.delivery.2",
       "text": "Watch three people use one of your projects and fix one problem each of them hit"
      },
      {
       "id": "customer.delivery.3",
       "text": "Practise saying no: turn down an out-of-scope request and offer an alternative",
       "meta": "mock call"
      },
      {
       "id": "customer.delivery.4",
       "text": "Present a recommendation to a decision-maker in five minutes: options, cost, your advice"
      }
     ]
    },
    {
     "id": "customer.stories",
     "title": "Interview evidence · Phase 5 · Mar–Jun 2028",
     "items": [
      {
       "id": "customer.stories.1",
       "text": "Write five customer stories: a difficult customer, a failure, a trade-off, a tight deadline, a no",
       "meta": "sanitised"
      },
      {
       "id": "customer.stories.2",
       "text": "Run a mock FDE case: discover, scope and present a solution in 60 minutes"
      }
     ]
    }
   ]
  }
 ],
 "fdeProjects": [
  {
   "n": 1,
   "title": "Storage API toolkit (CLI + library)",
   "phase": "Phase 1 · Feb–Apr 2027",
   "effort": "30–40 h",
   "skills": "Python, REST, S3, testing, packaging",
   "levels": [
    0
   ],
   "dod": [
    {
     "id": "P1.d1",
     "text": "Installs with one command; --help is clear"
    },
    {
     "id": "P1.d2",
     "text": "≥ 80% test coverage of core logic; CI green"
    },
    {
     "id": "P1.d3",
     "text": "Runs offline against recorded fixtures for a demo"
    },
    {
     "id": "P1.d4",
     "text": "Credentials never logged or committed"
    }
   ]
  },
  {
   "n": 2,
   "title": "Estate inventory and health service",
   "phase": "Phase 1 · Feb–Apr 2027",
   "effort": "35–45 h",
   "skills": "FastAPI, SQL, auth, Docker, CI",
   "levels": [
    0
   ],
   "dod": [
    {
     "id": "P2.d1",
     "text": "docker compose up gives a working system with sample data"
    },
    {
     "id": "P2.d2",
     "text": "API documented and versioned (/v1)"
    },
    {
     "id": "P2.d3",
     "text": "Role checks tested, including negative tests"
    },
    {
     "id": "P2.d4",
     "text": "Load test documents throughput and p95 latency"
    }
   ]
  },
  {
   "n": 3,
   "title": "Storage observability and capacity forecast",
   "phase": "Phase 2 · May–Jul 2027",
   "effort": "40–50 h",
   "skills": "Kubernetes, IaC, Prometheus/Grafana, forecasting",
   "levels": [],
   "dod": [
    {
     "id": "P3.d1",
     "text": "One command brings up the stack on kind or cloud"
    },
    {
     "id": "P3.d2",
     "text": "Dashboards and alerts are versioned"
    },
    {
     "id": "P3.d3",
     "text": "Forecast error reported honestly, including failures"
    },
    {
     "id": "P3.d4",
     "text": "Runbook covers at least five alerts"
    }
   ]
  },
  {
   "n": 4,
   "title": "ONTAP and StorageGRID MCP server",
   "phase": "Phase 3 · Aug–Nov 2027",
   "effort": "",
   "skills": "MCP, tool design, least privilege, evals",
   "levels": [
    5,
    7
   ],
   "dod": [
    {
     "id": "P4.d1",
     "text": "Installs and runs in under 10 minutes from the README"
    },
    {
     "id": "P4.d2",
     "text": "No tool can change system state by default"
    },
    {
     "id": "P4.d3",
     "text": "Evals run in CI against recorded fixtures"
    },
    {
     "id": "P4.d4",
     "text": "Documented read-only role (least privilege)"
    }
   ]
  },
  {
   "n": 5,
   "title": "Upgrade advisor agent with evals",
   "phase": "Phase 3 · Aug–Nov 2027",
   "effort": "",
   "skills": "Agents, structured output, evals, human approval",
   "levels": [
    2,
    3,
    5,
    6,
    7,
    8
   ],
   "dod": [
    {
     "id": "P5.d1",
     "text": "Zero invented versions across the golden set"
    },
    {
     "id": "P5.d2",
     "text": "Every claim links to an evidence item"
    },
    {
     "id": "P5.d3",
     "text": "Prompt, dataset and model versions recorded per run"
    },
    {
     "id": "P5.d4",
     "text": "Short screen recording of the end-to-end flow"
    }
   ]
  },
  {
   "n": 6,
   "title": "Permission-aware RAG over file and object data",
   "phase": "Phase 3 · Aug–Nov 2027",
   "effort": "",
   "skills": "Retrieval, ACLs, data pipelines, security testing",
   "levels": [
    4,
    7,
    8
   ],
   "dod": [
    {
     "id": "P6.d1",
     "text": "ACL leak test shows zero leaks across all tested users"
    },
    {
     "id": "P6.d2",
     "text": "Deleted/modified files reflected within the refresh window"
    },
    {
     "id": "P6.d3",
     "text": "Evals and security tests run in CI"
    }
   ]
  },
  {
   "n": 7,
   "title": "Private AI deployment kit (capstone)",
   "phase": "Phase 4 · Dec 2027–Feb 2028",
   "effort": "",
   "skills": "Private deployment, IaC, security, runbooks, handover",
   "levels": [
    9,
    10,
    11,
    14
   ],
   "dod": [
    {
     "id": "P7.d1",
     "text": "A second engineer can deploy it from your docs alone"
    },
    {
     "id": "P7.d2",
     "text": "Acceptance checklist passes after a clean deployment"
    },
    {
     "id": "P7.d3",
     "text": "Restore from backup tested and timed"
    },
    {
     "id": "P7.d4",
     "text": "Threat model lists ≥ 10 threats with mitigations"
    }
   ]
  },
  {
   "n": 8,
   "title": "Palo Alto policy assistant and AI network design",
   "phase": "Phase 4 · Dec 2027–Feb 2028",
   "effort": "",
   "skills": "Network security automation + AI",
   "levels": [
    8,
    14
   ],
   "dod": [
    {
     "id": "P8.d1",
     "text": "No path automatically commits to a firewall"
    },
    {
     "id": "P8.d2",
     "text": "All findings reproducible from the same input"
    },
    {
     "id": "P8.d3",
     "text": "Eval results published, including misses"
    },
    {
     "id": "P8.d4",
     "text": "No real customer policy included anywhere"
    }
   ]
  }
 ],
 "schedule": [
  { "start": "2026-12-24", "end": "2027-01-31", "refs": ["role.phase0"] },
  { "start": "2027-01-01", "end": "2027-06-30", "refs": ["cert.ps.req", "cert.ps.eth", "cert.ns0230", "cert.901.d1", "cert.901.d2", "cert.901.d3", "cert.901.d4", "cert.901.d5", "cert.901.go"] },
  { "start": "2027-02-01", "end": "2027-04-30", "refs": ["L0"] },
  { "start": "2027-02-01", "end": "2027-04-30", "refs": ["L1"] },
  { "start": "2027-02-01", "end": "2027-04-30", "refs": ["P1", "P2"] },
  { "start": "2027-02-01", "end": "2027-04-30", "refs": ["customer.discovery"] },
  { "start": "2027-05-01", "end": "2027-06-30", "refs": ["L2"] },
  { "start": "2027-07-01", "end": "2027-07-31", "refs": ["L3"] },
  { "start": "2027-05-01", "end": "2027-07-31", "refs": ["platform.cloud", "platform.k8s", "platform.iac", "platform.obs", "platform.web"] },
  { "start": "2027-05-01", "end": "2027-07-31", "refs": ["P3"] },
  { "start": "2027-05-01", "end": "2027-07-31", "refs": ["customer.scoping"] },
  { "start": "2027-08-01", "end": "2027-08-21", "refs": ["L4"] },
  { "start": "2027-08-22", "end": "2027-09-18", "refs": ["L7"] },
  { "start": "2027-09-19", "end": "2027-10-16", "refs": ["L5"] },
  { "start": "2027-10-17", "end": "2027-10-30", "refs": ["L6"] },
  { "start": "2027-10-31", "end": "2027-11-20", "refs": ["L8"] },
  { "start": "2027-08-01", "end": "2027-11-30", "refs": ["P4", "P5", "P6"] },
  { "start": "2027-08-01", "end": "2027-11-30", "refs": ["customer.demos"] },
  { "start": "2027-12-01", "end": "2028-01-31", "refs": ["L9"] },
  { "start": "2027-11-28", "end": "2028-01-31", "refs": ["L10"] },
  { "start": "2028-01-01", "end": "2028-02-29", "refs": ["L11"] },
  { "start": "2027-12-01", "end": "2028-02-29", "refs": ["L14"] },
  { "start": "2027-12-01", "end": "2028-02-29", "refs": ["P7", "P8"] },
  { "start": "2027-12-01", "end": "2028-02-29", "refs": ["customer.delivery"] },
  { "start": "2028-03-01", "end": "2028-06-30", "refs": ["L15"] },
  { "start": "2028-03-01", "end": "2028-06-30", "refs": ["customer.stories"] }
 ],
 "milestones": [
  {
   "date": "2027-01-31",
   "label": "Phase 0 done · Python + Linux base"
  },
  {
   "date": "2027-04-30",
   "label": "Phase 1 done · Projects 1–2 + LLM basics"
  },
  {
   "date": "2027-07-31",
   "label": "Phase 2 done · Project 3 + first LLM app"
  },
  {
   "date": "2027-11-30",
   "label": "Phase 3 done · Projects 4–6 with evals"
  },
  {
   "date": "2028-02-29",
   "label": "Phase 4 done · Projects 7–8"
  },
  {
   "date": "2028-03-01",
   "label": "Applications open"
  },
  {
   "date": "2028-06-30",
   "label": "Target: FDE role starts"
  }
 ],
 "version": 1
};
