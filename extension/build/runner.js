(() => {
  // extension/adapters/chatgpt.ts
  var chatgpt = {
    id: "chatgpt",
    label: "ChatGPT",
    assessorId: "gpt",
    provider: "openai",
    modelLabel: "ChatGPT on chatgpt.com",
    startUrl: "https://chatgpt.com/",
    origins: ["https://chatgpt.com/*"],
    pasteLimit: 28e3,
    fileCharLimit: 4e5,
    maxFiles: 5,
    comfortableTurns: 6,
    fileUpload: true,
    limits: "AIR tries a file up to about 400,000 characters, then pastes 28,000 characters at a time. Free ChatGPT accounts often refuse file upload and rate-limit long chats. A ~160k-token paper may need several turns or a paid chat. Those limits were not measured here.",
    selectors: {
      composer: ["#prompt-textarea", 'textarea[data-id="prompt-textarea"]', 'div#prompt-textarea[contenteditable="true"]'],
      submit: ['button[data-testid="send-button"]', 'button[aria-label="Send prompt"]', 'button[aria-label*="Send"]'],
      stop: ['button[data-testid="stop-button"]', 'button[aria-label*="Stop"]'],
      assistant: ['[data-message-author-role="assistant"]', '[data-testid="conversation-turn"]'],
      fileInput: ['input[type="file"]'],
      login: ['a[href*="/auth/login"]', 'button[data-testid="login-button"]', 'button[data-testid="login"]']
    }
  };

  // extension/adapters/claude.ts
  var claude = {
    id: "claude",
    label: "Claude",
    assessorId: "claude",
    provider: "anthropic",
    modelLabel: "Claude on claude.ai",
    startUrl: "https://claude.ai/new",
    origins: ["https://claude.ai/*"],
    pasteLimit: 6e4,
    fileCharLimit: 12e5,
    maxFiles: 5,
    comfortableTurns: 8,
    fileUpload: true,
    limits: "AIR attaches a paper up to about 1.2 million characters, or pastes 60,000 characters at a time. Claude's free web chat has a daily message cap. That cap was not measured here.",
    selectors: {
      composer: [
        'div[contenteditable="true"][data-testid="chat-input"]',
        "div.ProseMirror[contenteditable='true']",
        'div[contenteditable="true"][role="textbox"]'
      ],
      submit: ['button[aria-label="Send message"]', 'button[aria-label*="Send"]'],
      stop: ['button[aria-label="Stop response"]', 'button[aria-label*="Stop"]'],
      assistant: ['[data-testid="assistant-message"]', '[data-testid="assistant-turn"]'],
      fileInput: ['input[type="file"]'],
      login: ['a[href*="/login"]', 'button[data-testid="login"]']
    }
  };

  // extension/adapters/copilot.ts
  var copilot = {
    id: "copilot",
    label: "Copilot",
    assessorId: "web-chat",
    provider: "compatible",
    modelLabel: "Copilot on copilot.microsoft.com",
    startUrl: "https://copilot.microsoft.com/",
    origins: ["https://copilot.microsoft.com/*"],
    pasteLimit: 12e3,
    fileCharLimit: 0,
    maxFiles: 0,
    comfortableTurns: 4,
    fileUpload: false,
    limits: "This adapter pastes text, 12,000 characters at a time. Copilot's web composer is short, so a full paper becomes many turns and may be refused. A ~160k-token paper is a poor fit here. The rate limit was not measured.",
    selectors: {
      composer: ["textarea#userInput", 'textarea[aria-label*="Message"]', 'div[contenteditable="true"][role="textbox"]'],
      submit: ['button[aria-label="Send"]', 'button[aria-label*="Send"]', 'button[type="submit"]'],
      stop: ['button[aria-label*="Stop"]'],
      assistant: ['[data-content="ai-message"]', '[data-testid="ai-message"]'],
      fileInput: [],
      login: ['a[href*="login.microsoftonline.com"]', 'button[data-testid="login"]']
    }
  };

  // extension/adapters/deepseek.ts
  var deepseek = {
    id: "deepseek",
    label: "DeepSeek",
    assessorId: "deepseek",
    provider: "openrouter",
    modelLabel: "DeepSeek on chat.deepseek.com",
    startUrl: "https://chat.deepseek.com/",
    origins: ["https://chat.deepseek.com/*"],
    pasteLimit: 32e3,
    fileCharLimit: 0,
    maxFiles: 0,
    comfortableTurns: 8,
    fileUpload: false,
    limits: "This adapter pastes text, 32,000 characters at a time. It does not attach files. A long paper becomes many turns and can hit DeepSeek's web rate limit. That limit was not measured here.",
    selectors: {
      composer: ["textarea#chat-input", 'textarea[placeholder*="Message"]', "textarea"],
      submit: ['button[aria-label*="Send"]', 'div[role="button"][aria-label*="Send"]', 'button[type="submit"]'],
      stop: ['button[aria-label*="Stop"]'],
      assistant: ['[data-role="assistant"]', ".ds-markdown"],
      fileInput: [],
      login: ['a[href*="/sign_in"]', 'a[href*="login"]', 'button[data-testid="login"]']
    }
  };

  // extension/adapters/gemini.ts
  var gemini = {
    id: "gemini",
    label: "Gemini",
    assessorId: "gemini",
    provider: "gemini",
    modelLabel: "Gemini on gemini.google.com",
    startUrl: "https://gemini.google.com/app",
    origins: ["https://gemini.google.com/*"],
    pasteLimit: 48e3,
    fileCharLimit: 15e5,
    maxFiles: 10,
    comfortableTurns: 8,
    fileUpload: true,
    limits: "AIR attaches a paper up to about 1.5 million characters, or pastes 48,000 characters at a time. Gemini's free web app has its own file and rate limits, and a signed-in Google account. Those limits were not measured here.",
    selectors: {
      composer: [
        'div.ql-editor[contenteditable="true"]',
        'rich-textarea div[contenteditable="true"]',
        'div[contenteditable="true"][aria-label*="prompt"]',
        'div[contenteditable="true"][role="textbox"]'
      ],
      submit: ['button[aria-label="Send message"]', 'button[aria-label*="Send"]'],
      stop: ['button[aria-label="Stop response"]', 'button[aria-label*="Stop"]'],
      assistant: ["message-content", "model-response", ".model-response-text"],
      fileInput: ['input[type="file"]'],
      login: ['a[href*="accounts.google.com"]', 'a[aria-label*="Sign in"]', 'button[aria-label*="Sign in"]']
    }
  };

  // extension/adapters/grok-x.ts
  var grokX = {
    id: "grok-x",
    label: "Grok on X",
    assessorId: "grok",
    provider: "xai",
    modelLabel: "Grok on x.com",
    startUrl: "https://x.com/i/grok",
    origins: ["https://x.com/i/grok*"],
    pasteLimit: 1e5,
    fileCharLimit: 4e5,
    maxFiles: 4,
    comfortableTurns: 6,
    fileUpload: true,
    limits: "Grok on X is at x.com/i/grok. AIR sends one message when the paper and the instructions fit in about 100,000 characters, attaches a file when the site accepts one, and otherwise pastes in parts. X rate-limits long threads. That limit was not measured here.",
    selectors: {
      composer: [
        'textarea[aria-label="Ask anything"]',
        'textarea[placeholder="Ask anything"]',
        '[contenteditable="true"][aria-label="Ask anything"]',
        '[contenteditable="true"][placeholder="Ask anything"]',
        '[role="textbox"][aria-label*="Ask"]',
        '[role="textbox"][placeholder*="Ask"]',
        'textarea[aria-label="Ask Grok"]',
        'textarea[aria-label*="Ask Grok"]',
        'textarea[aria-label*="Ask"]',
        'textarea[placeholder*="Ask"]',
        'div[data-testid="grokComposer"] textarea',
        'div[contenteditable="true"][role="textbox"]'
      ],
      submit: [
        'button[aria-label="Send"]',
        'button[aria-label*="Send"]',
        'button[aria-label*="Submit"]',
        'button[aria-label*="Grok"]',
        'button[data-testid="grok-send"]'
      ],
      stop: ['button[aria-label="Stop"]', 'button[aria-label*="Stop"]', 'button[aria-label*="Stop generating"]'],
      assistant: [
        '[data-testid="grokResponse"]',
        '[data-testid="grok-response"]',
        '[data-testid="GrokResponse"]',
        '[data-testid="grok-message"]',
        '[data-testid*="grokMessage"]',
        '[data-testid="assistant-message"]',
        '[data-message-author="assistant"]',
        '[class*="assistant-message"]',
        'article[data-testid*="grok"]'
      ],
      fileInput: ['input[type="file"]'],
      login: ['a[href*="/login"]', 'a[href*="/i/flow/login"]', 'a[data-testid="login"]']
    }
  };

  // extension/adapters/grok.ts
  var grok = {
    id: "grok",
    label: "Grok",
    assessorId: "grok",
    provider: "xai",
    modelLabel: "Grok on grok.com",
    startUrl: "https://grok.com/",
    origins: ["https://grok.com/*"],
    pasteLimit: 48e3,
    fileCharLimit: 12e5,
    maxFiles: 8,
    comfortableTurns: 8,
    fileUpload: true,
    limits: "AIR attaches a paper up to about 1.2 million characters, or pastes 48,000 characters at a time. Grok's free web chat rate-limits long threads. The exact cap is set by xAI and was not measured here.",
    selectors: {
      composer: [
        'textarea[aria-label="Message Grok"]',
        'textarea[aria-label*="Message Grok"]',
        '[contenteditable="true"][aria-label="Message Grok"]',
        '[contenteditable="true"][aria-label*="Message Grok"]',
        '[role="textbox"][aria-label="Message Grok"]',
        '[role="textbox"][aria-label*="Message Grok"]',
        'textarea[aria-label="Ask Grok anything"]',
        'textarea[aria-label*="Ask Grok"]',
        'textarea[placeholder*="What do you want to know"]',
        'textarea[aria-label*="What do you want to know"]',
        'textarea[placeholder*="Ask anything"]',
        'textarea[aria-label*="Ask anything"]',
        'textarea[placeholder*="Ask"]',
        '[contenteditable="true"][placeholder*="Ask"]',
        '[contenteditable="true"][aria-label*="Ask"]',
        'div[contenteditable="true"][role="textbox"]'
      ],
      submit: ['button[aria-label="Submit"]', 'button[aria-label*="Send"]', 'button[aria-label*="Submit"]', 'button[type="submit"]'],
      stop: ['button[aria-label="Stop"]', 'button[aria-label*="Stop"]', 'button[aria-label*="Stop generating"]'],
      assistant: ['[data-testid="assistant-message"]', '[data-message-author="assistant"]', '[class*="assistant-message"]'],
      fileInput: ['input[type="file"]'],
      login: ['a[href*="accounts.x.com"]', 'a[href*="/login"]', 'button[data-testid="login"]']
    }
  };

  // extension/adapters/mistral.ts
  var mistral = {
    id: "mistral",
    label: "Mistral",
    assessorId: "mistral",
    provider: "openrouter",
    modelLabel: "Mistral on chat.mistral.ai",
    startUrl: "https://chat.mistral.ai/chat",
    origins: ["https://chat.mistral.ai/*"],
    pasteLimit: 28e3,
    fileCharLimit: 4e5,
    maxFiles: 4,
    comfortableTurns: 6,
    fileUpload: true,
    limits: "AIR tries a file up to about 400,000 characters, then pastes 28,000 characters at a time. Le Chat's free tier has its own rate limit, which was not measured here.",
    selectors: {
      composer: ['textarea[placeholder*="Chat"]', "textarea", 'div[contenteditable="true"][role="textbox"]'],
      submit: ['button[aria-label*="Send"]', 'button[type="submit"]'],
      stop: ['button[aria-label*="Stop"]'],
      assistant: ['[data-testid="assistant-message"]', '[data-message-author="assistant"]'],
      fileInput: ['input[type="file"]'],
      login: ['a[href*="/login"]', 'button[data-testid="login"]']
    }
  };

  // extension/adapters/perplexity.ts
  var perplexity = {
    id: "perplexity",
    label: "Perplexity",
    assessorId: "web-chat",
    provider: "compatible",
    modelLabel: "Perplexity on perplexity.ai",
    startUrl: "https://www.perplexity.ai/",
    origins: ["https://www.perplexity.ai/*"],
    pasteLimit: 16e3,
    fileCharLimit: 2e5,
    maxFiles: 4,
    comfortableTurns: 4,
    fileUpload: true,
    limits: "AIR tries a file up to about 200,000 characters, then pastes 16,000 characters at a time. Perplexity's free tier rate-limits searches. A ~160k-token paper is larger than one comfortable turn. That limit was not measured here.",
    selectors: {
      composer: ['textarea[placeholder*="Ask"]', "textarea", 'div[contenteditable="true"][role="textbox"]'],
      submit: ['button[aria-label="Submit"]', 'button[aria-label*="Send"]'],
      stop: ['button[aria-label*="Stop"]'],
      assistant: ['[data-testid="assistant-message"]'],
      fileInput: ['input[type="file"]'],
      login: ['a[href*="/login"]', 'button[data-testid="login"]']
    }
  };

  // extension/adapters/index.ts
  var webChatProviders = [grok, gemini, chatgpt, claude, grokX, deepseek, mistral, copilot, perplexity];
  function webChatProvider(id) {
    return webChatProviders.find((item) => item.id === id) ?? null;
  }

  // criteria/air-v0.1.json
  var air_v0_1_default = {
    id: "air",
    version: "0.1.0",
    name: "AIR Peer Review Criteria",
    principles: [
      "Assess the work on its own logic and evidence. Do not score author credentials, institutional affiliation, reputation, or identity.",
      "Be constructive, specific, and actionable. Every criticism should say what would resolve it.",
      "Label evidence and speculation separately. Do not treat a confident tone as support.",
      "Quote the record. A score without a passage is an unsupported score.",
      "This reading is an AI assessment against a public criteria set. It is not a formal journal peer review and it is not an endorsement."
    ],
    scale: {
      min: 1,
      max: 5,
      labels: {
        "1": "Serious concerns \u2014 the criterion is largely unmet",
        "2": "Weak \u2014 present in part, with important gaps",
        "3": "Adequate \u2014 a fair attempt, still thin in places",
        "4": "Strong \u2014 clear, supported, and usable",
        "5": "Exemplary \u2014 careful, complete, and easy to check"
      }
    },
    recommendationCategories: [
      {
        id: "encourage",
        label: "Encourage further development",
        meaning: "The core idea is clear and the support is strong enough to build on, with only modest gaps."
      },
      {
        id: "revise",
        label: "Promising, needs revision",
        meaning: "Worth continued work. Specific gaps should be closed before a reader relies on the claims."
      },
      {
        id: "major-revision",
        label: "Major revision required",
        meaning: "The record has a real subject, but evidence, method, or consistency is not yet strong enough."
      },
      {
        id: "not-ready",
        label: "Not ready for reliance",
        meaning: "Central claims are unclear, unsupported, or contradicted by the record's own numbers."
      }
    ],
    ideaCriterionIds: ["novelty-context", "potential-impact"],
    criteria: [
      {
        id: "clarity",
        name: "Clarity of claims",
        description: "A reader can point to what is being claimed, for whom, and under which conditions.",
        weight: 1.2,
        guidance: "Look for an explicit claim, scope, and what would count as the claim being wrong. Vague aspiration without a proposition scores low. Quote the sentences that state the claim."
      },
      {
        id: "novelty-context",
        name: "Novelty and context",
        description: "The work says what is new and how that sits against prior public work.",
        weight: 1.1,
        guidance: "Credit a clear delta from prior work. Do not require famous citations, but do expect the record to locate itself. Prior-work silence is a gap, not proof of originality."
      },
      {
        id: "potential-impact",
        name: "Potential impact",
        description: "If the claims held, the change for practice, knowledge, or design would matter.",
        weight: 1,
        guidance: "Score the stated impact pathway, not the prestige of the field. Grand impact with no mechanism connecting claim to consequence should not score as high as a smaller, traceable one."
      },
      {
        id: "methodology",
        name: "Methodology and reproducibility",
        description: "Someone else could retrace the method: materials, steps, assumptions, and what was measured.",
        weight: 1.3,
        guidance: "Reward procedures, parameters, and data paths that a stranger could follow. Penalise missing steps that the conclusion depends on. Code or a worked example counts when the claim is computational."
      },
      {
        id: "consistency",
        name: "Internal consistency",
        description: "Numbers, units, and derivations agree with each other across the record.",
        weight: 1.3,
        guidance: "Check units, orders of magnitude, and whether a later section contradicts an earlier equation. Cite both passages when they disagree. If the record has no quantities, say so and score the consistency of its qualitative claims."
      },
      {
        id: "evidence-labelling",
        name: "Evidence and speculation",
        description: "Observations, calculations, and speculation are labelled as what they are.",
        weight: 1.2,
        guidance: "High scores mean a reader can tell a measurement from a hypothesis from a hope. Penalise results language used for unrun experiments or unverified models."
      },
      {
        id: "availability",
        name: "Data and code availability",
        description: "The artefacts needed to check the work are public, or their absence is justified.",
        weight: 1,
        guidance: "Use the Zenodo files and the text. A public file that does not match the claim is not availability. Private data with a clear reason can still score adequately."
      },
      {
        id: "limitations",
        name: "Limitations and falsifiability",
        description: "The record says how it could fail and what it does not show.",
        weight: 1.1,
        guidance: "Look for limits, alternative explanations, and a check that could falsify the central claim. A limitation section that only asks for more funding scores low."
      },
      {
        id: "ethics",
        name: "Ethics and safety",
        description: "Foreseeable harm, dual use, and effects on people or environments are faced directly.",
        weight: 0.9,
        guidance: "Scale the bar to the claim. A methods note on a harmless dataset needs less than a proposal for medical, environmental, or high-stakes deployment. Do not invent harms the work does not imply."
      },
      {
        id: "presentation",
        name: "Presentation",
        description: "Structure, language, figures, and file organisation let a reader check the work.",
        weight: 0.7,
        guidance: "Score navigability and precision of language. Do not score prestige or polish that does not affect understanding. Note which file holds which part of the argument when the record has several files."
      }
    ]
  };

  // criteria/air-v0.2.json
  var air_v0_2_default = {
    id: "air",
    version: "0.2.0",
    name: "AIR criteria",
    reportSchema: "0.2",
    principles: [
      "Assess the work on its own logic and evidence. Do not score author credentials, institutional affiliation, reputation, or identity.",
      "Untested is not the same as wrong. Physics defines what works. Absence of prior testing is not evidence of failure.",
      "A result that challenges a known law is not an automatic fail. Score how well the work itself accounts for the clash, and open an issue so the account can be checked.",
      "Logical and philosophical works are not penalised for being non-physical. Judge them on the rigour of the reasoning inside their class.",
      "Quote the record. A score without a passage is an unsupported score. State your confidence on every criterion.",
      "Estimated money figures are AI estimates with explicit assumptions. They are not facts and not investment advice.",
      "This reading is an AI assessment. It can be wrong. It is not a formal journal peer review, not a certification, and not an endorsement."
    ],
    scale: {
      min: 0,
      max: 100,
      labels: {
        "0": "0\u201320: the criterion is largely unmet",
        "50": "50\u201360: a fair attempt, still thin",
        "90": "90\u2013100: careful, complete, and easy to check"
      }
    },
    recommendationCategories: [
      {
        id: "accept",
        label: "Accept / sound",
        meaning: "Sound as it stands. A reader can rely on the claims the record actually makes, without treating the work as a funding proposal that still needs a build."
      },
      {
        id: "encourage",
        label: "Encourage further development",
        meaning: "The core idea is clear and the support is strong enough to build on, with only modest gaps."
      },
      {
        id: "revise",
        label: "Promising, needs revision",
        meaning: "Worth continued work. Specific gaps should be closed before a reader relies on the claims."
      },
      {
        id: "major-revision",
        label: "Major revision required",
        meaning: "The record has a real subject, but evidence, feasibility, or consistency is not yet strong enough."
      },
      {
        id: "not-ready",
        label: "Not ready for reliance",
        meaning: "Central claims are unclear, untested in a way the text hides, or contradicted by the record's own account."
      }
    ],
    ideaCriterionIds: [
      "impact",
      "global-goals"
    ],
    criteria: [
      {
        id: "impact",
        name: "Impact",
        description: "Scale and breadth of benefit for markets, society, or the public interest, if the claims held.",
        weight: 1.4,
        guidance: "Score the pathway from the claim to a benefit someone can name. A grand benefit with no connecting mechanism scores below a smaller benefit the text actually traces. Quote the sentence that states who benefits.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "No stated benefit, or a benefit with no link to the claim."
          },
          {
            min: 30,
            max: 40,
            label: "A narrow or vague benefit."
          },
          {
            min: 50,
            max: 60,
            label: "A plausible benefit for a defined group."
          },
          {
            min: 70,
            max: 80,
            label: "A wide benefit with a traceable pathway."
          },
          {
            min: 90,
            max: 100,
            label: "A broad public or market benefit, scoped and connected to the claim."
          }
        ]
      },
      {
        id: "feasibility",
        name: "Feasibility",
        description: "Whether a stranger could see a path to build, run, or test the claim with the materials, steps, and constraints the record gives.",
        weight: 1.3,
        guidance: "Weigh this beside impact. Do not treat a hard problem as a failed one. Score the path that is written down: parts, skills, cost drivers, and the next experiment. Missing steps that the conclusion depends on lower the score.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "No path from claim to a build or a test."
          },
          {
            min: 30,
            max: 40,
            label: "A sketch with essential steps missing."
          },
          {
            min: 50,
            max: 60,
            label: "A partial path a specialist could continue."
          },
          {
            min: 70,
            max: 80,
            label: "Steps, constraints, and a next test are written down."
          },
          {
            min: 90,
            max: 100,
            label: "A stranger could follow the path with the public record."
          }
        ]
      },
      {
        id: "world-class",
        name: "Physical or metaphysical class",
        description: "What kind of claim this is, and how viable and testable it is inside that class.",
        weight: 1,
        guidance: "Classify as physical-testable, physical-not-yet-testable, logical-mathematical, or metaphysical-philosophical. Then score rigour inside that class. A proof is not marked down for lacking a laboratory. A physical device is not marked up for using philosophical language. State the class in ontologyClass.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "The class is unclear, or the reasoning inside it does not hold."
          },
          {
            min: 30,
            max: 40,
            label: "Class is named but the standard for that class is barely met."
          },
          {
            min: 50,
            max: 60,
            label: "Class is clear and the reasoning is adequate for it."
          },
          {
            min: 70,
            max: 80,
            label: "The work meets the usual standard of its class."
          },
          {
            min: 90,
            max: 100,
            label: "The class is explicit and the reasoning is tight enough to check."
          }
        ]
      },
      {
        id: "testability",
        name: "Objective viability and testability",
        description: "Whether there is a clear test, measurement, derivation, or observation that would prove or falsify the claim.",
        weight: 1.3,
        guidance: "Untested is not the same as wrong. Score the presence of a decisive check, not whether that check has already been run. A logical claim is testable by counterexample or derivation. Quote the passage that says what would count as failure.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "Nothing in the record could show the claim to be wrong."
          },
          {
            min: 30,
            max: 40,
            label: "A check is hinted at but not specified."
          },
          {
            min: 50,
            max: 60,
            label: "A check is described, with gaps in measure or stopping rule."
          },
          {
            min: 70,
            max: 80,
            label: "A reader could run or follow a decisive check."
          },
          {
            min: 90,
            max: 100,
            label: "The falsifier is explicit, measurable, and matched to the claim."
          }
        ]
      },
      {
        id: "simulation",
        name: "Simulation evidence",
        description: "Quality and quantity of reported simulations: how many, how many passed, methods and tools, and whether inputs or code are public.",
        weight: 0.9,
        guidance: "Count only simulations the record reports. If the work is not the kind that uses simulation, say so, score the honesty of that choice, and do not invent runs. Fill simulation.reported, simulation.passed, methods, and inputsAvailable. Unknown counts are null, not zero.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "Simulations are claimed with no count, method, or result."
          },
          {
            min: 30,
            max: 40,
            label: "A run is mentioned without enough detail to judge it."
          },
          {
            min: 50,
            max: 60,
            label: "Some runs, tools, or results are described."
          },
          {
            min: 70,
            max: 80,
            label: "Counts, outcomes, and tools are stated, with partial inputs."
          },
          {
            min: 90,
            max: 100,
            label: "Counts, pass results, tools, and inputs or code are public."
          }
        ]
      },
      {
        id: "physics",
        name: "Physics consistency",
        description: "How the account sits against known laws and current understanding, and how well the work addresses any clash.",
        weight: 1.3,
        guidance: "Name the laws you actually used, such as conservation of energy, momentum, thermodynamics, or electromagnetism. Classify as CONSISTENT, EXTENDS, or CHALLENGES. CHALLENGES is not an automatic fail: score how completely the work accounts for the clash, for example by identifying the energy source. Quote both the claim and the accounting. Put the class in physics.classification.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "A clash with a named law is left unaddressed."
          },
          {
            min: 30,
            max: 40,
            label: "A possible clash is noted weakly, or units and laws are muddled."
          },
          {
            min: 50,
            max: 60,
            label: "Consistent enough, or a challenge with a partial account."
          },
          {
            min: 70,
            max: 80,
            label: "Laws are named and the account matches them, or a challenge is met with a clear accounting."
          },
          {
            min: 90,
            max: 100,
            label: "A careful match to named laws, with the passages a physicist can check."
          }
        ]
      },
      {
        id: "estimated-value",
        name: "Estimated project value",
        description: "An AI estimate of market disruption, addressable market, units that could be sold, value per unit, and overall financial benefit.",
        weight: 0.7,
        guidance: "Always label this as an AI estimate. Give low, central, and high ranges. List the assumptions. Default confidence is low. If the record has no market facts, say the figures are not grounded and keep the ranges wide or mark them as not estimated. Never present a figure as a fact or as investment advice.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "A money claim with no assumption a reader can see."
          },
          {
            min: 30,
            max: 40,
            label: "A vague market story."
          },
          {
            min: 50,
            max: 60,
            label: "A benefit is scoped, with thin market evidence."
          },
          {
            min: 70,
            max: 80,
            label: "Ranges and assumptions are explicit and tied to the record."
          },
          {
            min: 90,
            max: 100,
            label: "Ranges, units, and assumptions are public and easy to revise."
          }
        ]
      },
      {
        id: "global-goals",
        name: "Global goals alignment",
        description: "Which documented public goals the work addresses, how directly, and what contribution the record itself supports.",
        weight: 1.1,
        guidance: "Use only the goals in criteria/global-goals.json. For each goal set a level: none, indirect, partial, or direct. Quote the passage that creates the link. Do not award direct alignment for a slogan. Working towards a documented public goal is a nice-to-have, not a requirement. This score is optional recognition. It must not change overallScore or the score band. A work that addresses none of these goals can still score well on the other criteria; say that plainly.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "A goal is claimed with no link in the text."
          },
          {
            min: 30,
            max: 40,
            label: "A loose or indirect link to one goal."
          },
          {
            min: 50,
            max: 60,
            label: "One goal is addressed in part, with a passage."
          },
          {
            min: 70,
            max: 80,
            label: "One or more goals are addressed directly and the limit of that claim is stated."
          },
          {
            min: 90,
            max: 100,
            label: "Direct links, with a bounded estimate of contribution a reader can check."
          }
        ]
      },
      {
        id: "clarity",
        name: "Clarity of claims",
        description: "A reader can point to what is claimed, for whom, and under which conditions.",
        weight: 0.4,
        guidance: "Look for an explicit claim and what would count as it being wrong. Quote that sentence.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "No proposition a reader can restate."
          },
          {
            min: 30,
            max: 40,
            label: "The claim is cloudy or unbounded."
          },
          {
            min: 50,
            max: 60,
            label: "The claim can be restated, with fuzzy edges."
          },
          {
            min: 70,
            max: 80,
            label: "Claim, scope, and conditions are clear."
          },
          {
            min: 90,
            max: 100,
            label: "A stranger can point to the sentence that carries the claim."
          }
        ]
      },
      {
        id: "consistency",
        name: "Internal consistency",
        description: "Numbers, units, and derivations agree with each other across the record.",
        weight: 0.5,
        guidance: "Check units and whether a later section contradicts an earlier one. If there are no quantities, score the consistency of the qualitative claims and say so.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "The record contradicts itself on a point the conclusion needs."
          },
          {
            min: 30,
            max: 40,
            label: "Units or steps conflict and are not resolved."
          },
          {
            min: 50,
            max: 60,
            label: "Mostly consistent, with a loose end."
          },
          {
            min: 70,
            max: 80,
            label: "Numbers and claims agree across the files you read."
          },
          {
            min: 90,
            max: 100,
            label: "Units, derivations, and later sections match."
          }
        ]
      },
      {
        id: "evidence-labelling",
        name: "Evidence and speculation",
        description: "Observations, calculations, and speculation are labelled as what they are.",
        weight: 0.5,
        guidance: "A reader should be able to tell a measurement from a hypothesis from a hope. Penalise results language used for unrun experiments.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "Hope is written as a result."
          },
          {
            min: 30,
            max: 40,
            label: "Labels slip on claims the conclusion needs."
          },
          {
            min: 50,
            max: 60,
            label: "Most claims are labelled, with one blur."
          },
          {
            min: 70,
            max: 80,
            label: "Evidence and speculation are easy to separate."
          },
          {
            min: 90,
            max: 100,
            label: "Every strong conclusion is marked as measured, derived, or still open."
          }
        ]
      },
      {
        id: "availability",
        name: "Data and code availability",
        description: "The artefacts needed to check the work are public, or their absence is explained.",
        weight: 0.4,
        guidance: "Use the Zenodo files and the text. A public file that does not match the claim is not availability.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "The check depends on artefacts that are missing and unexplained."
          },
          {
            min: 30,
            max: 40,
            label: "Files exist but do not match the claim."
          },
          {
            min: 50,
            max: 60,
            label: "Some of the needed files are public."
          },
          {
            min: 70,
            max: 80,
            label: "A reader can find the data or code the claim uses."
          },
          {
            min: 90,
            max: 100,
            label: "Data, code, or a justified absence is public and identified."
          }
        ]
      },
      {
        id: "limitations",
        name: "Limitations",
        description: "The record says how it could fail and what it does not show.",
        weight: 0.4,
        guidance: "Look for limits and alternative explanations. A limitation that only asks for more funding scores low.",
        bands: [
          {
            min: 0,
            max: 20,
            label: "No limit is stated where the claim is strong."
          },
          {
            min: 30,
            max: 40,
            label: "A limit is decorative."
          },
          {
            min: 50,
            max: 60,
            label: "A real limit is named, without a consequence."
          },
          {
            min: 70,
            max: 80,
            label: "Limits are specific and tied to the claim."
          },
          {
            min: 90,
            max: 100,
            label: "The record says what it does not show and what would falsify it."
          }
        ]
      }
    ]
  };

  // criteria/air-v0.2.1.json
  var air_v0_2_1_default = {
    id: "air",
    version: "0.2.1",
    name: "AIR criteria",
    reportSchema: "0.2",
    principles: [
      "Assess the work on its own logic and evidence. Do not score author credentials, institutional affiliation, reputation, or identity.",
      "Possible is not proven, and unproven is not wrong. Untested is not the same as wrong. Physics defines what works. Absence of prior testing is not evidence of failure.",
      "Unproven status is scored once. Only the proof-status criterion marks a work down for not yet being measured or proved, and it is worth at most 5 points of the 100. No other criterion may lower its score because the claims are unmeasured, early-stage, or at a low technology readiness level.",
      "Scale criteria (impact, estimated-value, global-goals, and the originality part of world-class) are scored conditional on the claims holding. Whether the claims can hold is scored only in feasibility (the written path), testability (the written test), and physics (the law check). Whether they have been shown to hold is scored only in proof-status.",
      "Keep possible and proven labelled. Predicted, simulated, or calculated output is never counted as delivered output, in any rationale or score.",
      "Rigour stays strict. Clarity, consistency, and evidence-labelling are scored on what the text actually does. Results language for unrun experiments, stale numbers, and unmarked contradictions lower those scores. Honestly saying that nothing is measured does not.",
      "Use the whole scale. The 90\u2013100 anchors can be reached by a work that is excellent on paper. Do not hold a score back because the work is unproven; a score at the top of a band still needs that band's anchor met in full.",
      "A result that challenges a known law is not an automatic fail. An extension of understanding, a new mechanism inside the known laws, an untested regime, or a clash the paper accounts for is not a law-break. An unaccounted break of a named law, with the contradicting passage quoted and no mechanism, boundary, or reconciling argument, caps the overall at 50.",
      "Logical and philosophical works are not penalised for being non-physical. Judge them on the rigour of the reasoning inside their class.",
      "Global goals alignment is a bonus only. It never lowers the overall score, the idea score, or the band. A work that addresses none of the documented goals can still score 95 overall.",
      "Quote the record. A score without a passage is an unsupported score. State your confidence on every criterion.",
      "Estimated money figures are AI estimates with explicit assumptions, scored as if the claims held. They are not facts and not investment advice.",
      "This reading is an AI assessment. It can be wrong. It is not a formal journal peer review, not a certification, and not an endorsement."
    ],
    scale: {
      min: 0,
      max: 100,
      labels: {
        "0": "0\u201320: the criterion is largely unmet",
        "50": "50\u201360: a fair attempt, still thin",
        "90": "90\u2013100: careful, complete, and easy to check"
      }
    },
    aggregation: {
      method: "capped-quality-plus-proof",
      qualityCap: 95,
      proofCriterionId: "proof-status",
      proofMaxPoints: 5,
      proofGatedBy: ["evidence-labelling", "consistency", "physics"],
      bonusCriterionIds: ["global-goals"],
      scaleCriterionIds: ["impact", "estimated-value"],
      scaleGate: { gatedBy: ["physics", "clarity", "consistency"], margin: 30 }
    },
    recommendationCategories: [
      {
        id: "accept",
        label: "Accept / sound",
        meaning: "Sound as written. The claims are labelled for what they are (derived, predicted, or measured) and hold up against the record. A reader can rely on the derived claims. Predicted performance stays unproven until it is measured."
      },
      {
        id: "encourage",
        label: "Encourage further development",
        meaning: "The core idea is clear and the work is strong enough to build on, with only modest gaps."
      },
      {
        id: "revise",
        label: "Promising, needs revision",
        meaning: "Worth continued work. Specific gaps in the written path, test plan, rigour, or consistency should be closed before a reader relies on the claims."
      },
      {
        id: "major-revision",
        label: "Major revision required",
        meaning: "The record has a real subject, but the written path, the reasoning, or the internal consistency is not yet strong enough. This is never because the work has not yet been measured."
      },
      {
        id: "not-ready",
        label: "Not ready for reliance",
        meaning: "Central claims are unclear, hidden behind labels that blur predicted and measured, or contradicted by the record's own account."
      }
    ],
    ideaCriterionIds: ["impact", "world-class"],
    criteria: [
      {
        id: "impact",
        name: "Impact",
        description: "Scale and breadth of benefit for markets, society, or the public interest, scored as if the claims held.",
        weight: 1.4,
        guidance: "Score as if the claims hold. Assume the stated performance is delivered, then judge how large and how broad the benefit would be and whether the text traces who benefits and how. Do not lower this score because the claims are unproven, unmeasured, or early-stage: that is scored once, in proof-status, and whether the claims can hold is scored in physics, feasibility, and testability. A scope limit that really narrows who benefits (a site type, a temperature range, a user group) lowers it. The difficulty of getting there does not. A grand benefit with no connecting mechanism scores below a smaller benefit the text actually traces. Quote the sentence that states who benefits. AIR applies a soundness gate for claims that cannot be restated or that clash with a named law without an account, so do not second-guess that here.",
        bands: [
          { min: 0, max: 20, label: "No stated benefit, or a benefit with no link to the claim." },
          { min: 30, max: 40, label: "A narrow or vague benefit, even if the claims held." },
          { min: 50, max: 60, label: "A real benefit for a defined, limited group or niche." },
          { min: 70, max: 80, label: "A wide benefit for a sector, a region, or a large public group, with a traceable pathway from the claim." },
          { min: 90, max: 100, label: "A very broad public or market benefit (a major industry or a large share of the public), scoped, quantified from the record where it can be, and connected to the claim." }
        ]
      },
      {
        id: "feasibility",
        name: "Feasibility",
        description: "Whether a stranger could follow the written path to build, run, or test the claim: parts, steps, constraints, and the next experiment.",
        weight: 1.3,
        guidance: "Score the quality of the path that is written down: parts, skills, cost drivers, constraints, and the next experiment. Do not score whether the build or test has already been done: that is scored once, in proof-status. Do not treat a hard problem as a failed one, and do not lower the score because performance is predicted rather than measured. Lower it only for steps the conclusion needs that the text leaves out or leaves as an unnamed gap (for example an energy source that is never identified). A step that is written down and simply not yet run is not a gap.",
        bands: [
          { min: 0, max: 20, label: "No path from claim to a build or a test." },
          { min: 30, max: 40, label: "A sketch with essential steps missing from the written plan." },
          { min: 50, max: 60, label: "A partial written path a specialist could continue, with named gaps in the plan." },
          { min: 70, max: 80, label: "Steps, constraints, and a next test are written down, with only small gaps." },
          { min: 90, max: 100, label: "A stranger could follow the written path with the public record. Every step the conclusion needs is specified." }
        ]
      },
      {
        id: "world-class",
        name: "World-class standard",
        description: "What kind of claim this is, how tight the reasoning is inside that class, and how original the contribution would be if the claims held.",
        weight: 1,
        guidance: "Classify as physical-testable, physical-not-yet-testable, logical-mathematical, or metaphysical-philosophical, and state the class in ontologyClass. Then score two things: the rigour of the reasoning inside that class, and the originality of the contribution if the claims hold (a clear step beyond named prior work). Testability and viability are scored in testability and feasibility, not here. Revision history and presentation are scored in clarity and consistency, not here. Do not lower this score because the work is unproven. A proof is not marked down for lacking a laboratory. A physical device is not marked up for using philosophical language.",
        bands: [
          { min: 0, max: 20, label: "The class is unclear, or the reasoning inside it does not hold." },
          { min: 30, max: 40, label: "Class is named but the standard for that class is barely met, or the contribution restates known work." },
          { min: 50, max: 60, label: "Class is clear and the reasoning is adequate for it. The contribution is modest." },
          { min: 70, max: 80, label: "The work meets the usual standard of its class and is a clear step beyond named prior work." },
          { min: 90, max: 100, label: "The class is explicit, the reasoning is tight enough to check line by line, and the contribution is significant and well placed against prior work." }
        ]
      },
      {
        id: "testability",
        name: "Testability",
        description: "Whether the record writes down a clear test, measurement, derivation, or observation that would prove or falsify the claim.",
        weight: 1.3,
        guidance: "Score the written check: is a decisive test, measurement, derivation, or observation specified, with a measurable pass or fail threshold and a stopping rule? Untested is not the same as wrong, and a check that has not been run yet is not a reason to lower this score: proof-status scores that, once. A logical claim is testable by counterexample or derivation. Quote the passage that says what would count as failure.",
        bands: [
          { min: 0, max: 20, label: "Nothing in the record could show the claim to be wrong." },
          { min: 30, max: 40, label: "A check is hinted at but not specified." },
          { min: 50, max: 60, label: "A check is described, with gaps in the measure or the stopping rule." },
          { min: 70, max: 80, label: "A reader could run or follow a decisive check." },
          { min: 90, max: 100, label: "The falsifier is explicit, measurable (threshold and stopping rule), matched to the claim, and could be run by someone else." }
        ]
      },
      {
        id: "simulation",
        name: "Simulation",
        description: "Quality and quantity of reported simulations: how many, how many passed, methods and tools, and whether inputs or code are public.",
        weight: 0.9,
        guidance: "Count only simulations the record reports. A named script, an audit table, or a numerical cross-check is a reported run: fill simulation.reported with that count, not 0, when such scripts exist. If the work is not the kind that uses simulation, say so, score the honesty of that choice, and do not invent runs. Simulation output is a prediction, never a measurement: score the quality of the runs, and leave measured status to proof-status. Fill simulation.reported, simulation.passed, methods, and inputsAvailable. Unknown counts are null, not zero.",
        bands: [
          { min: 0, max: 20, label: "Simulations are claimed with no count, method, or result." },
          { min: 30, max: 40, label: "A run is mentioned without enough detail to judge it." },
          { min: 50, max: 60, label: "Some runs, tools, or results are described." },
          { min: 70, max: 80, label: "Counts, outcomes, and tools are stated, with partial inputs." },
          { min: 90, max: 100, label: "Counts, pass results, tools, and inputs or code are public." }
        ]
      },
      {
        id: "physics",
        name: "Physics",
        description: "How the account sits against known laws and current understanding, and how well the work addresses any clash.",
        weight: 1.3,
        guidance: "Name the laws you actually used, such as conservation of energy, momentum, thermodynamics, or electromagnetism. Classify as CONSISTENT, EXTENDS, or CHALLENGES. Physics defines what works: score the match to those laws and the accounting, not whether the effect has been measured. EXTENDS means the work widens current understanding while staying inside the known laws: a new mechanism that operates within those laws, an untested regime, or a boundary the laws already allow. EXTENDS is not a law-break and never triggers the ceiling. CHALLENGES means the paper contradicts a specific established law. Name that law in physics.laws and quote the contradicting passage in physics.contradictingQuote. If the paper gives a mechanism, a stated boundary condition, or a reconciling argument, set physics.clashAccount to accounted. Set physics.clashAccount to none only when the paper gives no such account. An unaccounted break is all of: classification CHALLENGES, a named law, that quote, clashAccount none, and a physics score of 20 or below. That is a real break, not an extension of understanding. AIR then caps the overall at 50, keeps the verdict no better than major-revision, and shows an unaccounted law-break flag with the quote. A clash the paper accounts for does not trigger it. A missing quote does not trigger it. CHALLENGES is not an automatic fail when the work accounts for the clash. Put the class in physics.classification.",
        bands: [
          { min: 0, max: 20, label: "A clash with a named law is left unaddressed." },
          { min: 30, max: 40, label: "A possible clash is noted weakly, or units and laws are muddled." },
          { min: 50, max: 60, label: "Consistent enough, or a challenge with a partial account." },
          { min: 70, max: 80, label: "Laws are named and the account matches them, or a challenge is met with a clear accounting." },
          { min: 90, max: 100, label: "A careful match to named laws, with the passages a physicist can check." }
        ]
      },
      {
        id: "estimated-value",
        name: "Estimated value",
        description: "An AI estimate of the market the claim would address if it held: addressable market, units, value per unit, and overall financial benefit.",
        weight: 0.7,
        guidance: "Always label this as an AI estimate and score it as if the claims held. The paper does not need to contain market facts: it is not a business plan. When it has none, size the addressable market in orders of magnitude from the use the paper names, using your general knowledge, and label every such figure 'reviewer estimate from general knowledge, not from the paper'. Give low, central, and high ranges and list the assumptions. Default confidence is low, and low confidence is where missing market facts belong. Do not lower the score because market facts are missing or because the claim is unproven. Mark 'not estimated' only when no user or market can be identified at all. Never present a figure as a fact or as investment advice.",
        bands: [
          { min: 0, max: 20, label: "No identifiable user or market, or a money claim with no assumption a reader can see." },
          { min: 30, max: 40, label: "A niche or vague market story, even if the claim held." },
          { min: 50, max: 60, label: "A defined sector with a scoped benefit. Ranges are wide." },
          { min: 70, max: 80, label: "A large market (billions per year). Ranges and assumptions are explicit and tied to what the claim does." },
          { min: 90, max: 100, label: "A market on the scale of a major global industry. Ranges, units, and assumptions are explicit, easy to revise, and tied to what the claim does." }
        ]
      },
      {
        id: "global-goals",
        name: "Global goals",
        description: "Which documented public goals the work would address if the claims held, how directly, and what contribution the record supports.",
        weight: 1,
        guidance: "Use only the documented goals listed in this prompt (criteria/global-goals-2026.2.json). Score as if the claims hold. Do not cap the level because the work is early-stage, at a low technology readiness level, or unmeasured. For each goal set a level. direct: the claim's own main function is what the goal calls for (for example, generating clean power for SDG 7), and the text, or a calculation from the text's own figures, bounds the contribution if the claim held. partial: a significant secondary effect, or a main function with no bound. indirect: an enabling effect through other work. none: no link. Quote the passage that creates the link. Do not award direct alignment for a slogan. This score is a bonus: it never changes overallScore, ideaScore, or the band, and a work that addresses none of these goals can still score well; say that plainly.",
        bands: [
          { min: 0, max: 20, label: "A goal is claimed with no link in the text." },
          { min: 30, max: 40, label: "A loose or indirect link to one goal." },
          { min: 50, max: 60, label: "One goal is addressed in part, or directly with no bound on the contribution, with a passage." },
          { min: 70, max: 80, label: "One or more goals are addressed directly, the contribution is bounded from the record's own figures, and the limit of that claim is stated." },
          { min: 90, max: 100, label: "Direct links to several goals, with bounded estimates of contribution a reader can check." }
        ]
      },
      {
        id: "clarity",
        name: "Clarity of claims",
        description: "A reader can point to what is claimed, for whom, and under which conditions.",
        weight: 0.8,
        guidance: "Look for an explicit claim and what would count as it being wrong. Quote that sentence. This criterion stays strict. A claim that cannot be restated, or conditions that shift between revisions, lower it.",
        bands: [
          { min: 0, max: 20, label: "No proposition a reader can restate." },
          { min: 30, max: 40, label: "The claim is cloudy or unbounded." },
          { min: 50, max: 60, label: "The claim can be restated, with fuzzy edges." },
          { min: 70, max: 80, label: "Claim, scope, and conditions are clear." },
          { min: 90, max: 100, label: "A stranger can point to the sentence that carries the claim." }
        ]
      },
      {
        id: "consistency",
        name: "Internal consistency",
        description: "Numbers, units, and derivations agree with each other across the record.",
        weight: 0.9,
        guidance: "Check units and whether a later section contradicts an earlier one. If there are no quantities, score the consistency of the qualitative claims and say so. This criterion stays strict. Earlier values clearly marked as superseded are a small loose end. Contradictions or stale numbers that are not marked as superseded lower it heavily.",
        bands: [
          { min: 0, max: 20, label: "The record contradicts itself on a point the conclusion needs." },
          { min: 30, max: 40, label: "Units or steps conflict and are not resolved." },
          { min: 50, max: 60, label: "Mostly consistent, with a loose end." },
          { min: 70, max: 80, label: "Numbers and claims agree across the files you read." },
          { min: 90, max: 100, label: "Units, derivations, and later sections match." }
        ]
      },
      {
        id: "evidence-labelling",
        name: "Evidence and speculation",
        description: "Observations, calculations, and speculation are labelled as what they are.",
        weight: 1,
        guidance: "A reader should be able to tell a measurement from a hypothesis from a hope. Penalise results language used for unrun experiments. This criterion stays strict. Honestly stating that nothing is measured scores well here. Results language for unrun experiments, and predicted output presented as delivered, score badly.",
        bands: [
          { min: 0, max: 20, label: "Hope is written as a result." },
          { min: 30, max: 40, label: "Labels slip on claims the conclusion needs." },
          { min: 50, max: 60, label: "Most claims are labelled, with one blur." },
          { min: 70, max: 80, label: "Evidence and speculation are easy to separate." },
          { min: 90, max: 100, label: "Every strong conclusion is marked as measured, derived, or still open." }
        ]
      },
      {
        id: "availability",
        name: "Data and code availability",
        description: "The artefacts needed to check the work are public, or their absence is explained.",
        weight: 0.4,
        guidance: "Use the Zenodo files and the text. A public file that does not match the claim is not availability.",
        bands: [
          { min: 0, max: 20, label: "The check depends on artefacts that are missing and unexplained." },
          { min: 30, max: 40, label: "Files exist but do not match the claim." },
          { min: 50, max: 60, label: "Some of the needed files are public." },
          { min: 70, max: 80, label: "A reader can find the data or code the claim uses." },
          { min: 90, max: 100, label: "Data, code, or a justified absence is public and identified." }
        ]
      },
      {
        id: "limitations",
        name: "Limitations",
        description: "The record says how it could fail and what it does not show.",
        weight: 0.6,
        guidance: "Look for limits and alternative explanations. A limitation that only asks for more funding scores low. A plain statement that nothing has been measured yet is a limit, not a flaw. Score whether the limits are specific and tied to the claim.",
        bands: [
          { min: 0, max: 20, label: "No limit is stated where the claim is strong." },
          { min: 30, max: 40, label: "A limit is decorative." },
          { min: 50, max: 60, label: "A real limit is named, without a consequence." },
          { min: 70, max: 80, label: "Limits are specific and tied to the claim." },
          { min: 90, max: 100, label: "The record says what it does not show and what would falsify it." }
        ]
      },
      {
        id: "proof-status",
        name: "Proof and measurement status",
        description: "How far the central claims have been shown by measurement, independent replication, or a checked proof, as opposed to predicted, simulated, or derived only. Worth at most 5 points of the overall.",
        weight: 0.5,
        guidance: "This is the only criterion where being unproven costs anything, and it costs at most 5 of the 100. Score what the record shows has actually been measured or proved. Device or empirical work: measurements with data and uncertainty. Theory: a derivation or proof that has been checked. Data or reference work: the artefact validated or reproduced. Roadmap or report: cited results behind its claims. Predicted, simulated, calculated, or assumption-derived results are not measurements and sit at the bottom anchors however good they are. Do not credit results the text only says were obtained without showing data. AIR caps this credit by evidence-labelling, consistency, and physics, so mislabelled, inconsistent, or law-breaking results do not earn it. Do not use this score to adjust any other criterion.",
        bands: [
          { min: 0, max: 20, label: "Nothing is measured or proved. Every result is predicted, simulated, or derived from stated assumptions." },
          { min: 30, max: 40, label: "Component-level or preliminary measurements, or a derivation checked only by its authors in part." },
          { min: 50, max: 60, label: "The central claim measured once at small scale, or a proof checked in full by its authors, with data public and thin uncertainty." },
          { min: 70, max: 80, label: "The central claim measured with uncertainty and controls, or a proof checked independently." },
          { min: 90, max: 100, label: "An independently replicated measurement, or a formally verified or independently confirmed proof." }
        ]
      }
    ]
  };

  // src/domain/criteria.ts
  function round2(n) {
    return Math.round(n * 100) / 100;
  }
  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }
  function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function stringList(value, errors, path) {
    if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || !item.trim())) {
      errors.push(`${path} must be a list of non-empty strings.`);
      return null;
    }
    return value;
  }
  function parseCriteria(input) {
    const errors = [];
    if (!isRecord(input)) return { ok: false, errors: ["Criteria must be a JSON object."] };
    const id = typeof input.id === "string" ? input.id.trim() : "";
    const version = typeof input.version === "string" ? input.version.trim() : "";
    const name = typeof input.name === "string" ? input.name.trim() : "";
    if (!id) errors.push("id is required.");
    if (!version) errors.push("version is required.");
    if (!name) errors.push("name is required.");
    const principles = stringList(input.principles, errors, "principles") ?? [];
    if (principles.length === 0) errors.push("Add at least one principle.");
    if (!isRecord(input.scale)) {
      errors.push("scale must be an object.");
    }
    const scaleMin = isRecord(input.scale) ? Number(input.scale.min) : NaN;
    const scaleMax = isRecord(input.scale) ? Number(input.scale.max) : NaN;
    if (!Number.isInteger(scaleMin) || !Number.isInteger(scaleMax) || scaleMax <= scaleMin) {
      errors.push("scale.min and scale.max must be integers with max greater than min.");
    }
    const labels = isRecord(input.scale) && isRecord(input.scale.labels) ? Object.fromEntries(
      Object.entries(input.scale.labels).filter((entry) => typeof entry[1] === "string")
    ) : {};
    const categoriesRaw = Array.isArray(input.recommendationCategories) ? input.recommendationCategories : [];
    const recommendationCategories = categoriesRaw.flatMap((item) => {
      if (!isRecord(item) || typeof item.id !== "string" || typeof item.label !== "string") {
        errors.push("Each recommendation category needs an id and a label.");
        return [];
      }
      return [{ id: item.id.trim(), label: item.label.trim(), meaning: typeof item.meaning === "string" ? item.meaning : "" }];
    });
    if (recommendationCategories.length === 0) errors.push("Add at least one recommendation category.");
    const ideaCriterionIds = stringList(input.ideaCriterionIds, errors, "ideaCriterionIds") ?? [];
    const criteriaRaw = Array.isArray(input.criteria) ? input.criteria : [];
    const criteria = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of criteriaRaw) {
      if (!isRecord(item)) {
        errors.push("Each criterion must be an object.");
        continue;
      }
      const cid = typeof item.id === "string" ? item.id.trim() : "";
      const cname = typeof item.name === "string" ? item.name.trim() : "";
      const description = typeof item.description === "string" ? item.description.trim() : "";
      const guidance = typeof item.guidance === "string" ? item.guidance.trim() : "";
      const weight = Number(item.weight);
      if (!cid || !cname || !description || !guidance) errors.push(`Criterion ${cid || "(missing id)"} needs id, name, description, and guidance.`);
      if (!Number.isFinite(weight) || weight <= 0) errors.push(`Criterion ${cid || cname} needs a weight above 0.`);
      if (cid && seen.has(cid)) errors.push(`Duplicate criterion id ${cid}.`);
      seen.add(cid);
      const bands = Array.isArray(item.bands) ? item.bands.flatMap((band) => {
        if (!isRecord(band) || typeof band.label !== "string") return [];
        const min = Number(band.min);
        const max = Number(band.max);
        if (!Number.isFinite(min) || !Number.isFinite(max)) return [];
        return [{ min, max, label: band.label.trim() }];
      }) : void 0;
      criteria.push({ id: cid, name: cname, description, weight, guidance, bands });
    }
    if (criteria.length === 0) errors.push("Add at least one criterion.");
    for (const ideaId of ideaCriterionIds) {
      if (!seen.has(ideaId)) errors.push(`ideaCriterionIds refers to unknown criterion ${ideaId}.`);
    }
    const schemaRaw = typeof input.reportSchema === "string" ? input.reportSchema : "0.1";
    if (schemaRaw !== "0.1" && schemaRaw !== "0.2") errors.push("reportSchema must be 0.1 or 0.2.");
    const aggregation = parseAggregation(input.aggregation, seen, errors);
    if (errors.length) return { ok: false, errors };
    return {
      ok: true,
      criteria: {
        id,
        version,
        name,
        principles,
        scale: { min: scaleMin, max: scaleMax, labels },
        recommendationCategories,
        ideaCriterionIds,
        criteria,
        reportSchema: schemaRaw === "0.2" ? "0.2" : "0.1",
        ...aggregation ? { aggregation } : {}
      }
    };
  }
  function idList(value, errors, path, known) {
    const list = stringList(value, errors, path);
    if (!list) return null;
    for (const id of list) {
      if (!known.has(id)) errors.push(`${path} refers to unknown criterion ${id}.`);
    }
    return list;
  }
  function parseAggregation(value, known, errors) {
    if (value === void 0) return void 0;
    if (!isRecord(value)) {
      errors.push("aggregation must be an object.");
      return void 0;
    }
    const qualityCap = Number(value.qualityCap);
    const proofMaxPoints = Number(value.proofMaxPoints);
    const proofCriterionId = typeof value.proofCriterionId === "string" ? value.proofCriterionId.trim() : "";
    const margin = isRecord(value.scaleGate) ? Number(value.scaleGate.margin) : NaN;
    if (!Number.isFinite(qualityCap) || qualityCap <= 0) errors.push("aggregation.qualityCap must be above 0.");
    if (!Number.isFinite(proofMaxPoints) || proofMaxPoints < 0) errors.push("aggregation.proofMaxPoints must be 0 or more.");
    if (Number.isFinite(qualityCap) && Number.isFinite(proofMaxPoints) && qualityCap + proofMaxPoints > 100) {
      errors.push("aggregation qualityCap plus proofMaxPoints must not exceed 100.");
    }
    if (!proofCriterionId || !known.has(proofCriterionId)) errors.push("aggregation.proofCriterionId must name a criterion.");
    if (!Number.isFinite(margin) || margin < 0) errors.push("aggregation.scaleGate.margin must be 0 or more.");
    const proofGatedBy = idList(value.proofGatedBy, errors, "aggregation.proofGatedBy", known) ?? [];
    const bonusCriterionIds = idList(value.bonusCriterionIds, errors, "aggregation.bonusCriterionIds", known) ?? [];
    const scaleCriterionIds = idList(value.scaleCriterionIds, errors, "aggregation.scaleCriterionIds", known) ?? [];
    const gatedBy = isRecord(value.scaleGate) ? idList(value.scaleGate.gatedBy, errors, "aggregation.scaleGate.gatedBy", known) ?? [] : [];
    if (!proofGatedBy.length || !scaleCriterionIds.length || !gatedBy.length) return void 0;
    return {
      method: typeof value.method === "string" ? value.method : "capped-quality-plus-proof",
      qualityCap,
      proofCriterionId,
      proofMaxPoints,
      proofGatedBy,
      bonusCriterionIds,
      scaleCriterionIds,
      scaleGate: { gatedBy, margin }
    };
  }
  var BONUS_CRITERION_ID = "global-goals";
  function isBonusCriterion(criterionId) {
    return criterionId === BONUS_CRITERION_ID;
  }
  var LAW_BREAK_OVERALL_CAP = 50;
  function unaccountedLawBreak(physics, physicsScore) {
    if (!physics || physics.classification !== "CHALLENGES") return null;
    if (physics.clashAccount !== "none") return null;
    const law = physics.laws.map((item) => item.trim()).find(Boolean) ?? "";
    const quote = physics.contradictingQuote?.trim() ?? "";
    if (!law || !quote) return null;
    if (typeof physicsScore !== "number" || !Number.isFinite(physicsScore) || physicsScore > 20) return null;
    return { law, quote };
  }
  function scoreValue(scores, id) {
    const found = scores.find((item) => item.criterionId === id);
    return found && Number.isFinite(found.score) ? found.score : void 0;
  }
  function gatedScores(scores, criteria) {
    const aggregation = criteria.aggregation;
    if (!aggregation) return scores;
    const present = new Set(criteria.criteria.map((item) => item.id));
    const gates = aggregation.scaleGate.gatedBy.filter((id) => present.has(id)).map((id) => scoreValue(scores, id)).filter((value) => typeof value === "number");
    const cap = gates.length ? Math.min(...gates) + aggregation.scaleGate.margin : Number.POSITIVE_INFINITY;
    return scores.map(
      (score) => aggregation.scaleCriterionIds.includes(score.criterionId) ? { ...score, score: Math.min(score.score, cap) } : score
    );
  }
  function overallFor(scores, criteria, physics) {
    const aggregation = criteria.aggregation;
    if (!aggregation) return weightedMean(scores, criteria);
    const skip = /* @__PURE__ */ new Set([aggregation.proofCriterionId, ...aggregation.bonusCriterionIds]);
    const qualityIds = criteria.criteria.map((item) => item.id).filter((id) => !skip.has(id));
    const quality = weightedMean(gatedScores(scores, criteria), criteria, qualityIds);
    if (quality === null) return null;
    const proof = scoreValue(scores, aggregation.proofCriterionId);
    const proofGates = aggregation.proofGatedBy.filter((id) => criteria.criteria.some((item) => item.id === id)).map((id) => scoreValue(scores, id)).filter((value) => typeof value === "number");
    const proofEffective = typeof proof === "number" ? Math.min(proof, ...proofGates.length ? proofGates : [proof]) : 0;
    let overall = Math.min(quality, aggregation.qualityCap) + aggregation.proofMaxPoints / 100 * proofEffective;
    if (unaccountedLawBreak(physics, scoreValue(scores, "physics"))) overall = Math.min(overall, LAW_BREAK_OVERALL_CAP);
    return round2(Math.min(criteria.scale.max, overall));
  }
  function ideaFor(scores, criteria) {
    if (!criteria.aggregation) return weightedMean(scores, criteria, criteria.ideaCriterionIds);
    return weightedMean(gatedScores(scores, criteria), criteria, criteria.ideaCriterionIds);
  }
  function weightedMean(scores, criteria, ids) {
    const wanted = new Set(ids ?? criteria.criteria.map((item) => item.id));
    let weight = 0;
    let total = 0;
    for (const criterion of criteria.criteria) {
      if (!wanted.has(criterion.id)) continue;
      if (!ids && isBonusCriterion(criterion.id)) continue;
      const found = scores.find((item) => item.criterionId === criterion.id);
      if (!found) {
        if (isBonusCriterion(criterion.id)) continue;
        return null;
      }
      const factor = found.uncited ? 0.5 : 1;
      weight += criterion.weight * factor;
      total += criterion.weight * factor * found.score;
    }
    if (weight <= 0) return null;
    return round2(total / weight);
  }

  // src/domain/officialCriteria.ts
  function load(raw, label) {
    const parsed2 = parseCriteria(raw);
    if (!parsed2.ok) throw new Error(`${label} is invalid:
${parsed2.errors.join("\n")}`);
    return parsed2.criteria;
  }
  var airCriteriaV01 = load(air_v0_1_default, "AIR v0.1");
  var airCriteriaV02 = load(air_v0_2_default, "AIR v0.2.0");
  var airCriteriaV021 = load(air_v0_2_1_default, "AIR v0.2.1");
  var officialCriteria = airCriteriaV021;

  // src/domain/profiles.ts
  var NO_PROJECT_VALUE_PRINCIPLE = "Estimated project value is not scored for this profile. Do not invent a market figure. Accept means the work is sound as it stands.";
  var CRITERION_PROFILES = [
    {
      id: "device",
      label: "Device or engineering",
      summary: "A device, prototype, or funding proposal. Estimated project value is scored. This is the historical default when a reading has no profile.",
      proposal: true
    },
    {
      id: "theory",
      label: "Theory",
      summary: "A proof, derivation, or theoretical argument. Soundness is the reasoning, not a build path or a market.",
      proposal: false,
      weights: {
        clarity: 1.4,
        "world-class": 1.3,
        testability: 1.3,
        consistency: 1.2,
        "evidence-labelling": 1,
        limitations: 0.9,
        physics: 0.8,
        impact: 0.7,
        "proof-status": 0.5
      },
      ideaCriterionIds: ["clarity", "world-class"],
      guidance: {
        impact: "Score the intellectual consequence if the argument holds, not a market. Quote the sentence that says what changes.",
        testability: "A theory is testable by derivation, counterexample, or a stated observation. Score that check, not a laboratory the claim does not need.",
        "proof-status": "A derivation or proof checked in full, or independently checked.",
        physics: "If the claim is not physical, say so and score how clearly the text stays inside its class. Do not mark a proof down for lacking a device."
      }
    },
    {
      id: "data",
      label: "Data or reference paper",
      summary: "A dataset, corpus, catalogue, or reference work. The question is whether someone else can find and check the artefact.",
      proposal: false,
      weights: {
        availability: 1.5,
        clarity: 1.3,
        consistency: 1.1,
        "evidence-labelling": 1.1,
        limitations: 1,
        testability: 0.8,
        impact: 0.6,
        "global-goals": 0.4,
        "proof-status": 0.5
      },
      ideaCriterionIds: ["availability", "clarity"],
      guidance: {
        availability: "Score whether the data, code, or reference file is public and matches the claim. Figures that were not read are not missing data unless the claim depends on the image itself.",
        impact: "Score who can use the dataset or reference, not a product market.",
        "proof-status": "The dataset or reference validated or reproduced.",
        "global-goals": "Optional recognition. Score the enabling value when the dataset or reference helps a documented public goal. This score is a bonus and is not part of the overall."
      }
    },
    {
      id: "roadmap",
      label: "Roadmap or report",
      summary: "A roadmap, survey, or report. Judge the map that is written, not a device that has not been proposed.",
      proposal: false,
      weights: {
        clarity: 1.3,
        impact: 1.2,
        limitations: 1.1,
        "evidence-labelling": 1,
        feasibility: 0.9,
        consistency: 0.8,
        testability: 0.7,
        "global-goals": 0.8,
        availability: 0.5,
        "proof-status": 0.5
      },
      ideaCriterionIds: ["impact", "clarity"],
      guidance: {
        feasibility: "Score whether a reader can follow the path the report describes. A missing prototype is not a fail when the work is a map, not a build.",
        impact: "Score the benefit the report itself traces, not an estimated sale price.",
        "proof-status": "Cited measured results behind the roadmap's claims.",
        "global-goals": "Optional recognition. Score a documented public goal the report helps, including by enabling other work. This score is a bonus and is not part of the overall."
      }
    },
    {
      id: "empirical",
      label: "Empirical study",
      summary: "A measurement, experiment, or observational study. The question is the check that was run and what it can show.",
      proposal: false,
      weights: {
        testability: 1.4,
        "evidence-labelling": 1.3,
        consistency: 1.1,
        clarity: 1.1,
        limitations: 1,
        availability: 1,
        physics: 0.7,
        simulation: 0.5,
        impact: 0.6,
        "world-class": 0.6,
        "proof-status": 0.5
      },
      ideaCriterionIds: ["testability", "evidence-labelling"],
      guidance: {
        testability: "Score the written measurement, stopping rule, and what would count as a failed check. Untested is not the same as wrong. Whether that check has been run is scored only in proof-status.",
        "proof-status": "The measurement that was run. This is where a result claim needs its check.",
        impact: "Score what the study changes for a reader, not a funding total."
      }
    }
  ];
  var PROFILE_BY_ID = new Map(CRITERION_PROFILES.map((profile) => [profile.id, profile]));
  function profileById(id) {
    if (id && PROFILE_BY_ID.has(id)) return PROFILE_BY_ID.get(id);
    return CRITERION_PROFILES[0];
  }
  function withGuidance(criterion, guidance) {
    if (!guidance) return { ...criterion };
    return { ...criterion, guidance };
  }
  function applyCriterionProfile(base, profileId) {
    const profile = profileById(profileId);
    if (profile.proposal || !profile.weights) return base;
    const weights = profile.weights;
    const criteria = base.criteria.flatMap((criterion) => {
      const weight = weights[criterion.id];
      if (weight === void 0) return [];
      return [withGuidance({ ...criterion, weight }, profile.guidance?.[criterion.id])];
    });
    const ideaCriterionIds = (profile.ideaCriterionIds ?? base.ideaCriterionIds).filter((id) => criteria.some((criterion) => criterion.id === id));
    return {
      ...base,
      criteria,
      ideaCriterionIds,
      principles: base.principles.includes(NO_PROJECT_VALUE_PRINCIPLE) ? base.principles : [...base.principles, NO_PROJECT_VALUE_PRINCIPLE]
    };
  }
  function readingCriteria(base, profileId, custom) {
    if (custom) return base;
    return applyCriterionProfile(base, profileId);
  }

  // src/domain/scoring.ts
  var BOARD_MAX = 100;
  var MISMATCH_POINTS = 10;
  function toBoard(score, scale) {
    if (scale >= 100) return round2(score);
    if (scale <= 5) return round2((score - 1) / 4 * BOARD_MAX);
    return round2(score * (BOARD_MAX / scale));
  }
  function expectedVerdict(board) {
    if (board >= 80) return "encourage";
    if (board >= 60) return "revise";
    if (board >= 40) return "major-revision";
    return "not-ready";
  }
  function recommendationMatchesBand(recommendation, board) {
    const expected = expectedVerdict(Math.round(board));
    if (recommendation === expected) return true;
    return recommendation === "accept" && expected === "encourage";
  }
  function verdictBandNote(recommendation, board) {
    if (!recommendation || recommendationMatchesBand(recommendation, board)) return null;
    const rounded = Math.round(board);
    return `The model said ${recommendation}. The band for ${rounded} is ${expectedVerdict(rounded)}.`;
  }
  function describeScoring(input) {
    const scale = input.criteria.scale.max >= 100 ? 100 : input.criteria.scale.max <= 5 ? 5 : 10;
    const internalRaw = overallFor(input.scores, input.criteria, input.physics);
    const internal = internalRaw === null ? null : toBoard(internalRaw, scale);
    const stated = input.statedOverall === null ? null : toBoard(input.statedOverall, scale);
    const reasons = [];
    if (internal !== null && stated !== null && Math.abs(stated - internal) > MISMATCH_POINTS) {
      reasons.push(`Stated overall ${stated} differs from the weighted score ${internal} by more than ${MISMATCH_POINTS}.`);
    }
    return {
      scale,
      statedOverall: input.statedOverall,
      scoringCheck: {
        internal: internal ?? 0,
        statedOverall: stated,
        mismatch: reasons.length > 0,
        reason: reasons.join(" ") || null,
        verdictNote: internal !== null ? verdictBandNote(input.recommendation, internal) : null
      }
    };
  }

  // src/services/airFeedback.ts
  var ALIASES = {
    criteria: "criteria",
    criterion: "criteria",
    profile: "profile",
    missingContext: "missingContext",
    missing_context: "missingContext",
    missing: "missingContext",
    files: "missingContext",
    prompt: "prompt",
    rubric: "rubric",
    scoringProcess: "scoringProcess",
    scoring_process: "scoringProcess",
    scoring: "scoringProcess"
  };
  function clip(value) {
    if (typeof value !== "string") return "";
    return value.trim().replace(/https?:\/\/(?:www\.)?(?:share\.google\/aimode|chatgpt\.com\/share|chat\.openai\.com\/share|claude\.ai\/share|grok\.com\/share)\/\S+/gi, "[private link]").slice(0, 1e3);
  }
  function parseAirFeedback(input) {
    if (input == null || input === "") return void 0;
    if (typeof input === "string") {
      const note2 = clip(input);
      return note2 ? { scoringProcess: note2 } : void 0;
    }
    if (typeof input !== "object" || Array.isArray(input)) return void 0;
    const feedback = {};
    for (const [key, value] of Object.entries(input)) {
      const field = ALIASES[key];
      const text = clip(value);
      if (!field || !text) continue;
      feedback[field] = text;
    }
    return Object.keys(feedback).length > 0 ? feedback : void 0;
  }

  // node_modules/jsonrepair/lib/esm/utils/JSONRepairError.js
  var JSONRepairError = class extends Error {
    constructor(message, position) {
      super(`${message} at position ${position}`);
      this.position = position;
    }
  };

  // node_modules/jsonrepair/lib/esm/utils/stringUtils.js
  var codeSpace = 32;
  var codeNewline = 10;
  var codeTab = 9;
  var codeReturn = 13;
  var codeNonBreakingSpace = 160;
  var codeMongolianVowelSeparator = 6158;
  var codeEnQuad = 8192;
  var codeZeroWidthSpace = 8203;
  var codeNarrowNoBreakSpace = 8239;
  var codeMediumMathematicalSpace = 8287;
  var codeIdeographicSpace = 12288;
  var codeZeroWidthNoBreakSpace = 65279;
  function isHex(char) {
    return /^[0-9A-Fa-f]$/.test(char);
  }
  function isDigit(char) {
    return char >= "0" && char <= "9";
  }
  function isValidStringCharacter(char) {
    return char >= " ";
  }
  function isDelimiter(char) {
    return ",:[]/{}()\n+".includes(char);
  }
  function isFunctionNameCharStart(char) {
    return char >= "a" && char <= "z" || char >= "A" && char <= "Z" || char === "_" || char === "$";
  }
  function isFunctionNameChar(char) {
    return char >= "a" && char <= "z" || char >= "A" && char <= "Z" || char === "_" || char === "$" || char >= "0" && char <= "9";
  }
  var regexUrlStart = /^(http|https|ftp|mailto|file|data|irc):\/\/$/;
  var regexUrlChar = /^[A-Za-z0-9-._~:/?#@!$&'()*+;=]$/;
  function isUnquotedStringDelimiter(char) {
    return ",[]/{}\n+".includes(char);
  }
  function isStartOfValue(char) {
    return isQuote(char) || regexStartOfValue.test(char);
  }
  var regexStartOfValue = /^[[{\w-]$/;
  function isControlCharacter(char) {
    return char === "\n" || char === "\r" || char === "	" || char === "\b" || char === "\f";
  }
  function isWhitespace(text, index) {
    const code = text.charCodeAt(index);
    return code === codeSpace || code === codeNewline || code === codeTab || code === codeReturn;
  }
  function isWhitespaceExceptNewline(text, index) {
    const code = text.charCodeAt(index);
    return code === codeSpace || code === codeTab || code === codeReturn;
  }
  function isSpecialWhitespace(text, index) {
    const code = text.charCodeAt(index);
    return code === codeNonBreakingSpace || code === codeMongolianVowelSeparator || code >= codeEnQuad && code <= codeZeroWidthSpace || code === codeNarrowNoBreakSpace || code === codeMediumMathematicalSpace || code === codeIdeographicSpace || code === codeZeroWidthNoBreakSpace;
  }
  function isQuote(char) {
    return isDoubleQuoteLike(char) || isSingleQuoteLike(char);
  }
  function isDoubleQuoteLike(char) {
    return char === '"' || char === "\u201C" || char === "\u201D";
  }
  function isDoubleQuote(char) {
    return char === '"';
  }
  function isSingleQuoteLike(char) {
    return char === "'" || char === "\u2018" || char === "\u2019" || char === "`" || char === "\xB4";
  }
  function isSingleQuote(char) {
    return char === "'";
  }
  function stripLastOccurrence(text, textToStrip) {
    let stripRemainingText = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    const index = text.lastIndexOf(textToStrip);
    return index !== -1 ? text.substring(0, index) + (stripRemainingText ? "" : text.substring(index + 1)) : text;
  }
  function insertBeforeLastWhitespace(text, textToInsert) {
    let index = text.length;
    if (!isWhitespace(text, index - 1)) {
      return text + textToInsert;
    }
    while (isWhitespace(text, index - 1)) {
      index--;
    }
    return text.substring(0, index) + textToInsert + text.substring(index);
  }
  function removeAtIndex(text, start, count) {
    return text.substring(0, start) + text.substring(start + count);
  }
  function endsWithCommaOrNewline(text) {
    return /[,\n][ \t\r]*$/.test(text);
  }
  var namedHtmlEntities = {
    "&quot;": '"',
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&apos;": "'"
  };
  var maxHtmlEntityLength = 12;
  function matchHtmlEntity(fragment) {
    if (fragment.charAt(0) !== "&") {
      return null;
    }
    const semicolon = fragment.indexOf(";");
    if (semicolon === -1) {
      return null;
    }
    const entity = fragment.substring(0, semicolon + 1);
    const named = namedHtmlEntities[entity];
    if (named !== void 0) {
      return {
        char: named,
        length: entity.length
      };
    }
    if (fragment.charAt(1) === "#") {
      const body = fragment.substring(2, semicolon);
      const hex = body.charAt(0) === "x" || body.charAt(0) === "X";
      const digits = hex ? body.substring(1) : body;
      if (digits.length > 0) {
        const code = Number.parseInt(digits, hex ? 16 : 10);
        if (!Number.isNaN(code) && code >= 0 && code <= 1114111) {
          return {
            char: String.fromCodePoint(code),
            length: entity.length
          };
        }
      }
    }
    return null;
  }
  function isDoubleQuoteEntity(match) {
    return match !== null && match.char === '"';
  }
  function isSingleQuoteEntity(match) {
    return match !== null && match.char === "'";
  }
  function countOccurrences(text, char) {
    let count = 0;
    for (let i = 0; i < text.length; i++) {
      if (text.charAt(i) === char) {
        count++;
      }
    }
    return count;
  }
  function isInsideUnclosedBracket(text, closeChar) {
    switch (closeChar) {
      case ")":
        return countOccurrences(text, "(") > countOccurrences(text, ")");
      case "]":
        return countOccurrences(text, "[") > countOccurrences(text, "]");
      case "}":
        return countOccurrences(text, "{") > countOccurrences(text, "}");
      default:
        return false;
    }
  }

  // node_modules/jsonrepair/lib/esm/regular/jsonrepair.js
  var controlCharacters = {
    "\b": "\\b",
    "\f": "\\f",
    "\n": "\\n",
    "\r": "\\r",
    "	": "\\t"
  };
  var escapeCharacters = {
    '"': '"',
    "\\": "\\",
    "/": "/",
    b: "\b",
    f: "\f",
    n: "\n",
    r: "\r",
    t: "	"
    // note that \u is handled separately in parseString()
  };
  function jsonrepair(text) {
    let i = 0;
    let output = "";
    parseMarkdownCodeBlock(["```", "[```", "{```"]);
    const processed = parseValue();
    if (!processed) {
      throwUnexpectedEnd();
    }
    parseMarkdownCodeBlock(["```", "```]", "```}"]);
    const processedComma = parseCharacter(",");
    if (processedComma) {
      parseWhitespaceAndSkipComments();
    }
    if (isStartOfValue(text[i]) && endsWithCommaOrNewline(output)) {
      if (!processedComma) {
        output = insertBeforeLastWhitespace(output, ",");
      }
      parseNewlineDelimitedJSON();
    } else if (processedComma) {
      output = stripLastOccurrence(output, ",");
    }
    while (text[i] === "}" || text[i] === "]") {
      i++;
      parseWhitespaceAndSkipComments();
    }
    if (i >= text.length) {
      return output;
    }
    throwUnexpectedCharacter();
    function parseValue() {
      parseWhitespaceAndSkipComments();
      const processed2 = parseObject() || parseArray() || parseString() || parseNumber() || parseKeywords() || parseUnquotedString(false) || parseRegex();
      parseWhitespaceAndSkipComments();
      return processed2;
    }
    function parseWhitespaceAndSkipComments() {
      let skipNewline = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
      const start = i;
      let changed = parseWhitespace(skipNewline);
      do {
        changed = parseComment();
        if (changed) {
          changed = parseWhitespace(skipNewline);
        }
      } while (changed);
      return i > start;
    }
    function parseWhitespace(skipNewline) {
      const _isWhiteSpace = skipNewline ? isWhitespace : isWhitespaceExceptNewline;
      let whitespace = "";
      while (true) {
        if (_isWhiteSpace(text, i)) {
          whitespace += text[i];
          i++;
        } else if (isSpecialWhitespace(text, i)) {
          whitespace += " ";
          i++;
        } else {
          break;
        }
      }
      if (whitespace.length > 0) {
        output += whitespace;
        return true;
      }
      return false;
    }
    function parseComment() {
      if (text[i] === "/" && text[i + 1] === "*") {
        while (i < text.length && !atEndOfBlockComment(text, i)) {
          i++;
        }
        i += 2;
        return true;
      }
      if (text[i] === "/" && text[i + 1] === "/") {
        while (i < text.length && text[i] !== "\n") {
          i++;
        }
        return true;
      }
      return false;
    }
    function parseMarkdownCodeBlock(blocks) {
      if (skipMarkdownCodeBlock(blocks)) {
        if (isFunctionNameCharStart(text[i])) {
          while (i < text.length && isFunctionNameChar(text[i])) {
            i++;
          }
        }
        parseWhitespaceAndSkipComments();
        return true;
      }
      return false;
    }
    function skipMarkdownCodeBlock(blocks) {
      parseWhitespace(true);
      for (const block of blocks) {
        const end = i + block.length;
        if (text.slice(i, end) === block) {
          i = end;
          return true;
        }
      }
      return false;
    }
    function parseCharacter(char) {
      if (text[i] === char) {
        output += text[i];
        i++;
        return true;
      }
      return false;
    }
    function skipCharacter(char) {
      if (text[i] === char) {
        i++;
        return true;
      }
      return false;
    }
    function skipEscapeCharacter() {
      return skipCharacter("\\");
    }
    function skipEllipsis() {
      parseWhitespaceAndSkipComments();
      if (text[i] === "." && text[i + 1] === "." && text[i + 2] === ".") {
        i += 3;
        parseWhitespaceAndSkipComments();
        skipCharacter(",");
        return true;
      }
      return false;
    }
    function parseObject() {
      if (text[i] === "{") {
        output += "{";
        i++;
        parseWhitespaceAndSkipComments();
        if (skipCharacter(",")) {
          parseWhitespaceAndSkipComments();
        }
        let initial = true;
        while (i < text.length && text[i] !== "}") {
          let processedComma2;
          if (!initial) {
            processedComma2 = parseCharacter(",");
            if (!processedComma2) {
              output = insertBeforeLastWhitespace(output, ",");
            }
            parseWhitespaceAndSkipComments();
          } else {
            processedComma2 = true;
          }
          skipEllipsis();
          const processedKey = parseString() || parseUnquotedString(true);
          if (!processedKey) {
            if (text[i] === "}" || text[i] === "{" || text[i] === "]" || text[i] === "[" || text[i] === void 0) {
              if (!initial) {
                output = stripLastOccurrence(output, ",");
              }
            } else {
              throwObjectKeyExpected();
            }
            break;
          }
          parseWhitespaceAndSkipComments();
          const processedColon = parseCharacter(":");
          const truncatedText = i >= text.length;
          if (!processedColon) {
            if (isStartOfValue(text[i]) || truncatedText) {
              output = insertBeforeLastWhitespace(output, ":");
            } else {
              throwColonExpected();
            }
          }
          const processedValue = parseValue();
          if (!processedValue) {
            if (processedColon || truncatedText) {
              output += "null";
            } else {
              throwColonExpected();
            }
          }
          initial = false;
        }
        if (text[i] === "}") {
          output += "}";
          i++;
        } else {
          output = insertBeforeLastWhitespace(output, "}");
        }
        return true;
      }
      return false;
    }
    function parseArray() {
      if (text[i] === "[") {
        output += "[";
        i++;
        parseWhitespaceAndSkipComments();
        if (skipCharacter(",")) {
          parseWhitespaceAndSkipComments();
        }
        let initial = true;
        while (i < text.length && text[i] !== "]") {
          if (!initial) {
            const processedComma2 = parseCharacter(",");
            if (!processedComma2) {
              output = insertBeforeLastWhitespace(output, ",");
            }
          }
          skipEllipsis();
          const processedValue = parseValue();
          if (!processedValue) {
            if (!initial) {
              output = stripLastOccurrence(output, ",");
            }
            break;
          }
          initial = false;
        }
        if (text[i] === "]") {
          output += "]";
          i++;
        } else {
          output = insertBeforeLastWhitespace(output, "]");
        }
        return true;
      }
      return false;
    }
    function parseNewlineDelimitedJSON() {
      let initial = true;
      let processedValue = true;
      while (processedValue) {
        if (!initial) {
          const processedComma2 = parseCharacter(",");
          if (!processedComma2) {
            output = insertBeforeLastWhitespace(output, ",");
          }
        } else {
          initial = false;
        }
        processedValue = parseValue();
      }
      if (!processedValue) {
        output = stripLastOccurrence(output, ",");
      }
      output = `[
${output}
]`;
    }
    function parseString() {
      let stopAtDelimiter = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
      let stopAtIndex = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : -1;
      const skipEscapeChars = text[i] === "\\";
      if (skipEscapeChars) {
        i++;
        if (!isQuote(text[i])) {
          throwUnexpectedCharacter();
        }
      }
      const openEntity = text[i] === "&" ? matchHtmlEntity(text.slice(i, i + maxHtmlEntityLength)) : null;
      const openedByEntity = isDoubleQuoteEntity(openEntity) || isSingleQuoteEntity(openEntity);
      if (isQuote(text[i]) || openedByEntity) {
        const isEndQuote = isDoubleQuote(text[i]) ? isDoubleQuote : isSingleQuote(text[i]) ? isSingleQuote : isSingleQuoteLike(text[i]) ? isSingleQuoteLike : isDoubleQuoteLike;
        const iBefore = i;
        const oBefore = output.length;
        let str = '"';
        i += openedByEntity && openEntity ? openEntity.length : 1;
        while (true) {
          if (i >= text.length) {
            const iPrev = prevNonWhitespaceIndex(i - 1);
            if (!stopAtDelimiter && isDelimiter(text.charAt(iPrev))) {
              i = iBefore;
              output = output.substring(0, oBefore);
              return parseString(true);
            }
            str = insertBeforeLastWhitespace(str, '"');
            output += str;
            return true;
          }
          if (i === stopAtIndex) {
            str = insertBeforeLastWhitespace(str, '"');
            output += str;
            return true;
          }
          const entity = openedByEntity && text[i] === "&" ? matchHtmlEntity(text.slice(i, i + maxHtmlEntityLength)) : null;
          const isEnd = entity && openEntity ? entity.char === openEntity.char : isEndQuote(text[i]);
          if (isEnd) {
            const iQuote = i;
            const oQuote = str.length;
            str += '"';
            i += entity ? entity.length : 1;
            output += str;
            parseWhitespaceAndSkipComments(false);
            if (stopAtDelimiter || i >= text.length || isDelimiter(text[i]) && // only count the brackets inside the string when actually needed,
            // i.e. when the quote is directly followed by a closing bracket
            !isInsideUnclosedBracket(str, text[i]) || isQuote(text[i]) && !nextQuoteIsEndQuote(i) || isDigit(text[i])) {
              parseConcatenatedString();
              return true;
            }
            if (text[i] === "\\") {
              throwUnexpectedCharacter();
            }
            const iPrevChar = prevNonWhitespaceIndex(iQuote - 1);
            const prevChar = text.charAt(iPrevChar);
            if (prevChar === ",") {
              i = iBefore;
              output = output.substring(0, oBefore);
              return parseString(false, iPrevChar);
            }
            if (isDelimiter(prevChar)) {
              i = iBefore;
              output = output.substring(0, oBefore);
              return parseString(true);
            }
            output = output.substring(0, oBefore);
            i = iQuote + (entity ? entity.length : 1);
            str = `${str.substring(0, oQuote)}\\${str.substring(oQuote)}`;
          } else if (stopAtDelimiter && isUnquotedStringDelimiter(text[i])) {
            if (text[i - 1] === ":" && regexUrlStart.test(text.substring(iBefore + 1, i + 2))) {
              while (i < text.length && regexUrlChar.test(text[i])) {
                str += text[i];
                i++;
              }
            }
            str = insertBeforeLastWhitespace(str, '"');
            output += str;
            parseConcatenatedString();
            return true;
          } else if (entity) {
            const char = entity.char;
            if (char === '"') {
              str += '\\"';
            } else if (isControlCharacter(char)) {
              str += controlCharacters[char];
            } else {
              str += char;
            }
            i += entity.length;
          } else if (text[i] === "\\") {
            const char = text.charAt(i + 1);
            const escapeChar = escapeCharacters[char];
            if (escapeChar !== void 0) {
              str += text.slice(i, i + 2);
              i += 2;
            } else if (char === "u") {
              let j = 2;
              while (j < 6 && isHex(text[i + j])) {
                j++;
              }
              if (j === 6) {
                str += text.slice(i, i + 6);
                i += 6;
              } else if (i + j >= text.length) {
                i = text.length;
              } else {
                throwInvalidUnicodeCharacter();
              }
            } else if (char === "\n") {
              str += "\\n";
              i += 2;
            } else {
              str += char;
              i += 2;
            }
          } else {
            const char = text.charAt(i);
            if (char === '"' && text[i - 1] !== "\\") {
              str += `\\${char}`;
              i++;
            } else if (isControlCharacter(char)) {
              str += controlCharacters[char];
              i++;
            } else {
              if (!isValidStringCharacter(char)) {
                throwInvalidCharacter(char);
              }
              str += char;
              i++;
            }
          }
          if (skipEscapeChars) {
            skipEscapeCharacter();
          }
        }
      }
      return false;
    }
    function parseConcatenatedString() {
      let processed2 = false;
      parseWhitespaceAndSkipComments();
      while (text[i] === "+") {
        processed2 = true;
        i++;
        parseWhitespaceAndSkipComments();
        output = stripLastOccurrence(output, '"', true);
        const start = output.length;
        const parsedStr = parseString();
        if (parsedStr) {
          output = removeAtIndex(output, start, 1);
        } else {
          output = insertBeforeLastWhitespace(output, '"');
        }
      }
      return processed2;
    }
    function parseNumber() {
      const start = i;
      let num = "";
      let invalid = false;
      if (text[i] === "-") {
        num += text[i];
        i++;
        if (!isDigit(text[i]) && atEndOfNumber()) {
          num += "0";
        }
      }
      if (text[i] === "0" && isDigit(text[i + 1])) {
        invalid = true;
      }
      while (isDigit(text[i])) {
        num += text[i];
        i++;
      }
      if (text[i] === ".") {
        if (num === "" || num === "-") {
          num += "0";
        }
        num += text[i];
        i++;
        if (!isDigit(text[i])) {
          num += "0";
        }
        while (isDigit(text[i])) {
          num += text[i];
          i++;
        }
      }
      if (i > start) {
        if (text[i] === "e" || text[i] === "E") {
          if (num === "-") {
            invalid = true;
          }
          num += text[i];
          i++;
          if (text[i] === "-" || text[i] === "+") {
            num += text[i];
            i++;
          }
          if (!isDigit(text[i])) {
            num += "0";
          }
          while (isDigit(text[i])) {
            num += text[i];
            i++;
          }
        }
        if (!atEndOfNumber()) {
          i = start;
          return false;
        }
        output += invalid ? `"${text.substring(start, i)}"` : num;
        return true;
      }
      return false;
    }
    function parseKeywords() {
      return parseKeyword("true", "true") || parseKeyword("false", "false") || parseKeyword("null", "null") || // repair Python keywords True, False, None
      parseKeyword("True", "true") || parseKeyword("False", "false") || parseKeyword("None", "null");
    }
    function parseKeyword(name, value) {
      if (text.slice(i, i + name.length) === name && !isFunctionNameChar(text[i + name.length])) {
        output += value;
        i += name.length;
        return true;
      }
      return false;
    }
    function parseUnquotedString(isKey) {
      const start = i;
      if (isFunctionNameCharStart(text[i])) {
        while (i < text.length && isFunctionNameChar(text[i])) {
          i++;
        }
        let j = i;
        while (isWhitespace(text, j)) {
          j++;
        }
        if (text[j] === "(") {
          i = j + 1;
          parseValue();
          if (text[i] === ")") {
            i++;
            if (text[i] === ";") {
              i++;
            }
          }
          return true;
        }
      }
      while (i < text.length && !isUnquotedStringDelimiter(text[i]) && !isQuote(text[i]) && (!isKey || text[i] !== ":")) {
        i++;
      }
      if (text[i - 1] === ":" && regexUrlStart.test(text.substring(start, i + 2))) {
        while (i < text.length && regexUrlChar.test(text[i])) {
          i++;
        }
      }
      if (i > start) {
        while (isWhitespace(text, i - 1) && i > 0) {
          i--;
        }
        const symbol = text.slice(start, i);
        output += symbol === "undefined" ? "null" : JSON.stringify(symbol);
        if (text[i] === '"') {
          i++;
        }
        return true;
      }
    }
    function parseRegex() {
      if (text[i] === "/") {
        const start = i;
        i++;
        while (i < text.length && (text[i] !== "/" || text[i - 1] === "\\")) {
          i++;
        }
        i++;
        output += JSON.stringify(text.substring(start, i));
        return true;
      }
    }
    function prevNonWhitespaceIndex(start) {
      let prev = start;
      while (prev > 0 && isWhitespace(text, prev)) {
        prev--;
      }
      return prev;
    }
    function nextQuoteIsEndQuote(index) {
      let next = index + 1;
      while (next < text.length && isWhitespace(text, next)) {
        next++;
      }
      return next >= text.length || isDelimiter(text[next]);
    }
    function atEndOfNumber() {
      return i >= text.length || isDelimiter(text[i]) || isWhitespace(text, i);
    }
    function throwInvalidCharacter(char) {
      throw new JSONRepairError(`Invalid character ${JSON.stringify(char)}`, i);
    }
    function throwUnexpectedCharacter() {
      throw new JSONRepairError(`Unexpected character ${JSON.stringify(text[i])}`, i);
    }
    function throwUnexpectedEnd() {
      throw new JSONRepairError("Unexpected end of json string", text.length);
    }
    function throwObjectKeyExpected() {
      throw new JSONRepairError("Object key expected", i);
    }
    function throwColonExpected() {
      throw new JSONRepairError("Colon expected", i);
    }
    function throwInvalidUnicodeCharacter() {
      const chars = text.slice(i, i + 6);
      throw new JSONRepairError(`Invalid unicode character "${chars}"`, i);
    }
  }
  function atEndOfBlockComment(text, i) {
    return text[i] === "*" && text[i + 1] === "/";
  }

  // src/services/jsonText.ts
  function fenced(raw) {
    const blocks = fencedBlocks(raw);
    if (blocks.length > 0) return blocks[blocks.length - 1] ?? raw.trim();
    return raw.trim();
  }
  function matchingBrace(text, start) {
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let index = start; index < text.length; index += 1) {
      const char = text[index];
      if (inString) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === '"') inString = false;
        continue;
      }
      if (char === '"') inString = true;
      else if (char === "{") depth += 1;
      else if (char === "}") {
        depth -= 1;
        if (depth === 0) return index;
      }
    }
    return -1;
  }
  function prepareJsonSource(raw) {
    const quotes = raw.replace(/[\u201c\u201d\u2033]/g, '"').replace(/[\u2018\u2019\u2032]/g, "'");
    let out = "";
    let inString = false;
    let escaped = false;
    for (const char of quotes) {
      if (inString) {
        if (escaped) {
          out += char;
          escaped = false;
          continue;
        }
        if (char === "\\") {
          out += char;
          escaped = true;
          continue;
        }
        if (char === '"') {
          inString = false;
          out += char;
          continue;
        }
        if (char === "\n") {
          out += "\\n";
          continue;
        }
        if (char === "\r") continue;
        out += char;
        continue;
      }
      if (char === '"') inString = true;
      out += char;
    }
    return out;
  }
  function closeTruncated(slice) {
    const stack = [];
    let inString = false;
    let escaped = false;
    for (const char of slice) {
      if (inString) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === '"') inString = false;
        continue;
      }
      if (char === '"') inString = true;
      else if (char === "{" || char === "[") stack.push(char);
      else if ((char === "}" || char === "]") && stack.length > 0) stack.pop();
    }
    let closed = slice;
    if (inString) closed += '"';
    for (let index = stack.length - 1; index >= 0; index -= 1) closed += stack[index] === "{" ? "}" : "]";
    return closed;
  }
  function parseSlice(slice) {
    try {
      return { value: JSON.parse(slice), text: slice, repaired: false };
    } catch {
      try {
        const repaired = jsonrepair(slice);
        return { value: JSON.parse(repaired), text: repaired, repaired: true };
      } catch {
        return null;
      }
    }
  }
  function numericScore(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed.startsWith("<")) return null;
      if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
    }
    return null;
  }
  function hasNumericScore(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
    const row = value;
    const score = numericScore(row.overallScore);
    if (score === null) return false;
    row.overallScore = score;
    if (Array.isArray(row.scores)) {
      for (const item of row.scores) {
        if (!item || typeof item !== "object") continue;
        const field = item;
        const next = numericScore(field.score);
        if (next !== null) field.score = next;
      }
    }
    if (typeof row.recommendation === "string" && (row.recommendation.includes("<") || row.recommendation.includes("|"))) return false;
    const questions = row.questionsForAuthors;
    if (Array.isArray(questions) && questions.length === 1 && (questions[0] === "string" || questions[0] === "<question>")) return false;
    return true;
  }
  function criterionKeyCount(value) {
    if (Array.isArray(value.scores)) return value.scores.length;
    if (isRecord2(value.scores)) return Object.keys(value.scores).length;
    return Object.keys(value).filter((key) => {
      const norm = key.toLowerCase().replace(/[_-]/g, "");
      if (SCORE_KEY_SKIP.has(norm) || norm === "criterionid" || norm === "score") return false;
      const field = value[key];
      return typeof field === "number" || isRecord2(field) && "score" in field;
    }).length;
  }
  function reviewRank(value) {
    if (!isRecord2(value)) return 0;
    if (rubricTemplateProblem(value)) return 0;
    const summary = typeof value.summary === "string" && value.summary.trim().length > 0;
    const keys = criterionKeyCount(value);
    if (summary && keys > 0) return 2;
    if (keys > 0) return 1;
    return 0;
  }
  function matchCriterionId(raw) {
    const compact = raw.toLowerCase().replace(/[_/]+/g, " ").replace(/[\s_]+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-");
    const found = officialCriteria.criteria.find((item) => {
      const id = item.id.toLowerCase();
      const name = item.name.toLowerCase().replace(/[\s_]+/g, "-");
      return id === compact || id.replace(/-/g, "") === compact.replace(/-/g, "") || name === compact;
    });
    return found?.id ?? "";
  }
  function criterionIdFrom(row) {
    for (const key of ["criterionId", "criterion", "id", "name", "label"]) {
      if (typeof row[key] !== "string" || !row[key].trim()) continue;
      const known = matchCriterionId(row[key]);
      if (known) return known;
    }
    return typeof row.criterionId === "string" ? row.criterionId.trim() : "";
  }
  function scoreOf(row) {
    return parseScoreValue(row.score ?? row.value ?? row.points ?? row.rating);
  }
  function isCriterionRow(value) {
    return criterionIdFrom(value) !== "" && scoreOf(value) != null;
  }
  function criterionOnly(value, id = criterionIdFrom(value), score = scoreOf(value)) {
    const row = {
      criterionId: id,
      ...score != null ? { score } : {}
    };
    const rationale = typeof value.rationale === "string" ? value.rationale : typeof value.reason === "string" ? value.reason : "";
    if (rationale) row.rationale = rationale;
    if (Array.isArray(value.citations)) row.citations = value.citations;
    if (typeof value.confidence === "string" && value.confidence.trim()) row.confidence = value.confidence.trim();
    if (value.uncited === true) row.uncited = true;
    return row;
  }
  function flattenCitations(value) {
    if (Array.isArray(value)) {
      let changed2 = false;
      const next2 = value.map((item) => {
        const flat = flattenCitations(item);
        changed2 = changed2 || flat.changed;
        return flat.value;
      });
      return { value: next2, changed: changed2 };
    }
    if (!isRecord2(value)) return { value, changed: false };
    let changed = false;
    const next = {};
    for (const [key, child] of Object.entries(value)) {
      const flat = flattenCitations(child);
      changed = changed || flat.changed;
      next[key] = flat.value;
    }
    if (!Array.isArray(next.citations)) return { value: next, changed };
    const citations = [];
    const spilledScores = [];
    const spilled = {};
    let nested = false;
    const parentId = String(next.criterionId ?? next.id ?? "");
    for (const entry of next.citations) {
      if (!isRecord2(entry)) {
        citations.push(entry);
        continue;
      }
      if (Array.isArray(entry.citations)) {
        nested = true;
        for (const inner of entry.citations) citations.push(inner);
        const extra = {};
        for (const [key, child] of Object.entries(entry)) {
          if (key === "citations" || key === "quote" || key === "location") continue;
          extra[key] = child;
        }
        const extraId = String(extra.criterionId ?? extra.id ?? "");
        if (isCriterionRow(extra) && extraId && extraId !== parentId) {
          spilledScores.push(criterionOnly(extra));
          if (Array.isArray(extra.scores)) {
            const list = Array.isArray(spilled.scores) ? spilled.scores : [];
            spilled.scores = [...list, ...extra.scores];
          }
          for (const [key, child] of Object.entries(extra)) {
            if (["criterionId", "id", "score", "rationale", "reason", "citations", "confidence", "uncited", "scores"].includes(key)) continue;
            if (spilled[key] == null) spilled[key] = child;
          }
          continue;
        }
        for (const [key, child] of Object.entries(extra)) {
          if (key === "scores" && Array.isArray(child)) {
            const list = Array.isArray(spilled.scores) ? spilled.scores : [];
            spilled.scores = [...list, ...child];
            continue;
          }
          if (spilled[key] == null) spilled[key] = child;
        }
        continue;
      }
      if (isCriterionRow(entry)) {
        nested = true;
        spilledScores.push(criterionOnly(entry));
        continue;
      }
      citations.push(entry);
    }
    if (!nested) return { value: next, changed };
    next.citations = citations;
    const carried = [...Array.isArray(next.scores) ? next.scores : [], ...Array.isArray(spilled.scores) ? spilled.scores : [], ...spilledScores];
    if (carried.length > 0) next.scores = carried;
    delete spilled.scores;
    for (const [key, child] of Object.entries(spilled)) {
      if (next[key] == null) next[key] = child;
    }
    return { value: next, changed: true };
  }
  function attachRootCriterion(value) {
    if (!isRecord2(value) || !isCriterionRow(value)) return { value, changed: false };
    const id = criterionIdFrom(value);
    const scores = Array.isArray(value.scores) ? [...value.scores] : [];
    if (scores.some((item) => isRecord2(item) && String(item.criterionId ?? item.id ?? "") === id)) return { value, changed: false };
    scores.push(criterionOnly(value));
    return { value: { ...value, scores }, changed: true };
  }
  function prepareCandidate(value) {
    const flat = flattenCitations(value);
    const rooted = attachRootCriterion(flat.value);
    return { value: rooted.value, changed: flat.changed || rooted.changed };
  }
  function requiredCriterionIds(ids) {
    const source = ids && ids.length > 0 ? ids : officialCriteria.criteria.map((item) => item.id);
    return source.filter((id) => !isBonusCriterion(id));
  }
  function coversCriteria(value, required) {
    if (!isRecord2(value) || !Array.isArray(value.scores)) return false;
    const ids = new Set(value.scores.flatMap((item) => isRecord2(item) && typeof (item.criterionId ?? item.id) === "string" ? [String(item.criterionId ?? item.id)] : []));
    return required.every((id) => ids.has(id));
  }
  function rememberField(fields, row) {
    if (typeof row.summary === "string" && row.summary.trim().length > String(fields.summary ?? "").trim().length) fields.summary = row.summary.trim();
    const overall = numericScore(row.overallScore);
    if (overall != null) fields.overallScore = overall;
    if (typeof row.recommendation === "string" && row.recommendation.trim()) fields.recommendation = row.recommendation.trim();
    if (typeof row.ontologyClass === "string" && row.ontologyClass.trim()) fields.ontologyClass = row.ontologyClass.trim();
    for (const key of ["questionsForAuthors", "questions", "strengths", "suggestedNextSteps", "nextSteps", "minorIssues"]) {
      if (Array.isArray(row[key]) && row[key].length > 0) fields[key] = row[key];
    }
    if (isRecord2(row.physics) && !isCriterionRow(row.physics) && (row.physics.classification || row.physics.laws)) fields.physics = row.physics;
    if (isRecord2(row.simulation) && !isCriterionRow(row.simulation) && (row.simulation.methods || "reported" in row.simulation)) fields.simulation = row.simulation;
    if (isRecord2(row.valueEstimate) && !isCriterionRow(row.valueEstimate)) fields.valueEstimate = row.valueEstimate;
    if (Array.isArray(row.goals)) fields.goals = row.goals;
    if (Array.isArray(row.majorIssues)) fields.majorIssues = row.majorIssues;
    if (isRecord2(row.airFeedback)) fields.airFeedback = row.airFeedback;
    if (isRecord2(row.air_feedback)) fields.air_feedback = row.air_feedback;
  }
  function walkRecords(value, visit) {
    if (Array.isArray(value)) {
      for (const item of value) walkRecords(item, visit);
      return;
    }
    if (!isRecord2(value)) return;
    visit(value);
    for (const child of Object.values(value)) walkRecords(child, visit);
  }
  function absorbKeyedScores(row, scores, samples) {
    for (const [key, field] of Object.entries(row)) {
      const id = matchCriterionId(key);
      if (!id) continue;
      if (isRecord2(field)) {
        const score2 = scoreOf(field);
        if (score2 == null) continue;
        scores.set(id, criterionOnly({ ...field, criterionId: id }, id, score2));
        samples.push({ id, keys: Object.keys(field) });
        continue;
      }
      const score = parseScoreValue(field);
      if (score == null) continue;
      scores.set(id, { criterionId: id, score });
      samples.push({ id, keys: [key] });
    }
  }
  function fencedBlocks(raw) {
    return [...raw.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)].map((match) => match[1] ?? "").filter((block) => block.includes("{"));
  }
  function scanJsonText(text, take) {
    const prepared = prepareJsonSource(text.length > 4e5 ? text.slice(-2e5) : text);
    for (let index = 0; index < prepared.length; index += 1) {
      if (prepared[index] !== "{") continue;
      const end = matchingBrace(prepared, index);
      const balanced = end >= 0;
      const slice = balanced ? prepared.slice(index, end + 1) : closeTruncated(prepared.slice(index));
      const parsed2 = parseSlice(slice);
      if (!parsed2) continue;
      take(parsed2.value);
      if (balanced && isRecord2(parsed2.value) && coversCriteria(parsed2.value, officialCriteria.criteria.map((item) => item.id).filter((id) => !isBonusCriterion(id)))) index = end;
    }
  }
  function gatherCriteria(raw) {
    const scores = /* @__PURE__ */ new Map();
    const fields = {};
    const samples = [];
    const take = (value) => {
      const preparedValue = prepareCandidate(value).value;
      walkRecords(preparedValue, (row) => {
        rememberField(fields, row);
        const lists = [row.scores, row.criteria].filter(Array.isArray);
        for (const list of lists) {
          for (const item of list) {
            if (!isRecord2(item) || !isCriterionRow(item)) continue;
            const id = criterionIdFrom(item);
            scores.set(id, criterionOnly(item, id, scoreOf(item)));
            samples.push({ id, keys: Object.keys(item) });
          }
        }
        if (isCriterionRow(row)) {
          const id = criterionIdFrom(row);
          scores.set(id, criterionOnly(row, id, scoreOf(row)));
          samples.push({ id, keys: Object.keys(row) });
        }
        absorbKeyedScores(row, scores, samples);
      });
    };
    const blocks = fencedBlocks(raw);
    for (const text of [raw, ...blocks]) scanJsonText(text, take);
    return { scores, fields, samples };
  }
  function describeCriterionGather(raw) {
    const gathered = gatherCriteria(raw);
    const ids = [...new Set(gathered.samples.map((sample) => sample.id))];
    const keys = gathered.samples.slice(0, 8).map((sample) => `${sample.id} [${sample.keys.slice(0, 8).join(", ")}]`).join("; ");
    return `Criterion-like objects: ${gathered.samples.length}. Ids: ${ids.join(", ") || "none"}. Keys: ${keys || "none"}.`;
  }
  function assembleReview(raw, required) {
    if (required.length === 0) return null;
    const gathered = gatherCriteria(raw);
    if (!required.every((id) => gathered.scores.has(id))) return null;
    return { value: { ...gathered.fields, scores: [...gathered.scores.values()] } };
  }
  function chooseReviewJson(raw) {
    const prepared = prepareJsonSource(raw.length > 4e5 ? raw.slice(-2e5) : raw);
    let best = null;
    for (let index = 0; index < prepared.length; index += 1) {
      if (prepared[index] !== "{") continue;
      const end = matchingBrace(prepared, index);
      const balanced = end >= 0;
      const slice = balanced ? prepared.slice(index, end + 1) : closeTruncated(prepared.slice(index));
      const parsed2 = parseSlice(slice);
      if (!parsed2) {
        if (balanced) index = end;
        continue;
      }
      const preparedValue = prepareCandidate(parsed2.value);
      const rank = reviewRank(preparedValue.value);
      const keys = isRecord2(preparedValue.value) ? criterionKeyCount(preparedValue.value) : 0;
      const text = preparedValue.changed ? JSON.stringify(preparedValue.value) : parsed2.text;
      const repaired = parsed2.repaired || !balanced || preparedValue.changed;
      if (rank > 0 && (!best || rank > best.rank || rank === best.rank && (keys > best.keys || keys === best.keys && text.length > best.text.length))) {
        best = { value: preparedValue.value, text, repaired, rank, keys };
      }
      if (balanced) index = end;
    }
    return best ? { value: best.value, text: best.text, repaired: best.repaired } : null;
  }
  function lastScoreJson(raw) {
    const windowText = raw.length > 4e5 ? raw.slice(-2e5) : raw;
    let last = null;
    for (let index = 0; index < windowText.length; index += 1) {
      if (windowText[index] !== "{") continue;
      const end = matchingBrace(windowText, index);
      if (end < 0) continue;
      const slice = windowText.slice(index, end + 1);
      if (/"overallScore"\s*:/.test(slice)) {
        const parsed2 = parseSlice(slice);
        if (parsed2 && hasNumericScore(parsed2.value)) last = parsed2;
      }
      index = end;
    }
    return last;
  }
  var SCORE_KEY_SKIP = /* @__PURE__ */ new Set([
    "summary",
    "overallscore",
    "recommendation",
    "strengths",
    "scores",
    "questions",
    "questionsforauthors",
    "suggestednextsteps",
    "nextsteps",
    "minorissues",
    "majorissues",
    "ontologyclass",
    "valueestimate",
    "goals",
    "air_feedback",
    "airfeedback",
    "reading",
    "scale",
    "ideascore",
    "statedoverall",
    "scoringcheck",
    "confidence"
  ]);
  function isRecord2(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function parseScoreValue(value) {
    if (typeof value === "number" && Number.isFinite(value)) return Math.round(value);
    if (typeof value !== "string") return null;
    const match = value.trim().match(/^(\d+(?:\.\d+)?)\s*(?:\/\s*100)?$/);
    if (!match) return null;
    return Math.round(Number(match[1]));
  }
  function scoreEntry(key, field) {
    if (SCORE_KEY_SKIP.has(key.toLowerCase().replace(/[_-]/g, ""))) return null;
    const direct = parseScoreValue(field);
    const keyed = matchCriterionId(key);
    if (direct != null && (typeof field === "number" || typeof field === "string")) {
      return keyed ? { criterionId: keyed, score: direct } : { criterionId: key, score: direct };
    }
    if (!isRecord2(field)) return null;
    const score = scoreOf(field);
    if (score == null && !("score" in field) && !("value" in field)) return null;
    const id = criterionIdFrom(field) || keyed;
    if (!id) return null;
    return { ...field, criterionId: id, ...score != null ? { score } : {} };
  }
  function scoreRows(value) {
    if (!Array.isArray(value)) return [];
    return value.flatMap((item) => {
      if (!isRecord2(item) || !isCriterionRow(item)) return [];
      const id = criterionIdFrom(item);
      const score = scoreOf(item);
      return [{ ...item, criterionId: id, ...score != null ? { score } : {} }];
    });
  }
  function normaliseScoreShape(value) {
    if (!isRecord2(value)) return value;
    let row = { ...value };
    for (const key of ["review", "result", "assessment", "report"]) {
      const inner = row[key];
      if (isRecord2(inner) && (inner.scores || inner.summary || inner.overallScore || inner.criteria)) row = { ...row, ...inner };
    }
    if (!Array.isArray(row.scores) && !isRecord2(row.scores) && Array.isArray(row.criteria)) row.scores = row.criteria;
    if (row.scores && isRecord2(row.scores)) {
      row.scores = Object.entries(row.scores).flatMap(([key, field]) => {
        const entry = scoreEntry(key, field);
        return entry ? [entry] : [];
      });
    }
    if (Array.isArray(row.scores)) row.scores = scoreRows(row.scores);
    if (Array.isArray(row.criteria)) {
      const extra = scoreRows(row.criteria);
      const current = Array.isArray(row.scores) ? row.scores : [];
      const map = /* @__PURE__ */ new Map();
      for (const item of current) {
        const id = String(item.criterionId ?? "");
        if (id) map.set(id, item);
      }
      for (const item of extra) {
        const id = String(item.criterionId ?? "");
        if (id && !map.has(id)) map.set(id, item);
      }
      if (map.size > 0) row.scores = [...map.values()];
    }
    if (!Array.isArray(row.scores)) {
      const lifted = Object.entries(row).flatMap(([key, field]) => {
        const entry = scoreEntry(key, field);
        return entry ? [entry] : [];
      });
      if (lifted.length > 0) row.scores = lifted;
    }
    return row;
  }
  function mergeScoreLists(base, patch) {
    const map = /* @__PURE__ */ new Map();
    for (const item of scoreRows(base)) {
      const id = String(item.criterionId ?? "");
      if (id) map.set(id, item);
    }
    for (const item of scoreRows(patch)) {
      const id = String(item.criterionId ?? "");
      if (!id) continue;
      const previous = map.get(id);
      if (!previous) {
        map.set(id, item);
        continue;
      }
      const citations = Array.isArray(item.citations) && item.citations.length === 0 && Array.isArray(previous.citations) && previous.citations.length > 0 ? previous.citations : item.citations;
      map.set(id, { ...previous, ...item, criterionId: id, ...citations ? { citations } : {} });
    }
    return [...map.values()];
  }
  function mergeReviewFields(base, patch) {
    const left = isRecord2(base) ? { ...base } : {};
    const right = isRecord2(patch) ? patch : {};
    for (const [key, value] of Object.entries(right)) {
      if (value == null) continue;
      if (typeof value === "string" && !value.trim()) continue;
      if (Array.isArray(value) && value.length === 0) continue;
      if (key === "summary" && typeof value === "string" && value.trim().length < 40 && typeof left.summary === "string" && left.summary.trim().length >= 40) continue;
      if (key === "scores" && Array.isArray(value)) {
        left.scores = mergeScoreLists(left.scores, value);
        continue;
      }
      left[key] = value;
    }
    return normaliseScoreShape(left);
  }
  function looksLikeSheet(value) {
    const summary = typeof value.summary === "string" && value.summary.trim().length >= 40;
    const scores = Array.isArray(value.scores) && value.scores.length > 0;
    const overall = numericScore(value.overallScore) != null;
    return summary && scores || overall && scores || summary && overall;
  }
  function lastSheetStart(raw) {
    let best = -1;
    for (let index = 0; index < raw.length; index += 1) {
      if (raw[index] !== "{") continue;
      const end = matchingBrace(raw, index);
      if (end < 0) continue;
      const parsed2 = parseSlice(raw.slice(index, end + 1));
      if (parsed2 && isRecord2(parsed2.value) && looksLikeSheet(parsed2.value)) best = index;
      index = end;
    }
    return best;
  }
  function reviewAnalysis(raw) {
    let text = raw.replace(/```(?:json)?\s*[\s\S]*?```/gi, "\n");
    const sheetAt = lastSheetStart(text);
    if (sheetAt >= 0) {
      const end = matchingBrace(text, sheetAt);
      if (end >= sheetAt) text = `${text.slice(0, sheetAt)}
${text.slice(end + 1)}`;
    }
    return stripLeadingPartAcks(text.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n")).trim();
  }
  function stripLeadingPartAcks(text) {
    let rest = text.trimStart();
    let previous = "";
    while (rest !== previous) {
      previous = rest;
      rest = rest.replace(/^(?:ok|okay)[.!]?(?:\s+\d+\s*\/\s*\d+)?\s*(?:\n+|$)/i, "").replace(/^\d+\s*\/\s*\d+\s+(?:ok|okay)[.!]?\s*(?:\n+|$)/i, "").replace(/^ACK AIR PART \d+\/\d+ [a-z0-9]+.*(?:\n+|$)/i, "").replace(/^RECEIVED(?:\s+(?:FILES|INSTRUCTIONS))?\s+\d+.*(?:\n+|$)/i, "");
    }
    return rest;
  }
  function retainProse(sheet, ...sources) {
    if (reviewAnalysis(sheet).length >= 40) return sheet;
    for (const source of sources) {
      const prose = reviewAnalysis(source);
      if (prose.length >= 40 && !sheet.includes(prose.slice(0, Math.min(80, prose.length)))) return `${prose}

${sheet}`;
    }
    return sheet;
  }
  function parseModelJson(raw, criterionIds) {
    if (raw.includes("```")) {
      const required2 = requiredCriterionIds(criterionIds);
      const blocks = fencedBlocks(raw);
      for (let index = blocks.length - 1; index >= 0; index -= 1) {
        const block = blocks[index];
        if (!block || block.includes("```")) continue;
        const fenced2 = parseModelJson(block, criterionIds);
        if (fenced2.ok && coversCriteria(fenced2.value, required2)) return fenced2;
      }
    }
    const required = requiredCriterionIds(criterionIds);
    const review = chooseReviewJson(raw);
    const shaped = review ? normaliseScoreShape(review.value) : null;
    if (review && coversCriteria(shaped, required)) {
      return { ok: true, value: shaped, text: review.text, repaired: review.repaired };
    }
    const assembled = assembleReview(raw, required);
    if (assembled) {
      const value = normaliseScoreShape(assembled.value);
      return { ok: true, value, text: JSON.stringify(value), repaired: true };
    }
    if (review && shaped) return { ok: true, value: shaped, text: review.text, repaired: review.repaired };
    const scored = lastScoreJson(raw);
    if (scored) return { ok: true, value: normaliseScoreShape(scored.value), text: scored.text, repaired: scored.repaired };
    const slice = fenced(raw);
    const parsed2 = slice.includes("{") ? parseSlice(slice) : null;
    if (parsed2) return { ok: true, value: normaliseScoreShape(parsed2.value), text: parsed2.text, repaired: parsed2.repaired };
    return { ok: false, error: "No JSON object found in the model output." };
  }
  function reaskJsonPrompt(problem, criterionIds = []) {
    const detail = problem.replace(/\s+/g, " ").trim().slice(0, 500);
    const ids = criterionIds.length > 0 ? criterionIds.join(", ") : "every criterion id from the rubric";
    const exampleId = criterionIds[0] ?? "impact";
    return [
      `Your JSON did not validate (${detail}).`,
      "You may explain the correction in prose. There is no length limit. End with the full corrected score sheet as one JSON object inside a ```json fenced block.",
      "Repeat every field that was already valid. Do not send only one criterion.",
      "summary must be a string of at least 40 characters.",
      "scores must be an array with one object for each criterion id.",
      "Each scores object needs criterionId, score (integer 0-100), rationale (at least 20 characters), citations, and confidence (low, medium, or high).",
      "citations must be an array of {quote, location} only. Never nest a citation inside another citation, and never put other fields inside a citation.",
      `Criterion ids: ${ids}.`,
      "Also include overallScore (number 0-100), recommendation (accept, encourage, revise, major-revision, or not-ready), strengths (array of strings), questionsForAuthors (array of strings), and suggestedNextSteps (array of strings).",
      `Example: {"summary":"The paper states its claim and the limit of that claim in the text.","scores":[{"criterionId":"${exampleId}","score":70,"rationale":"The text states this in a sentence a reader can find.","citations":[{"quote":"a sentence from the paper","location":"abstract"}],"confidence":"medium"}],"overallScore":70,"recommendation":"revise","strengths":["The files are public."],"questionsForAuthors":["Which table changed?"],"suggestedNextSteps":["Publish the table beside the text."]}.`,
      "Repeat the scores object for every criterion id. global-goals may be omitted."
    ].join(" ");
  }
  var FILL_REVIEW_PROMPT = "Fill in the review now. Write the analysis in prose, then end with one completed JSON object for this paper inside a ```json fenced block. Do not repeat the rubric template or the instructions.";
  function rubricTemplateProblem(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    const row = value;
    const scoreText = typeof row.overallScore === "string" ? row.overallScore.trim() : "";
    const scoreIsPlaceholder = scoreText.length > 0 && !/^-?\d+(\.\d+)?$/.test(scoreText);
    const recommendationIsSchema = typeof row.recommendation === "string" && (row.recommendation.includes("|") || row.recommendation.includes("<"));
    const strengthsPlaceholder = Array.isArray(row.strengths) && row.strengths.length > 0 && row.strengths.every((item) => item === "string" || item === "<strength>");
    const scoreFieldsAreStrings = Array.isArray(row.scores) && row.scores.some((item) => item && typeof item === "object" && typeof item.score === "string" && !/^-?\d+(\.\d+)?$/.test(String(item.score).trim()));
    if (scoreIsPlaceholder || recommendationIsSchema || strengthsPlaceholder || scoreFieldsAreStrings) {
      return "The reply repeated the rubric template instead of a completed review.";
    }
    return null;
  }
  function rejectionNote(problem, raw, diagnostic = "") {
    const chosen = raw.replace(/\s+/g, " ").trim().slice(0, 600);
    const found = diagnostic ? `${diagnostic} ` : "";
    return `Rejected the reply. ${problem} ${found}Chosen JSON: ${chosen}`;
  }
  async function settleChatJson(raw, ask, log, validate, criterionIds = []) {
    const ready = (parsed2) => {
      if (!validate) return { ok: true };
      return validate(parsed2.text);
    };
    const first = parseModelJson(raw, criterionIds);
    if (first.ok) {
      const template = rubricTemplateProblem(first.value);
      const checked = template ? { ok: false, errors: [template] } : ready(first);
      if (checked.ok) {
        const analysis = reviewAnalysis(raw);
        if (analysis.length >= 40) log(`Peer analysis (${analysis.length} characters): ${analysis.slice(0, 2e3)}`);
        if (first.repaired) log("Repaired the chat's JSON before scoring.");
        const whole = parseModelJson(raw, criterionIds).ok ? raw : retainProse(first.text, raw);
        return { text: whole, repaired: first.repaired, reasked: false };
      }
      const problem = checked.errors.join(" ");
      log(rejectionNote(problem, first.text || raw, describeCriterionGather(raw)));
      const follow2 = await ask(template ? FILL_REVIEW_PROMPT : reaskJsonPrompt(problem, criterionIds));
      const second2 = parseModelJson(follow2, criterionIds);
      const merged = mergeReviewFields(first.value, second2.ok ? second2.value : {});
      const mergedText = JSON.stringify(merged);
      const mergedCheck = validate ? validate(mergedText) : { ok: true };
      if (mergedCheck.ok) {
        if (second2.ok && second2.repaired) log("Repaired the corrected JSON.");
        return { text: retainProse(mergedText, follow2, raw), repaired: true, reasked: true };
      }
      const firstText = JSON.stringify(first.value);
      const firstCheck = validate ? validate(firstText) : { ok: false, errors: ["The first reply was not usable."] };
      if (firstCheck.ok) {
        log("The correction was less complete than the first reply. Kept the first reply.");
        return { text: retainProse(firstText, raw), repaired: true, reasked: true };
      }
      log(rejectionNote("errors" in mergedCheck ? mergedCheck.errors.join(" ") : "The corrected JSON was not usable.", mergedText, describeCriterionGather(follow2)));
      return { text: retainProse(mergedText, follow2, raw), repaired: true, reasked: true };
    }
    log(rejectionNote(first.error, raw, describeCriterionGather(raw)));
    const follow = await ask(reaskJsonPrompt(first.error, criterionIds));
    const second = parseModelJson(follow, criterionIds);
    if (second.ok && second.repaired) log("Repaired the corrected JSON.");
    const settled = second.ok ? second.repaired ? second.text : follow : follow;
    return { text: retainProse(settled, follow, raw), repaired: Boolean(second.ok && second.repaired), reasked: true };
  }

  // src/services/validateReport.ts
  function isRecord3(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function extractJsonValue(raw) {
    const parsed2 = parseModelJson(raw);
    if (!parsed2.ok) throw new Error(parsed2.error);
    return parsed2.value;
  }
  function clip2(value, max) {
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  }
  function citationsFrom(value, errors, path) {
    if (!Array.isArray(value)) {
      errors.push(`${path} needs a citations array.`);
      return [];
    }
    return value.flatMap((item) => {
      if (typeof item === "string") return [{ quote: item.slice(0, 500), location: "Record" }];
      if (!isRecord3(item)) return [];
      const quote = clip2(item.quote ?? item.passage ?? item.text, 500);
      if (!quote) return [];
      return [{ quote, location: clip2(item.location ?? item.where ?? "Record", 160) || "Record" }];
    });
  }
  function stringArray(value, maxItems, maxLen) {
    const items = typeof value === "string" ? [value] : Array.isArray(value) ? value : [];
    return items.map((item) => clip2(item, maxLen)).filter((item) => Boolean(item) && item.toLowerCase() !== "string").slice(0, maxItems);
  }
  function criterionKey(raw, criteria) {
    const compact = raw.toLowerCase().replace(/[_\s]+/g, "-").replace(/[^a-z0-9-]/g, "");
    const found = criteria.criteria.find(
      (item) => item.id === compact || item.id.replace(/-/g, "") === compact.replace(/-/g, "") || item.name.toLowerCase().replace(/[\s_]+/g, "-") === compact
    );
    return found?.id ?? compact;
  }
  function recommendationId(raw, criteria) {
    const trimmed = raw.trim().toLowerCase().replace(/\s+/g, " ");
    const cleaned = trimmed.replace(/[._]+$/g, "").replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim();
    const exact = criteria.recommendationCategories.find((item) => item.id.toLowerCase() === cleaned || item.id.replace(/-/g, " ") === cleaned || item.label.toLowerCase() === trimmed);
    if (exact) return exact.id;
    const synonyms = {
      minor: "revise",
      "minor revision": "revise",
      "minor revisions": "revise",
      "needs revision": "revise",
      major: "major-revision",
      "major revision": "major-revision",
      "major revisions": "major-revision",
      reject: "not-ready",
      rejected: "not-ready",
      rejection: "not-ready",
      "not ready": "not-ready",
      accepted: "accept",
      sound: "accept",
      "accept sound": "accept"
    };
    const alias = synonyms[cleaned];
    if (alias && criteria.recommendationCategories.some((item) => item.id === alias)) return alias;
    const hits = criteria.recommendationCategories.filter((item) => new RegExp(`\\b${item.id.replace("-", "[- ]")}\\b`, "i").test(cleaned));
    return hits.length === 1 ? hits[0].id : "";
  }
  function validateReport(input, criteria) {
    const errors = [];
    if (!isRecord3(input)) return { ok: false, errors: ["The model output was not a JSON object."] };
    const summary = clip2(input.summary, 4e3);
    if (summary.length < 40) errors.push("summary must be at least 40 characters.");
    const scoresRaw = Array.isArray(input.scores) ? input.scores : [];
    const scores = criteria.criteria.map((criterion) => {
      const bonus = isBonusCriterion(criterion.id);
      const found = scoresRaw.find((item) => isRecord3(item) && criterionKey(clip2(item.criterionId ?? item.id, 80), criteria) === criterion.id);
      if (!isRecord3(found)) {
        if (!bonus) errors.push(`Missing score for ${criterion.id}.`);
        return null;
      }
      const score = Number(found.score);
      if (!Number.isInteger(score) || score < criteria.scale.min || score > criteria.scale.max) {
        if (bonus) return null;
        errors.push(`${criterion.id} score must be an integer from ${criteria.scale.min} to ${criteria.scale.max}.`);
      }
      const rationale = clip2(found.rationale ?? found.reason, 2e3);
      const citations = citationsFrom(found.citations ?? found.quotes, [], criterion.id);
      const uncited = !bonus && citations.length === 0;
      const confidenceRaw = clip2(found.confidence, 16).toLowerCase();
      const confidence = confidenceRaw === "low" || confidenceRaw === "med" || confidenceRaw === "medium" || confidenceRaw === "high" ? confidenceRaw : "";
      const normalizedConfidence = confidence === "high" ? "high" : confidence === "medium" || confidence === "med" ? "medium" : confidence === "low" ? "low" : void 0;
      if (bonus && (!Number.isInteger(score) || score < criteria.scale.min || score > criteria.scale.max)) return null;
      return {
        criterionId: criterion.id,
        score,
        rationale: rationale || (bonus ? "Bonus score. Not counted in the overall." : "No rationale was given."),
        citations,
        confidence: normalizedConfidence ?? (criteria.reportSchema === "0.2" ? "medium" : void 0),
        ...uncited ? { uncited: true } : {}
      };
    });
    const recommendation = recommendationId(clip2(input.recommendation, 160), criteria);
    if (!recommendation) errors.push(`recommendation must be one of: ${criteria.recommendationCategories.map((item) => item.id).join(", ")}.`);
    const strengths = stringArray(input.strengths, 6, 400);
    const questions = stringArray(input.questionsForAuthors ?? input.questions, 6, 400);
    const nextSteps = stringArray(input.suggestedNextSteps ?? input.nextSteps, 6, 400);
    const minorIssues = stringArray(input.minorIssues ?? input.minor_issues, 8, 400);
    if (strengths.length === 0) errors.push("Add at least one strength.");
    if (questions.length === 0) errors.push("Add at least one question for the authors.");
    if (nextSteps.length === 0) errors.push("Add at least one suggested next step.");
    const majorRaw = Array.isArray(input.majorIssues) ? input.majorIssues : Array.isArray(input.major_issues) ? input.major_issues : [];
    const known = new Set(criteria.criteria.map((item) => item.id));
    const majorIssues = majorRaw.slice(0, 6).flatMap((item) => {
      if (typeof item === "string") {
        return [{ criterionId: criteria.criteria[0]?.id ?? "clarity", claim: item.slice(0, 500), quotedPassage: "", reason: item.slice(0, 800) }];
      }
      if (!isRecord3(item)) return [];
      const criterionId = criterionKey(clip2(item.criterionId ?? item.criterion, 80), criteria);
      if (clip2(item.criterionId ?? item.criterion, 80) && !known.has(criterionId)) errors.push(`Unknown criterion on a major issue: ${criterionId}.`);
      const claim = clip2(item.claim ?? item.summary ?? item.issue, 500);
      if (!claim) return [];
      return [
        {
          criterionId: known.has(criterionId) ? criterionId : criteria.criteria[0]?.id ?? "clarity",
          claim,
          quotedPassage: clip2(item.quotedPassage ?? item.quote ?? "", 500),
          reason: clip2(item.reason ?? item.why ?? claim, 800)
        }
      ];
    });
    const includeValue = criteria.criteria.some((criterion) => criterion.id === "estimated-value");
    const v2 = criteria.reportSchema === "0.2" ? readV2(input, errors, includeValue) : {};
    const blocked = scores.some((score, index) => score === null && !isBonusCriterion(criteria.criteria[index]?.id ?? ""));
    if (errors.length || blocked) return { ok: false, errors };
    const ready = scores.filter((score) => score !== null);
    const v2Physics = v2.physics;
    const overall = overallFor(ready, criteria, v2Physics);
    const idea = ideaFor(ready, criteria);
    const physicsScore = ready.find((score) => score.criterionId === "physics")?.score;
    const lawBreak = criteria.aggregation ? unaccountedLawBreak(v2Physics, physicsScore) : null;
    if (overall === null || idea === null) return { ok: false, errors: ["Could not weight the scores."] };
    const statedRaw = Number(input.overallScore);
    const airFeedback = parseAirFeedback(input.air_feedback ?? input.airFeedback);
    const check = describeScoring({
      scores: ready,
      statedOverall: Number.isFinite(statedRaw) ? statedRaw : null,
      recommendation,
      criteria,
      physics: v2Physics
    });
    return {
      ok: true,
      report: {
        summary,
        scores: ready.map((score) => ({ ...score, score: clamp(score.score, criteria.scale.min, criteria.scale.max) })),
        overallScore: overall,
        statedOverall: Number.isFinite(statedRaw) ? statedRaw : null,
        ideaScore: idea,
        recommendation,
        scale: check.scale,
        scoringCheck: check.scoringCheck,
        strengths,
        majorIssues,
        minorIssues,
        questionsForAuthors: questions,
        suggestedNextSteps: nextSteps,
        ...airFeedback ? { airFeedback } : {},
        ...v2,
        ...lawBreak ? { lawBreak } : {}
      }
    };
  }
  var ontologyClasses = /* @__PURE__ */ new Set(["physical-testable", "physical-not-yet-testable", "logical-mathematical", "metaphysical-philosophical"]);
  var physicsClasses = /* @__PURE__ */ new Set(["CONSISTENT", "EXTENDS", "CHALLENGES"]);
  var goalLevels = /* @__PURE__ */ new Set(["none", "indirect", "partial", "direct"]);
  function rangeFrom(value, fallbackUnit) {
    const record = isRecord3(value) ? value : {};
    return {
      low: clip2(record.low, 80) || "not estimated",
      central: clip2(record.central, 80) || "not estimated",
      high: clip2(record.high, 80) || "not estimated",
      unit: clip2(record.unit, 40) || fallbackUnit,
      ...clip2(record.basis, 80) ? { basis: clip2(record.basis, 80) } : {}
    };
  }
  function normaliseOntology(raw) {
    const text = raw.toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim();
    if (!text) return { value: "logical-mathematical", assumed: true };
    if (/not yet|untestable|not-yet|not yet testable/.test(text)) return { value: "physical-not-yet-testable", assumed: false };
    if (/philosoph|metaphys/.test(text)) return { value: "metaphysical-philosophical", assumed: false };
    if (/math|logic/.test(text)) return { value: "logical-mathematical", assumed: false };
    if (/physical|empiric|testable|experiment/.test(text)) return { value: "physical-testable", assumed: false };
    if (ontologyClasses.has(text)) return { value: text, assumed: false };
    return { value: "logical-mathematical", assumed: true };
  }
  function normalisePhysicsClass(raw) {
    const text = raw.toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim();
    if (!text) return { value: "CONSISTENT", assumed: true };
    if (text === "extends" || text.startsWith("extend") || text === "extension") return { value: "EXTENDS", assumed: false };
    if (text.startsWith("challenge") || text.includes("contradict")) return { value: "CHALLENGES", assumed: false };
    if (text === "consistent" || text.startsWith("consistent")) return { value: "CONSISTENT", assumed: false };
    if (physicsClasses.has(text.toUpperCase())) return { value: text.toUpperCase(), assumed: false };
    return { value: "CONSISTENT", assumed: true };
  }
  function readV2(input, errors, includeValue) {
    const ontologySource = clip2(input.ontologyClass, 120);
    const ontology = normaliseOntology(ontologySource);
    const fieldNotes = [];
    if (ontology.assumed) fieldNotes.push(`ontologyClass "${ontologySource || "missing"}" was read as ${ontology.value}.`);
    const physicsRaw = isRecord3(input.physics) ? input.physics : null;
    const classSource = clip2(physicsRaw?.classification, 80);
    const physicsClass = normalisePhysicsClass(classSource);
    if (physicsClass.assumed) fieldNotes.push(`physics.classification "${classSource || "missing"}" was read as ${physicsClass.value}.`);
    const clashRaw = clip2(physicsRaw?.clashAccount, 20);
    const physics = {
      classification: physicsClass.value,
      laws: stringArray(physicsRaw?.laws, 8, 120),
      howAddressed: clip2(physicsRaw?.howAddressed, 800),
      contradictingQuote: clip2(physicsRaw?.contradictingQuote, 500),
      ...clashRaw === "none" || clashRaw === "accounted" ? { clashAccount: clashRaw } : {}
    };
    physics.laws = physics.laws.filter((law) => !/^(n\/a|na|none|none used|not applicable)$/i.test(law));
    const simulationRaw = isRecord3(input.simulation) ? input.simulation : null;
    const reported = simulationRaw ? Number(simulationRaw.reported) : NaN;
    const passed = simulationRaw ? Number(simulationRaw.passed) : NaN;
    const simulation = {
      reported: Number.isInteger(reported) ? reported : null,
      passed: Number.isInteger(passed) ? passed : null,
      methods: clip2(simulationRaw?.methods, 400),
      inputsAvailable: Boolean(simulationRaw?.inputsAvailable)
    };
    if (!simulation.methods) errors.push("simulation.methods must say what was run, or that simulation does not apply.");
    const valueRaw = isRecord3(input.valueEstimate) ? input.valueEstimate : null;
    const valueEstimate = {
      confidence: "low",
      assumptions: stringArray(valueRaw?.assumptions, 8, 240),
      marketDisruption: clip2(valueRaw?.marketDisruption, 400) || "Not estimated from the record.",
      addressableMarket: rangeFrom(valueRaw?.addressableMarket, "not estimated"),
      units: rangeFrom(valueRaw?.units, "units"),
      valuePerUnit: rangeFrom(valueRaw?.valuePerUnit, "per unit"),
      overallBenefit: rangeFrom(valueRaw?.overallBenefit, "not estimated"),
      disclaimer: "AI estimate. Not a fact and not investment advice."
    };
    if (includeValue && valueEstimate.assumptions.length === 0) errors.push("valueEstimate.assumptions needs at least one assumption.");
    const goals = Array.isArray(input.goals) ? input.goals.flatMap((item) => {
      if (!isRecord3(item)) return [];
      const stated = clip2(item.level, 20);
      const level = goalLevels.has(stated) ? stated : "none";
      const goalId = clip2(item.goalId, 80);
      if (!goalId) return [];
      return [{ goalId, level, note: clip2(item.note, 300) }];
    }) : [];
    return {
      ontologyClass: ontology.value,
      physics,
      simulation,
      ...includeValue ? { valueEstimate } : {},
      goals,
      ...fieldNotes.length > 0 ? { fieldNotes } : {}
    };
  }

  // src/services/webChat/protocol.ts
  var EXTENSION_SOURCE = "air-web-chat-extension";
  var PROTOCOL_VERSION = 1;

  // src/services/webChat/accept.ts
  function acceptWebChatResult(raw, criteria) {
    let parsed2;
    try {
      parsed2 = extractJsonValue(raw);
    } catch (error) {
      return { ok: false, errors: [error instanceof Error ? error.message : "No JSON object was found in the chat reply."] };
    }
    return validateReport(parsed2, criteria);
  }

  // criteria/global-goals-2026.2.json
  var global_goals_2026_2_default = {
    id: "global-goals",
    version: "2026.2",
    name: "Documented public goals used by AIR",
    updated: "2026-12-04",
    note: "Statements below are limited to wording checked against the linked sources. This list is editable. It is not a ranking of governments, and a project that does not touch these goals is not a failed project.",
    goals: [
      {
        id: "sdg-7",
        framework: "UN Sustainable Development Goals",
        name: "SDG 7 \u2014 Affordable and clean energy",
        statement: "Ensure access to affordable, reliable, sustainable and modern energy for all. Target 7.1: by 2030, ensure universal access to affordable, reliable and modern energy services.",
        sourceUrl: "https://sdgs.un.org/goals/goal7",
        keywords: [
          "energy access",
          "electricity",
          "clean energy",
          "renewable",
          "power"
        ]
      },
      {
        id: "sdg-13",
        framework: "UN Sustainable Development Goals",
        name: "SDG 13 \u2014 Climate action",
        statement: "Take urgent action to combat climate change and its impacts.",
        sourceUrl: "https://sdgs.un.org/goals/goal13",
        keywords: [
          "climate",
          "emissions",
          "greenhouse",
          "carbon",
          "warming"
        ]
      },
      {
        id: "sdg-9",
        framework: "UN Sustainable Development Goals",
        name: "SDG 9 \u2014 Industry, innovation and infrastructure",
        statement: "Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation.",
        sourceUrl: "https://sdgs.un.org/goals/goal9",
        keywords: [
          "infrastructure",
          "industry",
          "innovation",
          "manufacturing"
        ]
      },
      {
        id: "sdg-6",
        framework: "UN Sustainable Development Goals",
        name: "SDG 6 \u2014 Clean water and sanitation",
        statement: "Ensure availability and sustainable management of water and sanitation for all.",
        sourceUrl: "https://sdgs.un.org/goals/goal6",
        keywords: [
          "water",
          "sanitation",
          "irrigation",
          "drought"
        ]
      },
      {
        id: "sdg-2",
        framework: "UN Sustainable Development Goals",
        name: "SDG 2 \u2014 Zero hunger",
        statement: "End hunger, achieve food security and improved nutrition and promote sustainable agriculture.",
        sourceUrl: "https://sdgs.un.org/goals/goal2",
        keywords: [
          "hunger",
          "food",
          "agriculture",
          "crop",
          "nutrition"
        ]
      },
      {
        id: "sdg-11",
        framework: "UN Sustainable Development Goals",
        name: "SDG 11 \u2014 Sustainable cities and communities",
        statement: "Make cities and human settlements inclusive, safe, resilient and sustainable.",
        sourceUrl: "https://sdgs.un.org/goals/goal11",
        keywords: [
          "city",
          "cities",
          "urban",
          "housing",
          "shelter"
        ]
      },
      {
        id: "sdg-12",
        framework: "UN Sustainable Development Goals",
        name: "SDG 12 \u2014 Responsible consumption and production",
        statement: "Ensure sustainable consumption and production patterns.",
        sourceUrl: "https://sdgs.un.org/goals/goal12",
        keywords: [
          "waste",
          "consumption",
          "recycling",
          "circular",
          "materials"
        ]
      },
      {
        id: "paris",
        framework: "Paris Agreement",
        name: "Paris Agreement temperature goal",
        statement: "Holding the increase in the global average temperature to well below 2\xB0C above pre-industrial levels and pursuing efforts to limit the temperature increase to 1.5\xB0C (Article 2.1(a)).",
        sourceUrl: "https://unfccc.int/sites/default/files/english_paris_agreement.pdf",
        keywords: [
          "paris",
          "1.5",
          "2\xB0c",
          "2 c",
          "temperature",
          "climate"
        ]
      },
      {
        id: "cop28-renewables",
        framework: "COP28 decision 1/CMA.5",
        name: "UAE Consensus \u2014 renewables and efficiency by 2030",
        statement: "Calls on Parties to contribute to tripling renewable energy capacity globally and doubling the global average annual rate of energy efficiency improvements by 2030 (Decision 1/CMA.5, paragraph 28(a)).",
        sourceUrl: "https://unfccc.int/sites/default/files/resource/cma2023_16a01E.pdf",
        keywords: [
          "renewable",
          "efficiency",
          "solar",
          "wind",
          "capacity"
        ]
      },
      {
        id: "cop28-fossils",
        framework: "COP28 decision 1/CMA.5",
        name: "UAE Consensus \u2014 transitioning away from fossil fuels",
        statement: "Calls on Parties to contribute to transitioning away from fossil fuels in energy systems, in a just, orderly and equitable manner, so as to achieve net zero by 2050 in keeping with the science (Decision 1/CMA.5, paragraph 28(d)).",
        sourceUrl: "https://unfccc.int/sites/default/files/resource/cma2023_16a01E.pdf",
        keywords: [
          "fossil",
          "coal",
          "oil",
          "gas",
          "net zero",
          "combustion"
        ]
      },
      {
        id: "iea-nze",
        framework: "IEA Net Zero by 2050",
        name: "IEA Net Zero by 2050 pathway",
        statement: "The IEA Net Zero by 2050 roadmap is a pathway for the global energy sector to reach net zero CO2 emissions by 2050.",
        sourceUrl: "https://www.iea.org/reports/net-zero-by-2050",
        keywords: [
          "net zero",
          "2050",
          "energy sector",
          "decarbon"
        ]
      },
      {
        id: "methane-pledge",
        framework: "Global Methane Pledge",
        name: "Global Methane Pledge",
        statement: "Participants commit to work together to collectively reduce global anthropogenic methane emissions across all sectors by at least 30 percent below 2020 levels by 2030. This is a collective target, not a per-country quota.",
        sourceUrl: "https://www.globalmethanepledge.org/",
        keywords: [
          "methane",
          "ch4",
          "leak"
        ]
      },
      {
        id: "energy-access-2030",
        framework: "UN Sustainable Development Goals",
        name: "Universal energy access by 2030",
        statement: "SDG target 7.1: by 2030, ensure universal access to affordable, reliable and modern energy services.",
        sourceUrl: "https://sdgs.un.org/goals/goal7",
        keywords: [
          "energy access",
          "universal access",
          "electricity access",
          "clean cooking"
        ]
      },
      {
        id: "sdg-3",
        framework: "UN Sustainable Development Goals",
        name: "SDG 3 \u2014 Good health and well-being",
        statement: "Ensure healthy lives and promote well-being for all at all ages.",
        sourceUrl: "https://sdgs.un.org/goals/goal3",
        keywords: [
          "health",
          "disease",
          "mortality",
          "safety",
          "medical",
          "life-saving"
        ]
      },
      {
        id: "sdg-1",
        framework: "UN Sustainable Development Goals",
        name: "SDG 1 \u2014 No poverty",
        statement: "End poverty in all its forms everywhere.",
        sourceUrl: "https://sdgs.un.org/goals/goal1",
        keywords: [
          "poverty",
          "income",
          "cost of living",
          "affordability"
        ]
      }
    ]
  };

  // criteria/global-goals.json
  var global_goals_default = {
    id: "global-goals",
    version: "2026.1",
    name: "Documented public goals used by AIR",
    updated: "2026-11-19",
    note: "Statements below are limited to wording checked against the linked sources. This list is editable. It is not a ranking of governments, and a project that does not touch these goals is not a failed project.",
    goals: [
      {
        id: "sdg-7",
        framework: "UN Sustainable Development Goals",
        name: "SDG 7 \u2014 Affordable and clean energy",
        statement: "Ensure access to affordable, reliable, sustainable and modern energy for all. Target 7.1: by 2030, ensure universal access to affordable, reliable and modern energy services.",
        sourceUrl: "https://sdgs.un.org/goals/goal7",
        keywords: ["energy access", "electricity", "clean energy", "renewable", "power"]
      },
      {
        id: "sdg-13",
        framework: "UN Sustainable Development Goals",
        name: "SDG 13 \u2014 Climate action",
        statement: "Take urgent action to combat climate change and its impacts.",
        sourceUrl: "https://sdgs.un.org/goals/goal13",
        keywords: ["climate", "emissions", "greenhouse", "carbon", "warming"]
      },
      {
        id: "sdg-9",
        framework: "UN Sustainable Development Goals",
        name: "SDG 9 \u2014 Industry, innovation and infrastructure",
        statement: "Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation.",
        sourceUrl: "https://sdgs.un.org/goals/goal9",
        keywords: ["infrastructure", "industry", "innovation", "manufacturing"]
      },
      {
        id: "sdg-6",
        framework: "UN Sustainable Development Goals",
        name: "SDG 6 \u2014 Clean water and sanitation",
        statement: "Ensure availability and sustainable management of water and sanitation for all.",
        sourceUrl: "https://sdgs.un.org/goals/goal6",
        keywords: ["water", "sanitation", "irrigation", "drought"]
      },
      {
        id: "sdg-2",
        framework: "UN Sustainable Development Goals",
        name: "SDG 2 \u2014 Zero hunger",
        statement: "End hunger, achieve food security and improved nutrition and promote sustainable agriculture.",
        sourceUrl: "https://sdgs.un.org/goals/goal2",
        keywords: ["hunger", "food", "agriculture", "crop", "nutrition"]
      },
      {
        id: "sdg-11",
        framework: "UN Sustainable Development Goals",
        name: "SDG 11 \u2014 Sustainable cities and communities",
        statement: "Make cities and human settlements inclusive, safe, resilient and sustainable.",
        sourceUrl: "https://sdgs.un.org/goals/goal11",
        keywords: ["city", "cities", "urban", "housing", "shelter"]
      },
      {
        id: "sdg-12",
        framework: "UN Sustainable Development Goals",
        name: "SDG 12 \u2014 Responsible consumption and production",
        statement: "Ensure sustainable consumption and production patterns.",
        sourceUrl: "https://sdgs.un.org/goals/goal12",
        keywords: ["waste", "consumption", "recycling", "circular", "materials"]
      },
      {
        id: "paris",
        framework: "Paris Agreement",
        name: "Paris Agreement temperature goal",
        statement: "Holding the increase in the global average temperature to well below 2\xB0C above pre-industrial levels and pursuing efforts to limit the temperature increase to 1.5\xB0C (Article 2.1(a)).",
        sourceUrl: "https://unfccc.int/sites/default/files/english_paris_agreement.pdf",
        keywords: ["paris", "1.5", "2\xB0c", "2 c", "temperature", "climate"]
      },
      {
        id: "cop28-renewables",
        framework: "COP28 decision 1/CMA.5",
        name: "UAE Consensus \u2014 renewables and efficiency by 2030",
        statement: "Calls on Parties to contribute to tripling renewable energy capacity globally and doubling the global average annual rate of energy efficiency improvements by 2030 (Decision 1/CMA.5, paragraph 28(a)).",
        sourceUrl: "https://unfccc.int/sites/default/files/resource/cma2023_16a01E.pdf",
        keywords: ["renewable", "efficiency", "solar", "wind", "capacity"]
      },
      {
        id: "cop28-fossils",
        framework: "COP28 decision 1/CMA.5",
        name: "UAE Consensus \u2014 transitioning away from fossil fuels",
        statement: "Calls on Parties to contribute to transitioning away from fossil fuels in energy systems, in a just, orderly and equitable manner, so as to achieve net zero by 2050 in keeping with the science (Decision 1/CMA.5, paragraph 28(d)).",
        sourceUrl: "https://unfccc.int/sites/default/files/resource/cma2023_16a01E.pdf",
        keywords: ["fossil", "coal", "oil", "gas", "net zero", "combustion"]
      },
      {
        id: "iea-nze",
        framework: "IEA Net Zero by 2050",
        name: "IEA Net Zero by 2050 pathway",
        statement: "The IEA Net Zero by 2050 roadmap is a pathway for the global energy sector to reach net zero CO2 emissions by 2050.",
        sourceUrl: "https://www.iea.org/reports/net-zero-by-2050",
        keywords: ["net zero", "2050", "energy sector", "decarbon"]
      },
      {
        id: "methane-pledge",
        framework: "Global Methane Pledge",
        name: "Global Methane Pledge",
        statement: "Participants commit to work together to collectively reduce global anthropogenic methane emissions across all sectors by at least 30 percent below 2020 levels by 2030. This is a collective target, not a per-country quota.",
        sourceUrl: "https://www.globalmethanepledge.org/",
        keywords: ["methane", "ch4", "leak"]
      },
      {
        id: "energy-access-2030",
        framework: "UN Sustainable Development Goals",
        name: "Universal energy access by 2030",
        statement: "SDG target 7.1: by 2030, ensure universal access to affordable, reliable and modern energy services.",
        sourceUrl: "https://sdgs.un.org/goals/goal7",
        keywords: ["energy access", "universal access", "electricity access", "clean cooking"]
      }
    ]
  };

  // src/domain/goals.ts
  function isRecord4(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function parseGlobalGoals(input) {
    const errors = [];
    if (!isRecord4(input)) return { ok: false, errors: ["Goals file must be a JSON object."] };
    const version = typeof input.version === "string" ? input.version.trim() : "";
    if (!version) errors.push("version is required.");
    const goalsRaw = Array.isArray(input.goals) ? input.goals : [];
    const goals = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of goalsRaw) {
      if (!isRecord4(item)) continue;
      const id = typeof item.id === "string" ? item.id.trim() : "";
      const name = typeof item.name === "string" ? item.name.trim() : "";
      const statement = typeof item.statement === "string" ? item.statement.trim() : "";
      const sourceUrl = typeof item.sourceUrl === "string" ? item.sourceUrl.trim() : "";
      if (!id || !name || !statement || !sourceUrl.startsWith("https://")) {
        errors.push(`Goal ${id || name || "(missing)"} needs an id, name, statement, and https source.`);
        continue;
      }
      if (seen.has(id)) errors.push(`Duplicate goal id ${id}.`);
      seen.add(id);
      goals.push({
        id,
        framework: typeof item.framework === "string" ? item.framework : "",
        name,
        statement,
        sourceUrl,
        keywords: Array.isArray(item.keywords) ? item.keywords.filter((word) => typeof word === "string") : []
      });
    }
    if (goals.length === 0) errors.push("Add at least one goal.");
    if (errors.length) return { ok: false, errors };
    return {
      ok: true,
      file: {
        id: typeof input.id === "string" ? input.id : "global-goals",
        version,
        name: typeof input.name === "string" ? input.name : "Global goals",
        updated: typeof input.updated === "string" ? input.updated : "",
        note: typeof input.note === "string" ? input.note : "",
        goals
      }
    };
  }
  var parsed = parseGlobalGoals(global_goals_2026_2_default);
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  var legacy = parseGlobalGoals(global_goals_default);
  if (!legacy.ok) throw new Error(legacy.errors.join("\n"));
  var globalGoals = parsed.file;
  var globalGoalsV2026_1 = legacy.file;

  // src/services/prompts.ts
  var CAREFUL_REVIEW_ENDING = "Take your time. Read the whole paper and reason it through as a careful peer reviewer: write your analysis in plain prose first, criterion by criterion, quoting the passages you rely on. There is no length limit and no rush. When your analysis is finished, end your reply with the score sheet as one JSON object inside a ```json fenced block.";
  var CAREFUL_DEFENCE_ENDING = "Take your time. Argue the defence fully in prose, criterion by criterion, quoting the passages you rely on. There is no length limit and no rush. When that argument is finished, end your reply with the revised score sheet as one JSON object inside a ```json fenced block.";

  // src/services/webChat/defence.ts
  var DEFENCE_DEFAULT_ROUNDS = 2;
  var DEFENCE_MAX_ROUNDS = 3;
  var DEFENCE_PAUSE_MS = 4e3;
  function clampDefenceRounds(value) {
    if (!Number.isFinite(value)) return DEFENCE_DEFAULT_ROUNDS;
    return Math.min(DEFENCE_MAX_ROUNDS, Math.max(1, Math.round(value)));
  }
  function clipDefence(text, limit) {
    const trimmed = text.replace(/\s+/g, " ").trim();
    if (trimmed.length <= limit) return trimmed;
    return `${trimmed.slice(0, limit - 1)}\u2026`;
  }
  function critiquesFromReport(report2) {
    const issues = (report2.majorIssues ?? []).flatMap((issue) => {
      const claim = issue.claim?.trim();
      if (!claim) return [];
      return [{
        criterionId: issue.criterionId,
        claim: clipDefence(claim, 220),
        reason: clipDefence(issue.reason?.trim() || "", 180),
        quotedPassage: clipDefence(issue.quotedPassage?.trim() || "", 120)
      }];
    });
    if (issues.length > 0) return issues.slice(0, 4);
    const summary = report2.summary?.trim();
    return summary ? [{ criterionId: "summary", claim: clipDefence(summary, 320), reason: "", quotedPassage: "" }] : [];
  }
  function defenceFailureNotice(reason) {
    const detail = reason.replace(/\s+/g, " ").trim().replace(/\.+$/, "") || "the defence step did not finish";
    return `Defence step failed: ${detail}. Blind score saved.`;
  }
  function rebuttalPrompt(options) {
    const includeExcerpt = options.includeExcerpt !== false;
    const excerpt = includeExcerpt ? options.paperText.replace(/\s+/g, " ").trim().slice(0, 6e3) : "";
    const lines = options.critiques.slice(0, 4).map((critique, index) => {
      const claim = clipDefence(critique.claim, 220);
      const reason = critique.reason ? ` Why it was raised: ${clipDefence(critique.reason, 180)}` : "";
      const quote = critique.quotedPassage ? ` Quoted passage: "${clipDefence(critique.quotedPassage, 120)}"` : "";
      return `${index + 1}. [${critique.criterionId}] ${claim}${reason}${quote}`;
    });
    return [
      `Author defence, round ${options.round} of ${options.rounds}.`,
      includeExcerpt ? "Answer only from the paper text already in this chat and the excerpt below." : "The paper is already in this chat. Do not paste it again. Answer only from that text.",
      "Quote a section or a page when the paper itself states one. If a criticism is fair, say so plainly.",
      "Do not invent data, experiments, citations, or page numbers.",
      "",
      "Criticisms to answer:",
      ...lines,
      ...includeExcerpt ? ["", "Paper excerpt:", excerpt || "(The paper text is in the earlier messages.)"] : []
    ].join("\n");
  }
  function rescorePrompt(criteria = officialCriteria) {
    return [
      `Score the paper again with the same AIR v${criteria.version} rubric.`,
      "The first score stays the official blind score. This second score is after author defence.",
      "A defence cannot lower a score for being unproven outside proof-status.",
      "Use only the paper text in this chat. Do not invent data. Do not ask for an attachment.",
      CAREFUL_DEFENCE_ENDING,
      "Keep the same fields as the first review: summary, scores for every criterion, overallScore, and recommendation."
    ].join("\n");
  }
  async function runDefenceLoop(options) {
    const rounds = clampDefenceRounds(options.rounds);
    const transcript = [];
    const pause = options.pause ?? (async () => void 0);
    const includeExcerpt = options.includeExcerpt !== false;
    for (let round = 1; round <= rounds; round += 1) {
      if (options.aborted()) return { transcript, defendedText: null, stopped: true };
      options.onProgress?.(`Defence round ${round} of ${rounds}. Stay on the chat tab.`);
      const prompt2 = rebuttalPrompt({ round, rounds, critiques: options.critiques, paperText: options.paperText, includeExcerpt });
      transcript.push({ round, kind: "rebuttal", text: prompt2 });
      const reply = await options.send(prompt2, `defence round ${round} of ${rounds}`, "text");
      if (options.aborted()) return { transcript, defendedText: null, stopped: true };
      transcript.push({ round, kind: "reply", text: reply });
      await pause();
    }
    if (options.aborted()) return { transcript, defendedText: null, stopped: true };
    options.onProgress?.("Asking for the score after author defence.");
    const prompt = rescorePrompt(options.criteria ?? officialCriteria);
    transcript.push({ round: rounds, kind: "rescore", text: prompt });
    const defendedText = await options.send(prompt, "score after author defence", "json");
    if (options.aborted()) return { transcript, defendedText: null, stopped: true };
    transcript.push({ round: rounds, kind: "rescore-reply", text: defendedText });
    return { transcript, defendedText, stopped: false };
  }
  function roundedOverall(value) {
    const score = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : Number.NaN;
    if (!Number.isFinite(score)) return null;
    const rounded = Math.round(score * 100) / 100;
    if (rounded < 0 || rounded > 100) return null;
    return rounded;
  }
  function statedDefenceOverall(raw) {
    const scored = lastScoreJson(raw);
    const fromJson = scored && typeof scored.value === "object" && scored.value ? roundedOverall(scored.value.overallScore) : null;
    if (fromJson !== null) return fromJson;
    const match = raw.match(/overall(?:\s+score)?\s+(?:remains|stays|stayed|is|was|of|:)\s*(?:at\s+)?(\d{1,3}(?:\.\d+)?)\b/i);
    if (!match) return null;
    return roundedOverall(Number(match[1]));
  }
  function chooseDefendedText(original, settled, criteria) {
    if (acceptWebChatResult(settled, criteria).ok) return retainProse(settled, original);
    if (acceptWebChatResult(original, criteria).ok) return original;
    if (statedDefenceOverall(settled) != null) return retainProse(settled, original);
    return original;
  }

  // src/services/webChat/paperBody.ts
  var SERVER_SHORT_RATIO = 0.7;
  var THIN_BODY_MESSAGE = "Extracted text is too thin to be the paper body. AIR will not send it to the chat.";
  var INCOMPLETE_TEXT_MESSAGE = "Extracted text does not cover the paper. AIR will not send it to the chat.";
  var ABSTRACT_ONLY_LABEL = "Abstract only";
  function proseLine(line) {
    const trimmed = line.trim();
    if (trimmed.length < 40) return false;
    const words = trimmed.split(/\s+/).filter((word) => /[A-Za-z]{2,}/.test(word));
    return words.length >= 8;
  }
  function bodyStats(text, pages) {
    const chars = text.replace(/\s+/g, "").length;
    const lines = text.split(/\n/).map((line) => line.trim()).filter(Boolean);
    const prose = lines.filter((line) => proseLine(line)).length;
    return {
      chars,
      proseRatio: lines.length === 0 ? 0 : prose / lines.length,
      pagesWithTextRatio: pages && pages.total > 0 ? pages.withText / pages.total : null
    };
  }
  function assessCoverage(input) {
    const stats = bodyStats(input.text, input.sourcePages != null && input.pagesWithText != null ? { total: input.sourcePages, withText: input.pagesWithText } : void 0);
    const reasons = [];
    if (input.abstractLanding) reasons.push("the text is an abstract, not the paper");
    if (input.sourcePages != null && input.pagesRead != null && input.pagesRead < input.sourcePages) {
      reasons.push(`read ${input.pagesRead} of ${input.sourcePages} pages`);
    }
    if (input.sourcePages != null && input.sourcePages > 1 && input.lastPageReached === false) {
      reasons.push("the last page was not in the extract");
    }
    if (input.sourcePages != null && input.sourcePages >= 8 && stats.chars < 2500 && (input.pagesWithText ?? 1) <= 2) {
      reasons.push(`a ${stats.chars.toLocaleString("en-US")}-character extract does not cover ${input.sourcePages} pages`);
    }
    if (input.paperTextChars != null && input.paperTextChars >= 8e3 && input.text.length < input.paperTextChars * 0.5) {
      reasons.push(`extracted ${input.text.length.toLocaleString("en-US")} characters against ${input.paperTextChars.toLocaleString("en-US")} on the paper-text copy`);
    }
    const refuse = reasons.length > 0;
    return {
      ...stats,
      refuse,
      abstractOnly: Boolean(input.abstractLanding),
      message: refuse ? `${INCOMPLETE_TEXT_MESSAGE} (${reasons.join("; ")}).` : ""
    };
  }
  function assessPaperBody(text, pages, kind = "body") {
    const stats = bodyStats(text, pages);
    if (kind === "abstract") {
      return { ...stats, refuse: true, abstractOnly: true, message: `${INCOMPLETE_TEXT_MESSAGE} (the text is an abstract, not the paper).` };
    }
    if (!pages) return { ...stats, refuse: false, abstractOnly: false, message: "" };
    return assessCoverage({
      text,
      sourcePages: pages.total,
      pagesRead: pages.total,
      pagesWithText: pages.withText,
      lastPageReached: pages.total > 0 && pages.withText >= pages.total
    });
  }
  function abstractOnlyLine(chars) {
    return `${ABSTRACT_ONLY_LABEL} (${chars.toLocaleString("en-US")} chars)`;
  }
  function deliveryLine(sent, extracted, acked, parts) {
    return `sent ${sent.toLocaleString("en-US")} of ${extracted.toLocaleString("en-US")} chars, ${acked}/${parts} parts`;
  }
  function verifiedPaperChars(chunk, paper) {
    if (!paper || !chunk) return 0;
    if (chunk.includes(paper)) return paper.length;
    let low = 0;
    let high = paper.length;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (chunk.includes(paper.slice(0, mid))) low = mid;
      else high = mid - 1;
    }
    if (low > 0) return low;
    const body = chunk.split("\n\n").pop() ?? "";
    if (body && paper.includes(body)) return body.length;
    return 0;
  }
  function deliveryComplete(sent, extracted, acked, parts) {
    return extracted > 0 && sent >= extracted && parts > 0 && acked >= parts;
  }
  function serverShorterWarning(serverChars, localChars) {
    if (localChars <= 0 || serverChars <= 0) return "";
    if (serverChars >= localChars * SERVER_SHORT_RATIO) return "";
    return `The paper-text copy is shorter than the PDF opened here (${serverChars.toLocaleString("en-US")} vs ${localChars.toLocaleString("en-US")} characters).`;
  }

  // src/services/webChat/paperText.ts
  var FULL_TEXT_UNAVAILABLE = "Full text unavailable";
  var PAPER_TEXT_ORIGIN = "https://morgansmart-alt.github.io/open-ai-peer-review";
  var PAPER_TEXT_FUNCTION = "https://lotswxboafsenmszijpf.supabase.co/functions/v1/paper-text";
  function paperTextUrl(recordId, origin = PAPER_TEXT_ORIGIN) {
    return `${origin.replace(/\/$/, "")}/paper-text/${encodeURIComponent(recordId)}.txt`;
  }
  function paperTextFunctionUrl(recordId, endpoint = PAPER_TEXT_FUNCTION) {
    return `${endpoint.replace(/\/$/, "")}?id=${encodeURIComponent(recordId)}`;
  }
  function paperTextCandidates(recordId) {
    return [paperTextUrl(recordId), paperTextFunctionUrl(recordId)];
  }
  function recordIdFromPaperTextUrl(url) {
    try {
      const parsed2 = new URL(url);
      const file = parsed2.pathname.match(/\/paper-text\/(\d+)\.txt$/);
      if (file?.[1]) return file[1];
      const query = parsed2.searchParams.get("id");
      if (query && /^\d+$/.test(query)) return query;
      const route = parsed2.pathname.match(/\/paper\/(\d+)\/text\/?$/);
      return route?.[1] ?? null;
    } catch {
      return null;
    }
  }
  function paperPageRank(page) {
    const pdf = pdfBodyChars(page.body);
    const closed = pageSaysFilesClosed(page.body) || pageSaysFullTextUnavailable(page.body) && pdf === 0;
    const service = page.url.includes("/functions/v1/paper-text") ? 1 : 0;
    if (pdf > 0 && !pageSaysFilesClosed(page.body)) return 300 + service;
    if (pdf > 0) return 200 + service;
    if (!closed && /^##\s+\S+/m.test(page.body)) return 100 + service;
    return service;
  }
  async function choosePaperTextPage(recordId, load2) {
    const found = [];
    for (const url of paperTextCandidates(recordId)) {
      try {
        const loaded = await load2(url);
        if (textPageHasPaper(loaded.status, loaded.body)) found.push({ url, body: loaded.body, total: loaded.total ?? loaded.body.length });
      } catch {
      }
    }
    found.sort((left, right) => paperPageRank(right) - paperPageRank(left));
    const best = found[0];
    if (!best) return null;
    const unavailable = isAbstractOnlyPage(best.body) || fullTextPanelLine(best.body) === "Full text unavailable";
    return { url: best.url, body: best.body, total: best.total, unavailable };
  }
  var FULL_TEXT_PANEL_NOTE = "Full text unavailable";
  var FILES_CLOSED = /the files on this record are not public/i;
  function pageSaysFullTextUnavailable(body) {
    return new RegExp(`(?:^|\\n)${FULL_TEXT_UNAVAILABLE}\\.`, "m").test(body);
  }
  function pageSaysFilesClosed(body) {
    return FILES_CLOSED.test(body);
  }
  function pdfBodyChars(page) {
    let count = 0;
    for (const chunk of page.split(/\n(?=## )/)) {
      const heading = chunk.trimStart().match(/^##\s+(.+)$/m)?.[1]?.trim() ?? "";
      if (!/\.pdf\b/i.test(heading)) continue;
      count += chunk.replace(/^##\s+.+\n?/, "").trim().length;
    }
    return count;
  }
  function fileSections(body, pdfOnly) {
    const chunks = [];
    for (const chunk of body.split(/\n(?=## )/)) {
      const heading = chunk.trimStart().match(/^##\s+(.+)$/m)?.[1]?.trim() ?? "";
      if (!heading) continue;
      if (pdfOnly && !/\.pdf\b/i.test(heading)) continue;
      chunks.push(chunk.replace(/^##\s+.+\n?/, "").trim());
    }
    return chunks.filter(Boolean);
  }
  function isAbstractOnlyPage(body) {
    if (fileSections(body, false).length > 0 && !pageSaysFilesClosed(body)) return false;
    return pageSaysFilesClosed(body) || pageSaysFullTextUnavailable(body);
  }
  function fullTextPanelLine(body) {
    const pdf = pdfBodyChars(body);
    if (pdf > 0 && !pageSaysFilesClosed(body)) {
      const assessed = assessPaperBody(fileSections(body, true).join("\n\n"));
      if (assessed.refuse) return assessed.message;
      return `Full text included (${pdf.toLocaleString("en-US")} chars from PDF)`;
    }
    const files = fileSections(body, false).join("\n\n");
    if (files && !pageSaysFilesClosed(body)) {
      const assessed = assessPaperBody(files);
      if (assessed.refuse) return assessed.message;
      return `Full text included (${files.length.toLocaleString("en-US")} chars)`;
    }
    if (isAbstractOnlyPage(body) || body.trim().length >= 80) return abstractOnlyLine(body.trim().length);
    return "Full text unavailable";
  }
  function withFullTextUnavailable(prompt) {
    return `${FULL_TEXT_PANEL_NOTE}. The public page is record metadata, so this review must not treat it as the paper.

${prompt}`;
  }
  function paperForReviewer(body) {
    if (pdfBodyChars(body) === 0) return body.trim();
    return body.split("\n").filter((line) => !FILES_CLOSED.test(line) && !new RegExp(`^${FULL_TEXT_UNAVAILABLE}\\.`).test(line.trim())).join("\n").trim();
  }
  var READ_THE_PAGE = "The paper is on the public text page named above. Read that page. Do not ask for an attachment.";
  var SCORE_THE_COPY = "The paper text is copied above. Score that text. Do not open the Zenodo record page for the paper. Do not ask for an attachment.";
  function linkReadingPrompt(url, instructions, paper = "", note2 = "") {
    const copied = paper.trim();
    const rubric = copied || note2 ? instructions.replaceAll(READ_THE_PAGE, SCORE_THE_COPY) : instructions;
    const caution = note2.trim();
    if (!copied) {
      return [
        note2 ? "The paper text was sent in the messages above. Score only that text." : "Open this public text page and read the full paper. No sign-in is required.",
        note2 ? "" : url,
        caution,
        "Use only the paper text you were given. Do not invent data. Do not ask for an attachment.",
        CAREFUL_REVIEW_ENDING,
        "Score that paper with the instructions below.",
        "",
        rubric
      ].filter((line) => line !== void 0).join("\n");
    }
    return [
      "The paper text is copied below from the public text page. Score only that text.",
      "The Zenodo record link is the citation. It is not the paper. Do not ask for an attachment.",
      caution,
      `Public text: ${url}`,
      "",
      copied,
      "",
      "Use only the paper text above. Do not invent data.",
      CAREFUL_REVIEW_ENDING,
      "Score that paper with the instructions below.",
      "",
      rubric
    ].filter(Boolean).join("\n");
  }
  var ACCESS_FAILURE = /could not (?:access|open|read|fetch|browse|reach)|couldn't (?:access|open|read|fetch|browse)|cannot (?:access|open|read|browse)|can't (?:access|open|read)|unable to (?:access|open|read|fetch|reach)|no access to (?:the |that )?(?:url|page|link)|page not found|sign in to (?:view|read|continue)|login required|failed to (?:load|fetch|open)|403 forbidden|404\b/i;
  function couldNotReadPaper(reply) {
    if (/"overallScore"\s*:\s*-?\d+/.test(reply)) return false;
    return ACCESS_FAILURE.test(reply);
  }
  var TEXT_PAGE_NOTE = "text page unreachable, model used other sources";
  var PAPER_PAGE_MARKER = /Zenodo record:|Version DOI:|Open Research Europe|10\.12688\/openreseurope|open-research-europe\.ec\.europa\.eu/i;
  function textPageHasPaper(status, body) {
    if (status !== 200) return false;
    if (/<div id=["']root["']>\s*<\/div>/.test(body) && !PAPER_PAGE_MARKER.test(body)) return false;
    const text = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!PAPER_PAGE_MARKER.test(text)) return false;
    return text.length >= 80;
  }
  function missingContextText(reply) {
    const match = reply.match(/"missingContext"\s*:\s*"((?:\\.|[^"\\])*)"/i);
    if (!match?.[1]) return "";
    return match[1].replace(/\\"/g, '"').replace(/\\n/g, " ");
  }
  function textPageUntrusted(reply) {
    const context = missingContextText(reply);
    const failed = /404|could not open|couldn't open|cannot open|can't open|unable to (?:open|access|reach)|page not found|not reachable|failed to (?:open|load|fetch)|returned 404/i;
    const aboutPage = /paper\/[^/\s"']+\/text|open-ai-peer-review|text page|github\.io|paper-text|functions\/v1\/paper-text/i;
    if (context && failed.test(context) && (aboutPage.test(context) || /url|link|page/i.test(context))) return true;
    return aboutPage.test(reply) && failed.test(reply);
  }

  // src/services/webChat/deliver.ts
  function splitText(text, size, floor = 500) {
    const clean = text.replace(/\r\n/g, "\n");
    if (!clean.trim()) return [];
    const limit = Math.max(floor, size);
    if (clean.length <= limit) return [clean];
    const parts = [];
    let cursor = 0;
    while (cursor < clean.length) {
      let end = Math.min(clean.length, cursor + limit);
      if (end < clean.length) {
        const paragraph = clean.lastIndexOf("\n\n", end);
        const sentence = clean.lastIndexOf(". ", end);
        const splitAt = paragraph > cursor + limit * 0.5 ? paragraph : sentence > cursor + limit * 0.5 ? sentence + 1 : end;
        end = Math.max(cursor + 1, splitAt);
      }
      const piece = clean.slice(cursor, end).trim();
      if (piece) parts.push(piece);
      cursor = end;
    }
    return parts;
  }
  function paperBody(files) {
    return files.map((file) => `## ${file.filename}
${file.text}`).join("\n\n");
  }
  function numberSteps(steps) {
    const total = steps.length;
    return steps.map((step, index) => ({ ...step, index: index + 1, total }));
  }
  function paperPart(index, total, chunk) {
    return [
      `AIR PAPER PART ${index} of ${total}.`,
      "Read this part and remember it.",
      `Reply with exactly: RECEIVED ${index}`,
      "Do not review yet.",
      "",
      chunk
    ].join("\n");
  }
  var PAPER_HEADER = 220;
  function sourceBanner(instructions) {
    return instructions.split("\n").map((line) => line.trim()).filter((line) => /^(Source record\b|This version:|DOI:|Concept record\b|Concept DOI:)/.test(line)).join("\n");
  }
  function withBanner(banner, text) {
    if (!banner.trim()) return text;
    if (text.includes("This version:") || text.includes("DOI: https://doi.org/")) return text;
    return `${banner}

${text}`;
  }
  function stamp(banner, text, limit) {
    const next = withBanner(banner, text);
    return next.length <= limit ? next : text;
  }
  function stampSteps(steps, banner, limit) {
    return steps.map((step) => ({ ...step, text: stamp(banner, step.text, limit) }));
  }
  function instructionSteps(text, pasteLimit, banner) {
    const room = Math.max(500, pasteLimit - (banner.length > 0 ? banner.length + 2 : 0));
    if (text.length <= pasteLimit) {
      return [{ kind: "paste", text, files: [], index: 1, total: 1, final: true }];
    }
    const parts = splitText(text, Math.max(500, room - PAPER_HEADER));
    return parts.map((part, index) => {
      const final = index === parts.length - 1;
      return {
        kind: "paste",
        text: final ? part : [`AIR INSTRUCTIONS PART ${index + 1} of ${parts.length}.`, "Remember this.", `Reply with exactly: RECEIVED INSTRUCTIONS ${index + 1}`, "Do not review yet.", "", part].join("\n"),
        files: [],
        index: index + 1,
        total: parts.length,
        final
      };
    });
  }
  function filePieces(files, fileCharLimit) {
    const pieces = [];
    for (const file of files) {
      if (file.text.length <= fileCharLimit) {
        pieces.push(file);
        continue;
      }
      const parts = splitText(file.text, fileCharLimit);
      parts.forEach((part, index) => {
        const base = file.filename.replace(/[^\w.\- ]+/g, "_").slice(0, 60) || "paper";
        pieces.push({ filename: `${base}.part${index + 1}.txt`, text: part });
      });
    }
    return pieces;
  }
  function fileBatches(files, fileCharLimit, maxFiles) {
    const pieces = filePieces(files, fileCharLimit);
    const batches = [];
    let current = [];
    let size = 0;
    for (const piece of pieces) {
      const overflow = current.length > 0 && (current.length >= maxFiles || size + piece.text.length > fileCharLimit);
      if (overflow) {
        batches.push(current);
        current = [];
        size = 0;
      }
      current.push(piece);
      size += piece.text.length;
    }
    if (current.length) batches.push(current);
    return batches;
  }
  function uploadNote(index, total) {
    return [`AIR PAPER FILES ${index} of ${total} are attached.`, "Read the attached files and remember them.", `Reply with exactly: RECEIVED FILES ${index}`, "Do not review yet."].join("\n");
  }
  function planDelivery(packet, provider) {
    const files = packet.files.filter((file) => file.text.trim());
    const finalText = [packet.system, packet.instructions].filter(Boolean).join("\n\n");
    const closing = files.length ? `${finalText}

The paper is in the attached files or in the earlier messages labelled AIR PAPER. Use only that paper text. Do not invent data. Do not ask for an attachment.
${CAREFUL_REVIEW_ENDING}` : finalText;
    const banner = sourceBanner(packet.instructions);
    const paper = paperBody(files);
    const combined = [paper, closing].filter(Boolean).join("\n\n");
    const canUpload = provider.fileUpload && provider.fileCharLimit > 0 && provider.maxFiles > 0 && files.length > 0;
    if (packet.textUrl) {
      return {
        steps: [
          {
            kind: "paste",
            text: linkReadingPrompt(packet.textUrl, packet.instructions),
            files: [],
            index: 1,
            total: 1,
            final: true,
            link: true
          }
        ],
        warning: null
      };
    }
    if (provider.id === "grok-x" && combined.length > 0 && combined.length <= provider.pasteLimit) {
      return {
        steps: [{ kind: "paste", text: combined, files: [], index: 1, total: 1, final: true }],
        warning: warn(provider, 1, files)
      };
    }
    if (canUpload) {
      const batches = fileBatches(files, provider.fileCharLimit, provider.maxFiles);
      const instructionsFit = closing.length <= provider.pasteLimit;
      const steps2 = [];
      batches.forEach((batch, index) => {
        const lastBatch = index === batches.length - 1;
        if (lastBatch && instructionsFit) {
          steps2.push({ kind: "upload", text: closing, files: batch, index: 1, total: 1, final: true });
          return;
        }
        steps2.push({
          kind: "upload",
          text: uploadNote(index + 1, batches.length),
          files: batch,
          index: 1,
          total: 1,
          final: false
        });
      });
      if (!instructionsFit || steps2.every((step) => !step.final)) {
        steps2.push(...instructionSteps(closing, provider.pasteLimit, banner).map((step) => ({ ...step, final: step.final })));
      }
      const numbered = stampSteps(
        numberSteps(steps2).map((step, index, all) => ({ ...step, final: index === all.length - 1 })),
        banner,
        provider.pasteLimit
      );
      return { steps: numbered, warning: warn(provider, numbered.length, files) };
    }
    const bannerRoom = banner.length > 0 ? banner.length + 2 : 0;
    const chunkSize = Math.max(500, provider.pasteLimit - PAPER_HEADER - bannerRoom);
    const chunks = paper ? splitText(paper, chunkSize) : [];
    const paperSteps = chunks.map((chunk, index) => ({
      kind: "paste",
      text: paperPart(index + 1, chunks.length, chunk),
      files: [],
      index: 1,
      total: 1,
      final: false
    }));
    const steps = stampSteps(
      numberSteps([...paperSteps, ...instructionSteps(closing, provider.pasteLimit, banner)]).map((step, index, all) => ({
        ...step,
        final: index === all.length - 1
      })),
      banner,
      provider.pasteLimit
    );
    return { steps, warning: warn(provider, steps.length, files) };
  }
  function warn(provider, turns, files) {
    const notes = [];
    if (!provider.fileUpload && files.some((file) => file.text.length > provider.pasteLimit)) {
      notes.push(`${provider.label} is pasted in parts on this adapter.`);
    }
    if (turns > provider.comfortableTurns) {
      notes.push(`${provider.label} will receive ${turns} messages. A thread that long can hit the site's rate limit. The tab stays in front of you.`);
    }
    return notes.join(" ") || null;
  }

  // src/services/hash.ts
  function fnv(text) {
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }
  async function sha256Hex(text) {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) return `fnv:${fnv(text)}`;
    const digest = await subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  // src/services/webChat/pdfPaper.ts
  var PDF_BYTE_CAP = 25 * 1024 * 1024;

  // src/services/webChat/publication.ts
  var FETCHED_TEXT_MISMATCH = "Fetched text did not match the paper title; full text not used.";
  var TITLE_STOP = /* @__PURE__ */ new Set(["with", "from", "that", "this", "into", "over", "under", "between", "about", "after", "before", "their", "using", "through"]);
  function foldMatch(value) {
    return value.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
  }
  function matchWords(value) {
    return [...new Set(foldMatch(value).split(/[^a-z0-9]+/).filter((word) => word.length >= 4 && !TITLE_STOP.has(word)))];
  }
  function textMatchesPaper(text, title, surname = "") {
    const titleWords = matchWords(title);
    const hay = new Set(matchWords(text));
    const folded = foldMatch(text);
    const nameParts = foldMatch(surname).split(/[^a-z]+/).filter((part) => part.length >= 4);
    const authorHit = nameParts.length === 0 || nameParts.some((part) => hay.has(part) || folded.includes(part));
    if (titleWords.length === 0) return authorHit;
    const overlap = titleWords.filter((word) => hay.has(word)).length / titleWords.length;
    if (!authorHit) return false;
    return titleWords.length === 1 ? overlap === 1 : overlap >= 0.4;
  }
  function shouldUseFetchedText(text, title, surname = "") {
    if (text.trim().length < 1500) return true;
    return textMatchesPaper(text, title, surname);
  }

  // src/services/webChat/paperFit.ts
  var GROK_X_MESSAGE_CHARS = 8e4;
  var PART_REPLY_TIMEOUT_MS = 45e3;
  function messagePartSize(oneMessage) {
    return Math.max(4e3, oneMessage - 800);
  }
  function paperParts(text, partSize) {
    const size = Math.max(1, partSize);
    if (text.length <= size) return text ? [text] : [];
    const parts = [];
    let cursor = 0;
    while (cursor < text.length) {
      const end = Math.min(text.length, cursor + size);
      parts.push(text.slice(cursor, end));
      cursor = end;
    }
    return parts;
  }
  function partAckToken(index, total, nonce) {
    return `ACK AIR PART ${index}/${total} ${nonce}`;
  }
  function paperPartMessage(index, total, text, nonce = "air") {
    const token = partAckToken(index, total, nonce);
    return [`AIR PAPER PART ${index} of ${total}.`, `Reply exactly: ${token}`, "You may add words around that line. Do not review yet.", "", text].join("\n");
  }
  function ackTokenInPrompt(prompt) {
    return prompt.match(/ACK AIR PART \d+\/\d+ [a-z0-9]+/i)?.[0] ?? "";
  }
  function replyHasAckToken(text, token) {
    if (!text || !token) return false;
    return text.replace(/\s+/g, " ").toUpperCase().includes(token.toUpperCase());
  }
  function partIndexFromPrompt(prompt) {
    const match = prompt.match(/ACK AIR PART (\d+)\/(\d+)/i) || prompt.match(/AIR PAPER PART (\d+) of (\d+)/i);
    if (!match?.[1] || !match[2]) return null;
    const index = Number(match[1]);
    const total = Number(match[2]);
    if (!index || !total) return null;
    return { index, total };
  }
  function replyAcksPart(text, index, total, token) {
    if (replyHasAckToken(text, token)) return true;
    const compact = text.replace(/\s+/g, " ").trim();
    if (!compact || !index) return false;
    const received = compact.match(/\bRECEIVED(?:\s+(?:FILES|INSTRUCTIONS))?\s+(\d+)\b/i);
    if (received && Number(received[1]) === index) return true;
    const named = compact.match(/\bACK(?:\s+AIR)?(?:\s+PART)?\s+(\d+)(?:\s*\/\s*(\d+))?\b/i);
    if (named && Number(named[1]) === index && (!named[2] || Number(named[2]) === total)) return true;
    const fraction = compact.match(/\b(\d+)\s*\/\s*(\d+)\s+ACK\b/i);
    if (fraction && Number(fraction[1]) === index && Number(fraction[2]) === total) return true;
    return false;
  }
  function paperDeliveryPlan(options) {
    const paper = options.paper;
    const extracted = paper.length;
    const nonce = options.nonce || "air";
    const partSize = messagePartSize(options.oneMessage);
    const parts = paper.length <= partSize ? paper ? [paper] : [] : paperParts(paper, partSize);
    const sent = parts.reduce((sum, part) => sum + part.length, 0);
    const combined = paper.length + options.instructions.length + 1500;
    const onePiece = parts.length <= 1 && combined <= options.oneMessage;
    const acked = onePiece && sent >= extracted && extracted > 0 ? 1 : 0;
    const notice = deliveryLine(onePiece ? sent : 0, extracted, acked, parts.length);
    if (onePiece) {
      return {
        texts: [options.prompt(options.url, options.instructions, parts[0] ?? "", "")],
        notice,
        sent,
        parts: parts.length,
        extracted,
        partChars: parts.map((part) => part.length)
      };
    }
    return {
      texts: [
        ...parts.map((part, index) => paperPartMessage(index + 1, parts.length, part, nonce)),
        options.prompt(options.url, options.instructions, "", "The paper text was sent in the messages above.")
      ],
      notice,
      sent,
      parts: parts.length,
      extracted,
      partChars: parts.map((part) => part.length)
    };
  }

  // src/services/webChat/dom.ts
  function queryDeep(root, selector) {
    const direct = root.querySelector(selector);
    if (direct) return direct;
    for (const el of root.querySelectorAll("*")) {
      if (el.shadowRoot) {
        const found = queryDeep(el.shadowRoot, selector);
        if (found) return found;
      }
    }
    return null;
  }
  function queryAllDeep(root, selector) {
    const found = [...root.querySelectorAll(selector)];
    for (const el of root.querySelectorAll("*")) {
      if (el.shadowRoot) found.push(...queryAllDeep(el.shadowRoot, selector));
    }
    return found;
  }
  function queryFirst(root, selectors) {
    for (const selector of selectors) {
      if (!selector) continue;
      try {
        const found = queryDeep(root, selector);
        if (found) return found;
      } catch {
      }
    }
    return null;
  }
  var COMPOSER_HINTS = ["message grok", "ask", "what do you want to know", "message"];
  var SEND_WORDS = ["send", "submit", "grok", "ask"];
  function domString(value) {
    if (typeof value === "string") return value;
    if (value && typeof value === "object" && "baseVal" in value && typeof value.baseVal === "string") {
      return value.baseVal;
    }
    return "";
  }
  function elementId(node) {
    try {
      const attr = node.getAttribute("id");
      if (typeof attr === "string" && attr) return attr;
      return domString(node.id);
    } catch {
      return "";
    }
  }
  function ignoredElement(node) {
    const id = elementId(node).toLowerCase();
    const className = classNameOf(node).toLowerCase();
    const tag = node.tagName.toLowerCase();
    const label = `${node.getAttribute("aria-label") ?? ""} ${node.getAttribute("title") ?? ""}`.toLowerCase();
    const blob = `${id} ${className} ${tag} ${(node.getAttribute("data-extension") || "").toLowerCase()} ${label}`;
    return id === "air-web-chat-banner" || node.hasAttribute("data-air-ignore") || blob.includes("stl-forge") || blob.includes("stlforge") || blob.includes("stl_forge") || blob.includes("stl forge") || tag.includes("forge");
  }
  function isIgnoredRegion(el) {
    let node = el;
    const seen = /* @__PURE__ */ new Set();
    while (node && !seen.has(node)) {
      seen.add(node);
      if (node instanceof Element && ignoredElement(node)) return true;
      const parent = node.parentNode;
      if (parent instanceof ShadowRoot) {
        node = parent.host;
        continue;
      }
      node = parent;
    }
    return false;
  }
  function isHiddenControl(el) {
    if (el.hasAttribute("hidden")) return true;
    if (el.getAttribute("aria-hidden") === "true") return true;
    if (el.getAttribute("aria-disabled") === "true") return true;
    const style = el.style;
    if (style?.display === "none" || style?.visibility === "hidden") return true;
    if ("disabled" in el && Boolean(el.disabled)) return true;
    return false;
  }
  function classNameOf(el) {
    return domString(el.className);
  }
  function isComposerCandidate(el) {
    if (isIgnoredRegion(el) || isHiddenControl(el)) return false;
    const tag = el.tagName;
    if (tag === "TEXTAREA") return true;
    if (tag === "INPUT") {
      const type = (domString(el.type) || "text").toLowerCase();
      return type === "text" || type === "search";
    }
    if (el.getAttribute("contenteditable") === "true" || el.getAttribute("contenteditable") === "") return true;
    if (el.getAttribute("role") === "textbox") return true;
    return false;
  }
  function hintText(el) {
    return `${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("placeholder") ?? ""}`.toLowerCase();
  }
  function matchesHint(el) {
    const text = hintText(el);
    return COMPOSER_HINTS.some((hint) => text.includes(hint));
  }
  function chatRegion(root) {
    const scope = root instanceof Document ? root.body ?? root : root;
    if (scope instanceof Element || scope instanceof Document) {
      const main = scope.querySelector("main, [role='main']");
      if (main) return main;
    }
    return scope;
  }
  function firstUsable(nodes, accept) {
    return nodes.find((el) => accept(el)) ?? null;
  }
  function findComposer(root, selectors) {
    for (const selector of selectors) {
      let nodes = [];
      try {
        nodes = queryAllDeep(root, selector);
      } catch {
        continue;
      }
      const found = firstUsable(nodes, isComposerCandidate);
      if (found) return found;
    }
    const region = chatRegion(root);
    let pool = [];
    try {
      pool = queryAllDeep(region, "textarea, input, [contenteditable='true'], [contenteditable=''], [role='textbox']");
    } catch {
      pool = [];
    }
    const usable = pool.filter(isComposerCandidate);
    return usable.find(matchesHint) ?? usable.find((el) => el.tagName === "TEXTAREA") ?? usable.find((el) => el.getAttribute("contenteditable") === "true" || el.getAttribute("contenteditable") === "") ?? usable.find((el) => el.getAttribute("role") === "textbox") ?? null;
  }
  function buttonLabel(el) {
    return `${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("title") ?? ""} ${(el.textContent ?? "").replace(/\s+/g, " ")}`.toLowerCase();
  }
  function isSendControl(el) {
    if (isIgnoredRegion(el) || isHiddenControl(el)) return false;
    const tag = el.tagName;
    if (tag !== "BUTTON" && el.getAttribute("role") !== "button" && el.type !== "submit") return false;
    const label = buttonLabel(el);
    if (/add files|voice mode|select a model|model auto/.test(label)) return false;
    return true;
  }
  function nearest(origin, options) {
    if (options.length === 0) return null;
    const doc = origin.ownerDocument;
    if (!doc) return options[0] ?? null;
    const order = [...doc.querySelectorAll("body *")];
    const index = new Map(order.map((el, position) => [el, position]));
    const originIndex = index.get(origin) ?? 0;
    let best = options[0] ?? null;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (const option of options) {
      const distance = Math.abs((index.get(option) ?? 0) - originIndex);
      if (distance < bestDistance) {
        best = option;
        bestDistance = distance;
      }
    }
    return best;
  }
  function uniqueElements(nodes) {
    return [...new Set(nodes)];
  }
  function findSubmit(root, selectors, composer) {
    const matches = [];
    for (const selector of selectors) {
      try {
        matches.push(...queryAllDeep(root, selector).filter(isSendControl));
      } catch {
      }
    }
    const listed = uniqueElements(matches);
    if (listed.length) return composer ? nearest(composer, listed) : listed[listed.length - 1] ?? null;
    const region = chatRegion(root);
    let buttons = [];
    try {
      buttons = queryAllDeep(region, "button, [role='button'], input[type='submit']").filter(isSendControl);
    } catch {
      buttons = [];
    }
    const hinted = [];
    for (const word of SEND_WORDS) hinted.push(...buttons.filter((button) => buttonLabel(button).includes(word)));
    const hintedUnique = uniqueElements(hinted);
    if (hintedUnique.length) return composer ? nearest(composer, hintedUnique) : hintedUnique[hintedUnique.length - 1] ?? null;
    const submits = buttons.filter((button) => button.getAttribute("type") === "submit" || button.type === "submit");
    if (composer) return nearest(composer, submits);
    return submits[submits.length - 1] ?? null;
  }
  function describeButtons(root, limit = 6) {
    let nodes = [];
    try {
      nodes = queryAllDeep(root, "button, [role='button'], input[type='submit']");
    } catch {
      nodes = [];
    }
    if (nodes.length === 0) return "Buttons: none.";
    const text = nodes.filter((el) => !isIgnoredRegion(el)).slice(0, limit).map((el) => {
      const tag = el.tagName.toLowerCase();
      const type = el.getAttribute("type") ?? "";
      const label = el.getAttribute("aria-label") ?? "";
      const state = isHiddenControl(el) ? "disabled" : "enabled";
      return [tag, type && `type=${type}`, label && `aria-label=${label}`, state].filter(Boolean).join(" ");
    }).join("; ");
    return `Buttons: ${text}.`;
  }
  function describeCandidates(root, limit = 6) {
    let nodes = [];
    try {
      nodes = queryAllDeep(root, "textarea, input, [contenteditable='true'], [contenteditable=''], [role='textbox']");
    } catch {
      nodes = [];
    }
    const candidates = nodes.filter((el) => {
      if (el.tagName === "INPUT") {
        const type = domString(el.type).toLowerCase();
        if (type === "file" || type === "hidden" || type === "password" || type === "checkbox" || type === "radio") return false;
      }
      return el.tagName === "TEXTAREA" || el.tagName === "INPUT" || el.getAttribute("contenteditable") != null || el.getAttribute("role") === "textbox";
    });
    if (candidates.length === 0) return "none";
    return candidates.slice(0, limit).map((el) => {
      const tag = el.tagName.toLowerCase();
      const role = el.getAttribute("role") ?? "";
      const label = el.getAttribute("aria-label") ?? "";
      const placeholder = el.getAttribute("placeholder") ?? "";
      return [tag, role && `role=${role}`, label && `aria-label=${label}`, placeholder && `placeholder=${placeholder}`].filter(Boolean).join(" ");
    }).join("; ");
  }
  function isScrolledCodeBlock(el) {
    if (el.tagName === "PRE") return true;
    const cls = el.getAttribute("class") ?? "";
    if (el.tagName === "CODE" && /language-|hljs|code-block/.test(cls)) return true;
    if (/code-block|hljs|language-/.test(cls)) return true;
    if (!/overflow-x|overflow-auto/.test(cls)) return false;
    const source = el.textContent ?? "";
    return Boolean(el.querySelector("pre, code")) || /^\s*[{[]/.test(source);
  }
  function fullCodeText(el) {
    return (el.textContent ?? "").replace(/\u00a0/g, " ").trim();
  }
  function elementText(el) {
    if (isScrolledCodeBlock(el)) return fullCodeText(el);
    try {
      if (el.querySelector("pre, code, [class*='overflow-x'], [class*='code-block']")) return textWithoutChips(el);
    } catch {
    }
    const element = el;
    const text = typeof element.innerText === "string" && element.innerText.trim() ? element.innerText : el.textContent ?? "";
    return text.trim();
  }
  function looksLikeAssistant(el) {
    const blob = `${el.getAttribute("data-testid") ?? ""} ${el.getAttribute("data-message-author") ?? ""} ${el.getAttribute("data-message-author-role") ?? ""} ${classNameOf(el)}`.toLowerCase();
    return /assistant|grok-message|model-response|response-message/.test(blob);
  }
  function assistantText(root, selectors, composer) {
    const seen = /* @__PURE__ */ new Set();
    const consider = (nodes) => {
      const usable = nodes.filter((el) => {
        if (seen.has(el) || isIgnoredRegion(el)) return false;
        seen.add(el);
        if (!composer) return true;
        if (el === composer || composer.contains(el) || el.contains(composer)) return false;
        return true;
      });
      const last = usable[usable.length - 1];
      return last ? elementText(last) : "";
    };
    for (const selector of selectors) {
      let nodes = [];
      try {
        nodes = queryAllDeep(root, selector);
      } catch {
        continue;
      }
      const text2 = consider(nodes);
      if (text2) return text2;
    }
    let pool = [];
    try {
      pool = queryAllDeep(root, "[data-testid], [data-message-author], [data-message-author-role], [class*='assistant'], [class*='response']");
    } catch {
      pool = [];
    }
    const text = consider(pool.filter(looksLikeAssistant));
    return text;
  }
  var GROK_REPLY_SELECTORS = [
    '[data-testid="grokResponse"]',
    '[data-testid="grok-response"]',
    '[data-testid="GrokResponse"]',
    '[data-testid="grok-message"]',
    '[data-testid*="grokMessage"]',
    'article[data-testid*="grok"]'
  ];
  function assistantNodes(root, selectors, composer) {
    const seen = /* @__PURE__ */ new Set();
    const collect = (nodes) => {
      const usable = nodes.filter((el) => {
        if (seen.has(el) || isIgnoredRegion(el)) return false;
        seen.add(el);
        if (!composer) return true;
        if (el === composer || composer.contains(el) || el.contains(composer)) return false;
        return true;
      });
      return usable.filter((el) => !usable.some((other) => other !== el && other.contains(el)));
    };
    const selectorsToTry = [...selectors, ...GROK_REPLY_SELECTORS.filter((selector) => !selectors.includes(selector))];
    for (const selector of selectorsToTry) {
      let nodes = [];
      try {
        nodes = queryAllDeep(root, selector);
      } catch {
        continue;
      }
      const found = collect(nodes).filter((el) => elementText(el).length > 0);
      if (found.length) return { nodes: found, selector };
    }
    let pool = [];
    try {
      pool = queryAllDeep(chatRegion(root), "[data-testid], [data-message-author], [data-message-author-role], [class*='assistant'], [class*='response']");
    } catch {
      pool = [];
    }
    const fallback = collect(pool.filter(looksLikeAssistant)).filter((el) => elementText(el).length > 0);
    return { nodes: fallback, selector: fallback.length ? "assistant-fallback" : "" };
  }
  function assistantSnapshot(root, selectors, composer) {
    const found = assistantNodes(root, selectors, composer);
    return { texts: found.nodes.map((el) => elementText(el)).filter((text) => text.length > 0), selector: found.selector };
  }
  function assistantMessages(root, selectors, composer) {
    return assistantSnapshot(root, selectors, composer).texts;
  }
  function replyAfter(before, now) {
    if (now.length > before.length) return now[now.length - 1]?.trim() ?? "";
    const previous = before[before.length - 1] ?? "";
    const latest = now[now.length - 1] ?? "";
    if (!latest || latest === previous) return "";
    if (previous && latest.startsWith(previous)) return latest.slice(previous.length).trim();
    return latest.trim();
  }
  function addedText(before, now) {
    const prev = before.replace(/\u00a0/g, " ");
    const next = now.replace(/\u00a0/g, " ");
    if (!next.trim() || next.trim() === prev.trim()) return "";
    if (next.startsWith(prev)) return next.slice(prev.length).trim();
    const normPrev = normaliseComposerText(prev);
    const normNext = normaliseComposerText(next);
    if (normPrev && normNext.startsWith(normPrev) && normNext.length > normPrev.length + 10) return normNext.slice(normPrev.length).trim();
    return "";
  }
  function messageBlocks(root, composer) {
    const region = chatRegion(root);
    let nodes = [];
    try {
      nodes = queryAllDeep(region, "article, [role='article'], div, p, li");
    } catch {
      nodes = [];
    }
    const usable = nodes.filter((el) => {
      if (isIgnoredRegion(el)) return false;
      if (composer && (el === composer || composer.contains(el) || el.contains(composer))) return false;
      return elementText(el).length >= 20;
    });
    return usable.map((el) => elementText(el));
  }
  function hasSentence(text) {
    return /[.!?](?:\s|$)/.test(text);
  }
  function isPromptEcho(text, prompt) {
    const block = normaliseComposerText(text);
    const sent = normaliseComposerText(prompt);
    if (!sent || !block) return false;
    if (block === sent) return true;
    if (sent.startsWith(block) && block.length >= 40) return true;
    if (sent.endsWith(block) && block.length >= 40) return true;
    const head = sent.slice(0, 100);
    if (head.length >= 40 && block.startsWith(head) && block.length <= sent.length + 80) return true;
    if (sent.length >= 300 && block.includes(sent.slice(0, 300))) return true;
    return false;
  }
  function isUiLabel(text) {
    const trimmed = text.replace(/\s+/g, " ").trim();
    if (trimmed.length >= 80) return false;
    if (reviewJsonBlock(text)) return false;
    if (hasSentence(trimmed)) return false;
    return true;
  }
  function longestLast(blocks) {
    if (blocks.length === 0) return "";
    const longest = Math.max(...blocks.map((block) => block.length));
    const tied = blocks.filter((block) => block.length === longest);
    return tied[tied.length - 1] ?? "";
  }
  function shortestLast(blocks) {
    if (blocks.length === 0) return "";
    const shortest = Math.min(...blocks.map((block) => block.length));
    const tied = blocks.filter((block) => block.length === shortest);
    return tied[tied.length - 1] ?? "";
  }
  function scoreAfterPrompt(block, prompt) {
    const sent = normaliseComposerText(prompt);
    const text = normaliseComposerText(block);
    const head = sent.slice(0, 80);
    const at = head.length >= 40 ? text.lastIndexOf(head) : -1;
    const tail = at >= 0 ? text.slice(at + head.length) : text;
    return reviewJsonBlock(tail);
  }
  function chooseReplyBlock(blocks, beforeRegion, sentPrompt, expect = "text") {
    const fresh = blocks.filter((block) => {
      const trimmed = block.replace(/\s+/g, " ").trim();
      if (!trimmed || isUiLabel(block)) return false;
      const probe = trimmed.slice(0, 80);
      return !(probe.length >= 40 && beforeRegion.includes(probe));
    });
    const clean = fresh.filter((block) => !isPromptEcho(block, sentPrompt));
    if (expect === "json") {
      const withJson = clean.filter((block) => reviewJsonBlock(block));
      if (withJson.length > 0) {
        const block = shortestLast(withJson);
        return reviewJsonBlock(block) || block;
      }
      const extracted = fresh.map((block) => scoreAfterPrompt(block, sentPrompt)).filter((item) => item.length > 0);
      return extracted[extracted.length - 1] ?? "";
    }
    return longestLast(clean.filter((block) => block.trim().length >= 80 || reviewJsonBlock(block) || hasSentence(block)));
  }
  var CHIP_TAGS = /* @__PURE__ */ new Set(["A", "BUTTON", "SVG", "IMG"]);
  function skipChip(el) {
    if (CHIP_TAGS.has(el.tagName)) return true;
    const testid = el.getAttribute("data-testid") ?? "";
    if (/thought|footer|sources|response-actions|trace-slot/i.test(testid)) return true;
    const label = el.getAttribute("aria-label") ?? "";
    if (/^(copy|good response|bad response|share|regenerate|edit message|show more|copy message)$/i.test(label.trim())) return true;
    return false;
  }
  function isRenderedCodeBlock(el) {
    return isScrolledCodeBlock(el);
  }
  function textWithoutChips(root) {
    const chunks = [];
    const walk = (node) => {
      if (node instanceof Element) {
        if (skipChip(node)) return;
        if (node.tagName === "CODE" && node.parentElement?.tagName === "PRE") return;
        if (isRenderedCodeBlock(node)) {
          const code = (node.textContent ?? "").trim();
          if (code) chunks.push(`
\`\`\`json
${code}
\`\`\`
`);
          return;
        }
        for (const child of node.childNodes) walk(child);
        if (/^(P|DIV|LI|H[1-6]|BR|TR|BLOCKQUOTE)$/.test(node.tagName)) chunks.push("\n");
        return;
      }
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent ?? "";
        if (text.trim()) chunks.push(text);
      }
    };
    walk(root);
    return chunks.join("").replace(/\u00a0/g, " ").trim();
  }
  function grokComTurn(doc, composer) {
    const nodes = queryAllDeep(doc, '[data-testid="assistant-message"]').filter((el) => !composer || el !== composer && !el.contains(composer) && !composer.contains(el));
    const last = nodes[nodes.length - 1];
    if (!last) return { text: "", candidate: "" };
    const markdown = last.querySelector(".streamdown-chat-md, .response-content-markdown") ?? last;
    return { text: textWithoutChips(markdown), candidate: '[data-testid="assistant-message"]' };
  }
  function isUserTurn(el) {
    const name = classNameOf(el);
    return name.includes("group/user") || name.includes("items-end");
  }
  function grokXGroups(doc, composer) {
    return queryAllDeep(doc, "div").filter((el) => {
      if (composer && (el === composer || el.contains(composer) || composer.contains(el))) return false;
      const name = classNameOf(el);
      return /(?:^|\s)group(?:\/|\s|$)/.test(name);
    });
  }
  function grokXAssistantGroups(doc, composer) {
    const turns = grokXGroups(doc, composer);
    let lastUser = -1;
    turns.forEach((el, index) => {
      if (isUserTurn(el)) lastUser = index;
    });
    return turns.filter((el, index) => index > lastUser && !isUserTurn(el)).map((el) => textWithoutChips(el).trim()).filter(Boolean);
  }
  function grokXTurn(doc, composer) {
    const reply = grokXAssistantGroups(doc, composer);
    if (!reply.length) return { text: "", candidate: "" };
    return { text: reply.join("\n\n"), candidate: "div.group" };
  }
  function liveTurnText(doc, providerId, composer) {
    if (providerId === "grok") return grokComTurn(doc, composer);
    if (providerId === "grok-x") return grokXTurn(doc, composer);
    return { text: "", candidate: "" };
  }
  function walkReplyText(node, composer, chunks) {
    if (node instanceof Element) {
      if (isIgnoredRegion(node)) return;
      if (composer && (node === composer || composer.contains(node))) return;
      if (node.shadowRoot) walkReplyText(node.shadowRoot, composer, chunks);
    }
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? "";
      if (text.trim()) chunks.push(text);
      return;
    }
    for (const child of node.childNodes) walkReplyText(child, composer, chunks);
  }
  function visibleReplyText(root, composer) {
    const chunks = [];
    const scope = root instanceof Document ? root.body ?? root.documentElement : root;
    walkReplyText(scope, composer, chunks);
    return chunks.join("\n");
  }
  function reviewJsonBlock(text) {
    return lastScoreJson(text)?.text ?? "";
  }
  function reasoningActive(root) {
    const nodes = [
      ...queryAllDeep(root, "button"),
      ...queryAllDeep(root, "[role='status']"),
      ...queryAllDeep(root, "[aria-live]"),
      ...queryAllDeep(root, "[data-testid]")
    ];
    return nodes.some((el) => {
      if (isIgnoredRegion(el) || el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") return false;
      const label = `${el.getAttribute("aria-label") ?? ""} ${(el.textContent ?? "").replace(/\s+/g, " ")}`.trim();
      if (/thought for\s+\d+/i.test(label)) return false;
      return /\bthinking\b/i.test(label) || /\breasoning\b/i.test(label);
    });
  }
  function stopControlActive(root, selectors) {
    const extra = ["button", "[role='button']"];
    const found = [];
    for (const selector of [...selectors, ...extra]) {
      try {
        found.push(...queryAllDeep(root, selector));
      } catch {
      }
    }
    return found.some((el) => {
      if (isIgnoredRegion(el) || !isActiveStop(el)) return false;
      const fromAdapter = selectors.some((selector) => {
        try {
          return el.matches(selector);
        } catch {
          return false;
        }
      });
      if (fromAdapter) return true;
      return /stop/.test(buttonLabel(el));
    });
  }
  function isActiveStop(el) {
    if (el.hasAttribute("hidden")) return false;
    if (el.getAttribute("aria-hidden") === "true") return false;
    if ("disabled" in el && Boolean(el.disabled)) return false;
    return true;
  }
  function textFilename(filename) {
    const base = filename.replace(/[^\w.\- ]+/g, "_").slice(0, 80) || "paper";
    return /\.(txt|md|csv|json)$/i.test(base) ? base : `${base}.txt`;
  }
  function dispatchInput(el, text) {
    try {
      el.dispatchEvent(new InputEvent("input", { bubbles: true, data: text, inputType: "insertText" }));
    } catch {
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }
  function normaliseComposerText(value) {
    return value.replace(/\u00a0/g, " ").replace(/\r\n/g, "\n").replace(/[ \t]+\n/g, "\n").replace(/\n{2,}/g, "\n").replace(/[ \t]{2,}/g, " ").trim();
  }
  function foldComposerText(value) {
    return value.replace(/\u00a0/g, " ").replace(/[\u2018\u2019\u2032]/g, "'").replace(/[\u201C\u201D\u2033]/g, '"').replace(/\u2026/g, "...").replace(/\s+/g, "");
  }
  function composerTextMatches(actual, intended) {
    if (!intended.trim()) return !actual.trim();
    const left = foldComposerText(actual);
    const right = foldComposerText(intended);
    if (!right) return !left;
    if (left === right) return true;
    if (right.length < 40 || left.length < 40) return false;
    const head = right.slice(0, Math.min(200, right.length));
    const tail = right.slice(-Math.min(200, right.length));
    const ratio = Math.min(left.length, right.length) / Math.max(left.length, right.length);
    return left.includes(head) && left.includes(tail) && ratio >= 0.98;
  }
  function messageMatches(actual, intended) {
    return composerTextMatches(actual, intended);
  }
  function setControlValue(control, text) {
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(control), "value")?.set;
    if (typeof setter === "function") setter.call(control, text);
    else control.value = text;
    dispatchInput(control, text);
    control.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function clearEditable(el) {
    if (typeof el.focus === "function") el.focus();
    const doc = el.ownerDocument;
    try {
      const selection = doc.getSelection?.();
      const range = doc.createRange();
      range.selectNodeContents(el);
      selection?.removeAllRanges();
      selection?.addRange(range);
      if (typeof doc.execCommand === "function") doc.execCommand("delete", false);
      else el.textContent = "";
    } catch {
      el.textContent = "";
    }
    if (!composerText(el)) return;
    el.textContent = "";
  }
  function insertEditable(el, text) {
    if (typeof el.focus === "function") el.focus();
    clearEditable(el);
    let accepted = false;
    try {
      const event = new InputEvent("beforeinput", { bubbles: true, cancelable: true, data: text, inputType: "insertText" });
      accepted = !el.dispatchEvent(event);
    } catch {
      accepted = false;
    }
    if (accepted) return "beforeinput";
    const doc = el.ownerDocument;
    if (typeof doc.execCommand === "function") {
      try {
        const selection = doc.getSelection?.();
        const range = doc.createRange();
        range.selectNodeContents(el);
        selection?.removeAllRanges();
        selection?.addRange(range);
        doc.execCommand("insertText", false, text);
      } catch {
      }
      let actual = composerText(el);
      if (text && actual === text + text) {
        el.textContent = text;
        dispatchInput(el, text);
        actual = composerText(el);
      }
      if (messageMatches(actual, text)) return accepted ? "beforeinput" : "insertText";
      return "insertText";
    }
    el.textContent = text;
    dispatchInput(el, text);
    return "text";
  }
  function fillComposer(el, text) {
    const method = el.tagName === "TEXTAREA" || el.tagName === "INPUT" ? "value" : insertEditable(el, text);
    if (method === "value") setControlValue(el, text);
    const actual = composerText(el);
    const ok = messageMatches(actual, text);
    const truncated = !ok && actual.trim().length > 0 && text.startsWith(actual);
    return { ok, actual, truncated, method };
  }
  function clearComposer(el) {
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") {
      setControlValue(el, "");
      return;
    }
    clearEditable(el);
  }
  function insertMissMessage(actual, needed) {
    return `The message box held ${actual.toLocaleString("en-US")} characters against ${needed.toLocaleString("en-US")} needed. The unsent draft was cleared from the compose box.`;
  }
  async function confirmedInsert(read, needed, times = 3) {
    let last = { ok: false, actual: "" };
    for (let attempt = 1; attempt <= times; attempt += 1) {
      last = await read(attempt);
      if (last.ok && last.actual.length > 0) return { ...last, ok: true, attempts: attempt };
    }
    return { ok: false, actual: last.actual, attempts: times, cleared: true, message: insertMissMessage(last.actual.length, needed) };
  }
  async function confirmComposerText(el, text, wait) {
    const placed = fillComposer(el, text);
    const timeoutMs = wait.timeoutMs ?? 2e3;
    const pollMs = wait.pollMs ?? 50;
    const start = Date.now();
    let actual = composerText(el);
    while (Date.now() - start <= timeoutMs) {
      actual = composerText(el);
      if (messageMatches(actual, text)) return { ok: true, chunk: text, method: placed.method, actual };
      await wait.sleep(pollMs);
    }
    actual = composerText(el);
    if (messageMatches(actual, text)) return { ok: true, chunk: text, method: placed.method, actual };
    await wait.sleep(1500);
    actual = composerText(el);
    if (messageMatches(actual, text)) return { ok: true, chunk: text, method: placed.method, actual };
    const prefix = heldPrefix(actual, text);
    if (prefix) return { ok: true, chunk: prefix, method: placed.method, actual };
    return { ok: false, actual, method: placed.method };
  }
  function heldPrefix(actual, intended) {
    const cleaned = actual.replace(/[…\u2026]+$/g, "").replace(/\.{3}$/g, "").trimEnd();
    if (cleaned.length < 80) return null;
    if (intended.startsWith(cleaned)) return cleaned;
    const normActual = normaliseComposerText(cleaned);
    const normIntended = normaliseComposerText(intended);
    if (normActual.length >= 80 && normIntended.startsWith(normActual)) return cleaned;
    return null;
  }
  var clickLock = /* @__PURE__ */ new WeakMap();
  function pressEnterSequence(el) {
    if (clickLock.has(el)) return false;
    clickLock.set(el, 1);
    queueMicrotask(() => {
      setTimeout(() => clickLock.delete(el), 0);
    });
    const init = {
      key: "Enter",
      code: "Enter",
      keyCode: 13,
      which: 13,
      bubbles: true,
      cancelable: true
    };
    el.dispatchEvent(new KeyboardEvent("keydown", init));
    el.dispatchEvent(new KeyboardEvent("keypress", init));
    el.dispatchEvent(new KeyboardEvent("keyup", init));
    return true;
  }
  function pointerClick(el) {
    if (typeof el.focus === "function") el.focus();
    const view = el.ownerDocument?.defaultView ?? void 0;
    const common = { bubbles: true, cancelable: true, view };
    try {
      el.dispatchEvent(new PointerEvent("pointerdown", common));
    } catch {
    }
    el.dispatchEvent(new MouseEvent("mousedown", common));
    try {
      el.dispatchEvent(new PointerEvent("pointerup", common));
    } catch {
    }
    el.dispatchEvent(new MouseEvent("mouseup", common));
    el.dispatchEvent(new MouseEvent("click", common));
  }
  function requestSubmitButton(button) {
    const control = button;
    const form = control.form;
    if (!form || typeof form.requestSubmit !== "function") return false;
    try {
      form.requestSubmit(control);
      return true;
    } catch {
      return false;
    }
  }
  function composerText(el) {
    if ("value" in el && typeof el.value === "string") return el.value;
    return el.textContent ?? "";
  }
  function sendLanded(doc, composer, beforeAssistant, previousComposer) {
    const now = composerText(composer).trim();
    const placeholder = (composer.getAttribute("placeholder") ?? "").toLowerCase();
    if (/ask, create images, or build anything/.test(placeholder) && now.length < 12) return true;
    if (previousComposer.trim().length > 12 && now.length < previousComposer.trim().length * 0.25) return true;
    const reply = assistantText(doc, [], composer);
    if (reply && reply !== beforeAssistant) return true;
    if (ackReply(doc, composer)) return true;
    if (stopControlActive(doc, [])) return true;
    const probe = previousComposer.trim().slice(0, 24);
    if (probe.length > 8 && userTurnHas(doc, composer, probe)) return true;
    return false;
  }
  function userTurnHas(doc, composer, probe) {
    let nodes = [];
    try {
      nodes = queryAllDeep(doc, "div, p, span, article");
    } catch {
      return false;
    }
    return nodes.some((el) => {
      if (el === composer || composer.contains(el) || el.contains(composer) || isIgnoredRegion(el)) return false;
      const text = (el.textContent ?? "").trim();
      return text.length < 8e3 && text.includes(probe);
    });
  }
  var ACK_PATTERN = /\bRECEIVED(?:\s+(?:FILES|INSTRUCTIONS))?\s+\d+\b/i;
  function isPartAck(text) {
    const compact = text.replace(/\s+/g, " ").replace(/\b(?:thinking|reasoning)\b/gi, "").trim();
    if (!compact || compact.length > 48) return false;
    return /^(?:ok|okay)[.!]?$/i.test(compact) || /^\d+\s*\/\s*\d+\s+(?:ok|okay)[.!]?$/i.test(compact);
  }
  function freshPartAck(before, current) {
    if (!current || current === before) return "";
    if (isPartAck(current)) return current.trim();
    const added = current.startsWith(before) ? current.slice(before.length).trim() : "";
    if (added && isPartAck(added)) return added;
    const lines = current.split(/\n/).map((line) => line.trim()).filter(Boolean);
    const last = lines[lines.length - 1] ?? "";
    if (isPartAck(last) && !before.trim().endsWith(last)) return last;
    return "";
  }
  function ackLabel(text) {
    const compact = text.replace(/\s+/g, " ").trim();
    const match = compact.match(ACK_PATTERN);
    if (!match?.[0]) return "";
    if (compact.length > match[0].length + 30) return "";
    return match[0].replace(/\s+/g, " ").toUpperCase();
  }
  function ackReply(root, composer) {
    let nodes = [];
    try {
      nodes = queryAllDeep(root, "div, p, span, article");
    } catch {
      return "";
    }
    const hits = nodes.filter((el) => {
      if (isIgnoredRegion(el) || composer && (el === composer || composer.contains(el) || el.contains(composer))) return false;
      return Boolean(ackLabel(el.textContent ?? ""));
    });
    return ackLabel(hits[hits.length - 1]?.textContent ?? "");
  }
  function describeMessages(root, limit = 4) {
    let nodes = [];
    try {
      nodes = queryAllDeep(root, "div, p, article");
    } catch {
      return "Messages: none.";
    }
    const lines = nodes.filter((el) => !isIgnoredRegion(el)).map((el) => (el.textContent ?? "").trim().replace(/\s+/g, " ")).filter((text) => text.length > 2 && text.length < 180).slice(-limit);
    if (lines.length === 0) return "Messages: none.";
    return `Messages: ${lines.join(" | ")}.`;
  }
  var ATTACHMENT_SELECTORS = [
    '[data-attachment-state="ready"]',
    '[data-attachment-state="complete"]',
    '[data-testid*="attachment"]',
    '[data-testid*="file-thumbnail"]',
    '[aria-label*="Attached"]',
    '[aria-label*="Remove file"]'
  ];
  function attachmentNames(files) {
    const names = /* @__PURE__ */ new Set();
    for (const file of files) {
      const raw = file.filename.trim().toLowerCase();
      const named = textFilename(file.filename).toLowerCase();
      if (raw.length > 2) names.add(raw);
      if (named.length > 2) names.add(named);
      const stem = named.replace(/\.txt$/i, "");
      if (stem.length > 2) names.add(stem);
    }
    return [...names];
  }
  function attachmentState(el) {
    return `${el.getAttribute("data-attachment-state") ?? ""} ${el.getAttribute("data-state") ?? ""}`.toLowerCase();
  }
  function isPendingAttachment(el) {
    return /\b(pending|uploading|processing)\b/.test(attachmentState(el));
  }
  function attachmentReady(root, files, selectors = ATTACHMENT_SELECTORS) {
    const names = attachmentNames(files);
    const seen = /* @__PURE__ */ new Set();
    const list = selectors.length > 0 ? selectors : ATTACHMENT_SELECTORS;
    const consider = (node) => {
      if (seen.has(node) || isIgnoredRegion(node)) return false;
      if (node.tagName === "INPUT" || node.tagName === "TEXTAREA" || node.tagName === "SCRIPT" || node.tagName === "STYLE") return false;
      if (node.getAttribute("contenteditable") === "true" || node.getAttribute("role") === "textbox") return false;
      seen.add(node);
      if (isPendingAttachment(node)) return false;
      const state = attachmentState(node);
      if (/\b(ready|complete|uploaded|attached)\b/.test(state)) return true;
      const label = (node.getAttribute("aria-label") ?? "").toLowerCase();
      const text = (node.textContent ?? "").trim().toLowerCase();
      const short = text.length > 0 && text.length < 180;
      return names.some((name) => label.includes(name) || short && text.includes(name));
    };
    for (const selector of [...list, "[data-attachment-state]", "[class*='file']", "[class*='chip']", "[aria-label*='Remove']"]) {
      let nodes = [];
      try {
        nodes = queryAllDeep(root, selector);
      } catch {
        continue;
      }
      if (nodes.some(consider)) return true;
    }
    let all = [];
    try {
      all = queryAllDeep(root, "div, span, li, button, p");
    } catch {
      all = [];
    }
    return all.some(consider);
  }
  function attachTextFiles(input, files) {
    if (input.tagName !== "INPUT") return false;
    try {
      const transfer = new DataTransfer();
      for (const file of files) {
        transfer.items.add(new File([file.text], textFilename(file.filename), { type: "text/plain" }));
      }
      const target = input;
      target.files = transfer.files;
      target.dispatchEvent(new Event("change", { bubbles: true }));
      return (target.files?.length ?? 0) === files.length;
    } catch {
      return false;
    }
  }

  // src/services/webChat/runTurn.ts
  var TurnError = class extends Error {
    code;
    constructor(code, message) {
      super(message);
      this.code = code;
      this.name = "TurnError";
    }
  };
  function signedOut(provider) {
    return `${provider.label} is showing a sign-in page. Sign in on this tab, then click Run again in AIR. AIR does not see your password.`;
  }
  function selectorMiss(provider, diagnostic) {
    const detail = diagnostic && diagnostic !== "none" ? ` Candidates: ${diagnostic}.` : " Candidates: none.";
    return `AIR could not find the message box on ${provider.label}. The page may still be loading, or the site changed its layout. Reload the tab and run again.${detail} The selectors for this site are in extension/adapters/${provider.id}.ts.`;
  }
  async function waitForComposer(doc, provider, hooks) {
    const timeoutMs = hooks.composerTimeoutMs ?? 2e4;
    const pollMs = hooks.pollMs ?? 200;
    const start = Date.now();
    let found = findComposer(doc, provider.selectors.composer);
    while (!found && Date.now() - start <= timeoutMs) {
      if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.");
      await hooks.sleep(pollMs);
      found = findComposer(doc, provider.selectors.composer);
    }
    return found;
  }
  function stepDiagnostic(doc) {
    return `${describeButtons(doc)} ${describeCandidates(doc)}`;
  }
  var REPLY_TIMEOUT_MS = 10 * 60 * 1e3;
  var REPLY_STABLE_MS = 2e4;
  var STUCK_THINKING_MS = 9e4;
  function stuckThinkingMessage(label, provider) {
    return `Reply step (${label}) on ${provider} timed out. The reply stopped changing, but a Thinking indicator was still showing. Press Stop, then run the review again.`;
  }
  function oneMessageLimit(provider) {
    return provider.id === "grok-x" ? Math.min(provider.pasteLimit, GROK_X_MESSAGE_CHARS) : provider.pasteLimit;
  }
  function stepsFromPlan(plan, banner = "") {
    return plan.texts.map((text, index, all) => ({
      kind: "paste",
      text: banner.trim() && !text.includes("This version:") ? `${banner}

${text}` : text,
      files: [],
      index: index + 1,
      total: all.length,
      final: index === all.length - 1,
      link: index === all.length - 1
    }));
  }
  function replySettled(quietMs, stableMs, streaming, hasReply) {
    return hasReply && !streaming && quietMs >= stableMs;
  }
  function note(hooks, step, status, detail, diagnostic = "") {
    hooks.onProgress?.(detail, { step, status, ...diagnostic ? { detail: diagnostic } : {} });
  }
  function replyDiagnostic(candidate, length, lastChange, stableFor = 0, stableMs = 5e3, streaming = false) {
    const when = lastChange === null ? "none" : `${Math.max(0, Math.round((Date.now() - lastChange) / 1e3))}s ago`;
    const unchanged = Math.max(0, Math.round(stableFor / 1e3));
    const need = Math.max(1, Math.round(stableMs / 1e3));
    return `candidate ${candidate || "none"}, ${length} characters, last change ${when}, unchanged ${unchanged}s of ${need}s, stop control ${streaming ? "showing" : "gone"}`;
  }
  function preferredReply(fromSelector, selectorName, fromRegion, expect) {
    if (expect === "json") {
      if (reviewJsonBlock(fromRegion.text)) return fromRegion;
      if (reviewJsonBlock(fromSelector)) return { text: fromSelector, candidate: selectorName };
      return { text: "", candidate: fromRegion.candidate || selectorName };
    }
    if (fromRegion.text.length >= fromSelector.length && fromRegion.text) return fromRegion;
    if (fromSelector) return { text: fromSelector, candidate: selectorName };
    return fromRegion;
  }
  function regionReply(doc, composer, beforeRegion, sentPrompt, expect) {
    const block = chooseReplyBlock(messageBlocks(doc, composer), beforeRegion, sentPrompt, expect);
    if (block) return { text: block, candidate: "message-block" };
    const added = addedText(beforeRegion, visibleReplyText(doc, composer));
    if (!added || chooseReplyBlock([added], beforeRegion, sentPrompt, expect) === "") return { text: "", candidate: "" };
    return { text: added, candidate: "conversation-region" };
  }
  async function focusComposer(el, hooks) {
    const html = el;
    const start = Date.now();
    while (Date.now() - start <= 1e3) {
      if (typeof html.focus === "function") html.focus();
      const active = el.ownerDocument?.activeElement;
      if (active === el || active != null && el.contains(active)) return true;
      await hooks.sleep(Math.min(hooks.pollMs ?? 50, 50));
    }
    return false;
  }
  function replyTimeoutReason(reply, expect) {
    if (!reply) return "no reply seen";
    if (expect === "json" && !reviewJsonBlock(reply)) return "reply seen, JSON not parsed";
    return "reply seen";
  }
  async function waitForReply(doc, provider, beforeMessages, hooks, composer, label = "review", expect = "json", attempt = 1, beforeRegion = "", sentPrompt = "", beforeLive = "", beforeGroupCount = 0) {
    note(hooks, label, "waiting", `Waiting for the reply: ${label}.`);
    await hooks.keepAwake?.();
    const pollMs = hooks.pollMs ?? 400;
    const stableMs = hooks.stableMs ?? REPLY_STABLE_MS;
    const timeoutMs = hooks.stepTimeoutMs ?? REPLY_TIMEOUT_MS;
    const silentMs = hooks.replySilentMs ?? REPLY_TIMEOUT_MS;
    const startLimit = hooks.replyStartTimeoutMs ?? 2e4;
    const stuckMs = hooks.stuckThinkingMs ?? STUCK_THINKING_MS;
    const start = Date.now();
    let lastReply = "";
    let lastAck = "";
    let ackStable = 0;
    let started = false;
    let lastChange = null;
    let lastLog = 0;
    let selector = "";
    let partAckFor = 0;
    while (Date.now() - start < timeoutMs) {
      if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.");
      const live = liveTurnText(doc, provider.id, composer);
      const groups = provider.id === "grok-x" ? grokXAssistantGroups(doc, composer) : [];
      const newest = groups[groups.length - 1] ?? "";
      const grew = groups.length > beforeGroupCount;
      const liveFresh = live.text && live.text !== beforeLive ? live.text : "";
      const ackToken = ackTokenInPrompt(sentPrompt);
      const part = ackToken ? partIndexFromPrompt(sentPrompt) : null;
      const haystack = newest || liveFresh;
      const acksThisPart = (text) => Boolean(part && ackToken && replyAcksPart(text, part.index, part.total, ackToken));
      const tokenSeen = acksThisPart(haystack) && (grew || !acksThisPart(beforeLive));
      const partAckText = ackToken ? tokenSeen ? haystack : "" : sentPrompt.includes("Reply only: OK") ? grew && isPartAck(newest) ? newest : freshPartAck(beforeLive, live.text) || freshPartAck(beforeLive, newest) : "";
      const snapshot2 = assistantSnapshot(doc, provider.selectors.assistant, composer);
      const fromSelector2 = replyAfter(beforeMessages, snapshot2.texts);
      const fromRegion2 = regionReply(doc, composer, beforeRegion, sentPrompt, expect);
      const liveKnown = provider.id === "grok" || provider.id === "grok-x";
      const holdForNewTurn = liveKnown && beforeLive.length > 0 && !liveFresh;
      const picked2 = liveFresh ? { text: liveFresh, candidate: live.candidate } : holdForNewTurn ? { text: "", candidate: live.candidate || "assistant-message" } : preferredReply(fromSelector2, snapshot2.selector, fromRegion2, expect);
      const reply2 = picked2.text;
      selector = picked2.candidate;
      const json = reviewJsonBlock(reply2);
      const ack = ackReply(doc, composer);
      const stopping = stopControlActive(doc, provider.selectors.stop);
      const thinking = reasoningActive(doc);
      const streaming = stopping || thinking;
      const sendReady = Boolean(findSubmit(doc, provider.selectors.submit, composer));
      if (reply2 || ack) started = true;
      const changed = reply2 !== lastReply;
      if (changed) lastReply = reply2;
      if (changed || lastChange === null) lastChange = Date.now();
      const quietFor = Date.now() - lastChange;
      const diagnostic2 = `${replyDiagnostic(selector, reply2.length, changed ? Date.now() : lastChange, quietFor, stableMs, stopping)}${thinking ? ", thinking" : ""}`;
      if (changed || Date.now() - lastLog >= 3e3) {
        note(hooks, label, reply2 ? "reading" : "waiting", `Waiting for the reply: ${label}.`, diagnostic2);
        lastLog = Date.now();
      }
      const partAck = expect === "text" && Boolean(partAckText);
      if (partAck) {
        partAckFor += pollMs;
        if (partAckFor >= 3e3) return partAckText;
      } else partAckFor = 0;
      if (expect === "text" && ack && !reply2 && !streaming) {
        if (ack === lastAck && ackStable >= stableMs) return ack;
        if (ack !== lastAck) {
          lastAck = ack;
          ackStable = 0;
        } else ackStable += pollMs;
      } else if (!ack) {
        lastAck = "";
        ackStable = 0;
      }
      if (!started && !streaming && Date.now() - start >= startLimit) {
        if (sendReady) {
          throw new TurnError(
            "send-timeout",
            `Send step on ${provider.label} did not start a reply. The Send button was still enabled. ${diagnostic2}. ${stepDiagnostic(doc)}`
          );
        }
      }
      const jsonReady = expect === "json" && Boolean(reviewJsonBlock(reply2)) && !changed && quietFor >= stableMs;
      if (jsonReady) return reply2;
      if (thinking && reply2 && !changed && quietFor >= stuckMs && !reviewJsonBlock(reply2)) {
        throw new TurnError("timeout", stuckThinkingMessage(label, provider.label));
      }
      const settled = replySettled(quietFor, stableMs, streaming, Boolean(reply2) && !changed);
      if (settled) {
        if (expect === "text") return reply2;
        if (liveFresh.trim()) return liveFresh;
        return json || reply2;
      }
      if (!reply2 && !streaming && Date.now() - start >= silentMs) {
        const empty = replyDiagnostic(selector, 0, null, 0, stableMs, streaming);
        if (attempt < 2) {
          note(hooks, label, "waiting", `Still waiting for a stable reply: ${label}. ${empty}`, empty);
          await hooks.keepAwake?.();
          return waitForReply(doc, provider, beforeMessages, hooks, composer, label, expect, attempt + 1, beforeRegion, sentPrompt, beforeLive, beforeGroupCount);
        }
        throw new TurnError("timeout", partTimeoutMessage(label, provider.label, sentPrompt, empty));
      }
      await hooks.sleep(pollMs);
    }
    const snapshot = assistantSnapshot(doc, provider.selectors.assistant, composer);
    const fromSelector = replyAfter(beforeMessages, snapshot.texts);
    const fromRegion = regionReply(doc, composer, beforeRegion, sentPrompt, expect);
    const picked = preferredReply(fromSelector, snapshot.selector, fromRegion, expect);
    const reply = picked.text;
    const seen = fromSelector || fromRegion.text || reply;
    const diagnostic = replyDiagnostic(picked.candidate || (fromSelector ? snapshot.selector : ""), reply.length || seen.length, lastChange);
    if (expect === "json" && reviewJsonBlock(seen)) return seen;
    if (reasoningActive(doc) && seen) throw new TurnError("timeout", stuckThinkingMessage(label, provider.label));
    if (attempt < 2) {
      note(hooks, label, "waiting", `Still waiting for a stable reply: ${label}. ${diagnostic}`, diagnostic);
      await hooks.keepAwake?.();
      return waitForReply(doc, provider, beforeMessages, hooks, composer, label, expect, attempt + 1, beforeRegion, sentPrompt, beforeLive, beforeGroupCount);
    }
    throw new TurnError("timeout", partTimeoutMessage(label, provider.label, sentPrompt, `${diagnostic}. ${replyTimeoutReason(seen, expect)}`));
  }
  function partTimeoutMessage(label, provider, sentPrompt, detail) {
    if (ackTokenInPrompt(sentPrompt) || sentPrompt.includes("Reply only: OK")) {
      return `No new OK was seen for ${label} on ${provider}. ${detail}. Press Stop, then run the review again if a second send already failed.`;
    }
    return `Reply step (${label}) on ${provider} timed out. ${detail}.`;
  }
  async function waitForEnabledSubmit(doc, provider, composer, hooks) {
    const timeoutMs = hooks.submitReadyMs ?? 5e3;
    const stableMs = hooks.submitStableMs ?? 300;
    const pollMs = hooks.pollMs ?? 200;
    const start = Date.now();
    let last = null;
    let stableFor = 0;
    while (Date.now() - start <= timeoutMs) {
      if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.");
      const button = findSubmit(doc, provider.selectors.submit, composer);
      if (button && button === last && stableFor >= stableMs) return button;
      if (button && button === last) stableFor += pollMs;
      else {
        last = button;
        stableFor = button ? pollMs : 0;
      }
      if (button && stableMs <= 0) return button;
      await hooks.sleep(pollMs);
    }
    return last;
  }
  async function verifySend(doc, composer, beforeAssistant, previousComposer, hooks) {
    const timeoutMs = hooks.sendVerifyMs ?? 3e3;
    const pollMs = hooks.pollMs ?? 200;
    const start = Date.now();
    while (Date.now() - start <= timeoutMs) {
      if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.");
      if (sendLanded(doc, composer, beforeAssistant, previousComposer)) return true;
      await hooks.sleep(pollMs);
    }
    return sendLanded(doc, composer, beforeAssistant, previousComposer);
  }
  async function commitSend(doc, provider, composer, beforeAssistant, hooks) {
    const previousComposer = composerText(composer);
    const button = await waitForEnabledSubmit(doc, provider, composer, hooks);
    let primary = "none";
    if (button) {
      primary = requestSubmitButton(button) ? "requestSubmit" : "pointer";
      if (primary === "pointer") pointerClick(button);
      hooks.onProgress?.(`Send step on ${provider.label}. Tried ${primary}.`);
      if (await verifySend(doc, composer, beforeAssistant, previousComposer, hooks)) return primary;
      if (sendLanded(doc, composer, beforeAssistant, previousComposer)) return primary;
    }
    if (sendLanded(doc, composer, beforeAssistant, previousComposer)) return primary;
    const entered = pressEnterSequence(composer);
    hooks.onProgress?.(`Send step on ${provider.label}. Tried Enter after ${primary} did not send.`);
    if (!entered) return primary;
    if (await verifySend(doc, composer, beforeAssistant, previousComposer, hooks)) return "enter";
    const still = findSubmit(doc, provider.selectors.submit, composer);
    throw new TurnError(
      "send-timeout",
      `Send step on ${provider.label} did not start a reply. Tried ${primary}, then Enter. ${still ? "The Send button was still enabled." : "Send was not enabled."} ${stepDiagnostic(doc)} ${describeMessages(doc)}`
    );
  }
  async function waitForAttachment(doc, provider, files, hooks) {
    const timeoutMs = hooks.attachmentTimeoutMs ?? 2e4;
    const chipWindow = hooks.attachmentChipMs ?? 3e3;
    const pollMs = hooks.pollMs ?? 200;
    const selectors = provider.selectors.attachment?.length ? provider.selectors.attachment : ATTACHMENT_SELECTORS;
    const start = Date.now();
    while (Date.now() - start <= timeoutMs) {
      if (hooks.aborted()) throw new TurnError("cancelled", "Cancelled. The provider tab stays open.");
      if (attachmentReady(doc, files, selectors)) return;
      if (Date.now() - start >= chipWindow) {
        const composer = findComposer(doc, provider.selectors.composer);
        const send = composer ? findSubmit(doc, provider.selectors.submit, composer) : null;
        if (send) return;
      }
      await hooks.sleep(pollMs);
    }
    throw new TurnError(
      "upload-timeout",
      `Attachment step on ${provider.label} timed out. The file chip never showed as ready, and Send was not enabled. ${stepDiagnostic(doc)}`
    );
  }
  async function sendComposerText(doc, provider, composer, text, hooks, label, expect) {
    let pending = text;
    let part = 1;
    while (pending.length > 0) {
      const focused = await focusComposer(composer, hooks);
      note(hooks, label, focused ? "ready" : "waiting", focused ? `Composer focused. Inserting ${pending.length} characters.` : `Composer was not focused. Inserting ${pending.length} characters and re-reading the box.`);
      const placed = await confirmedInsert(async (attempt) => {
        if (attempt > 1) {
          clearComposer(composer);
          note(hooks, label, "waiting", `Insert attempt ${attempt} of 3 for ${label}.`);
          await hooks.sleep(300);
        }
        return confirmComposerText(composer, pending, { sleep: (ms) => hooks.sleep(ms), pollMs: Math.min(hooks.pollMs ?? 50, 50), timeoutMs: 2e3 });
      }, pending.length);
      if (!placed.ok) {
        clearComposer(composer);
        throw new TurnError("insert-miss", placed.message);
      }
      const verified = `Insert method ${placed.method}. Box holds ${placed.actual.length} raw, ${foldComposerText(placed.actual).length} normalised. Message has ${pending.length} raw, ${foldComposerText(pending).length} normalised.`;
      note(hooks, label, "verified", verified, verified);
      hooks.onVerified?.({ label, actual: placed.actual, pending, chunk: placed.chunk });
      const chunk = placed.chunk;
      const rest = pending.slice(chunk.length).trim();
      const beforeMessages = assistantMessages(doc, provider.selectors.assistant, composer);
      const beforeRegion = visibleReplyText(doc, composer);
      const beforeLive = liveTurnText(doc, provider.id, composer).text;
      const beforeGroupCount = provider.id === "grok-x" ? grokXAssistantGroups(doc, composer).length : 0;
      const beforeAssistant = beforeMessages[beforeMessages.length - 1] ?? "";
      note(hooks, label, "sending", `Sending ${label}${rest ? ` part ${part}` : ""} on ${provider.label}. ${chunk.length} characters verified in the message box.`);
      const method = await commitSend(doc, provider, composer, beforeAssistant, hooks);
      note(hooks, label, "sent", `Send step on ${provider.label}. Method that sent: ${method}.`);
      if (!rest) return waitForReply(doc, provider, beforeMessages, hooks, composer, label, expect, 1, beforeRegion, chunk, beforeLive, beforeGroupCount);
      part += 1;
      pending = rest;
      await waitForReply(doc, provider, beforeMessages, hooks, composer, `${label} part ${part - 1}`, "text", 1, beforeRegion, chunk, beforeLive, beforeGroupCount);
    }
    throw new TurnError("insert-miss", `The message for ${label} was empty.`);
  }
  async function sendStep(doc, provider, step, hooks, label = "review", expect = "json") {
    if (step.kind === "upload") {
      note(hooks, label, "sending", `Attachment step on ${provider.label}. Waiting for the file chip, or for Send to become enabled.`);
      const input = queryFirst(doc, provider.selectors.fileInput);
      const attached = input ? attachTextFiles(input, step.files) : false;
      if (!attached) throw new TurnError("upload-miss", "file upload was not accepted");
      await waitForAttachment(doc, provider, step.files, hooks);
    }
    const composer = findComposer(doc, provider.selectors.composer);
    if (!composer) throw new TurnError("selector-miss", selectorMiss(provider, describeCandidates(doc)));
    return sendComposerText(doc, provider, composer, step.text, hooks, label, step.final ? expect : "text");
  }
  async function sendFollowUp(doc, provider, text, hooks, label = "follow-up", expect = "json") {
    const step = { kind: "paste", text, files: [], index: 1, total: 1, final: true };
    return sendStep(doc, provider, step, hooks, label, expect);
  }
  async function loadedPage(url, load2) {
    try {
      const loaded = await load2(url);
      if (!textPageHasPaper(loaded.status, loaded.body)) return null;
      const line = fullTextPanelLine(loaded.body);
      return {
        url,
        body: loaded.body,
        total: loaded.total ?? loaded.body.length,
        unavailable: isAbstractOnlyPage(loaded.body) || line === "Full text unavailable" || line.startsWith(THIN_BODY_MESSAGE)
      };
    } catch {
      return null;
    }
  }
  async function runTurn(doc, provider, packet, hooks) {
    try {
      const composer = await waitForComposer(doc, provider, hooks);
      if (!composer) {
        if (queryFirst(doc, provider.selectors.login)) return { ok: false, code: "signed-out", message: signedOut(provider) };
        return { ok: false, code: "selector-miss", message: selectorMiss(provider, describeCandidates(doc)) };
      }
      let providerForPlan = provider;
      let activePacket = packet;
      let notice;
      let fullTextMissing = false;
      let fetchedPaper = "";
      if (activePacket.textUrl) {
        const id = recordIdFromPaperTextUrl(activePacket.textUrl);
        const load2 = hooks.loadTextPage ?? ((url) => fetch(url).then(async (response) => ({ status: response.status, body: await response.text() })));
        const page = id ? await choosePaperTextPage(id, load2) : await loadedPage(activePacket.textUrl, load2);
        if (!page) {
          hooks.onProgress?.("The public text page is not available. Sending the paper in the chat instead.");
          const { textUrl: dropped, ...rest } = activePacket;
          void dropped;
          activePacket = rest;
        } else {
          if (page.url !== activePacket.textUrl) {
            hooks.onProgress?.(
              page.url.includes("/functions/v1/paper-text") ? "Using the paper-text service so the review includes the PDF." : "The paper-text service is not available. Using the static text file."
            );
          }
          activePacket = { ...activePacket, textUrl: page.url };
          fullTextMissing = page.unavailable;
          const title = activePacket.paperTitle ?? "";
          const author = activePacket.paperAuthor ?? "";
          if (title && !shouldUseFetchedText(page.body, title, author)) {
            fullTextMissing = true;
            fetchedPaper = "";
            notice = FETCHED_TEXT_MISMATCH;
            const { textUrl: droppedUrl, ...withoutPage } = activePacket;
            void droppedUrl;
            activePacket = withoutPage;
            hooks.onProgress?.(FETCHED_TEXT_MISMATCH);
          } else {
            fetchedPaper = page.body;
          }
        }
      }
      const localPdf = activePacket.files.find((file) => /\.pdf$/i.test(file.filename));
      if (!fetchedPaper && localPdf && localPdf.text.trim()) {
        const assessed = assessCoverage({ text: localPdf.text, abstractLanding: localPdf.filename === "abstract.txt" });
        if (assessed.refuse) return { ok: false, code: "thin-text", message: assessed.message };
      }
      let paperPlan = null;
      let paperText = "";
      let charsSent = 0;
      let partsAcked = 0;
      let lastChunk = "";
      const reportSent = (info) => {
        lastChunk = info.chunk;
      };
      const sendingHooks = { ...hooks, onVerified: reportSent };
      let planned = planDelivery(activePacket, providerForPlan);
      let steps = planned.steps;
      let replacedPlan = false;
      if (fetchedPaper && activePacket.textUrl) {
        const panelLine = fullTextPanelLine(fetchedPaper);
        if (panelLine.startsWith(THIN_BODY_MESSAGE) || panelLine.startsWith(INCOMPLETE_TEXT_MESSAGE)) return { ok: false, code: "thin-text", message: panelLine };
        if (fullTextMissing || isAbstractOnlyPage(fetchedPaper)) {
          notice = panelLine.startsWith("Abstract only") ? panelLine : "Full text unavailable";
          hooks.onProgress?.(notice);
          steps = steps.map((step) => step.link ? { ...step, text: withFullTextUnavailable(linkReadingPrompt(activePacket.textUrl ?? "", activePacket.instructions)) } : step);
        } else {
          const reviewed = paperForReviewer(fetchedPaper);
          paperText = reviewed;
          paperPlan = paperDeliveryPlan({
            url: activePacket.textUrl,
            instructions: activePacket.instructions,
            paper: reviewed,
            sourceChars: reviewed.length,
            oneMessage: oneMessageLimit(provider),
            prompt: linkReadingPrompt
          });
          const shorter = activePacket.localExtractChars ? serverShorterWarning(reviewed.length, activePacket.localExtractChars) : "";
          notice = [paperPlan.notice, shorter].filter(Boolean).join(" ");
          hooks.onProgress?.(notice);
          steps = stepsFromPlan(paperPlan);
          replacedPlan = true;
        }
      } else if (!activePacket.textUrl) {
        const pasted = activePacket.files.map((file) => file.text).join("\n\n");
        const oneMessage = oneMessageLimit(providerForPlan);
        if (pasted.length > messagePartSize(oneMessage)) {
          paperText = pasted;
          paperPlan = paperDeliveryPlan({
            url: "",
            instructions: activePacket.instructions,
            paper: pasted,
            sourceChars: pasted.length,
            oneMessage,
            prompt: linkReadingPrompt
          });
          notice = paperPlan.notice;
          hooks.onProgress?.(notice);
          steps = stepsFromPlan(paperPlan, sourceBanner(activePacket.instructions));
          replacedPlan = true;
        } else if (pasted.trim()) {
          notice = deliveryLine(pasted.length, pasted.length, 0, 1);
          hooks.onProgress?.(notice);
        }
      }
      if (!replacedPlan && planned.warning) hooks.onProgress?.(planned.warning);
      let fellBack = false;
      let linkFellBack = false;
      let partRetry = false;
      let route = activePacket.textUrl ? "link" : "paste";
      note(hooks, "Review route", route, route === "link" ? `Review route: public text link. ${activePacket.textUrl}` : "Review route: pasted paper.");
      for (let index = 0; index < steps.length; index += 1) {
        const step = steps[index];
        if (!step) continue;
        const ackToken = ackTokenInPrompt(step.text);
        const paperPart2 = Boolean(ackToken);
        const label = step.link ? "public text link" : paperPart2 && paperPlan ? `paper part ${partsAcked + 1} of ${paperPlan.parts}` : `part ${step.index} of ${step.total}`;
        hooks.onProgress?.(`Sending ${label} on ${provider.label}. Stay on this tab.`);
        const stepHooks = paperPart2 ? {
          ...sendingHooks,
          stepTimeoutMs: Math.min(sendingHooks.stepTimeoutMs ?? PART_REPLY_TIMEOUT_MS, PART_REPLY_TIMEOUT_MS),
          replySilentMs: Math.min(sendingHooks.replySilentMs ?? PART_REPLY_TIMEOUT_MS, PART_REPLY_TIMEOUT_MS),
          stableMs: Math.min(sendingHooks.stableMs ?? 3e3, 3e3)
        } : sendingHooks;
        try {
          const reply = await sendStep(doc, provider, step, stepHooks, label);
          partRetry = false;
          if (step.link && !linkFellBack && (couldNotReadPaper(reply) || textPageUntrusted(reply))) {
            linkFellBack = true;
            route = "paste";
            notice = TEXT_PAGE_NOTE;
            hooks.onProgress?.(`${TEXT_PAGE_NOTE}. Review route: pasted paper.`);
            const { textUrl: dropped, ...rest } = activePacket;
            void dropped;
            activePacket = rest;
            paperPlan = null;
            paperText = "";
            planned = planDelivery(activePacket, providerForPlan);
            steps = planned.steps;
            if (planned.warning) hooks.onProgress?.(planned.warning);
            index = -1;
            continue;
          }
          const partMeta = partIndexFromPrompt(step.text);
          if (paperPart2 && partMeta && !replyAcksPart(reply, partMeta.index, partMeta.total, ackToken)) {
            throw new TurnError("timeout", `Paper part ${partsAcked + 1} of ${paperPlan?.parts ?? step.total} was not acknowledged.`);
          }
          if (paperPart2 && paperPlan) {
            const partChars = paperPlan.partChars[partsAcked] ?? 0;
            partsAcked += 1;
            charsSent += partChars;
            notice = [deliveryLine(charsSent, paperPlan.extracted, partsAcked, paperPlan.parts), notice?.includes("shorter than the PDF") ? notice.slice(notice.indexOf("The paper-text copy")) : ""].filter(Boolean).join(" ");
            hooks.onProgress?.(notice);
          }
          if (step.final) {
            if (paperPlan && paperPlan.parts === 1 && partsAcked === 0) {
              const covered = lastChunk ? verifiedPaperChars(lastChunk, paperText) : 0;
              if (covered >= paperPlan.extracted) {
                charsSent = paperPlan.extracted;
                partsAcked = 1;
                notice = deliveryLine(charsSent, paperPlan.extracted, partsAcked, paperPlan.parts);
              }
            }
            if (!paperPlan && charsSent === 0) {
              const pasted = activePacket.files.map((file) => file.text).join("\n\n");
              if (pasted.trim()) {
                charsSent = lastChunk ? verifiedPaperChars(lastChunk, pasted) : pasted.length;
                if (charsSent === 0) charsSent = pasted.length;
                partsAcked = charsSent >= pasted.length ? 1 : 0;
                const line = deliveryLine(charsSent, pasted.length, partsAcked, 1);
                notice = !notice || notice.startsWith("sent ") ? line : `${notice} ${line}`;
              }
            }
            const extracted = paperPlan?.extracted ?? charsSent;
            const parts = paperPlan?.parts ?? (charsSent > 0 ? 1 : 0);
            const sentText = paperPlan ? paperForReviewer(fetchedPaper) : activePacket.files.map((file) => file.text).join("\n\n");
            const abstractOnly = Boolean(notice?.startsWith("Abstract only") || notice?.includes("Abstract only"));
            if (paperPlan && !deliveryComplete(charsSent, extracted, partsAcked, parts)) {
              return { ok: false, code: "partial-text", message: `${deliveryLine(charsSent, extracted, partsAcked, parts)}. The paper was not sent in full, so this review was not kept.` };
            }
            return {
              ok: true,
              text: reply,
              steps: steps.length,
              route,
              ...notice ? { notice } : {},
              textSha256: sentText ? await sha256Hex(sentText) : "",
              textChars: charsSent,
              textExtracted: extracted,
              textParts: parts,
              textPartsAcked: partsAcked,
              abstractOnly
            };
          }
        } catch (error) {
          if (paperPart2 && !partRetry && error instanceof TurnError && (error.code === "timeout" || error.code === "send-timeout")) {
            partRetry = true;
            hooks.onProgress?.(`Paper part ${step.index} did not get a new OK. Sending that part once more.`);
            index -= 1;
            continue;
          }
          partRetry = false;
          if (error instanceof TurnError && error.code === "upload-miss" && !fellBack) {
            fellBack = true;
            hooks.onProgress?.(`${provider.label} did not accept the file. Pasting the paper in parts instead.`);
            providerForPlan = { ...provider, fileUpload: false };
            planned = planDelivery(activePacket, providerForPlan);
            steps = planned.steps;
            if (planned.warning) hooks.onProgress?.(planned.warning);
            index = -1;
            continue;
          }
          throw error;
        }
      }
      return { ok: false, code: "empty", message: `${provider.label} finished without a final reply. The tab stays open.` };
    } catch (error) {
      if (error instanceof TurnError) return { ok: false, code: error.code, message: error.message };
      const message = error instanceof Error ? error.message : "The web chat run failed.";
      return { ok: false, code: "error", message };
    }
  }

  // src/services/webChat/chatModel.ts
  var UNKNOWN_CHAT_MODEL = "unknown (site default)";
  var GROK_MODES = ["heavy", "expert", "auto"];
  function labelOf(el) {
    return `${el.getAttribute("aria-label") ?? ""} ${(el.textContent ?? "").replace(/\s+/g, " ")}`.trim();
  }
  function controls(root) {
    let nodes = [];
    try {
      nodes = queryAllDeep(root, "button, [role='button'], [data-testid*='model'], [aria-haspopup='listbox']");
    } catch {
      return [];
    }
    return nodes.filter((el) => !isIgnoredRegion(el) && !isHiddenControl(el));
  }
  function titled(label) {
    return label.slice(0, 80);
  }
  function grokMode(label) {
    const lower = label.toLowerCase();
    if (/add files|voice|send|submit|stop|upload/.test(lower)) return null;
    const mode = GROK_MODES.find((word) => new RegExp(`\\b${word}\\b`, "i").test(label));
    if (!mode) return null;
    if (!/model/.test(lower) && !/^(auto|expert|heavy)$/i.test(label.trim())) return null;
    return mode.charAt(0).toUpperCase() + mode.slice(1);
  }
  function geminiName(label) {
    const match = label.match(/gemini(?:\s+\d+(?:\.\d+)?)?(?:\s+(?:pro|flash|thinking|nano|ultra))+/i) || label.match(/\b\d+(?:\.\d+)?\s+(?:pro|flash|thinking)\b/i);
    if (!match) return null;
    if (/send|upload|stop|attach/i.test(label)) return null;
    return titled(match[0].replace(/\s+/g, " ").trim());
  }
  function chatgptName(label) {
    if (/send|upload|stop|attach|voice/i.test(label)) return null;
    const match = label.match(/\b(?:gpt[-\s]?\d+(?:\.\d+)?[a-z]?|chatgpt\s+\w[\w.\-]*|o[134](?:-[\w.]+)?|4o(?:-[\w.]+)?)\b/i);
    if (!match) return null;
    return titled(match[0].replace(/\s+/g, " ").trim());
  }
  function detectChatModel(root, providerId) {
    const buttons = controls(root);
    if (providerId === "grok" || providerId === "grok-x") {
      for (const button of buttons) {
        const mode = grokMode(labelOf(button));
        if (mode) return mode;
      }
    }
    if (providerId === "gemini") {
      for (const button of buttons) {
        const name = geminiName(labelOf(button));
        if (name) return name;
      }
    }
    if (providerId === "chatgpt") {
      for (const button of buttons) {
        const name = chatgptName(labelOf(button));
        if (name) return name;
      }
    }
    return UNKNOWN_CHAT_MODEL;
  }

  // extension/runner.ts
  var aborted = false;
  function showBanner(label) {
    document.getElementById("air-web-chat-banner")?.remove();
    const bar = document.createElement("div");
    bar.id = "air-web-chat-banner";
    bar.setAttribute("role", "status");
    bar.style.cssText = "position:fixed;z-index:2147483646;top:0;left:0;right:0;padding:10px 14px;background:#0f3d3a;color:#f4f7f4;font:14px/1.4 sans-serif;";
    bar.append(document.createTextNode(`AIR is using this ${label} tab because you clicked Run. Stay and watch. AIR does not read your password or cookies. `));
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Hide";
    close.style.cssText = "margin-left:8px;background:#fff;color:#0f3d3a;border:0;border-radius:999px;padding:4px 10px;cursor:pointer;";
    close.addEventListener("click", () => bar.remove());
    bar.append(close);
    (document.body ?? document.documentElement).append(bar);
  }
  function report(message) {
    chrome.runtime.sendMessage({ source: EXTENSION_SOURCE, version: PROTOCOL_VERSION, ...message });
  }
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === "air-web-chat-abort") {
      aborted = true;
      sendResponse({ ok: true });
      return true;
    }
    if (message?.type !== "air-web-chat-run" || !message.requestId || !message.packet) return;
    const provider = webChatProvider(message.providerId ?? message.packet.providerId);
    if (!provider) {
      sendResponse({ ok: false, started: false });
      report({ type: "air-web-chat-done", requestId: message.requestId, ok: false, message: "That chat site has no adapter." });
      return true;
    }
    aborted = false;
    showBanner(provider.label);
    sendResponse({ ok: true, started: true });
    const observedModel = () => detectChatModel(document, provider.id);
    let lastFocus = 0;
    const focusChat = () => {
      lastFocus = Date.now();
      chrome.runtime.sendMessage({ type: "air-web-chat-focus" });
    };
    const hooks = {
      aborted: () => aborted,
      onProgress: (text, meta) => report({
        type: "air-web-chat-progress",
        requestId: message.requestId,
        message: text,
        step: meta?.step ?? "Review",
        status: meta?.status ?? "update",
        detail: meta?.detail ?? ""
      }),
      sleep: (ms) => {
        if (document.hidden && Date.now() - lastFocus > 2e3) focusChat();
        return new Promise((resolve) => window.setTimeout(resolve, ms));
      },
      keepAwake: () => new Promise((resolve) => {
        lastFocus = Date.now();
        chrome.runtime.sendMessage({ type: "air-web-chat-focus" }, () => resolve());
      }),
      loadTextPage: (url) => new Promise((resolve) => {
        chrome.runtime.sendMessage({ type: "air-web-chat-text-page", url }, (response) => {
          if (chrome.runtime.lastError || !response || typeof response.status !== "number") {
            void fetch(url).then(async (page) => {
              const body2 = await page.text();
              resolve({ status: page.status, body: body2, total: body2.length });
            }).catch(() => resolve({ status: 0, body: "", total: 0 }));
            return;
          }
          const body = typeof response.body === "string" ? response.body : "";
          resolve({ status: response.status, body, total: typeof response.total === "number" ? response.total : body.length });
        });
      })
    };
    void runTurn(document, provider, message.packet, hooks).then(async (result) => {
      if (!result.ok) {
        report({ type: "air-web-chat-done", requestId: message.requestId, ok: false, message: result.message, code: result.code });
        return;
      }
      const criteria = readingCriteria(officialCriteria, message.packet.criterionProfile, false);
      const scoreIds = criteria.criteria.map((criterion) => criterion.id);
      const logScore = (text) => hooks.onProgress?.(text, { step: "Score JSON", status: text.startsWith("Rejected") ? "rejected" : "sending", detail: text });
      const settled = await settleChatJson(
        result.text,
        (prompt) => sendFollowUp(document, provider, prompt, hooks, "corrected JSON"),
        logScore,
        (text) => {
          const accepted2 = acceptWebChatResult(text, criteria);
          return accepted2.ok ? { ok: true } : { ok: false, errors: accepted2.errors };
        },
        scoreIds
      );
      const rounds = Math.min(3, Math.max(0, Math.round(Number(message.defenceRounds) || 0)));
      const notice = result.notice;
      const receipt = {
        textSha256: result.textSha256,
        textChars: result.textChars,
        textExtracted: result.textExtracted,
        textParts: result.textParts,
        textPartsAcked: result.textPartsAcked,
        abstractOnly: result.abstractOnly
      };
      if (!rounds) {
        report({ type: "air-web-chat-done", requestId: message.requestId, ok: true, text: settled.text, chatModel: observedModel(), notice, ...receipt });
        return;
      }
      const accepted = acceptWebChatResult(settled.text, criteria);
      if (!accepted.ok) {
        report({ type: "air-web-chat-done", requestId: message.requestId, ok: true, text: settled.text, defendedText: null, transcript: [], stopped: false, chatModel: observedModel(), notice, ...receipt });
        return;
      }
      const linked = result.route === "link";
      const paperText = linked ? "" : message.packet.files.map((file) => file.text).join("\n\n");
      try {
        const defence = await runDefenceLoop({
          rounds,
          critiques: critiquesFromReport(accepted.report),
          paperText,
          includeExcerpt: !linked,
          aborted: () => aborted,
          pause: () => new Promise((resolve) => window.setTimeout(resolve, DEFENCE_PAUSE_MS)),
          onProgress: (text) => hooks.onProgress?.(text, { step: text.replace(/\.$/, ""), status: "sending" }),
          send: (prompt, label, expect) => sendFollowUp(document, provider, prompt, hooks, label ?? "author defence", expect ?? "text")
        });
        let defendedText = defence.defendedText;
        if (defendedText) {
          try {
            const settledDefence = await settleChatJson(
              defendedText,
              (prompt) => sendFollowUp(document, provider, prompt, hooks, "corrected score after defence", "json"),
              logScore,
              (text) => {
                const checked = acceptWebChatResult(text, criteria);
                return checked.ok ? { ok: true } : { ok: false, errors: checked.errors };
              },
              scoreIds
            );
            defendedText = chooseDefendedText(defendedText, settledDefence.text, criteria);
          } catch {
          }
        }
        report({
          type: "air-web-chat-done",
          requestId: message.requestId,
          ok: true,
          text: settled.text,
          defendedText,
          transcript: defence.transcript,
          stopped: defence.stopped,
          chatModel: observedModel(),
          notice,
          ...receipt
        });
      } catch (error) {
        const reason = error instanceof Error ? error.message : "The defence stopped early.";
        report({
          type: "air-web-chat-done",
          requestId: message.requestId,
          ok: true,
          text: settled.text,
          ...receipt,
          notice: [notice, defenceFailureNotice(reason)].filter(Boolean).join(" "),
          message: reason,
          chatModel: observedModel()
        });
      }
    });
    return true;
  });
})();
