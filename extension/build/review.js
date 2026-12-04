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
  var primaryWebChatIds = ["grok", "gemini", "claude", "grok-x"];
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
  function unaccountedLawBreak(physics, physicsScore2) {
    if (!physics || physics.classification !== "CHALLENGES") return null;
    if (physics.clashAccount !== "none") return null;
    const law = physics.laws.map((item) => item.trim()).find(Boolean) ?? "";
    const quote = physics.contradictingQuote?.trim() ?? "";
    if (!law || !quote) return null;
    if (typeof physicsScore2 !== "number" || !Number.isFinite(physicsScore2) || physicsScore2 > 20) return null;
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
  function categoryLabel(criteria, id) {
    return criteria.recommendationCategories.find((item) => item.id === id)?.label ?? id;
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
  function criteriaByVersion(version) {
    if (version.startsWith("0.1")) return airCriteriaV01;
    if (version === "0.2.0" || version === "0.2") return airCriteriaV02;
    if (version.startsWith("0.2.1")) return airCriteriaV021;
    return officialCriteria;
  }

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
  function applyCriterionProfile(base, profileId2) {
    const profile = profileById(profileId2);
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
  function readingCriteria(base, profileId2, custom) {
    if (custom) return base;
    return applyCriterionProfile(base, profileId2);
  }

  // src/domain/scoring.ts
  var BOARD_MAX = 100;
  var MISMATCH_POINTS = 10;
  function criteriaForReview(review) {
    if (review.customCriteria) return officialCriteria;
    return applyCriterionProfile(criteriaByVersion(review.criteriaVersion), review.criterionProfile);
  }
  function physicsScore(review) {
    const found = review.report.scores.find((score) => score.criterionId === "physics");
    return found?.score;
  }
  function verdictWithLawBreak(recommendation, board, lawBreak) {
    const band = bandRecommendation(recommendation, board);
    if (!lawBreak) return band;
    if (band === "accept" || band === "encourage" || band === "revise") return "major-revision";
    return band;
  }
  function storedScale(report, criteriaVersion) {
    if (report.scale === 100 || report.scale === 10 || report.scale === 5) return report.scale;
    if (criteriaVersion.startsWith("0.1")) return 5;
    return 10;
  }
  function toBoard(score, scale) {
    if (scale >= 100) return round2(score);
    if (scale <= 5) return round2((score - 1) / 4 * BOARD_MAX);
    return round2(score * (BOARD_MAX / scale));
  }
  function boardValue(score, report, criteriaVersion) {
    return toBoard(score, storedScale(report, criteriaVersion));
  }
  function rankedBoardScore(review) {
    const criteria = criteriaForReview(review);
    const weighted = overallFor(review.report.scores, criteria, review.report.physics);
    const scale = storedScale(review.report, review.criteriaVersion);
    if (weighted === null) return boardValue(review.report.overallScore, review.report, review.criteriaVersion);
    return toBoard(weighted, scale);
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
  function bandRecommendation(recommendation, board) {
    if (!recommendation || recommendationMatchesBand(recommendation, board)) return recommendation;
    return expectedVerdict(Math.round(board));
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
  function scoringMismatch(review) {
    const criteria = criteriaForReview(review);
    const lawBreak = Boolean(criteria.aggregation && unaccountedLawBreak(review.report.physics, physicsScore(review)));
    const internalRaw = overallFor(review.report.scores, criteria, review.report.physics);
    if (internalRaw === null) {
      return { mismatch: false, reason: null, internal: null, verdictNote: null, shownRecommendation: review.report.recommendation };
    }
    const scale = storedScale(review.report, review.criteriaVersion);
    const internal = toBoard(internalRaw, scale);
    const statedSource = review.report.statedOverall != null ? review.report.statedOverall : review.report.overallScore;
    const stated = toBoard(statedSource, scale);
    const reasons = [];
    if (Math.abs(stated - internal) > MISMATCH_POINTS) {
      reasons.push(`Stated overall ${stated} differs from the weighted score ${internal} by more than ${MISMATCH_POINTS}.`);
    }
    const reason = reasons.join(" ");
    return {
      mismatch: reasons.length > 0,
      reason: reason || null,
      internal,
      verdictNote: verdictBandNote(review.report.recommendation, internal),
      shownRecommendation: verdictWithLawBreak(review.report.recommendation, internal, lawBreak)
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
      const note = clip(input);
      return note ? { scoringProcess: note } : void 0;
    }
    if (typeof input !== "object" || Array.isArray(input)) return void 0;
    const feedback = {};
    for (const [key, value] of Object.entries(input)) {
      const field = ALIASES[key];
      const text2 = clip(value);
      if (!field || !text2) continue;
      feedback[field] = text2;
    }
    return Object.keys(feedback).length > 0 ? feedback : void 0;
  }
  function hasAirFeedback(feedback) {
    return Boolean(feedback && Object.values(feedback).some((item) => item && item.trim()));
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
  function isWhitespace(text2, index) {
    const code = text2.charCodeAt(index);
    return code === codeSpace || code === codeNewline || code === codeTab || code === codeReturn;
  }
  function isWhitespaceExceptNewline(text2, index) {
    const code = text2.charCodeAt(index);
    return code === codeSpace || code === codeTab || code === codeReturn;
  }
  function isSpecialWhitespace(text2, index) {
    const code = text2.charCodeAt(index);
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
  function stripLastOccurrence(text2, textToStrip) {
    let stripRemainingText = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    const index = text2.lastIndexOf(textToStrip);
    return index !== -1 ? text2.substring(0, index) + (stripRemainingText ? "" : text2.substring(index + 1)) : text2;
  }
  function insertBeforeLastWhitespace(text2, textToInsert) {
    let index = text2.length;
    if (!isWhitespace(text2, index - 1)) {
      return text2 + textToInsert;
    }
    while (isWhitespace(text2, index - 1)) {
      index--;
    }
    return text2.substring(0, index) + textToInsert + text2.substring(index);
  }
  function removeAtIndex(text2, start, count) {
    return text2.substring(0, start) + text2.substring(start + count);
  }
  function endsWithCommaOrNewline(text2) {
    return /[,\n][ \t\r]*$/.test(text2);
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
  function countOccurrences(text2, char) {
    let count = 0;
    for (let i = 0; i < text2.length; i++) {
      if (text2.charAt(i) === char) {
        count++;
      }
    }
    return count;
  }
  function isInsideUnclosedBracket(text2, closeChar) {
    switch (closeChar) {
      case ")":
        return countOccurrences(text2, "(") > countOccurrences(text2, ")");
      case "]":
        return countOccurrences(text2, "[") > countOccurrences(text2, "]");
      case "}":
        return countOccurrences(text2, "{") > countOccurrences(text2, "}");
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
  function jsonrepair(text2) {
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
    if (isStartOfValue(text2[i]) && endsWithCommaOrNewline(output)) {
      if (!processedComma) {
        output = insertBeforeLastWhitespace(output, ",");
      }
      parseNewlineDelimitedJSON();
    } else if (processedComma) {
      output = stripLastOccurrence(output, ",");
    }
    while (text2[i] === "}" || text2[i] === "]") {
      i++;
      parseWhitespaceAndSkipComments();
    }
    if (i >= text2.length) {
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
        if (_isWhiteSpace(text2, i)) {
          whitespace += text2[i];
          i++;
        } else if (isSpecialWhitespace(text2, i)) {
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
      if (text2[i] === "/" && text2[i + 1] === "*") {
        while (i < text2.length && !atEndOfBlockComment(text2, i)) {
          i++;
        }
        i += 2;
        return true;
      }
      if (text2[i] === "/" && text2[i + 1] === "/") {
        while (i < text2.length && text2[i] !== "\n") {
          i++;
        }
        return true;
      }
      return false;
    }
    function parseMarkdownCodeBlock(blocks) {
      if (skipMarkdownCodeBlock(blocks)) {
        if (isFunctionNameCharStart(text2[i])) {
          while (i < text2.length && isFunctionNameChar(text2[i])) {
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
        if (text2.slice(i, end) === block) {
          i = end;
          return true;
        }
      }
      return false;
    }
    function parseCharacter(char) {
      if (text2[i] === char) {
        output += text2[i];
        i++;
        return true;
      }
      return false;
    }
    function skipCharacter(char) {
      if (text2[i] === char) {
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
      if (text2[i] === "." && text2[i + 1] === "." && text2[i + 2] === ".") {
        i += 3;
        parseWhitespaceAndSkipComments();
        skipCharacter(",");
        return true;
      }
      return false;
    }
    function parseObject() {
      if (text2[i] === "{") {
        output += "{";
        i++;
        parseWhitespaceAndSkipComments();
        if (skipCharacter(",")) {
          parseWhitespaceAndSkipComments();
        }
        let initial = true;
        while (i < text2.length && text2[i] !== "}") {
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
            if (text2[i] === "}" || text2[i] === "{" || text2[i] === "]" || text2[i] === "[" || text2[i] === void 0) {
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
          const truncatedText = i >= text2.length;
          if (!processedColon) {
            if (isStartOfValue(text2[i]) || truncatedText) {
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
        if (text2[i] === "}") {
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
      if (text2[i] === "[") {
        output += "[";
        i++;
        parseWhitespaceAndSkipComments();
        if (skipCharacter(",")) {
          parseWhitespaceAndSkipComments();
        }
        let initial = true;
        while (i < text2.length && text2[i] !== "]") {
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
        if (text2[i] === "]") {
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
      const skipEscapeChars = text2[i] === "\\";
      if (skipEscapeChars) {
        i++;
        if (!isQuote(text2[i])) {
          throwUnexpectedCharacter();
        }
      }
      const openEntity = text2[i] === "&" ? matchHtmlEntity(text2.slice(i, i + maxHtmlEntityLength)) : null;
      const openedByEntity = isDoubleQuoteEntity(openEntity) || isSingleQuoteEntity(openEntity);
      if (isQuote(text2[i]) || openedByEntity) {
        const isEndQuote = isDoubleQuote(text2[i]) ? isDoubleQuote : isSingleQuote(text2[i]) ? isSingleQuote : isSingleQuoteLike(text2[i]) ? isSingleQuoteLike : isDoubleQuoteLike;
        const iBefore = i;
        const oBefore = output.length;
        let str = '"';
        i += openedByEntity && openEntity ? openEntity.length : 1;
        while (true) {
          if (i >= text2.length) {
            const iPrev = prevNonWhitespaceIndex(i - 1);
            if (!stopAtDelimiter && isDelimiter(text2.charAt(iPrev))) {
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
          const entity = openedByEntity && text2[i] === "&" ? matchHtmlEntity(text2.slice(i, i + maxHtmlEntityLength)) : null;
          const isEnd = entity && openEntity ? entity.char === openEntity.char : isEndQuote(text2[i]);
          if (isEnd) {
            const iQuote = i;
            const oQuote = str.length;
            str += '"';
            i += entity ? entity.length : 1;
            output += str;
            parseWhitespaceAndSkipComments(false);
            if (stopAtDelimiter || i >= text2.length || isDelimiter(text2[i]) && // only count the brackets inside the string when actually needed,
            // i.e. when the quote is directly followed by a closing bracket
            !isInsideUnclosedBracket(str, text2[i]) || isQuote(text2[i]) && !nextQuoteIsEndQuote(i) || isDigit(text2[i])) {
              parseConcatenatedString();
              return true;
            }
            if (text2[i] === "\\") {
              throwUnexpectedCharacter();
            }
            const iPrevChar = prevNonWhitespaceIndex(iQuote - 1);
            const prevChar = text2.charAt(iPrevChar);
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
          } else if (stopAtDelimiter && isUnquotedStringDelimiter(text2[i])) {
            if (text2[i - 1] === ":" && regexUrlStart.test(text2.substring(iBefore + 1, i + 2))) {
              while (i < text2.length && regexUrlChar.test(text2[i])) {
                str += text2[i];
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
          } else if (text2[i] === "\\") {
            const char = text2.charAt(i + 1);
            const escapeChar = escapeCharacters[char];
            if (escapeChar !== void 0) {
              str += text2.slice(i, i + 2);
              i += 2;
            } else if (char === "u") {
              let j = 2;
              while (j < 6 && isHex(text2[i + j])) {
                j++;
              }
              if (j === 6) {
                str += text2.slice(i, i + 6);
                i += 6;
              } else if (i + j >= text2.length) {
                i = text2.length;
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
            const char = text2.charAt(i);
            if (char === '"' && text2[i - 1] !== "\\") {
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
      while (text2[i] === "+") {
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
      if (text2[i] === "-") {
        num += text2[i];
        i++;
        if (!isDigit(text2[i]) && atEndOfNumber()) {
          num += "0";
        }
      }
      if (text2[i] === "0" && isDigit(text2[i + 1])) {
        invalid = true;
      }
      while (isDigit(text2[i])) {
        num += text2[i];
        i++;
      }
      if (text2[i] === ".") {
        if (num === "" || num === "-") {
          num += "0";
        }
        num += text2[i];
        i++;
        if (!isDigit(text2[i])) {
          num += "0";
        }
        while (isDigit(text2[i])) {
          num += text2[i];
          i++;
        }
      }
      if (i > start) {
        if (text2[i] === "e" || text2[i] === "E") {
          if (num === "-") {
            invalid = true;
          }
          num += text2[i];
          i++;
          if (text2[i] === "-" || text2[i] === "+") {
            num += text2[i];
            i++;
          }
          if (!isDigit(text2[i])) {
            num += "0";
          }
          while (isDigit(text2[i])) {
            num += text2[i];
            i++;
          }
        }
        if (!atEndOfNumber()) {
          i = start;
          return false;
        }
        output += invalid ? `"${text2.substring(start, i)}"` : num;
        return true;
      }
      return false;
    }
    function parseKeywords() {
      return parseKeyword("true", "true") || parseKeyword("false", "false") || parseKeyword("null", "null") || // repair Python keywords True, False, None
      parseKeyword("True", "true") || parseKeyword("False", "false") || parseKeyword("None", "null");
    }
    function parseKeyword(name, value) {
      if (text2.slice(i, i + name.length) === name && !isFunctionNameChar(text2[i + name.length])) {
        output += value;
        i += name.length;
        return true;
      }
      return false;
    }
    function parseUnquotedString(isKey) {
      const start = i;
      if (isFunctionNameCharStart(text2[i])) {
        while (i < text2.length && isFunctionNameChar(text2[i])) {
          i++;
        }
        let j = i;
        while (isWhitespace(text2, j)) {
          j++;
        }
        if (text2[j] === "(") {
          i = j + 1;
          parseValue();
          if (text2[i] === ")") {
            i++;
            if (text2[i] === ";") {
              i++;
            }
          }
          return true;
        }
      }
      while (i < text2.length && !isUnquotedStringDelimiter(text2[i]) && !isQuote(text2[i]) && (!isKey || text2[i] !== ":")) {
        i++;
      }
      if (text2[i - 1] === ":" && regexUrlStart.test(text2.substring(start, i + 2))) {
        while (i < text2.length && regexUrlChar.test(text2[i])) {
          i++;
        }
      }
      if (i > start) {
        while (isWhitespace(text2, i - 1) && i > 0) {
          i--;
        }
        const symbol = text2.slice(start, i);
        output += symbol === "undefined" ? "null" : JSON.stringify(symbol);
        if (text2[i] === '"') {
          i++;
        }
        return true;
      }
    }
    function parseRegex() {
      if (text2[i] === "/") {
        const start = i;
        i++;
        while (i < text2.length && (text2[i] !== "/" || text2[i - 1] === "\\")) {
          i++;
        }
        i++;
        output += JSON.stringify(text2.substring(start, i));
        return true;
      }
    }
    function prevNonWhitespaceIndex(start) {
      let prev = start;
      while (prev > 0 && isWhitespace(text2, prev)) {
        prev--;
      }
      return prev;
    }
    function nextQuoteIsEndQuote(index) {
      let next = index + 1;
      while (next < text2.length && isWhitespace(text2, next)) {
        next++;
      }
      return next >= text2.length || isDelimiter(text2[next]);
    }
    function atEndOfNumber() {
      return i >= text2.length || isDelimiter(text2[i]) || isWhitespace(text2, i);
    }
    function throwInvalidCharacter(char) {
      throw new JSONRepairError(`Invalid character ${JSON.stringify(char)}`, i);
    }
    function throwUnexpectedCharacter() {
      throw new JSONRepairError(`Unexpected character ${JSON.stringify(text2[i])}`, i);
    }
    function throwUnexpectedEnd() {
      throw new JSONRepairError("Unexpected end of json string", text2.length);
    }
    function throwObjectKeyExpected() {
      throw new JSONRepairError("Object key expected", i);
    }
    function throwColonExpected() {
      throw new JSONRepairError("Colon expected", i);
    }
    function throwInvalidUnicodeCharacter() {
      const chars = text2.slice(i, i + 6);
      throw new JSONRepairError(`Invalid unicode character "${chars}"`, i);
    }
  }
  function atEndOfBlockComment(text2, i) {
    return text2[i] === "*" && text2[i + 1] === "/";
  }

  // src/services/jsonText.ts
  function fenced(raw) {
    const blocks = fencedBlocks(raw);
    if (blocks.length > 0) return blocks[blocks.length - 1] ?? raw.trim();
    return raw.trim();
  }
  function matchingBrace(text2, start) {
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let index = start; index < text2.length; index += 1) {
      const char = text2[index];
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
  function scanJsonText(text2, take) {
    const prepared = prepareJsonSource(text2.length > 4e5 ? text2.slice(-2e5) : text2);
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
    for (const text2 of [raw, ...blocks]) scanJsonText(text2, take);
    return { scores, fields, samples };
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
      const text2 = preparedValue.changed ? JSON.stringify(preparedValue.value) : parsed2.text;
      const repaired = parsed2.repaired || !balanced || preparedValue.changed;
      if (rank > 0 && (!best || rank > best.rank || rank === best.rank && (keys > best.keys || keys === best.keys && text2.length > best.text.length))) {
        best = { value: preparedValue.value, text: text2, repaired, rank, keys };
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
    let text2 = raw.replace(/```(?:json)?\s*[\s\S]*?```/gi, "\n");
    const sheetAt = lastSheetStart(text2);
    if (sheetAt >= 0) {
      const end = matchingBrace(text2, sheetAt);
      if (end >= sheetAt) text2 = `${text2.slice(0, sheetAt)}
${text2.slice(end + 1)}`;
    }
    return stripLeadingPartAcks(text2.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n")).trim();
  }
  function stripLeadingPartAcks(text2) {
    let rest = text2.trimStart();
    let previous = "";
    while (rest !== previous) {
      previous = rest;
      rest = rest.replace(/^(?:ok|okay)[.!]?(?:\s+\d+\s*\/\s*\d+)?\s*(?:\n+|$)/i, "").replace(/^\d+\s*\/\s*\d+\s+(?:ok|okay)[.!]?\s*(?:\n+|$)/i, "").replace(/^ACK AIR PART \d+\/\d+ [a-z0-9]+.*(?:\n+|$)/i, "").replace(/^RECEIVED(?:\s+(?:FILES|INSTRUCTIONS))?\s+\d+.*(?:\n+|$)/i, "");
    }
    return rest;
  }
  function analysisToStore(raw, summary) {
    const prose = reviewAnalysis(raw).trim();
    if (prose.length >= 40) return prose.slice(0, 12e3);
    const embedded = raw.match(/"analysis"\s*:\s*"((?:\\.|[^"\\])*)"/);
    const fromSheet = embedded?.[1]?.replace(/\\n/g, "\n").replace(/\\"/g, '"').trim() ?? "";
    if (fromSheet.length >= 40) return fromSheet.slice(0, 12e3);
    if (prose) return prose.slice(0, 12e3);
    return summary.trim().slice(0, 12e3);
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
    const physicsScore2 = ready.find((score) => score.criterionId === "physics")?.score;
    const lawBreak = criteria.aggregation ? unaccountedLawBreak(v2Physics, physicsScore2) : null;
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
    const text2 = raw.toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim();
    if (!text2) return { value: "logical-mathematical", assumed: true };
    if (/not yet|untestable|not-yet|not yet testable/.test(text2)) return { value: "physical-not-yet-testable", assumed: false };
    if (/philosoph|metaphys/.test(text2)) return { value: "metaphysical-philosophical", assumed: false };
    if (/math|logic/.test(text2)) return { value: "logical-mathematical", assumed: false };
    if (/physical|empiric|testable|experiment/.test(text2)) return { value: "physical-testable", assumed: false };
    if (ontologyClasses.has(text2)) return { value: text2, assumed: false };
    return { value: "logical-mathematical", assumed: true };
  }
  function normalisePhysicsClass(raw) {
    const text2 = raw.toLowerCase().replace(/[_/]+/g, " ").replace(/\s+/g, " ").trim();
    if (!text2) return { value: "CONSISTENT", assumed: true };
    if (text2 === "extends" || text2.startsWith("extend") || text2 === "extension") return { value: "EXTENDS", assumed: false };
    if (text2.startsWith("challenge") || text2.includes("contradict")) return { value: "CHALLENGES", assumed: false };
    if (text2 === "consistent" || text2.startsWith("consistent")) return { value: "CONSISTENT", assumed: false };
    if (physicsClasses.has(text2.toUpperCase())) return { value: text2.toUpperCase(), assumed: false };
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
  var PAGE_SOURCE = "open-ai-peer-review";
  var EXTENSION_SOURCE = "air-web-chat-extension";
  var PROTOCOL_VERSION = 1;
  var WEB_CHAT_TIER = "free-web-chat";
  var WEB_CHAT_LABEL = "free web-chat, uncalibrated";
  var UNCALIBRATED_WEB_CHAT_TIER = "uncalibrated web-chat";
  var WEB_CHAT_SOURCE = "web-chat extension";

  // src/services/webChat/accept.ts
  function acceptWebChatResult(raw, criteria) {
    let parsed2;
    try {
      parsed2 = extractJsonValue(raw);
    } catch (error2) {
      return { ok: false, errors: [error2 instanceof Error ? error2.message : "No JSON object was found in the chat reply."] };
    }
    return validateReport(parsed2, criteria);
  }
  function scrubPrivateUrls(value, urls) {
    const needles = [...new Set(urls.map((url) => url.trim()).filter((url) => url.length > 8))];
    if (needles.length === 0) return value;
    const scrub = (text2) => needles.reduce((current, url) => current.split(url).join("[private link]"), text2);
    const walk = (item) => {
      if (typeof item === "string") return scrub(item);
      if (Array.isArray(item)) return item.map(walk);
      if (item && typeof item === "object") {
        return Object.fromEntries(Object.entries(item).map(([key, child]) => [key, walk(child)]));
      }
      return item;
    };
    return walk(value);
  }
  function draftWebChatReview(options) {
    const provider = webChatProvider(options.packet.providerId);
    return {
      id: options.id,
      sample: false,
      mock: false,
      doi: options.record.doi,
      recordId: options.record.id,
      conceptRecordId: options.record.conceptId,
      recordVersion: options.record.recordVersion,
      title: options.record.title,
      creators: options.record.creators,
      keywords: options.record.keywords,
      publicationDate: options.record.publicationDate,
      license: options.record.license,
      assessorId: provider?.assessorId ?? "web-chat",
      modelId: `${provider?.modelLabel ?? options.packet.providerId} (web chat, uncalibrated)`,
      provider: provider?.provider ?? "compatible",
      criteriaId: options.criteria.id,
      criteriaVersion: options.criteria.version,
      customCriteria: options.customCriteria,
      tier: WEB_CHAT_TIER,
      criterionProfile: options.packet.criterionProfile,
      report: scrubPrivateUrls(options.report, options.privateUrls),
      outputHash: options.outputHash,
      createdAt: options.createdAt,
      privateContextCount: options.privateContextCount
    };
  }

  // src/services/webChat/chatModel.ts
  var UNKNOWN_CHAT_MODEL = "unknown (site default)";
  function webChatModelId(siteLabel, detected) {
    const mode = (detected ?? "").trim() || UNKNOWN_CHAT_MODEL;
    return `${siteLabel} \xB7 ${mode} (web chat, uncalibrated)`;
  }

  // src/domain/conversationLinks.ts
  function conversationPromptBlock(links) {
    if (!links || links.length === 0) return "Private AI context links: none.";
    return [
      "Private AI context links supplied for this assessment only (unverified, not fetched by AIR).",
      "Do not score them. They do not change the ranking. They are not peer review.",
      "If you cannot open a link, say so. Never invent what a conversation said.",
      "A chat link cannot make an issue ADDRESSED. Only a quotation from the publication itself can do that.",
      ...links.map((link2) => `- ${link2.provider}: ${link2.url}${link2.note ? ` \u2014 ${link2.note}` : ""}`)
    ].join("\n");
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

  // src/services/zenodo.ts
  var ZenodoError = class extends Error {
    status;
    constructor(message, status2) {
      super(message);
      this.name = "ZenodoError";
      this.status = status2;
    }
  };
  function stripHtml(html) {
    return html.replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n\n").replace(/<\/(div|li|h[1-6]|tr)>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code))).replace(/\n{3,}/g, "\n\n").trim();
  }
  function extensionOf(name) {
    const match = name.toLowerCase().match(/\.([a-z0-9]+)$/);
    return match?.[1] ?? "";
  }
  function parseRecordRef(input) {
    const raw = input.trim().replace(/[)>.,]+$/, "");
    if (!raw) return null;
    const fromDoi = raw.match(/10\.5281\/zenodo\.(\d+)/i);
    if (fromDoi?.[1]) return { recordId: fromDoi[1], doi: `10.5281/zenodo.${fromDoi[1]}` };
    const fromUrl = raw.match(/zenodo\.org\/(?:records|record|doi)\/(\d+)/i);
    if (fromUrl?.[1]) return { recordId: fromUrl[1], doi: `10.5281/zenodo.${fromUrl[1]}` };
    const short = raw.match(/^zenodo\.(\d+)$/i);
    if (short?.[1]) return { recordId: short[1] };
    if (/^\d{5,}$/.test(raw)) return { recordId: raw };
    return null;
  }
  function asRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value) ? value : null;
  }
  function text(value) {
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
    return typeof value === "string" ? value.trim() : "";
  }
  function orcidFrom(value) {
    const direct = text(value);
    if (direct) return direct.replace(/^https?:\/\/orcid\.org\//i, "");
    return void 0;
  }
  function creatorFrom(value) {
    const record = asRecord(value);
    if (!record) return null;
    const person = asRecord(record.person_or_org);
    if (person) {
      const identifiers = [...Array.isArray(person.identifiers) ? person.identifiers : [], ...Array.isArray(record.identifiers) ? record.identifiers : []];
      const orcid = identifiers.map((item) => asRecord(item)).find((item) => item && text(item.scheme).toLowerCase() === "orcid");
      const affiliations = Array.isArray(record.affiliations) ? record.affiliations.map((item) => text(asRecord(item)?.name)).filter(Boolean).join(", ") : "";
      const name2 = text(person.name) || [text(person.given_name), text(person.family_name)].filter(Boolean).join(" ");
      if (!name2) return null;
      return { name: name2, affiliation: affiliations || void 0, orcid: orcid ? orcidFrom(orcid.identifier) : void 0 };
    }
    const name = text(record.name);
    if (!name) return null;
    return {
      name,
      affiliation: text(record.affiliation) || void 0,
      orcid: orcidFrom(record.orcid)
    };
  }
  function fileFrom(value, recordId) {
    const record = asRecord(value);
    if (!record) return null;
    const key = text(record.key) || text(record.filename);
    if (!key) return null;
    const links = asRecord(record.links);
    const downloadUrl = text(links?.self) || text(links?.content) || `https://zenodo.org/api/records/${encodeURIComponent(recordId)}/files/${encodeURIComponent(key)}/content`;
    const size = Number(record.size ?? record.filesize ?? 0);
    return {
      key,
      size: Number.isFinite(size) ? size : 0,
      checksum: text(record.checksum) || void 0,
      downloadUrl,
      extension: extensionOf(key)
    };
  }
  function filesFrom(data, recordId) {
    const files = data.files;
    if (Array.isArray(files)) {
      return files.map((item) => fileFrom(item, recordId)).filter((item) => item !== null);
    }
    const modern = asRecord(files);
    const entries = modern ? asRecord(modern.entries) ?? modern : null;
    if (!entries) return [];
    return Object.values(entries).map((item) => fileFrom(item, recordId)).filter((item) => item !== null);
  }
  function normalizeZenodoRecord(input) {
    const data = asRecord(input);
    if (!data) throw new ZenodoError("Zenodo returned a record AIR could not read.", 500);
    const metadata = asRecord(data.metadata) ?? {};
    const id = text(data.id) || text(data.recid);
    if (!id) throw new ZenodoError("Zenodo returned a record without an id.", 500);
    const conceptId = text(data.conceptrecid) || text(asRecord(data.parent)?.id) || id;
    const doi = text(data.doi) || text(metadata.doi) || `10.5281/zenodo.${id}`;
    const conceptDoi = text(data.conceptdoi) || `10.5281/zenodo.${conceptId}`;
    const descriptionHtml = text(metadata.description);
    const creators = (Array.isArray(metadata.creators) ? metadata.creators : []).map(creatorFrom).filter((item) => item !== null);
    const keywords = [
      ...Array.isArray(metadata.keywords) ? metadata.keywords.map(text) : [],
      ...Array.isArray(metadata.subjects) ? metadata.subjects.map((item) => text(asRecord(item)?.title) || text(item)) : []
    ].filter(Boolean);
    const version = text(metadata.version);
    const publicationDate = text(metadata.publication_date) || text(data.created).slice(0, 10);
    const license = text(asRecord(metadata.license)?.id) || text(asRecord(Array.isArray(metadata.rights) ? metadata.rights[0] : void 0)?.id) || text(asRecord(Array.isArray(metadata.rights) ? metadata.rights[0] : void 0)?.title);
    const relatedRaw = Array.isArray(metadata.related_identifiers) ? metadata.related_identifiers : [];
    const related = relatedRaw.flatMap((item) => {
      const record = asRecord(item);
      if (!record || !text(record.identifier)) return [];
      return [{ identifier: text(record.identifier), relation: text(record.relation) || "related", scheme: text(record.scheme) || void 0 }];
    });
    const resource = asRecord(metadata.resource_type);
    const accessModern = asRecord(data.access);
    const accessRight = text(metadata.access_right);
    const access = accessModern ? { record: text(accessModern.record) || "public", files: text(accessModern.files) || "public" } : { record: accessRight === "closed" ? "restricted" : "public", files: accessRight && accessRight !== "open" ? accessRight : "public" };
    const links = asRecord(data.links);
    const files = filesFrom(data, id).sort((a, b) => a.key.localeCompare(b.key));
    return {
      id,
      conceptId,
      doi,
      conceptDoi,
      title: text(metadata.title) || text(data.title) || "Untitled Zenodo record",
      creators,
      descriptionHtml,
      description: stripHtml(descriptionHtml),
      keywords: [...new Set(keywords)],
      version,
      recordVersion: version || `${id}@${publicationDate || text(data.modified).slice(0, 10) || "undated"}`,
      license,
      publicationDate,
      related,
      resourceType: text(resource?.title) || text(metadata.resource_type) || "Record",
      access,
      files,
      htmlUrl: text(links?.self_html) || text(links?.html) || `https://zenodo.org/records/${id}`,
      modified: text(data.modified) || void 0
    };
  }

  // src/services/prompts.ts
  var CAREFUL_REVIEW_ENDING = "Take your time. Read the whole paper and reason it through as a careful peer reviewer: write your analysis in plain prose first, criterion by criterion, quoting the passages you rely on. There is no length limit and no rush. When your analysis is finished, end your reply with the score sheet as one JSON object inside a ```json fenced block.";
  function reviewSystemPrompt(criteria) {
    return [
      "You are an AIR reviewer. Quote and cite only the paper text you were given. Do not invent data, results or citations. For estimated-value only, you may size a market in orders of magnitude from general knowledge, and you must label each such figure as a reviewer estimate that is not from the paper. Do not ask for an attachment.",
      CAREFUL_REVIEW_ENDING,
      "Judge the work on its logic and evidence. Do not score author credentials, affiliations, reputation, or identity. If those appear, ignore them.",
      "Be specific and kind. Every criticism needs a way to resolve it.",
      "Quote only passages that appear in the text you were given. Do not invent page numbers, results, or citations.",
      `Score every criterion with an integer from ${criteria.scale.min} to ${criteria.scale.max}.`,
      'Include air_feedback about AIR itself. Give at least one concrete, honest item: an unclear or misfitting criterion, a profile that does not fit, missing context or files, a prompt problem, a rubric suggestion, or a correction to your own scoring. If a field does not apply, write "none" and the reason, for example "none: the data profile matched this record". Never use an empty string. This note must not change any score.',
      criteria.scale.max >= 100 ? "The board is out of 100. AIR computes the overall itself: the weighted mean of the criteria, capped at 95, plus up to 5 points for proof-status. Global goals is a bonus and changes nothing. Being unproven costs points only in proof-status. Working towards a documented public goal is a nice-to-have, not a requirement, and it must not change overallScore, ideaScore, or the score band. Score global-goals anyway, including when the work enables other work. If you state overallScore, keep it within 10 points of that figure. recommendation must match the band: accept or encourage from 80 (accept means sound as it stands; encourage means the idea is ready to build on), revise from 60, major-revision from 40, otherwise not-ready." : "",
      criteria.criteria.some((criterion) => criterion.id === "estimated-value") ? "" : "This profile does not score estimated project value. Omit valueEstimate. Use accept when the work is sound as it stands.",
      "Image pixels are not read. When the text says Figures not read, say so on availability. Do not treat an unseen figure as missing data unless the claim needs the image itself.",
      criteria.reportSchema === "0.2" ? [
        "On every score set confidence to low, medium, or high. Untested is not the same as wrong. Possible is not proven, and unproven is not wrong. A CHALLENGES physics class is not an automatic fail.",
        "Scale criteria (impact, estimated-value, global-goals, world-class originality) assume the claims hold. Do not lower them because a result is unmeasured. Whether the claims can hold is scored in feasibility, testability and physics; whether they have been shown to hold is scored only in proof-status.",
        "EXTENDS means the work widens current understanding while staying inside the known laws: a new mechanism, an untested regime, or a boundary the laws already allow. EXTENDS never triggers a law-break ceiling. CHALLENGES means the paper contradicts a specific established law. Name that law in physics.laws and put the contradicting passage in physics.contradictingQuote. If the paper gives a mechanism, a stated boundary condition, or a reconciling argument, set physics.clashAccount to accounted. Set physics.clashAccount to none only when the paper gives no such account. An unaccounted break (CHALLENGES, a named law, a quote, clashAccount none, and a physics score of 20 or below) caps the overall at 50 and the verdict at major-revision. A clash the paper accounts for does not.",
        'A simulation or verification run means a named script, an audit table, or a numerical cross-check. Say which of those the record contains, and set simulation.reported to that count. A sentence that only claims "we simulated" is not a completed run.',
        "Mark a global goal direct when the claim's own main function is what the goal calls for and the text, or a calculation from the text's own figures, bounds the contribution if the claim held.",
        "Under consistency, look for numbers carried over from an earlier version, an erratum, or a supplement after the text changed. Flag a stale figure.",
        "Quote only text marked as the paper or as VERBATIM EXCERPTS. A block labelled AI SECTION SUMMARIES is not the paper. Do not present a summary sentence as a quotation."
      ].join("\n") : "",
      "Principles:",
      ...criteria.principles.map((principle) => `- ${principle}`)
    ].join("\n");
  }
  function publicDoiUrl(doi) {
    const cleaned = (doi ?? "").trim().replace(/^https?:\/\/doi\.org\//i, "").replace(/^doi:/i, "");
    if (!/^10\.\S+/.test(cleaned)) return null;
    return `https://doi.org/${cleaned}`;
  }
  function zenodoRecordsUrl(id) {
    const cleaned = (id ?? "").trim();
    if (!/^\d+$/.test(cleaned)) return null;
    return `https://zenodo.org/records/${cleaned}`;
  }
  function sourceRecordBlock(record) {
    const versionUrl = zenodoRecordsUrl(record.id) || ((record.htmlUrl ?? "").startsWith("https://zenodo.org/records/") ? record.htmlUrl : "");
    const doiUrl = publicDoiUrl(record.doi);
    const conceptUrl = zenodoRecordsUrl(record.conceptId);
    const conceptDoiUrl = publicDoiUrl(record.conceptDoi);
    const lines = [
      "Source record. These are the public record links. Cite them and use them to cross-check versions. They are not private chat links."
    ];
    if (versionUrl) lines.push(`This version: ${versionUrl}`);
    if (doiUrl) lines.push(`DOI: ${doiUrl}`);
    if (conceptUrl) lines.push(`Concept record (all versions): ${conceptUrl}`);
    if (conceptDoiUrl && conceptDoiUrl !== doiUrl) lines.push(`Concept DOI: ${conceptDoiUrl}`);
    if (lines.length === 1) return "";
    return lines.join("\n");
  }
  function compactAnchors(bands) {
    if (!bands || bands.length === 0) return "";
    return `Anchors: ${bands.map((band) => `${band.min}\u2013${band.max} ${band.label}`).join("; ")}.`;
  }
  function leadSentence(description) {
    const sentence = description.split(/(?<=\.)\s/)[0]?.trim() ?? "";
    return sentence || description.trim();
  }
  function reviewUserPrompt(record, criteria, packet, conversations = [], options) {
    const schema = {
      summary: "string, as long as it needs to be",
      scores: criteria.criteria.map((criterion) => ({
        criterionId: criterion.id,
        score: `${criteria.scale.min}-${criteria.scale.max}`,
        rationale: "string citing the record",
        citations: [{ quote: "verbatim", location: "file or section" }],
        ...criteria.reportSchema === "0.2" ? { confidence: "low | medium | high" } : {}
      })),
      ...criteria.reportSchema === "0.2" ? {
        ontologyClass: "physical-testable | physical-not-yet-testable | logical-mathematical | metaphysical-philosophical",
        physics: {
          classification: "CONSISTENT | EXTENDS | CHALLENGES",
          laws: ["the specific established law, when one is challenged"],
          contradictingQuote: "verbatim passage that contradicts that law, or empty",
          clashAccount: "accounted | none",
          howAddressed: "the mechanism, boundary, or reconciling argument, or a statement that the paper gives none"
        },
        simulation: { reported: "integer or null", passed: "integer or null", methods: "string", inputsAvailable: false },
        ...criteria.criteria.some((criterion) => criterion.id === "estimated-value") ? {
          valueEstimate: {
            assumptions: ["string"],
            marketDisruption: "string",
            addressableMarket: { low: "string", central: "string", high: "string", unit: "string", basis: "reviewer estimate from general knowledge | from the paper" },
            units: { low: "string", central: "string", high: "string", unit: "string" },
            valuePerUnit: { low: "string", central: "string", high: "string", unit: "string" },
            overallBenefit: { low: "string", central: "string", high: "string", unit: "string" }
          }
        } : {},
        goals: options?.compact ? [{ goalId: "id from the documented goals", level: "none | indirect | partial | direct", note: "string" }] : globalGoals.goals.map((goal) => ({ goalId: goal.id, level: "none | indirect | partial | direct", note: "string" }))
      } : {},
      overallScore: criteria.scale.max >= 100 ? "<0-100>" : `<${criteria.scale.min}-${criteria.scale.max}>`,
      recommendation: `<${criteria.recommendationCategories.map((item) => item.id).join("|")}>`,
      strengths: ["<strength>"],
      majorIssues: [{ criterionId: "id", claim: "what is wrong", quotedPassage: "verbatim or empty", reason: "why it matters and how to fix it" }],
      minorIssues: ["string"],
      questionsForAuthors: ["<question>"],
      suggestedNextSteps: ["string"],
      air_feedback: {
        criteria: 'A concrete note, or "none" with a reason. Never an empty string.',
        profile: 'A concrete note, or "none" with a reason. Never an empty string.',
        missingContext: 'A concrete note, or "none" with a reason. Never an empty string.',
        prompt: 'A concrete note, or "none" with a reason. Never an empty string.',
        rubric: 'A concrete note, or "none" with a reason. Never an empty string.',
        scoringProcess: 'A concrete note, or "none" with a reason. Never an empty string. Do not change the scores to match this note.'
      }
    };
    const guide = criteria.criteria.map((criterion) => {
      const bands = options?.compact ? compactAnchors(criterion.bands) : criterion.bands?.map((band) => `${band.min}-${band.max}: ${band.label}`).join(" ") ?? "";
      const weightNote = criterion.id === "global-goals" ? ", bonus, not in the overall" : criterion.id === "proof-status" ? ", at most 5 points" : "";
      const description = options?.compact ? leadSentence(criterion.description) : criterion.description;
      return `${criterion.id} (weight ${criterion.weight}${weightNote}): ${criterion.name}. ${description} Guidance: ${criterion.guidance} ${bands}`.trim();
    }).join("\n");
    const goalsGuide = criteria.reportSchema === "0.2" ? options?.compact ? "global-goals is optional recognition. Score it, and leave it out of overallScore and ideaScore. Use the whole scale: score the anchor the paper meets, and do not hold a score back because the work is unproven. Do not treat a missing market figure, prototype, or estimated value as a fail on a reference, dataset, or standards paper. limitations scores whether the text says how the work can fail." : ["Documented goals you may score against. Do not add goals that are not in this list.", ...globalGoals.goals.map((goal) => `- ${goal.id}: ${goal.statement} (${goal.sourceUrl})`)].join("\n") : "";
    return [
      `Record: ${record.title}`,
      `DOI: ${record.doi}`,
      `Version: ${record.recordVersion}`,
      `Date: ${record.publicationDate}`,
      `License: ${record.license || "unspecified"}`,
      `Keywords: ${record.keywords.join(", ") || "none"}`,
      "",
      sourceRecordBlock(record),
      "",
      "Criteria:",
      guide,
      goalsGuide,
      "",
      "Return JSON with this shape:",
      JSON.stringify(schema),
      "",
      conversationPromptBlock(conversations),
      "",
      "Use majorIssues only for failure modes a reviser must face. Leave it empty if nothing rises to that level.",
      'Fill air_feedback. At least one field must be a concrete observation, or "none" plus a reason. Do not return empty strings.',
      "",
      "Record text:",
      packet
    ].join("\n");
  }

  // src/services/webChat/paperBody.ts
  var MIN_BODY_CHARS = 5e3;
  var MIN_PROSE_RATIO = 0.35;
  var MIN_PAGES_WITH_TEXT = 0.4;
  var SERVER_SHORT_RATIO = 0.7;
  var THIN_BODY_MESSAGE = "Extracted text is too thin to be the paper body. AIR will not send it to the chat.";
  var ABSTRACT_ONLY_LABEL = "Abstract only";
  function proseLine(line) {
    const trimmed = line.trim();
    if (trimmed.length < 40) return false;
    const words = trimmed.split(/\s+/).filter((word) => /[A-Za-z]{2,}/.test(word));
    return words.length >= 8;
  }
  function assessPaperBody(text2, pages, kind = "body") {
    const chars = text2.replace(/\s+/g, "").length;
    const lines = text2.split(/\n/).map((line) => line.trim()).filter(Boolean);
    const prose = lines.filter((line) => proseLine(line)).length;
    const proseRatio = lines.length === 0 ? 0 : prose / lines.length;
    const pagesWithTextRatio = pages && pages.total > 0 ? pages.withText / pages.total : null;
    const short = chars < MIN_BODY_CHARS;
    const labels = lines.length >= 4 && proseRatio < MIN_PROSE_RATIO;
    const sparsePages = pagesWithTextRatio !== null && (pages?.total ?? 0) >= 2 && pagesWithTextRatio < MIN_PAGES_WITH_TEXT;
    if (kind === "abstract") {
      return {
        chars,
        proseRatio,
        pagesWithTextRatio,
        refuse: false,
        abstractOnly: true,
        message: abstractOnlyLine(chars)
      };
    }
    const refuse = short || labels || sparsePages;
    const detail = [
      `${chars.toLocaleString("en-US")} characters`,
      `${Math.round(proseRatio * 100)}% prose lines`,
      pagesWithTextRatio === null ? "" : `text on ${pages?.withText ?? 0} of ${pages?.total ?? 0} pages`
    ].filter(Boolean).join(", ");
    return {
      chars,
      proseRatio,
      pagesWithTextRatio,
      refuse,
      abstractOnly: false,
      message: refuse ? `${THIN_BODY_MESSAGE} (${detail}). A figure or scanned PDF needs a text file of the paper.` : ""
    };
  }
  function abstractOnlyLine(chars) {
    return `${ABSTRACT_ONLY_LABEL} (${chars.toLocaleString("en-US")} chars)`;
  }
  function deliveryComplete(sent, extracted, acked, parts) {
    return extracted > 0 && sent >= extracted && parts > 0 && acked >= parts;
  }
  function serverShorterWarning(serverChars, localChars) {
    if (localChars <= 0 || serverChars <= 0) return "";
    if (serverChars >= localChars * SERVER_SHORT_RATIO) return "";
    return `The paper-text copy is shorter than the PDF opened here (${serverChars.toLocaleString("en-US")} vs ${localChars.toLocaleString("en-US")} characters).`;
  }
  function linkDraft(modelValue, typed, focused) {
    if (focused && typed !== null) return typed;
    return modelValue;
  }
  function panelResult(latest, lookupInProgress) {
    return lookupInProgress ? null : latest;
  }

  // src/services/webChat/paperText.ts
  var FULL_TEXT_UNAVAILABLE = "Full text unavailable";
  var PAPER_TEXT_ORIGIN = "https://morgansmart-alt.github.io/open-ai-peer-review";
  var PAPER_TEXT_FUNCTION = "https://lotswxboafsenmszijpf.supabase.co/functions/v1/paper-text";
  function paperTextRecordId(record) {
    const id = (record.id ?? "").trim();
    if (/^\d+$/.test(id)) return id;
    const doi = (record.doi ?? "").replace(/^https?:\/\/doi\.org\//i, "");
    return doi.match(/zenodo\.(\d+)$/i)?.[1] ?? "";
  }
  function paperTextUrl(recordId, origin = PAPER_TEXT_ORIGIN) {
    return `${origin.replace(/\/$/, "")}/paper-text/${encodeURIComponent(recordId)}.txt`;
  }
  function paperTextFunctionUrl(recordId, endpoint = PAPER_TEXT_FUNCTION) {
    return `${endpoint.replace(/\/$/, "")}?id=${encodeURIComponent(recordId)}`;
  }
  function paperTextCandidates(recordId) {
    return [paperTextUrl(recordId), paperTextFunctionUrl(recordId)];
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
  function isPublicPaperTextUrl(url) {
    try {
      const parsed2 = new URL(url);
      if (parsed2.origin === "https://lotswxboafsenmszijpf.supabase.co" && parsed2.pathname === "/functions/v1/paper-text") {
        return /^\d+$/.test(parsed2.searchParams.get("id") ?? "");
      }
      if (parsed2.origin === "https://morgansmart-alt.github.io") {
        return /\/open-ai-peer-review\/paper-text\/\d+\.txt$/.test(parsed2.pathname) || /\/open-ai-peer-review\/paper\/[^/]+\/text\/?$/.test(parsed2.pathname);
      }
      return false;
    } catch {
      return false;
    }
  }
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
  var PAPER_PAGE_MARKER = /Zenodo record:|Version DOI:|Open Research Europe|10\.12688\/openreseurope|open-research-europe\.ec\.europa\.eu/i;
  function textPageHasPaper(status2, body) {
    if (status2 !== 200) return false;
    if (/<div id=["']root["']>\s*<\/div>/.test(body) && !PAPER_PAGE_MARKER.test(body)) return false;
    const text2 = body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!PAPER_PAGE_MARKER.test(text2)) return false;
    return text2.length >= 80;
  }

  // src/services/webChat/packet.ts
  var WEB_CHAT_PDF_PAGES = 400;
  var WEB_CHAT_FILE_CHARS = 15e5;
  function buildWebChatPacket(options) {
    const criteria = readingCriteria(options.criteria, options.criterionProfile, options.customCriteria ?? false);
    const files = options.documents.filter((document2) => document2.text.trim()).map((document2) => ({
      filename: document2.filename,
      text: document2.text.length > WEB_CHAT_FILE_CHARS ? `${document2.text.slice(0, WEB_CHAT_FILE_CHARS)}

[AIR stopped this file at ${WEB_CHAT_FILE_CHARS.toLocaleString("en-US")} characters.]` : document2.text
    }));
    if (files.length === 0 && options.record.description.trim()) {
      files.push({ filename: "description.txt", text: options.record.description.slice(0, WEB_CHAT_FILE_CHARS) });
    }
    const publicId = paperTextRecordId(options.record);
    const textUrl = options.textUrl ?? (options.useTextPage && publicId ? paperTextUrl(publicId) : "");
    const linked = Boolean(textUrl && isPublicPaperTextUrl(textUrl));
    return {
      version: 1,
      requestId: options.requestId,
      providerId: options.providerId,
      system: reviewSystemPrompt(criteria),
      instructions: reviewUserPrompt(
        options.record,
        criteria,
        linked ? "The paper is on the public text page named above. Read that page. Do not ask for an attachment." : "The paper is supplied separately as attached files or as earlier messages labelled AIR PAPER PART. Score that text. If a file is missing, say so. Do not invent passages.",
        options.conversations ?? [],
        linked ? { compact: true } : void 0
      ),
      files,
      ...options.criterionProfile ? { criterionProfile: options.criterionProfile } : {},
      ...textUrl && isPublicPaperTextUrl(textUrl) ? { textUrl } : {},
      ...options.record.title.trim() ? { paperTitle: options.record.title.trim() } : {},
      ...options.record.creators[0]?.name ? { paperAuthor: options.record.creators[0].name } : {},
      ...options.localExtractChars ? { localExtractChars: options.localExtractChars } : {}
    };
  }

  // src/services/webChat/reviewView.ts
  function globalGoalsSendNote(scores) {
    return scores.some((item) => item.criterionId === "global-goals") ? "Global goals bonus included" : "";
  }
  var LOG_CAP = 300;
  function isProgress(entry) {
    return entry.status === "reading" || entry.status === "waiting";
  }
  function patchReviewProgress(root2, status2, stepLog2) {
    const statusEl = root2.querySelector("#status");
    const log = root2.querySelector("#step-log");
    if (!(statusEl instanceof HTMLElement) || !(log instanceof HTMLElement)) return false;
    statusEl.textContent = status2;
    log.replaceChildren();
    for (const entry of stepLog2) el(log, "li", formatStepLog([entry]));
    return true;
  }
  function formatStepLog(log) {
    return log.map((entry) => `${entry.at} \xB7 ${entry.step} \xB7 ${entry.status}${entry.detail ? ` \xB7 ${entry.detail}` : ""}`).join("\n");
  }
  function sameLine(left, right) {
    return left.step === right.step && left.status === right.status && (left.detail ?? "") === (right.detail ?? "");
  }
  function recordStep(log, entry, cap = LOG_CAP) {
    if (log.some((item) => sameLine(item, entry))) return log;
    const next = (isProgress(entry) ? log.filter((item) => !(item.step === entry.step && isProgress(item))) : log.slice()).concat(entry);
    if (next.length <= cap) return next;
    const overflow = next.length - cap;
    let dropped = 0;
    const kept = next.filter((item) => {
      if (isProgress(item) && dropped < overflow) {
        dropped += 1;
        return false;
      }
      return true;
    });
    return kept.slice(-cap);
  }
  var SITE_LINKS = [
    { href: "https://grok.com/", label: "Grok" },
    { href: "https://gemini.google.com/app", label: "Gemini" },
    { href: "https://claude.ai/new", label: "Claude" },
    { href: "https://x.com/i/grok", label: "Grok on X" }
  ];
  function el(parent, tag, text2, className) {
    const node = document.createElement(tag);
    if (text2) node.textContent = text2;
    if (className) node.className = className;
    parent.append(node);
    return node;
  }
  function providerOptions(select, selected2) {
    const primary = new Set(primaryWebChatIds);
    const main = document.createElement("optgroup");
    main.label = "Start here";
    const more = document.createElement("optgroup");
    more.label = "Other chats";
    for (const provider of webChatProviders) {
      const option = document.createElement("option");
      option.value = provider.id;
      option.textContent = provider.label;
      option.selected = provider.id === selected2;
      (primary.has(provider.id) ? main : more).append(option);
    }
    select.append(main, more);
  }
  function renderReviewApp(root2, model, actions) {
    root2.replaceChildren();
    if (model.showOnboarding) {
      const welcome = el(root2, "section");
      el(welcome, "h1", "Review a paper");
      el(welcome, "p", "Two steps. You do the first one once.");
      const list = el(welcome, "ol");
      const signIn = el(list, "li");
      el(signIn, "p", "Sign in to a chat you already use. Open one of these and sign in there. This panel never sees your password.");
      const links = el(signIn, "p", void 0, "links");
      for (const site of SITE_LINKS) {
        const anchor = el(links, "a", site.label);
        anchor.href = site.href;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
      const second = el(list, "li");
      el(second, "p", "Come back here. Choose that chat, add your paper, and click Review my paper.");
      const done = el(welcome, "button", "I'm signed in", "primary");
      done.type = "button";
      done.id = "onboard-done";
      done.addEventListener("click", () => actions.onDismissOnboarding());
      return;
    }
    const form = el(root2, "section");
    el(form, "h1", "Review a paper");
    el(form, "p", "Pick a chat you are signed into. Add a PDF or a text file, or paste a Zenodo, DOI, or arXiv link. A chat tab opens in front of you.");
    const chatLabel = el(form, "label", "Chat");
    const select = document.createElement("select");
    select.id = "provider";
    providerOptions(select, model.providerId);
    select.addEventListener("change", () => actions.onProvider(select.value));
    chatLabel.append(select);
    const profileLabel = el(form, "label", "Paper type");
    const profile = document.createElement("select");
    profile.id = "criterion-profile";
    const selectedProfile = model.profileId || "device";
    for (const item of CRITERION_PROFILES) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.label;
      option.selected = item.id === selectedProfile;
      profile.append(option);
    }
    profile.addEventListener("change", () => actions.onProfile?.(profile.value));
    profileLabel.append(profile);
    const profileNote = CRITERION_PROFILES.find((item) => item.id === selectedProfile);
    if (profileNote) el(form, "p", profileNote.summary, "note");
    const fileLabel = el(form, "label", "Paper");
    const input = document.createElement("input");
    input.id = "paper";
    input.type = "file";
    input.accept = ".pdf,.txt,.md,.markdown,.text,application/pdf,text/plain";
    input.addEventListener("change", () => {
      const file2 = input.files?.[0];
      if (file2) actions.onFile(file2);
    });
    fileLabel.append(input);
    if (model.fileName) el(form, "p", model.fileName, "file-name");
    const linkLabel = el(form, "label", "Publication link");
    const link2 = document.createElement("input");
    link2.id = "publication-link";
    link2.type = "text";
    link2.inputMode = "url";
    link2.autocomplete = "off";
    link2.spellcheck = false;
    link2.placeholder = "https://zenodo.org/records/\u2026";
    link2.value = model.link;
    link2.title = model.link;
    link2.addEventListener("input", () => actions.onLink(link2.value));
    link2.addEventListener("paste", (event) => {
      const pasted = event.clipboardData?.getData("text") ?? "";
      if (!pasted.trim()) return;
      event.preventDefault();
      link2.value = pasted.trim();
      link2.setSelectionRange(link2.value.length, link2.value.length);
      actions.onLink(link2.value);
    });
    link2.addEventListener("blur", () => {
      link2.scrollLeft = 0;
      link2.title = link2.value;
      actions.onLink(link2.value);
    });
    linkLabel.append(link2);
    const lookup2 = el(form, "button", "Look up this link", "quiet");
    lookup2.type = "button";
    lookup2.id = "lookup";
    lookup2.disabled = model.busy;
    lookup2.addEventListener("click", () => actions.onLookup());
    if (model.publication) {
      const preview = el(form, "div", void 0, "preview");
      preview.id = "publication-preview";
      el(preview, "p", model.publication.title, "score");
      el(preview, "p", model.publication.authors.join(", ") || "Authors were not listed");
      el(preview, "p", [model.publication.doi, model.publication.url].filter(Boolean).join(" \xB7 "), "note");
      if (model.publication.textStatus) {
        const textStatus2 = el(preview, "p", model.publication.textStatus, "note");
        textStatus2.id = "text-status";
      }
    }
    const defendLabel = el(form, "label", "Defend my paper");
    const defend2 = document.createElement("input");
    defend2.id = "defend";
    defend2.type = "checkbox";
    defend2.checked = model.defend;
    defend2.addEventListener("change", () => actions.onDefend(defend2.checked));
    defendLabel.prepend(defend2);
    const roundsLabel = el(form, "label", "Defence rounds");
    const rounds = document.createElement("select");
    rounds.id = "defence-rounds";
    for (const count of [1, 2, 3]) {
      const option = document.createElement("option");
      option.value = String(count);
      option.textContent = String(count);
      option.selected = count === model.defenceRounds;
      rounds.append(option);
    }
    rounds.addEventListener("change", () => actions.onRounds(Number(rounds.value)));
    roundsLabel.append(rounds);
    const ready = Boolean(model.fileName || model.publication);
    const run2 = el(form, "button", model.busy ? "Working\u2026" : "Review my paper", "primary");
    run2.type = "button";
    run2.id = "review";
    run2.disabled = model.busy || !ready;
    run2.addEventListener("click", () => actions.onReview());
    if (model.busy) {
      const stop = el(form, "button", "Stop", "quiet");
      stop.type = "button";
      stop.id = "stop";
      stop.addEventListener("click", () => actions.onStop());
    }
    if (model.stepLog && model.stepLog.length > 0) {
      const log = el(form, "ol", void 0, "note");
      log.id = "step-log";
      for (const entry of model.stepLog) {
        el(log, "li", formatStepLog([entry]));
      }
      const text2 = formatStepLog(model.stepLog);
      const copy = el(form, "button", "Copy log", "quiet");
      copy.type = "button";
      copy.id = "copy-log";
      copy.addEventListener("click", () => {
        void navigator.clipboard?.writeText(text2);
      });
      const download = el(form, "button", "Download log", "quiet");
      download.type = "button";
      download.id = "download-log";
      download.addEventListener("click", () => {
        const blob = new Blob([text2.endsWith("\n") ? text2 : `${text2}
`], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "air-web-chat-log.txt";
        anchor.click();
        URL.revokeObjectURL(url);
      });
    }
    if (model.status) {
      const status2 = el(form, "p", model.status, "status");
      status2.id = "status";
      status2.setAttribute("role", "status");
    }
    if (model.error) {
      const error2 = el(form, "p", model.error, "error");
      error2.setAttribute("role", "alert");
    }
    if (model.result) {
      const card = el(form, "article", void 0, "result");
      card.id = "result";
      el(card, "p", model.result.label, "label");
      el(card, "h2", model.result.title);
      el(card, "p", `Blind score ${model.result.overall.toFixed(2)} out of 100 \xB7 ${model.result.recommendation}`, "score");
      if (model.result.roundsLabel) {
        const rounds2 = el(card, "p", model.result.roundsLabel, "score");
        rounds2.id = "defence-round-count";
      }
      if (model.result.model) {
        const line = el(card, "p", `Model: ${model.result.model}`, "note");
        line.id = "chat-model";
      }
      if (model.result.defendedOverall != null) {
        const after = el(card, "p", `${model.result.defendedLabel || "after author defence"} ${model.result.defendedOverall.toFixed(2)} out of 100`, "score");
        after.id = "after-defence";
      }
      if (model.result.sheetNote) {
        const sheet = el(card, "p", model.result.sheetNote, "note");
        sheet.id = "defence-sheet";
      }
      if (model.result.notice) {
        const defenceFailed = model.result.notice.includes("Defence step failed:");
        const included = model.result.notice.startsWith("Full text included") || model.result.notice.startsWith("sent ");
        const tone = defenceFailed ? "warn" : included ? "note" : model.result.notice.startsWith("Full text unavailable") || model.result.notice.startsWith("Abstract only") ? "note" : "mismatch";
        const note = el(card, "p", defenceFailed ? model.result.notice.slice(model.result.notice.indexOf("Defence step failed:")) : model.result.notice, tone);
        note.id = defenceFailed ? "defence-notice" : "text-page-note";
      }
      if (model.result.lawBreakNote) {
        const flag = el(card, "p", model.result.lawBreakNote, "warn");
        flag.id = "law-break";
      }
      if (model.result.verdictNote) {
        const note = el(card, "p", model.result.verdictNote, "note");
        note.id = "verdict-note";
      }
      if (model.result.mismatch) el(card, "p", model.result.mismatch, "mismatch");
      el(card, "p", model.result.summary);
      if (model.result.scores && model.result.scores.length > 0) {
        const list = el(card, "ul");
        list.id = "criterion-scores";
        for (const score of model.result.scores) {
          const line = score.criterionId === "global-goals" ? `Global goals: ${Math.round(score.score)} (bonus, not counted in overall)` : `${score.criterionId}: ${Math.round(score.score)}${score.uncited ? " \xB7 uncited, half weight" : ""}`;
          el(list, "li", line);
        }
      }
      if (model.result.feedback && model.result.feedback.length > 0) {
        const details = el(card, "details");
        details.id = "air-feedback";
        const summary = el(details, "summary", "Feedback on AIR");
        summary.id = "air-feedback-summary";
        for (const note of model.result.feedback) {
          el(details, "p", `${note.label}: ${note.text}`);
        }
      }
      el(card, "p", "This score stays in this browser until you send it. It is labelled free web-chat, uncalibrated.", "note");
    }
    if (model.history.length > 0) {
      el(form, "h2", "Saved on this browser");
      const history = el(form, "ul");
      history.id = "results";
      for (const item of model.history) {
        const row = el(history, "li");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = Boolean(item.selected);
        box.disabled = Boolean(item.mismatch);
        box.setAttribute("aria-label", `Select ${item.title}`);
        box.addEventListener("change", () => actions.onToggle(item.id));
        row.append(box, document.createTextNode(` ${item.title}`));
        const detail = [item.doi || item.url, item.site, item.model, item.createdAt ? item.createdAt.slice(0, 16).replace("T", " ") : "", `${Math.round(item.overall)} / 100`].filter(Boolean).join(" \xB7 ");
        el(row, "p", detail, "note");
        if (item.mismatch) el(row, "p", "Scoring mismatch, needs re-check. Not sent.", "mismatch");
        if (item.sendNote) {
          const note = el(row, "p", item.sendNote, item.sendNote.startsWith("Published") || item.sendNote.startsWith("Already on board") ? "status" : "error");
          note.setAttribute("role", "alert");
        }
        const posted = item.sendState === "published" || item.sendState === "duplicate";
        const sendLabel = item.sendState === "sending" ? "Sending\u2026" : posted ? "Already on board" : "Send to Global Good Idea leaderboard";
        const send2 = el(row, "button", sendLabel, "quiet");
        send2.type = "button";
        send2.id = `send-${item.id}`;
        send2.disabled = Boolean(item.mismatch) || Boolean(item.abstractOnly) || item.sendState === "sending" || posted || model.busy;
        if (!send2.disabled) send2.addEventListener("click", () => actions.onSend(item.id));
      }
      const sendSelected = el(form, "button", model.confirmThin ? "Send selected anyway" : "Send selected", "quiet");
      sendSelected.type = "button";
      sendSelected.id = "send-selected";
      sendSelected.disabled = model.busy || !model.history.some((item) => item.selected && !item.mismatch);
      sendSelected.addEventListener("click", () => actions.onSendSelected());
      const save = el(form, "button", "Save a copy", "quiet");
      save.type = "button";
      save.id = "export";
      save.addEventListener("click", () => actions.onExport());
    }
  }

  // src/services/webChat/defence.ts
  var DEFENDED_LABEL = "after author defence";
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
  function partialDefended(raw, overall) {
    const scored = lastScoreJson(raw);
    const row = scored && typeof scored.value === "object" && scored.value ? scored.value : {};
    const summaryRaw = typeof row.summary === "string" ? row.summary.trim() : "";
    const summary = summaryRaw.length >= 40 ? summaryRaw.slice(0, 4e3) : "The chat stated an overall score after author defence. The reply did not include a full score sheet.";
    const recommendation = typeof row.recommendation === "string" ? row.recommendation.trim().slice(0, 80) : "";
    const scores = Array.isArray(row.scores) ? row.scores.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const record = item;
      const criterionId = typeof record.criterionId === "string" ? record.criterionId.trim() : "";
      const score = Number(record.score);
      return criterionId && Number.isInteger(score) ? [{ criterionId, score, ...record.uncited === true ? { uncited: true } : {} }] : [];
    }) : [];
    return { label: DEFENDED_LABEL, overallScore: overall, recommendation, summary, scores };
  }
  function defendedFromReply(raw, criteria = officialCriteria) {
    const accepted = acceptWebChatResult(raw, criteria);
    const clashes = accepted.ok && accepted.report.scoringCheck?.mismatch === true;
    if (accepted.ok && !clashes) {
      return {
        ok: true,
        defended: {
          label: DEFENDED_LABEL,
          overallScore: accepted.report.overallScore,
          recommendation: accepted.report.recommendation,
          summary: accepted.report.summary,
          scores: accepted.report.scores.map((score) => ({
            criterionId: score.criterionId,
            score: score.score,
            ...score.uncited ? { uncited: true } : {}
          }))
        }
      };
    }
    const stated = statedDefenceOverall(raw);
    if (stated == null) {
      const error2 = accepted.ok ? "The defended score clashes with its own weighted total." : accepted.errors[0] || "The defended score was not usable JSON.";
      return { ok: false, error: error2 };
    }
    return { ok: true, partial: true, defended: partialDefended(raw, stated) };
  }

  // src/services/webChat/runSummary.ts
  function defenceRoundCounts(transcript) {
    const turns = transcript ?? [];
    const completed = turns.filter((turn) => turn.kind === "reply").length;
    const requested = turns.reduce((max, turn) => Math.max(max, turn.round || 0), 0);
    return { completed, requested };
  }
  function defenceRoundsLabel(transcript) {
    const rounds = defenceRoundCounts(transcript);
    if (rounds.requested <= 0) return "";
    return `Defence rounds ${rounds.completed}/${rounds.requested}`;
  }
  function summaryScore(value) {
    return value.toFixed(2);
  }
  function runSummary(input) {
    if (input.requested <= 0) {
      return input.after == null ? "Done. The blind score is below." : "Done. The blind score and the score after author defence are below.";
    }
    const after = input.after == null ? "after defence not read" : `after defence ${summaryScore(input.after)}`;
    return `Rounds ${input.completed}/${input.requested} \xB7 blind ${summaryScore(input.blind)} \xB7 ${after}`;
  }

  // src/services/webChat/pdfPaper.ts
  var PDF_BYTE_CAP = 25 * 1024 * 1024;
  function isOpenLicence(license) {
    const value = license.trim().toLowerCase();
    if (!value) return false;
    if (value.includes("creativecommons.org/licenses/by")) return true;
    if (value.includes("creativecommons.org/publicdomain/zero") || value.includes("/publicdomain/zero")) return true;
    const path = value.replace(/^https?:\/\/(?:dx\.)?doi\.org\//, "").replace(/^https?:\/\/creativecommons\.org\/(?:licenses|publicdomain)\//, "").replace(/\/legalcode(?:\.[a-z0-9]+)?$/, "").replace(/[_\s]+/g, "-");
    if (/^cc-?by(?:-|$)/.test(path)) return true;
    if (/^cc-?0(?:-|$)/.test(path) || path.startsWith("cc-zero") || path === "cc0") return true;
    if (path === "zero" || path.startsWith("zero/") || path === "public-domain" || path === "pd") return true;
    return false;
  }
  function openLicenceFromCrossref(work) {
    for (const item of work.license ?? []) {
      const url = item.URL ?? "";
      if (isOpenLicence(url)) return url;
    }
    return "";
  }
  function pdfLinkFromCrossref(work) {
    for (const item of work.link ?? []) {
      const type = (item["content-type"] ?? "").toLowerCase();
      const url = item.URL ?? "";
      if (type.includes("pdf") && url.startsWith("https://")) return url;
    }
    return "";
  }
  function crossrefAuthors(work) {
    return (work.author ?? []).map((person) => person.name || [person.given, person.family].filter(Boolean).join(" ")).filter(Boolean).join("; ");
  }

  // src/services/webChat/publication.ts
  var FETCHED_TEXT_MISMATCH = "Fetched text did not match the paper title; full text not used.";
  var TITLE_STOP = /* @__PURE__ */ new Set(["with", "from", "that", "this", "into", "over", "under", "between", "about", "after", "before", "their", "using", "through"]);
  function foldMatch(value) {
    return value.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
  }
  function matchWords(value) {
    return [...new Set(foldMatch(value).split(/[^a-z0-9]+/).filter((word) => word.length >= 4 && !TITLE_STOP.has(word)))];
  }
  function textMatchesPaper(text2, title, surname = "") {
    const titleWords = matchWords(title);
    const hay = new Set(matchWords(text2));
    const folded = foldMatch(text2);
    const nameParts = foldMatch(surname).split(/[^a-z]+/).filter((part) => part.length >= 4);
    const authorHit = nameParts.length === 0 || nameParts.some((part) => hay.has(part) || folded.includes(part));
    if (titleWords.length === 0) return authorHit;
    const overlap = titleWords.filter((word) => hay.has(word)).length / titleWords.length;
    if (!authorHit) return false;
    return titleWords.length === 1 ? overlap === 1 : overlap >= 0.4;
  }
  function shouldUseFetchedText(text2, title, surname = "") {
    if (text2.trim().length < 1500) return true;
    return textMatchesPaper(text2, title, surname);
  }
  function normalizePublicationLink(value) {
    return value.trim().replace(/^(?:https?:\/\/)+/i, "https://");
  }
  function classifyPublication(input) {
    const raw = normalizePublicationLink(input);
    if (!raw) return { kind: "unknown" };
    const zenodo = parseRecordRef(raw);
    if (zenodo && /zenodo/i.test(raw)) {
      return { kind: "zenodo", recordId: zenodo.recordId, url: `https://zenodo.org/records/${zenodo.recordId}` };
    }
    const arxiv = raw.match(/arxiv\.org\/(?:abs|pdf)\/([0-9]{4}\.[0-9]{4,5})(?:v\d+)?(?:\.pdf)?/i) || raw.match(/^arxiv:([0-9]{4}\.[0-9]{4,5})(?:v\d+)?$/i);
    if (arxiv?.[1]) {
      const id = arxiv[1];
      return { kind: "arxiv", id, absUrl: `https://arxiv.org/abs/${id}`, pdfUrl: `https://arxiv.org/pdf/${id}.pdf` };
    }
    if (/^https?:\/\/doi\.org\/10\./i.test(raw) || /^10\.\d{4,}\/\S+$/i.test(raw)) {
      const doi = raw.replace(/^https?:\/\/doi\.org\//i, "");
      return { kind: "doi", doi, url: `https://doi.org/${doi}` };
    }
    if (/^https?:\/\/\S+\.pdf(?:\?\S*)?$/i.test(raw)) return { kind: "pdf", pdfUrl: raw };
    if (/open-research-europe\.ec\.europa\.eu\/articles\/\d+-\d+/i.test(raw) || /(?:^|\/\/)ore\.eu\/(?:legacy\/articles\/|article\/view\/)/i.test(raw)) {
      return { kind: "ore", url: raw };
    }
    if (/^https?:\/\/(?:www\.)?(?:iopscience\.iop\.org|nature\.com|mdpi\.com)\//i.test(raw)) {
      const embedded = raw.match(/10\.\d{4,9}\/[^\s?#]+/i)?.[0]?.replace(/[).,;]+$/, "");
      if (embedded) return { kind: "doi", doi: embedded, url: `https://doi.org/${embedded}` };
      return { kind: "publisher", url: raw };
    }
    return { kind: "unknown" };
  }
  function doiFromOpenResearchPage(html) {
    return html.match(/10\.12688\/openreseurope\.\d+\.\d+/)?.[0] ?? "";
  }
  function previewFromZenodo(record) {
    const pdf = record.files.find((file2) => file2.extension === "pdf") ?? record.files.find((file2) => file2.downloadUrl);
    const filename = pdf?.key || "paper.pdf";
    return {
      title: record.title,
      authors: record.creators.map((creator) => creator.name).filter(Boolean),
      doi: record.doi,
      url: record.htmlUrl || `https://zenodo.org/records/${record.id}`,
      pdfUrl: pdf?.downloadUrl ?? "",
      filename,
      source: record
    };
  }
  function filenameFrom(url) {
    try {
      const name = decodeURIComponent(new URL(url).pathname.split("/").pop() || "");
      return name || "paper.pdf";
    } catch {
      return "paper.pdf";
    }
  }
  async function readJson(fetcher, url) {
    const response = await fetcher(url);
    if (!response.ok) throw new Error(`Could not open ${url} (${response.status}).`);
    return response.json();
  }
  function arxivPreview(xml, id) {
    const title = xml.match(/<entry>[\s\S]*?<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, " ").trim() || `arXiv ${id}`;
    const authors = [...xml.matchAll(/<author>[\s\S]*?<name>([\s\S]*?)<\/name>/gi)].map((match) => match[1]?.replace(/\s+/g, " ").trim() || "").filter(Boolean);
    return {
      title,
      authors,
      doi: "",
      url: `https://arxiv.org/abs/${id}`,
      pdfUrl: `https://arxiv.org/pdf/${id}.pdf`,
      filename: `${id}.pdf`
    };
  }
  async function resolvePublication(input, fetcher) {
    const ref = classifyPublication(input);
    if (ref.kind === "unknown") throw new Error("Paste a Zenodo link, a DOI, an arXiv link, or a direct PDF link.");
    if (ref.kind === "zenodo") {
      const data = await readJson(fetcher, `https://zenodo.org/api/records/${encodeURIComponent(ref.recordId)}`);
      const preview = previewFromZenodo(normalizeZenodoRecord(data));
      if (!preview.pdfUrl) throw new Error("That Zenodo record has no file to read.");
      return preview;
    }
    if (ref.kind === "arxiv") {
      const response = await fetcher(`https://export.arxiv.org/api/query?id_list=${encodeURIComponent(ref.id)}`);
      if (!response.ok) throw new Error(`arXiv returned ${response.status}.`);
      return arxivPreview(await response.text(), ref.id);
    }
    if (ref.kind === "pdf") {
      return { title: filenameFrom(ref.pdfUrl), authors: [], doi: "", url: ref.pdfUrl, pdfUrl: ref.pdfUrl, filename: filenameFrom(ref.pdfUrl) };
    }
    if (ref.kind === "ore") {
      const page = await fetcher(ref.url, { redirect: "follow" });
      if (!page.ok) throw new Error(`That Open Research Europe page returned ${page.status}.`);
      const doi = doiFromOpenResearchPage(await page.text());
      if (!doi) throw new Error("That Open Research Europe page did not include a DOI.");
      return openAccessPreview(doi, fetcher);
    }
    if (ref.kind === "publisher") {
      let page;
      try {
        page = await fetcher(ref.url, { redirect: "follow" });
      } catch (caught) {
        const reason = caught instanceof Error ? caught.message : "Failed to fetch";
        throw new Error(`That publisher page could not be opened (${reason}). Paste the DOI instead.`);
      }
      if (!page.ok) throw new Error(`That publisher page returned ${page.status}.`);
      const doi = doiFromPublisherPage(await page.text());
      if (!doi) throw new Error("That publisher page did not include a DOI.");
      return openAccessPreview(doi, fetcher);
    }
    try {
      const landed = await fetcher(ref.url, { redirect: "follow" });
      const finalUrl = landed.url || ref.url;
      const next = classifyPublication(finalUrl);
      if (next.kind !== "doi" && next.kind !== "unknown" && next.kind !== "publisher" && (landed.ok || landed.status === 302 || landed.status === 301)) {
        return resolvePublication(finalUrl, fetcher);
      }
    } catch {
    }
    return openAccessPreview(ref.doi, fetcher);
  }
  function doiFromPublisherPage(html) {
    const cited = html.match(/citation_doi"\s+content="(10\.\d{4,9}\/[^"]+)"/i)?.[1];
    if (cited) return cited.replace(/[).,;]+$/, "");
    return html.match(/10\.\d{4,9}\/[A-Za-z0-9.()\-/]+/)?.[0]?.replace(/[).,;]+$/, "") ?? "";
  }
  function officialJournalUrl(url) {
    return /open-research-europe\.ec\.europa\.eu/i.test(url);
  }
  function openResearchLinks(doi, work) {
    if (!/openreseurope|10\.12688\//i.test(doi)) return null;
    const links = work.link ?? [];
    const xml = links.find((item) => officialJournalUrl(item.URL ?? "") && /xml|jats/i.test(item["content-type"] ?? ""));
    const pdf = links.find((item) => officialJournalUrl(item.URL ?? "") && /pdf/i.test(item["content-type"] ?? ""));
    return { xmlUrl: xml?.URL ?? "", pdfUrl: pdf?.URL ?? "" };
  }
  function textFromArticleXml(xml) {
    return xml.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code))).replace(/\s+/g, " ").trim();
  }
  function previewFromCrossref(doi, work) {
    const title = work.title?.[0]?.replace(/\s+/g, " ").trim() || doi;
    const authors = crossrefAuthors(work).split("; ").filter(Boolean);
    const licence = openLicenceFromCrossref(work);
    const ore = openResearchLinks(doi, work);
    const pdf = ore ? ore.pdfUrl : isOpenLicence(licence) ? pdfLinkFromCrossref(work) : "";
    const xmlUrl = ore?.xmlUrl ?? "";
    const abstractText = stripHtml(work.abstract ?? "").replace(/\s+/g, " ").trim();
    const url = work.URL || `https://doi.org/${doi}`;
    if (!pdf && !xmlUrl && !abstractText) {
      throw new Error("That DOI has no open PDF and no abstract AIR can read.");
    }
    return {
      title,
      authors,
      doi,
      url,
      pdfUrl: pdf,
      ...xmlUrl ? { xmlUrl } : {},
      filename: xmlUrl ? "article.xml" : pdf ? "paper.pdf" : "abstract.txt",
      ...abstractText ? { abstractText } : {},
      ...!pdf && !xmlUrl ? { note: "Full text was not found. The review will use the abstract only." } : {}
    };
  }
  async function openAccessPreview(doi, fetcher) {
    const crossref = await fetcher(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
    if (crossref.ok) {
      const payload = await crossref.json();
      if (payload.message) {
        try {
          return previewFromCrossref(doi, payload.message);
        } catch {
        }
      }
    }
    const datacite = await fetcher(`https://api.datacite.org/dois/${encodeURIComponent(doi)}`);
    if (datacite.ok) {
      const payload = await datacite.json();
      const attributes = payload.data?.attributes;
      const title = attributes?.titles?.[0]?.title || doi;
      const authors = (attributes?.creators ?? []).map((creator) => creator.name || "").filter(Boolean);
      const abstractText = (attributes?.descriptions?.[0]?.description || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (abstractText || attributes?.url) {
        return {
          title,
          authors,
          doi,
          url: attributes?.url || `https://doi.org/${doi}`,
          pdfUrl: "",
          filename: "abstract.txt",
          ...abstractText ? { abstractText } : {},
          note: "Full text was not found. The review will use the abstract only."
        };
      }
    }
    throw new Error("That DOI did not lead to a Zenodo record, an arXiv paper, an open PDF, or an abstract.");
  }

  // src/services/hash.ts
  function fnv(text2) {
    let hash = 2166136261;
    for (let index = 0; index < text2.length; index += 1) {
      hash ^= text2.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }
  async function sha256Hex(text2) {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) return `fnv:${fnv(text2)}`;
    const digest = await subtle.digest("SHA-256", new TextEncoder().encode(text2));
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  function uid(prefix) {
    const random = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${fnv(String(Math.random()))}`;
    return `${prefix}_${random}`;
  }

  // src/services/webChat/standalone.ts
  var RESULT_STORAGE_KEY = "air-web-chat-results";
  var PUBLISHED_STORAGE_KEY = "air-web-chat-published";
  var ONBOARD_STORAGE_KEY = "air-web-chat-seen";
  var EXPORT_SOURCE = "air-web-chat-extension";
  var RESULT_CAP = 30;
  var CHAT_SHARE = /https?:\/\/(?:www\.)?(?:share\.google\/aimode\/[^\s)"']+|chatgpt\.com\/share\/[^\s)"']+|chat\.openai\.com\/share\/[^\s)"']+|claude\.ai\/share\/[^\s)"']+|grok\.com\/share\/[^\s)"']+)/gi;
  function localPaperRecord(filename) {
    const title = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Local paper";
    const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    return {
      id: "local",
      conceptId: "local",
      doi: "local-file",
      conceptDoi: "local-file",
      title,
      creators: [],
      description: "",
      descriptionHtml: "",
      keywords: [],
      version: "local",
      recordVersion: "local",
      license: "",
      publicationDate: today,
      related: [],
      resourceType: "publication",
      access: { record: "open", files: "open" },
      files: [],
      htmlUrl: ""
    };
  }
  function sourceRecordFromText(filename, text2) {
    const base = localPaperRecord(filename);
    const withoutChats = text2.replace(/https?:\/\/(?:www\.)?(?:share\.google|chatgpt\.com\/share|claude\.ai\/share|grok\.com\/share)\S+/gi, "");
    const recordIds = [...withoutChats.matchAll(/zenodo\.org\/records\/(\d+)/gi)].map((match) => match[1] ?? "").filter(Boolean);
    const dois = [...withoutChats.matchAll(/\b(10\.5281\/zenodo\.(\d+))\b/gi)].map((match) => ({ doi: match[1] ?? "", id: match[2] ?? "" }));
    const versionId = recordIds[0] || dois[0]?.id || "";
    const doi = dois[0]?.doi || (versionId ? `10.5281/zenodo.${versionId}` : "");
    if (!versionId && !doi) return null;
    const concept = withoutChats.match(/concept(?:recid|doi)?[:\s]+(?:10\.5281\/zenodo\.)?(\d{5,})/i)?.[1] ?? "";
    const conceptId = concept || versionId;
    return {
      ...base,
      id: versionId || base.id,
      conceptId: conceptId || base.conceptId,
      doi: doi || base.doi,
      conceptDoi: conceptId ? `10.5281/zenodo.${conceptId}` : doi || base.conceptDoi,
      htmlUrl: versionId ? `https://zenodo.org/records/${versionId}` : "",
      title: base.title
    };
  }
  function packetForLocalPaper(options) {
    const record = options.source ?? sourceRecordFromText(options.filename, options.text) ?? localPaperRecord(options.filename);
    return buildWebChatPacket({
      requestId: options.requestId,
      providerId: options.providerId,
      criteria: options.criteria,
      criterionProfile: options.criterionProfile,
      record,
      documents: [{ filename: options.filename, text: options.text }],
      useTextPage: Boolean(paperTextRecordId(record)),
      localExtractChars: options.localExtractChars
    });
  }
  function stripChatShareLinks(value) {
    const scrub = (text2) => text2.replace(CHAT_SHARE, "[private link]");
    const walk = (item) => {
      if (typeof item === "string") return scrub(item);
      if (Array.isArray(item)) return item.map(walk);
      if (item && typeof item === "object") {
        return Object.fromEntries(Object.entries(item).map(([key, child]) => [key, walk(child)]));
      }
      return item;
    };
    return walk(value);
  }
  async function storedLocalReview(options) {
    const discovered = options.text ? sourceRecordFromText(options.filename, options.text) : null;
    const record = localPaperRecord(options.filename);
    const report = stripChatShareLinks(scrubPrivateUrls(options.report, options.privateUrls ?? []));
    const modelHint = `${options.providerId} (web chat, uncalibrated)`;
    const review = draftWebChatReview({
      id: uid("review"),
      packet: {
        version: 1,
        requestId: "local",
        providerId: options.providerId,
        system: "",
        instructions: "local",
        files: []
      },
      report,
      record: {
        doi: record.doi,
        id: record.id,
        conceptId: record.conceptId,
        recordVersion: record.recordVersion,
        title: record.title,
        creators: [],
        keywords: [],
        publicationDate: record.publicationDate,
        license: record.license
      },
      criteria: options.criteria,
      customCriteria: false,
      outputHash: await sha256Hex(`${modelHint}
${JSON.stringify(report)}`),
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      privateUrls: [],
      privateContextCount: 0
    });
    return {
      ...review,
      tier: "uncalibrated web-chat",
      source: "web-chat extension",
      criterionProfile: options.criterionProfile || review.criterionProfile,
      doi: options.publication?.doi || (discovered && discovered.doi !== "local-file" ? discovered.doi : review.doi),
      title: options.publication?.title || review.title,
      creators: options.publication?.authors ?? review.creators,
      paperUrl: options.publication?.url || discovered?.htmlUrl || review.paperUrl
    };
  }
  function appendResult(existing, next, cap = RESULT_CAP) {
    const key = `${(next.doi || next.paperUrl || "").toLowerCase()}|${next.modelId.toLowerCase()}`;
    const without = existing.filter((item) => item.id !== next.id && `${(item.doi || item.paperUrl || "").toLowerCase()}|${item.modelId.toLowerCase()}` !== key);
    return [next, ...without].slice(0, cap);
  }
  function exportBundle(reviews2) {
    const body = {
      source: EXPORT_SOURCE,
      version: 1,
      label: WEB_CHAT_LABEL,
      reviews: reviews2.map((review) => stripChatShareLinks(review))
    };
    return JSON.stringify(body, null, 2);
  }
  function publishedResultKey(review) {
    const paper = (review.doi && review.doi !== "local-file" ? review.doi : review.paperUrl || "").trim().toLowerCase();
    const model = (review.model || review.modelId || "").trim().toLowerCase();
    const site = (review.site || model).trim().toLowerCase();
    return `${paper}|${site}|${model}`;
  }
  function rememberedSendState(review, keys) {
    const state = keys[publishedResultKey(review)];
    return state === "published" || state === "duplicate" ? state : "";
  }
  function shownVerdict(criteria, modelSaid, band) {
    const bandLabel = categoryLabel(criteria, band);
    const modelLabel = categoryLabel(criteria, modelSaid);
    if (!modelSaid || modelSaid === band || bandLabel === modelLabel) return bandLabel;
    return `${bandLabel} \xB7 model said ${modelLabel}`;
  }
  function resultCard(review) {
    const check = scoringMismatch(review);
    const criteria = criteriaForReview(review);
    const feedback = hasAirFeedback(review.report.airFeedback) ? review.report.airFeedback : void 0;
    const labels = [
      { key: "criteria", label: "Criteria" },
      { key: "profile", label: "Profile" },
      { key: "missingContext", label: "Missing context or files" },
      { key: "prompt", label: "Prompt" },
      { key: "rubric", label: "Rubric" },
      { key: "scoringProcess", label: "Scoring process" }
    ];
    return {
      title: review.title,
      overall: check.internal ?? rankedBoardScore(review),
      recommendation: shownVerdict(criteria, review.report.recommendation, check.shownRecommendation),
      summary: review.report.summary,
      mismatch: check.mismatch ? `Scoring mismatch, needs re-check. ${check.reason ?? ""}`.trim() : null,
      verdictNote: check.verdictNote,
      label: WEB_CHAT_LABEL,
      defendedOverall: review.defended?.overallScore ?? null,
      defendedLabel: review.defended?.label ?? "",
      roundsLabel: defenceRoundsLabel(review.defenceTranscript),
      sheetNote: review.defenceNote ?? "",
      model: review.modelId,
      scores: review.report.scores.map((score) => ({ criterionId: score.criterionId, score: score.score, ...score.uncited ? { uncited: true } : {} })),
      feedback: feedback ? labels.map((item) => ({ label: item.label, text: feedback[item.key]?.trim() || "none" })) : [],
      notice: review.sourceNote ?? "",
      lawBreakNote: review.report.lawBreak ? `Unaccounted law-break: ${review.report.lawBreak.law}. \u201C${review.report.lawBreak.quote}\u201D` : ""
    };
  }
  var THIN_EXTRACT_WARNING = "Very little text could be extracted, likely figure/scanned PDF; score may not reflect the work";
  function thinExtract(text2, pages) {
    const chars = text2.replace(/\s+/g, "").length;
    if (chars === 0) return false;
    if (pages && pages >= 2) return chars / pages < 200;
    return chars < 2500;
  }
  async function textFromPdfDocument(pdf, pageCap) {
    const cap = Math.max(1, pageCap);
    const limit = Math.min(pdf.numPages, cap);
    const parts = [];
    for (let pageNumber = 1; pageNumber <= limit; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const line = content.items.map((item) => item.str ?? "").join(" ").replace(/[ \t]{2,}/g, " ").trim();
      if (line) parts.push(line);
    }
    const text2 = parts.join("\n\n");
    const notes = [
      pdf.numPages > cap ? `Read the first ${cap} of ${pdf.numPages} pages.` : "",
      thinExtract(text2, pdf.numPages) ? THIN_EXTRACT_WARNING : ""
    ].filter(Boolean);
    return { text: text2, note: notes.join(" ") || void 0 };
  }

  // src/services/webChat/submission.ts
  var SUBMIT_WINDOW_MS = 10 * 60 * 1e3;
  var WEB_CHAT_SUBMIT_URL = "https://lotswxboafsenmszijpf.supabase.co/functions/v1/submit-web-chat";
  var TOP_KEYS = /* @__PURE__ */ new Set(["source", "tier", "paper", "site", "model", "criteriaVersion", "criterionProfile", "scores", "summary", "overallScore", "recommendation", "createdAt", "defended", "airFeedback", "analysis", "defenceAnalysis", "textSha256", "textChars", "textExtracted", "textParts", "textPartsAcked"]);
  var ANALYSIS_LIMIT = 12e3;
  var DEFENDED_KEYS = /* @__PURE__ */ new Set(["label", "overallScore", "recommendation", "summary", "scores"]);
  var PAPER_KEYS = /* @__PURE__ */ new Set(["title", "doi", "url"]);
  function isRecord5(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function clip3(value, max) {
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  }
  function boardOverall(value) {
    const score = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : Number.NaN;
    if (!Number.isFinite(score)) return null;
    const rounded = Math.round(score * 100) / 100;
    if (rounded < 0 || rounded > 100) return null;
    return rounded;
  }
  function readPostedScores(value) {
    if (!Array.isArray(value)) return null;
    const scores = [];
    for (const item of value) {
      if (!isRecord5(item)) return null;
      if (Object.keys(item).some((key) => key !== "criterionId" && key !== "score" && key !== "uncited")) return null;
      if ("uncited" in item && typeof item.uncited !== "boolean") return null;
      const criterionId = clip3(item.criterionId, 80);
      const score = Number(item.score);
      if (!criterionId || !Number.isInteger(score)) return null;
      scores.push({ criterionId, score, ...item.uncited === true ? { uncited: true } : {} });
    }
    return scores;
  }
  function scoresCoverProfile(scores, criteria) {
    const known = new Set(criteria.criteria.map((item) => item.id));
    const ids = scores.map((item) => item.criterionId);
    if (new Set(ids).size !== ids.length) return false;
    if (ids.some((id) => !known.has(id))) return false;
    return criteria.criteria.every((item) => isBonusCriterion(item.id) || ids.includes(item.id));
  }
  function submissionFromReview(review, site) {
    const criteria = criteriaForReview(review);
    const checkScores = review.report.scores.map((score) => ({
      criterionId: score.criterionId,
      score: score.score,
      ...score.uncited ? { uncited: true } : {}
    }));
    const described = describeScoring({
      scores: checkScores,
      statedOverall: review.report.overallScore,
      recommendation: review.report.recommendation,
      criteria
    });
    if (described.scoringCheck.mismatch) {
      return { ok: false, error: "Scoring mismatch, needs re-check. This score stays on this browser until the chat is run again." };
    }
    const paperKey = review.doi && review.doi !== "local-file" ? review.doi : review.paperUrl || "";
    if (!paperKey) {
      return { ok: false, error: `${review.title || "This score"} has no DOI or paper link, so it was not sent. Paste a Zenodo, DOI, or arXiv link and review again.` };
    }
    if (review.abstractOnly) {
      return { ok: false, error: "Abstract only. This score was not sent to the leaderboard." };
    }
    if (review.textExtracted && !deliveryComplete(review.textChars ?? 0, review.textExtracted, review.textPartsAcked ?? 0, review.textParts ?? 0)) {
      return { ok: false, error: `sent ${review.textChars ?? 0} of ${review.textExtracted} chars, ${review.textPartsAcked ?? 0}/${review.textParts ?? 0} parts. The paper was not sent in full, so this score was not posted.` };
    }
    const defended = postedDefended(review.defended);
    const summary = stripChatShareLinks(review.report.summary);
    const submission = {
      source: WEB_CHAT_SOURCE,
      tier: UNCALIBRATED_WEB_CHAT_TIER,
      paper: { title: review.title, doi: review.doi === "local-file" ? "" : review.doi, url: review.paperUrl || "" },
      site,
      model: review.modelId,
      criteriaVersion: review.criteriaVersion,
      ...review.criterionProfile ? { criterionProfile: review.criterionProfile } : {},
      scores: checkScores,
      summary,
      overallScore: review.report.overallScore,
      recommendation: review.report.recommendation,
      createdAt: review.createdAt,
      ...defended ? { defended } : {},
      ...review.report.airFeedback ? { airFeedback: review.report.airFeedback } : {},
      ...review.analysis ? { analysis: stripChatShareLinks(review.analysis).slice(0, ANALYSIS_LIMIT) } : {},
      ...review.defenceAnalysis ? { defenceAnalysis: stripChatShareLinks(review.defenceAnalysis).slice(0, ANALYSIS_LIMIT) } : {},
      ...review.textSha256 ? { textSha256: review.textSha256 } : {},
      ...typeof review.textChars === "number" ? { textChars: review.textChars } : {},
      ...typeof review.textExtracted === "number" ? { textExtracted: review.textExtracted } : {},
      ...typeof review.textParts === "number" ? { textParts: review.textParts } : {},
      ...typeof review.textPartsAcked === "number" ? { textPartsAcked: review.textPartsAcked } : {}
    };
    const checked = validateWebChatSubmission(submission, criteria);
    if (checked.ok) return { ok: true, submission: checked.submission };
    if (!defended) return checked;
    const kept = {
      ...submission,
      defended: {
        label: "after author defence",
        overallScore: Math.round(Number(defended.overallScore) * 100) / 100,
        recommendation: "",
        summary: "The chat stated an overall score after author defence. The reply did not include a full score sheet.",
        scores: []
      }
    };
    const retry = validateWebChatSubmission(kept, criteria);
    if (retry.ok) return { ok: true, submission: retry.submission };
    return checked;
  }
  function validateWebChatSubmission(input, criteria = officialCriteria) {
    if (!isRecord5(input)) return { ok: false, error: "The score was not a JSON object." };
    for (const key of Object.keys(input)) {
      if (!TOP_KEYS.has(key)) return { ok: false, error: "The score included a field the board does not accept." };
    }
    if (input.source !== WEB_CHAT_SOURCE || input.tier !== UNCALIBRATED_WEB_CHAT_TIER) {
      return { ok: false, error: "Only an uncalibrated web-chat score can use this path." };
    }
    if (!isRecord5(input.paper)) return { ok: false, error: "The paper title and link are missing." };
    for (const key of Object.keys(input.paper)) {
      if (!PAPER_KEYS.has(key)) return { ok: false, error: "The paper field included extra text." };
    }
    const title = clip3(input.paper.title, 300);
    const doi = clip3(input.paper.doi, 300);
    const url = clip3(input.paper.url, 500);
    if (!title) return { ok: false, error: "The paper needs a title." };
    if (!doi && !url) return { ok: false, error: "The paper needs a DOI or a link." };
    const site = clip3(input.site, 80);
    const model = clip3(input.model, 160);
    if (!site || !model) return { ok: false, error: "The chat site and model name are missing." };
    const criteriaVersion = clip3(input.criteriaVersion, 40);
    if (!criteriaVersion.startsWith("0.2")) return { ok: false, error: "The board accepts AIR v0.2 scores." };
    const criterionProfile = clip3(input.criterionProfile, 40);
    const ready = readPostedScores(input.scores);
    if (!ready) return { ok: false, error: "A criterion score had extra text." };
    const scoredWith = applyCriterionProfile(criteria.version === criteriaVersion ? criteria : criteriaByVersion(criteriaVersion), criterionProfile || void 0);
    if (!scoresCoverProfile(ready, scoredWith)) {
      return { ok: false, error: "Every criterion in this profile needs an integer score." };
    }
    const summary = stripChatShareLinks(clip3(input.summary, 4e3));
    if (summary.length < 40) return { ok: false, error: "The summary is too short." };
    if (/https?:\/\/(?:share\.google|chatgpt\.com\/share|claude\.ai\/share|grok\.com\/share)/i.test(summary)) {
      return { ok: false, error: "A private chat link was still in the summary." };
    }
    const overallScore = boardOverall(input.overallScore);
    if (overallScore === null) return { ok: false, error: "The overall score must be a number from 0 to 100." };
    const recommendation = clip3(input.recommendation, 80);
    const described = describeScoring({ scores: ready, statedOverall: overallScore, recommendation, criteria: scoredWith });
    if (described.scoringCheck.mismatch) {
      return { ok: false, error: "Scoring mismatch, needs re-check. This score was not sent." };
    }
    const createdAt = clip3(input.createdAt, 40);
    if (!Number.isFinite(Date.parse(createdAt))) return { ok: false, error: "The score needs a timestamp." };
    const defended = readDefended(input.defended, scoredWith);
    if (!defended.ok) return defended;
    const airFeedback = parseAirFeedback(input.airFeedback);
    const analysis = stripChatShareLinks(clip3(input.analysis, ANALYSIS_LIMIT));
    const defenceAnalysis = stripChatShareLinks(clip3(input.defenceAnalysis, ANALYSIS_LIMIT));
    return {
      ok: true,
      submission: {
        source: WEB_CHAT_SOURCE,
        tier: UNCALIBRATED_WEB_CHAT_TIER,
        paper: { title, doi, url },
        site,
        model,
        criteriaVersion,
        ...criterionProfile ? { criterionProfile } : {},
        scores: ready,
        summary,
        overallScore,
        recommendation,
        createdAt,
        ...defended.score ? { defended: defended.score } : {},
        ...airFeedback ? { airFeedback } : {},
        ...analysis ? { analysis } : {},
        ...defenceAnalysis ? { defenceAnalysis } : {},
        ...hexSha(input.textSha256) ? { textSha256: hexSha(input.textSha256) } : {},
        ...countField(input.textChars) !== null ? { textChars: countField(input.textChars) } : {},
        ...countField(input.textExtracted) !== null ? { textExtracted: countField(input.textExtracted) } : {},
        ...countField(input.textParts) !== null ? { textParts: countField(input.textParts) } : {},
        ...countField(input.textPartsAcked) !== null ? { textPartsAcked: countField(input.textPartsAcked) } : {}
      }
    };
  }
  function readDefended(input, criteria) {
    if (input === void 0 || input === null) return { ok: true, score: null };
    if (!isRecord5(input)) return { ok: false, error: "The defended score was not a JSON object." };
    for (const key of Object.keys(input)) {
      if (!DEFENDED_KEYS.has(key)) return { ok: false, error: "The defended score included a field the board does not accept." };
    }
    const overallScore = boardOverall(input.overallScore);
    if (overallScore === null) return { ok: false, error: "The defended score must be a number from 0 to 100." };
    const known = new Set(criteria.criteria.map((item) => item.id));
    const seen = /* @__PURE__ */ new Set();
    const scores = (readPostedScores(input.scores) ?? []).filter((score) => {
      if (!known.has(score.criterionId) || seen.has(score.criterionId)) return false;
      seen.add(score.criterionId);
      return true;
    });
    const summaryRaw = stripChatShareLinks(clip3(input.summary, 4e3));
    const summary = summaryRaw.length >= 40 ? summaryRaw : "The chat stated an overall score after author defence. The reply did not include a full score sheet.";
    if (/https?:\/\/(?:share\.google|chatgpt\.com\/share|claude\.ai\/share|grok\.com\/share)/i.test(summary)) {
      return { ok: false, error: "A private chat link was still in the defended summary." };
    }
    const recommendation = clip3(input.recommendation, 80);
    return { ok: true, score: { label: "after author defence", overallScore, recommendation, summary, scores } };
  }
  function hexSha(value) {
    const text2 = clip3(value, 80);
    return /^[a-f0-9]{64}$/i.test(text2) ? text2.toLowerCase() : "";
  }
  function countField(value) {
    const count = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : Number.NaN;
    if (!Number.isInteger(count) || count < 0 || count > 8e6) return null;
    return count;
  }
  function postedDefended(defended) {
    if (!defended || !Number.isFinite(Number(defended.overallScore))) return void 0;
    return {
      label: "after author defence",
      overallScore: Number(defended.overallScore),
      recommendation: defended.recommendation,
      summary: defended.summary,
      scores: defended.scores.map((score) => ({
        criterionId: score.criterionId,
        score: score.score,
        ...score.uncited ? { uncited: true } : {}
      }))
    };
  }
  function publishedStatus(title, submission, duplicate) {
    const paper = submission.paper.doi || submission.paper.url;
    const score = submission.overallScore.toFixed(2);
    const lead = duplicate ? "Already on board" : "Published";
    return `${lead}: ${title} \xB7 ${paper} \xB7 ${score}`;
  }
  function alreadyOnBoardMessage(title, score, at) {
    const scored = score === null || !Number.isFinite(score) ? "an earlier score" : Number(score).toFixed(2);
    const day = at && Number.isFinite(Date.parse(at)) ? at.slice(0, 10) : "an earlier date";
    return `Already on board: ${title} \xB7 existing score ${scored} \xB7 ${day}. A new review of the same DOI, site, and model is not stored.`;
  }

  // src/services/webChat/submit.ts
  function leaderboardRequest(anonKey) {
    const key = typeof anonKey === "string" ? anonKey.trim() : "";
    if (!key) return { ok: false, error: "This extension build has no leaderboard key, so the score was not sent." };
    return {
      ok: true,
      headers: {
        "content-type": "application/json",
        apikey: key,
        authorization: `Bearer ${key}`
      }
    };
  }
  async function postWebChatSubmission(body) {
    const ready = leaderboardRequest("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxvdHN3eGJvYWZzZW5tc3ppanBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxMTM0MDEsImV4cCI6MjExMDY4OTQwMX0.K0zYMdv3vkBMXiL4PePWemwodcDactb8rcZJc2cmi5w");
    if (!ready.ok) return { ok: false, status: 0, error: ready.error };
    const response = await fetch(WEB_CHAT_SUBMIT_URL, {
      method: "POST",
      headers: ready.headers,
      body: JSON.stringify(body)
    });
    const payload = await response.json().catch(() => null);
    const error2 = payload?.error || payload?.message;
    return {
      ok: response.ok,
      status: response.status,
      error: error2,
      duplicate: payload?.duplicate,
      existingScore: typeof payload?.existingScore === "number" ? payload.existingScore : null,
      existingAt: typeof payload?.existingAt === "string" ? payload.existingAt : null
    };
  }

  // extension/review.ts
  var root = document.querySelector("#app");
  if (!root || !(root instanceof HTMLElement)) throw new Error("Missing panel root");
  var providerId = "grok";
  var profileId = "device";
  var file = null;
  var link = "";
  var publication = null;
  var defend = true;
  var defenceRounds = 2;
  var selected = /* @__PURE__ */ new Set();
  var showOnboarding = true;
  var status = "";
  var error = "";
  var busy = false;
  var stepLog = [];
  var confirmThin = false;
  var hideResult = false;
  var textStatus = "";
  var reviews = [];
  var sendState = {};
  var sendNotes = {};
  var publishedKeys = {};
  var requestId = "";
  var pendingPaper = null;
  function rememberStep(step, stepStatus, detail = "") {
    const at = (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    return recordStep(stepLog, { at, step, status: stepStatus, ...detail ? { detail } : {} });
  }
  function storageGet(key) {
    return new Promise((resolve) => {
      chrome.storage.local.get(key, (data) => resolve(data?.[key]));
    });
  }
  function storageSet(key, value) {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [key]: value }, () => resolve());
    });
  }
  function historyItem(review) {
    const card = resultCard(review);
    return {
      id: review.id,
      title: review.title,
      overall: card.overall,
      doi: review.doi === "local-file" ? "" : review.doi,
      url: review.paperUrl,
      site: review.modelId,
      model: review.modelId,
      createdAt: review.createdAt,
      mismatch: Boolean(card.mismatch),
      selected: selected.has(review.id),
      sendState: sendState[review.id] || rememberedSendState(review, publishedKeys),
      sendNote: sendNotes[review.id] || "",
      abstractOnly: Boolean(review.abstractOnly)
    };
  }
  function paint() {
    const field = document.getElementById("publication-link");
    const live = field instanceof HTMLInputElement ? field.value : null;
    const focused = field instanceof HTMLInputElement && document.activeElement === field;
    if (live !== null) link = linkDraft(link, live, true);
    if (focused) {
      patchReviewProgress(root, status, stepLog);
      return;
    }
    const latest = reviews[0];
    renderReviewApp(
      root,
      {
        showOnboarding,
        providerId,
        profileId,
        fileName: file?.name ?? "",
        link,
        publication: publication ? { title: publication.title, authors: publication.authors, doi: publication.doi, url: publication.url, textStatus } : null,
        defend,
        defenceRounds,
        status,
        error,
        busy,
        confirmThin,
        stepLog,
        result: panelResult(latest ? resultCard(latest) : null, hideResult),
        history: reviews.map(historyItem)
      },
      {
        onDismissOnboarding() {
          showOnboarding = false;
          void storageSet(ONBOARD_STORAGE_KEY, true);
          paint();
        },
        onProvider(id) {
          providerId = id;
          paint();
        },
        onProfile(id) {
          profileId = id;
          paint();
        },
        onFile(next) {
          file = next;
          error = "";
          paint();
        },
        onLink(value) {
          const next = normalizePublicationLink(value);
          const field2 = document.getElementById("publication-link");
          const focused2 = field2 instanceof HTMLInputElement && document.activeElement === field2;
          if (next === link) return;
          link = next;
          publication = null;
          textStatus = "";
          hideResult = true;
          pendingPaper = null;
          stepLog = [];
          status = "";
          error = "";
          document.getElementById("publication-preview")?.remove();
          document.getElementById("step-log")?.replaceChildren();
          const review = document.getElementById("review");
          if (review instanceof HTMLButtonElement && !file) review.disabled = true;
          const statusEl = document.getElementById("status");
          if (statusEl) statusEl.textContent = "";
          if (!focused2) return;
          if (field2 instanceof HTMLInputElement && field2.value !== next && /^(?:https?:\/\/){2,}/i.test(value)) {
            const caret = field2.selectionStart ?? next.length;
            field2.value = next;
            const at = Math.max(0, caret - (value.length - next.length));
            field2.setSelectionRange(at, at);
          }
        },
        onLookup() {
          void lookup();
        },
        onDefend(on) {
          defend = on;
          paint();
        },
        onRounds(rounds) {
          defenceRounds = Math.min(3, Math.max(1, rounds));
          paint();
        },
        onStop() {
          busy = false;
          error = "";
          status = "Stopped. The chat tab stays open.";
          stepLog = rememberStep("Stop", "idle");
          paint();
          void send({ type: "air-web-chat-cancel", requestId });
        },
        onReview() {
          void run();
        },
        onExport() {
          const blob = new Blob([exportBundle(reviews)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const anchor = document.createElement("a");
          anchor.href = url;
          anchor.download = "air-web-chat.json";
          anchor.click();
          URL.revokeObjectURL(url);
        },
        onToggle(id) {
          confirmThin = false;
          if (selected.has(id)) selected.delete(id);
          else selected.add(id);
          paint();
        },
        onSend(id) {
          if (!armThinSend([id])) return;
          void sendScores([id]);
        },
        onSendSelected() {
          if (!armThinSend([...selected])) return;
          void sendScores([...selected]);
        }
      }
    );
  }
  async function readPaper(next) {
    const filename = next.name || "paper.txt";
    if (/\.pdf$/i.test(filename) || next.type === "application/pdf") {
      return readPdfBytes(filename, await next.arrayBuffer());
    }
    if (!/\.(txt|md|markdown|text)$/i.test(filename) && next.type && !next.type.startsWith("text/")) {
      throw new Error("Choose a PDF or a text file.");
    }
    return { filename, text: await next.text() };
  }
  function send(message) {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ source: PAGE_SOURCE, version: PROTOCOL_VERSION, ...message }, (response) => {
        const failed = chrome.runtime.lastError?.message;
        if (failed) resolve({ ok: false, message: "The extension did not answer. Reload it from chrome://extensions." });
        else resolve(response ?? { ok: false, message: "The extension did not answer." });
      });
    });
  }
  async function lookup() {
    if (!link.trim() || busy) return;
    busy = true;
    hideResult = true;
    textStatus = "";
    pendingPaper = null;
    error = "";
    status = "Looking up that publication\u2026";
    paint();
    try {
      publication = await resolvePublication(link.trim(), (url, init) => fetch(url, init));
      status = "Reading the full text\u2026";
      paint();
      const paper = await paperFromPublication(publication);
      pendingPaper = paper;
      const recordId = publication.source ? paperTextRecordId(publication.source) : "";
      const page = recordId ? await choosePaperTextPage(recordId, async (url) => {
        const response = await fetch(url);
        return { status: response.status, body: await response.text() };
      }) : null;
      const pageLine = page ? fullTextPanelLine(page.body) : "";
      const assessed = assessPaperBody(paper.text);
      const localLine = paper.filename === "abstract.txt" ? `Abstract only (${paper.text.length.toLocaleString("en-US")} chars)` : assessed.refuse && (/\.pdf$/i.test(paper.filename) || paper.filename === "article.txt") ? assessed.message : `Full text included (${paper.text.length.toLocaleString("en-US")} chars${/\.pdf$/i.test(paper.filename) ? " from PDF" : ""})`;
      const serverChars = page ? pdfBodyChars(page.body) || page.body.length : 0;
      const warning = page ? serverShorterWarning(serverChars, paper.text.length) : "";
      textStatus = [pageLine || localLine, warning].filter(Boolean).join(" ");
      status = textStatus.startsWith(THIN_BODY_MESSAGE) ? textStatus : "Check the title, authors, and full-text line, then click Review my paper.";
      error = textStatus.startsWith(THIN_BODY_MESSAGE) ? textStatus : "";
    } catch (caught) {
      publication = null;
      error = caught instanceof Error ? caught.message : "That link could not be read.";
      status = "";
    } finally {
      busy = false;
      paint();
    }
  }
  function surnameOf(author) {
    const trimmed = author.trim();
    if (trimmed.includes(",")) return trimmed.split(",")[0]?.trim() ?? trimmed;
    return trimmed.split(/\s+/).pop() ?? trimmed;
  }
  function acceptedText(text2, preview) {
    if (shouldUseFetchedText(text2, preview.title, surnameOf(preview.authors[0] ?? ""))) {
      return { filename: preview.xmlUrl ? "article.txt" : preview.filename || "paper.pdf", text: text2, note: preview.note };
    }
    if (preview.abstractText?.trim()) return { filename: "abstract.txt", text: preview.abstractText, note: FETCHED_TEXT_MISMATCH };
    return null;
  }
  async function paperFromPublication(preview) {
    if (preview.xmlUrl) {
      const response2 = await fetch(preview.xmlUrl);
      if (response2.ok) {
        const accepted2 = acceptedText(textFromArticleXml(await response2.text()), preview);
        if (accepted2) return accepted2;
      }
    }
    if (!preview.pdfUrl) {
      if (preview.abstractText?.trim()) return { filename: preview.filename || "abstract.txt", text: preview.abstractText, note: preview.note };
      throw new Error(preview.note || "The paper file could not be downloaded. You can save the PDF and choose the file instead.");
    }
    const response = await fetch(preview.pdfUrl);
    if (!response.ok) {
      if (preview.abstractText?.trim()) return { filename: "abstract.txt", text: preview.abstractText, note: preview.note || "The PDF could not be downloaded. The review will use the abstract only." };
      throw new Error("The paper file could not be downloaded. You can save the PDF and choose the file instead.");
    }
    const type = response.headers.get("content-type") || "";
    if (/\.pdf$/i.test(preview.filename) || type.includes("pdf")) {
      const bytes = await response.arrayBuffer();
      const extracted = await readPdfBytes(preview.filename, bytes);
      const accepted2 = acceptedText(extracted.text, preview);
      if (accepted2) return { ...accepted2, note: [extracted.note, accepted2.note].filter(Boolean).join(" ") || void 0 };
      throw new Error(FETCHED_TEXT_MISMATCH);
    }
    const plain = await response.text();
    const accepted = acceptedText(plain, preview);
    if (accepted) return accepted;
    throw new Error(FETCHED_TEXT_MISMATCH);
  }
  async function readPdfBytes(filename, bytes) {
    const pdfjs = await import(chrome.runtime.getURL("vendor/pdf.min.mjs"));
    pdfjs.GlobalWorkerOptions.workerSrc = chrome.runtime.getURL("vendor/pdf.worker.min.mjs");
    const pdf = await pdfjs.getDocument({ data: new Uint8Array(bytes) }).promise;
    const extracted = await textFromPdfDocument(pdf, WEB_CHAT_PDF_PAGES);
    return { filename, text: extracted.text, note: extracted.note };
  }
  async function run() {
    if (busy) return;
    if (!file && !publication) return;
    const provider = webChatProvider(providerId);
    if (!provider) return;
    busy = true;
    error = "";
    stepLog = [];
    status = "Reading the paper\u2026";
    stepLog = rememberStep("Review", "reading");
    paint();
    try {
      const paper = file ? await readPaper(file) : pendingPaper?.text ? pendingPaper : await paperFromPublication(publication);
      if (!paper.text.trim()) {
        throw new Error(paper.note || "That file has no text to review. A scanned PDF needs a text file instead.");
      }
      if (/\.pdf$/i.test(paper.filename) || paper.filename === "article.txt") {
        const assessed = assessPaperBody(paper.text);
        if (assessed.refuse) throw new Error(assessed.message);
      }
      if (textStatus.startsWith(THIN_BODY_MESSAGE)) throw new Error(textStatus);
      pendingPaper = paper;
      requestId = uid("web");
      const packet = packetForLocalPaper({
        requestId,
        providerId,
        criteria: officialCriteria,
        criterionProfile: profileId,
        filename: paper.filename,
        text: paper.text,
        source: publication?.source ?? (publication ? { ...localPaperRecord(paper.filename), doi: publication.doi || "local-file", title: publication.title, creators: publication.authors.map((name) => ({ name })), htmlUrl: publication.url, description: publication.abstractText || "" } : null),
        localExtractChars: paper.text.length
      });
      status = paper.note ? `${paper.note} Opening ${provider.label}. Stay on that tab.` : `Opening ${provider.label}. Stay on that tab.`;
      paint();
      const started = await send({ type: "air-web-chat-request", requestId, packet, defenceRounds: defend ? defenceRounds : 0 });
      if (started.ok === false) throw new Error(started.message || "The review did not start.");
    } catch (caught) {
      busy = false;
      status = "";
      error = caught instanceof Error ? caught.message : "The review did not start.";
      paint();
    }
  }
  chrome.runtime.onMessage.addListener((message) => {
    if (!message || message.source !== EXTENSION_SOURCE || message.requestId !== requestId) return;
    if (message.type === "air-web-chat-progress" && message.message) {
      if (!busy) return;
      stepLog = rememberStep(message.step || "Review", message.status || "update", message.detail || "");
      status = message.message;
      if (!patchReviewProgress(root, status, stepLog)) paint();
      return;
    }
    if (message.type === "air-web-chat-error") {
      busy = false;
      const stopped = typeof message.message === "string" && message.message.startsWith("Stopped.");
      if (stopped) {
        error = "";
        status = message.message || "Stopped. The chat tab stays open.";
        stepLog = rememberStep("Stop", "idle");
      } else {
        status = "";
        error = message.message || "The chat did not finish.";
      }
      paint();
      return;
    }
    if (message.type === "air-web-chat-result") {
      void finish(message.text ?? "", message.defendedText ?? null, message.transcript ?? [], Boolean(message.stopped), message.chatModel, message.notice, message);
    }
  });
  async function finish(raw, defendedRaw, transcript, stopped, chatModel, notice, receipt) {
    const criteria = readingCriteria(officialCriteria, profileId, false);
    const accepted = acceptWebChatResult(raw, criteria);
    if (!accepted.ok) {
      busy = false;
      status = "";
      error = `The chat replied, but it was not a score AIR can keep. ${accepted.errors.slice(0, 2).join(" ")}`;
      paint();
      return;
    }
    const defended = defendedRaw ? defendedFromReply(defendedRaw, criteria) : null;
    const stored = await storedLocalReview({
      providerId,
      criteria: officialCriteria,
      filename: pendingPaper?.filename || file?.name || publication?.filename || "paper",
      report: accepted.report,
      criterionProfile: profileId,
      publication: publication ? { title: publication.title, doi: publication.doi, url: publication.url, authors: publication.authors } : void 0,
      text: pendingPaper?.text
    });
    stored.defenceTranscript = transcript;
    const analysis = analysisToStore(raw, accepted.report.summary);
    if (analysis) stored.analysis = analysis;
    if (receipt?.textSha256) stored.textSha256 = receipt.textSha256;
    if (typeof receipt?.textChars === "number") stored.textChars = receipt.textChars;
    if (typeof receipt?.textExtracted === "number") stored.textExtracted = receipt.textExtracted;
    if (typeof receipt?.textParts === "number") stored.textParts = receipt.textParts;
    if (typeof receipt?.textPartsAcked === "number") stored.textPartsAcked = receipt.textPartsAcked;
    if (receipt?.abstractOnly || (notice ?? "").startsWith("Abstract only")) stored.abstractOnly = true;
    const defenceAnalysis = defendedRaw ? reviewAnalysis(defendedRaw).slice(0, 12e3) : "";
    if (defenceAnalysis) stored.defenceAnalysis = defenceAnalysis;
    if (defended?.ok) {
      stored.defended = defended.defended;
      if (defended.partial) stored.defenceNote = "The after-defence reply named an overall score without a full score sheet. That number is shown.";
    }
    const provider = webChatProvider(providerId);
    stored.modelId = webChatModelId(provider?.modelLabel ?? providerId, chatModel);
    const failure = notice?.includes("Defence step failed:") ? notice.slice(notice.indexOf("Defence step failed:")) : "";
    if (thinExtract(pendingPaper?.text || "") || (notice || "").includes(THIN_EXTRACT_WARNING) || (pendingPaper?.note || "").includes(THIN_EXTRACT_WARNING)) {
      stored.thinExtract = true;
      notice = [notice, THIN_EXTRACT_WARNING].filter(Boolean).join(" ");
    }
    if (notice?.trim()) stored.sourceNote = notice.trim();
    hideResult = false;
    reviews = appendResult(reviews, stored);
    await storageSet(RESULT_STORAGE_KEY, reviews);
    const rounds = defenceRoundCounts(transcript);
    const summaryLine = runSummary({
      completed: rounds.completed,
      requested: rounds.requested,
      blind: resultCard(stored).overall,
      after: defended?.ok ? defended.defended.overallScore : null
    });
    stepLog = rememberStep("Summary", "score", summaryLine);
    busy = false;
    status = failure ? failure : stopped ? "Stopped. The blind score is kept. The chat tab stays open." : summaryLine;
    error = "";
    paint();
  }
  function armThinSend(ids) {
    const thin = reviews.some((review) => ids.includes(review.id) && review.thinExtract);
    if (!thin || confirmThin) {
      confirmThin = false;
      return true;
    }
    confirmThin = true;
    status = `${THIN_EXTRACT_WARNING} Press Send selected again to send anyway.`;
    paint();
    return false;
  }
  async function sendScores(ids) {
    try {
      const chosen = reviews.filter((review) => ids.includes(review.id) && !sendState[review.id]);
      if (chosen.length === 0) {
        error = ids.length === 0 ? "Nothing was sent. Choose a saved score first." : "Nothing was sent. That score is not in the list, or it was already sent.";
        status = "";
        paint();
        return;
      }
      for (const review of chosen) {
        sendState[review.id] = "sending";
        delete sendNotes[review.id];
      }
      busy = true;
      error = "";
      status = "Sending\u2026";
      paint();
      const notes = [];
      const failures = [];
      for (const review of chosen) {
        const built = submissionFromReview(review, review.modelId);
        if (!built.ok) {
          delete sendState[review.id];
          sendNotes[review.id] = built.error;
          failures.push(built.error);
          continue;
        }
        try {
          const response = await postWebChatSubmission(built.submission);
          if (response.status === 0 || response.status === 404 || response.status === 405) {
            delete sendState[review.id];
            const message = response.error || "The leaderboard is not accepting web-chat scores yet. The submission service still has to be deployed. Your score stays on this browser.";
            sendNotes[review.id] = message;
            failures.push(message);
            break;
          }
          if (!response.ok) {
            delete sendState[review.id];
            const message = response.error || `The board returned ${response.status}. Nothing was saved.`;
            sendNotes[review.id] = message;
            failures.push(message);
          } else if (response.duplicate) {
            sendState[review.id] = "duplicate";
            publishedKeys[publishedResultKey(review)] = "duplicate";
            const message = [alreadyOnBoardMessage(review.title, response.existingScore ?? null, response.existingAt ?? null), globalGoalsSendNote(built.submission.scores)].filter(Boolean).join(" \xB7 ");
            sendNotes[review.id] = message;
            notes.push(message);
          } else {
            sendState[review.id] = "published";
            publishedKeys[publishedResultKey(review)] = "published";
            const message = [publishedStatus(review.title, built.submission, false), globalGoalsSendNote(built.submission.scores)].filter(Boolean).join(" \xB7 ");
            sendNotes[review.id] = message;
            notes.push(message);
          }
        } catch (caught) {
          delete sendState[review.id];
          const message = caught instanceof Error ? caught.message : "The browser could not reach the leaderboard. Your score stays on this browser.";
          sendNotes[review.id] = message;
          failures.push(message);
          break;
        }
      }
      busy = false;
      status = notes.join(" ");
      error = failures.join(" ");
      if (notes.length > 0) await storageSet(PUBLISHED_STORAGE_KEY, publishedKeys);
      paint();
    } catch (caught) {
      busy = false;
      for (const id of ids) {
        if (sendState[id] === "sending") delete sendState[id];
      }
      error = caught instanceof Error ? caught.message : "The score was not sent.";
      status = "";
      paint();
    }
  }
  function restoreSaved() {
    return storageGet(ONBOARD_STORAGE_KEY).then((seen) => {
      showOnboarding = seen !== true;
      return storageGet(PUBLISHED_STORAGE_KEY);
    }).then((savedKeys) => {
      publishedKeys = savedKeys && typeof savedKeys === "object" && !Array.isArray(savedKeys) ? savedKeys : {};
      return storageGet(RESULT_STORAGE_KEY);
    }).then((saved) => {
      reviews = Array.isArray(saved) ? saved : [];
      paint();
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void restoreSaved();
  });
  void restoreSaved();
})();
