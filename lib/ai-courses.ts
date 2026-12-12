import type {
  StrapiChapterContentBlock,
  StrapiCourse,
  StrapiCourseChapter,
} from "@/lib/strapi-courses";

type Choice = {
  id: string;
  isCorrect: boolean;
  text: string;
};

type Pair = {
  id: string;
  left: string;
  right: string;
};

let nextBlockId = 1;

function blockId() {
  const id = nextBlockId;
  nextBlockId += 1;
  return id;
}

function theory(title: string, bodyMarkdown: string): StrapiChapterContentBlock {
  return {
    __component: "learning.theory-block",
    bodyMarkdown,
    id: blockId(),
    title,
  };
}

function multipleChoice(
  title: string,
  question: string,
  choices: Choice[],
  correctFeedback: string,
  incorrectFeedback: string,
): StrapiChapterContentBlock {
  return {
    __component: "learning.multiple-choice-block",
    choices,
    correctFeedback,
    id: blockId(),
    incorrectFeedback,
    question,
    title,
  };
}

function trueFalse(
  title: string,
  statement: string,
  correctAnswer: boolean,
  correctFeedback: string,
  incorrectFeedback: string,
): StrapiChapterContentBlock {
  return {
    __component: "learning.true-false-block",
    correctAnswer,
    correctFeedback,
    id: blockId(),
    incorrectFeedback,
    statement,
    title,
  };
}

function yesNo(
  title: string,
  question: string,
  correctAnswer: boolean,
  correctFeedback: string,
  incorrectFeedback: string,
): StrapiChapterContentBlock {
  return {
    __component: "learning.yes-no-block",
    correctAnswer,
    correctFeedback,
    id: blockId(),
    incorrectFeedback,
    question,
    title,
  };
}

function fillIn(
  title: string,
  prompt: string,
  options: Choice[],
  correctFeedback: string,
  incorrectFeedback: string,
): StrapiChapterContentBlock {
  return {
    __component: "learning.fill-in-the-blank-block",
    correctFeedback,
    id: blockId(),
    incorrectFeedback,
    options,
    prompt,
    title,
  };
}

function matching(
  title: string,
  question: string,
  pairs: Pair[],
  correctFeedback: string,
  incorrectFeedback: string,
): StrapiChapterContentBlock {
  return {
    __component: "learning.matching-block",
    correctFeedback,
    id: blockId(),
    incorrectFeedback,
    pairs,
    question,
    title,
  };
}

function codeExercise(
  title: string,
  taskPrompt: string,
  codeSnippet: string,
  expectedAnswer: string,
  successFeedback: string,
  failureFeedback: string,
): StrapiChapterContentBlock {
  return {
    __component: "learning.code-exercise-block",
    codeLanguage: "text",
    codeSnippet,
    expectedAnswer,
    failureFeedback,
    id: blockId(),
    placeholderAnswer: "Type the missing word",
    successFeedback,
    taskPrompt,
    theoryMarkdown:
      "Language models follow the instruction you write. A short role, a clear task, and the context you want used are enough to start.",
    title,
  };
}

function chapter(
  courseSlug: string,
  chapterNumber: number,
  slug: string,
  name: string,
  description: string,
  emoji: string,
  contentBlocks: StrapiChapterContentBlock[],
): StrapiCourseChapter {
  return {
    chapterNumber,
    contentBlocks,
    description,
    documentId: `${courseSlug}.${slug}`,
    emoji,
    id: chapterNumber,
    name,
    slug,
    sortOrder: chapterNumber,
  };
}

function course(
  sortOrder: number,
  input: {
    accessType: "free" | "freemium" | "paid";
    banner: string;
    chapters: StrapiCourseChapter[];
    difficultyLevel: string;
    estimatedMinutes: number;
    isFeatured?: boolean;
    name: string;
    shortDescription: string;
    slug: string;
  },
): StrapiCourse {
  return {
    accessType: input.accessType,
    banner: {
      alternativeText: input.name,
      height: 1254,
      url: input.banner,
      width: 1254,
    },
    chapters: input.chapters,
    difficultyLevel: input.difficultyLevel,
    documentId: `course.${input.slug}`,
    estimatedMinutes: input.estimatedMinutes,
    id: sortOrder,
    isFeatured: Boolean(input.isFeatured),
    isPublishedInApp: true,
    name: input.name,
    shortDescription: input.shortDescription,
    slug: input.slug,
    sortOrder,
  };
}

export const AI_COURSE_SOURCES: StrapiCourse[] = [
  course(1, {
    accessType: "free",
    banner: "/characters/Byte_1.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 24,
    isFeatured: true,
    name: "How AI Learns",
    shortDescription:
      "See what a model is, how training differs from using it, and why an answer is a guess rather than a lookup.",
    slug: "how-ai-learns",
    chapters: [
      chapter(
        "how-ai-learns",
        1,
        "what-a-model-is",
        "What a model is",
        "A model is a pattern finder, not a person and not a search box.",
        "🧠",
        [
          theory(
            "A model stores patterns",
            [
              "An AI model is a program that has learned patterns from examples. When you ask it something, it uses those patterns to produce a likely next answer. It does not open a folder of facts and read the right page.",
              "A language model predicts text. A picture model predicts pixels. The useful part is the same: the model continues a pattern it has seen many times before.",
            ].join("\n\n"),
          ),
          multipleChoice(
            "Pick the closest description",
            "Which description best fits a language model?",
            [
              { id: "search", isCorrect: false, text: "A search engine that always quotes a source" },
              { id: "pattern", isCorrect: true, text: "A pattern finder that predicts likely text" },
              { id: "person", isCorrect: false, text: "A person who remembers every page it read" },
            ],
            "Yes. It predicts a likely continuation from patterns in its training.",
            "It is closer to a pattern finder than to a library or a person.",
          ),
          trueFalse(
            "Models and facts",
            "A language model checks a private encyclopedia before every answer.",
            false,
            "Right. Nothing in a basic chat reply proves the model looked a fact up.",
            "A plain model reply is a prediction. Lookup only happens if a tool does it.",
          ),
        ],
      ),
      chapter(
        "how-ai-learns",
        2,
        "training-and-use",
        "Training and use",
        "Training builds the patterns. A chat is just using them.",
        "📚",
        [
          theory(
            "Two different moments",
            [
              "Training is the long job where the model sees examples and adjusts until its predictions get better. That work already happened before you open a chat.",
              "Using the model is different. Your prompt is new input. The model applies patterns it already has. It does not usually learn your conversation as a permanent new skill.",
            ].join("\n\n"),
          ),
          yesNo(
            "Does the chat retrain the model?",
            "Does a normal chat message retrain the whole model before the reply appears?",
            false,
            "Correct. The reply uses an existing model. Training is a separate, much larger job.",
            "A single message is use, not a full training run.",
          ),
          matching(
            "Match the moment",
            "Match each moment with what is happening.",
            [
              { id: "train", left: "Training", right: "The model adjusts from many examples" },
              { id: "use", left: "Using the model", right: "The model answers from patterns it already has" },
              { id: "tool", left: "A tool call", right: "The app looks something up or takes an action" },
            ],
            "Those three jobs are easy to mix up, and they are not the same.",
            "Training changes the model. A chat uses it. A tool does a separate action.",
          ),
        ],
      ),
      chapter(
        "how-ai-learns",
        3,
        "why-answers-vary",
        "Why answers vary",
        "The same question can get a different reply because the model is sampling likely text.",
        "🎲",
        [
          theory(
            "Likely, not locked",
            [
              "Many models choose among several likely next words. That is why the same prompt can come back a little different the second time.",
              "A confident tone does not mean the answer was retrieved from a source. If the task needs a stable fact, ask for the source, or check it yourself.",
            ].join("\n\n"),
          ),
          fillIn(
            "Name the behavior",
            "A model answer is a likely ____, not a guaranteed fact.",
            [
              { id: "guess", isCorrect: true, text: "prediction" },
              { id: "file", isCorrect: false, text: "file download" },
              { id: "law", isCorrect: false, text: "legal ruling" },
            ],
            "Prediction is the right word. The model continues a pattern.",
            "Look for the word that describes a likely continuation.",
          ),
        ],
      ),
      chapter(
        "how-ai-learns",
        4,
        "the-question-and-the-metric",
        "The question and the metric",
        "Data and research work starts with what better means, then uses AI to measure it.",
        "📐",
        [
          theory(
            "Keep the decision, draft the busywork",
            "Training gets better only when someone chooses the examples, the question the model should get right, and the number that counts as an improvement. That is the data and research job. Let AI draft the notebook, the chart, or the summary of a paper. You still pick the question, check the examples, and decide whether the number answers it.",
          ),
          multipleChoice(
            "What do you keep?",
            "An AI tool offers to train a model for a business decision. What should you decide before it writes any code?",
            [
              { id: "metric", isCorrect: true, text: "The question you need answered and the number that counts as better" },
              { id: "longest", isCorrect: false, text: "Whichever notebook is the longest" },
              { id: "tone", isCorrect: false, text: "Whether the model sounds confident in the summary" },
            ],
            "Yes. The question and the metric are yours. The tool can draft the measurement.",
            "Length and tone do not tell you the model learned the right thing.",
          ),
        ],
      ),
    ],
  }),
  course(2, {
    accessType: "free",
    banner: "/characters/pip.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 18,
    name: "Prompting Language Models",
    shortDescription:
      "Write prompts that name the job, the context, and the shape of the answer you want back.",
    slug: "prompting-language-models",
    chapters: [
      chapter(
        "prompting-language-models",
        1,
        "instructions-and-context",
        "Instructions and context",
        "A useful prompt says what to do and what to use.",
        "✍️",
        [
          theory(
            "Say the job",
            [
              "A prompt is the text you give the model. Weak prompts say “help me with this.” Strong prompts name the reader, the task, and the material the model should use.",
              "Put the context in the prompt when the model cannot see your screen. A model cannot use a file, a chat, or a page you forgot to paste.",
            ].join("\n\n"),
          ),
          multipleChoice(
            "Which prompt is clearer?",
            "You want a study plan. Which prompt gives the model enough to start?",
            [
              { id: "vague", isCorrect: false, text: "Make me better at AI." },
              {
                id: "clear",
                isCorrect: true,
                text: "Make a 7-day beginner plan for learning how language models answer questions. Each day needs one 20-minute task.",
              },
              { id: "empty", isCorrect: false, text: "Do the thing we talked about." },
            ],
            "The specific prompt names the topic, the level, and the shape of the result.",
            "Look for the prompt that states the task, the level, and the format.",
          ),
        ],
      ),
      chapter(
        "prompting-language-models",
        2,
        "shape-the-answer",
        "Shape the answer",
        "Tell the model how the reply should look.",
        "🧩",
        [
          theory(
            "Format is part of the task",
            [
              "Ask for a format when you need one: three bullets, a table, a short definition, or steps a beginner can follow.",
              "Also name what to leave out. “Skip sales language” or “do not invent sources” keeps the reply closer to the job.",
            ].join("\n\n"),
          ),
          codeExercise(
            "Finish the prompt",
            "The prompt below is missing the format. Type the word steps.",
            "Explain tokens to a beginner in five ____.",
            "steps",
            "Yes. Naming the format tells the model how to arrange the explanation.",
            "The missing word is the format: steps.",
          ),
          trueFalse(
            "Hidden context",
            "The model can use a document you did not paste, upload, or connect.",
            false,
            "Right. If the model cannot see it, the prompt does not include it.",
            "Unseen files are not part of the prompt.",
          ),
        ],
      ),
      chapter(
        "prompting-language-models",
        3,
        "revise-the-reply",
        "Revise the reply",
        "The first answer is a draft. The next prompt should say what to change.",
        "🔁",
        [
          theory(
            "Steer the next turn",
            "If the reply is too long, too vague, or missing a constraint, say that in the next message. “Make this half as long and keep the example” is a better revision than starting over with “try again.”",
          ),
          yesNo(
            "Should you throw the draft away?",
            "Is “try again” the most precise way to fix a reply that is too long?",
            false,
            "Correct. Tell the model what to change. Length, audience, and missing pieces are all fair instructions.",
            "A revision prompt should name the change you want.",
          ),
        ],
      ),
    ],
  }),
  course(3, {
    accessType: "freemium",
    banner: "/characters/Nimbus_1.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 32,
    name: "Working with AI Agents",
    shortDescription:
      "Learn how an agent uses a model plus tools, how to give it a bounded job, and when to keep the work yourself.",
    slug: "working-with-ai-agents",
    chapters: [
      chapter(
        "working-with-ai-agents",
        1,
        "model-plus-tools",
        "A model plus tools",
        "An agent is not a smarter model. It is a model allowed to take steps.",
        "🛠️",
        [
          theory(
            "What changes with an agent",
            [
              "A chat model writes a reply. An agent can also call tools: search, read a file, run a command, or send a message. The model chooses a next step, sees the result, and continues.",
              "The extra power is also the extra risk. A tool can change something real, so the job and the limits need to be explicit.",
            ].join("\n\n"),
          ),
          matching(
            "Chat or agent?",
            "Match each behavior with the system that does it.",
            [
              { id: "reply", left: "Writes an answer in the chat", right: "Language model" },
              { id: "search", left: "Searches the web, then answers", right: "Agent using a tool" },
              { id: "edit", left: "Edits a file after you approve it", right: "Agent using a tool" },
            ],
            "Tools are what turn a reply into a sequence of actions.",
            "If it only writes text, it is the model. If it acts, a tool is involved.",
          ),
        ],
      ),
      chapter(
        "working-with-ai-agents",
        2,
        "bound-the-job",
        "Bound the job",
        "Give an agent a finish line, the files it may touch, and what done means.",
        "🎯",
        [
          theory(
            "A job, not a vibe",
            "“Make this better” leaves the agent to invent the goal. “Update the course descriptions so each one says what the learner will be able to do. Do not change billing.” is a job with a boundary.",
          ),
          multipleChoice(
            "Choose the bounded job",
            "Which request is safest to hand to an agent?",
            [
              { id: "open", isCorrect: false, text: "Improve the whole product however you like." },
              {
                id: "bounded",
                isCorrect: true,
                text: "Rewrite these three lesson titles so they say they teach AI. Leave the quizzes as they are.",
              },
              { id: "secret", isCorrect: false, text: "Use my passwords to sign in and fix my account." },
            ],
            "The bounded job names the files, the change, and what to leave alone.",
            "Look for a finish line and a limit. Credentials are not a task to delegate.",
          ),
          theory(
            "Popular agents are not interchangeable",
            "A bounded job still has to land on the agent that lives where the work is. Muse is the easier start for one person's calendar, email, shopping, and bookings, including from WhatsApp, and it keeps that person on a dedicated machine with a gatekeeper on outbound actions. Grok Bot is the better fit when several named bots should hand work off and repeat it on a cloud computer. The bots you create share that computer. Copilot, Gemini, and the coding agents fit when the work is already in Office, Google, or a repository. The Choosing an AI Agent course walks the full comparison.",
          ),
          multipleChoice(
            "Muse or Grok Bot",
            "You want a personal assistant for reservations and a grocery list, and you want the simplest start. Which is the better fit?",
            [
              { id: "muse", isCorrect: true, text: "Muse" },
              { id: "grok", isCorrect: false, text: "Grok Bot, because every personal errand needs several bots" },
              { id: "code", isCorrect: false, text: "A coding agent" },
            ],
            "Yes. One person's errands and an easy start fit Muse.",
            "Several bots and a repository are different jobs. This one is personal admin.",
          ),
        ],
      ),
      chapter(
        "working-with-ai-agents",
        3,
        "read-the-steps",
        "Read the steps",
        "Check the actions, not only the final paragraph.",
        "👀",
        [
          theory(
            "The trail matters",
            "When an agent shows tool calls, read them. A polished summary can hide a skipped file or an extra edit. The steps are the work.",
          ),
          trueFalse(
            "Trust the summary alone",
            "A tidy final summary is enough proof that an agent only changed what you asked.",
            false,
            "Right. The actions are the evidence. The summary is the agent describing them.",
            "Check the steps. The summary can leave something out.",
          ),
        ],
      ),
      chapter(
        "working-with-ai-agents",
        4,
        "keep-the-work",
        "When to keep the work",
        "Some jobs should stay with you.",
        "🛟",
        [
          theory(
            "Do not delegate the judgment",
            [
              "Keep decisions that need your authority: sending a message as you, spending money, changing production, or handling someone else’s private data.",
              "An agent is useful for a draft, a search, or a narrow edit you can review. It is a poor owner of a consequence you cannot undo.",
            ].join("\n\n"),
          ),
          yesNo(
            "Who owns the send button?",
            "Should an agent send an email to your whole team without you reading it?",
            false,
            "Correct. You can ask for a draft. You should read anything that goes out as you.",
            "Drafting is fine. Sending without review hands away your judgment.",
          ),
        ],
      ),
      chapter(
        "working-with-ai-agents",
        5,
        "connect-the-systems-you-run",
        "Connect the systems you already run",
        "An agent architect plugs into the software that already holds the record.",
        "🔌",
        [
          theory(
            "A permission, not a copy of the company",
            "The useful design calls the ticket tool, the ledger, or the course catalog that already stores the truth. The agent gets the smallest permission that one job needs. It does not get a copy of every database so it can be more helpful. Money, access, and customer changes still wait for a person. That is how you get more from agents without giving them the company.",
          ),
          yesNo(
            "Should the agent hold a copy?",
            "Should a new agent receive a full copy of every database so it can answer faster?",
            false,
            "Correct. Call the system of record with a narrow permission.",
            "A full copy is a new place for data to leak and go stale. Call the system that already holds the record.",
          ),
        ],
      ),
    ],
  }),
  course(4, {
    accessType: "free",
    banner: "/characters/Hedge_1.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 20,
    name: "Checking What AI Says",
    shortDescription:
      "Practice spotting fluent mistakes, missing sources, and answers that sound finished but were not checked.",
    slug: "checking-what-ai-says",
    chapters: [
      chapter(
        "checking-what-ai-says",
        1,
        "fluent-and-wrong",
        "Fluent and wrong",
        "Clear writing is not the same as a true claim.",
        "🔎",
        [
          theory(
            "Style is cheap",
            "Models are good at sounding sure. A citation, a date, a name, or a number can be invented because it fits the pattern of a careful answer. Read the claim, not the tone.",
          ),
          trueFalse(
            "Tone and truth",
            "A reply written in careful, formal language is therefore accurate.",
            false,
            "Yes. Tone and accuracy are separate. Check the claim.",
            "Formal language is a style the model can copy even when the fact is wrong.",
          ),
        ],
      ),
      chapter(
        "checking-what-ai-says",
        2,
        "ask-for-the-source",
        "Ask for the source",
        "If a fact matters, the answer should point at something you can open.",
        "📎",
        [
          theory(
            "A source you can open",
            "Ask which page, file, or dataset supports the claim. Then open it. A title with no link, or a link that does not say what the model claimed, is not a source yet.",
          ),
          fillIn(
            "What should you open?",
            "A useful source is one you can ____ and compare with the claim.",
            [
              { id: "open", isCorrect: true, text: "open" },
              { id: "trust", isCorrect: false, text: "admire" },
              { id: "skip", isCorrect: false, text: "skip" },
            ],
            "Open it. A source you cannot inspect does not check the answer.",
            "The check is to open the source and compare it with the claim.",
          ),
        ],
      ),
      chapter(
        "checking-what-ai-says",
        3,
        "a-simple-check",
        "A simple check",
        "Before you use an answer, name what would make it fail.",
        "✅",
        [
          theory(
            "Three questions",
            "Before you rely on a reply, ask: What is the actual claim? What would show it is wrong? Did the model see the material this claim depends on? If you cannot answer those, the reply is still a draft.",
          ),
          multipleChoice(
            "What do you check first?",
            "An AI summary of a paper says the paper proved something. What is the first check?",
            [
              { id: "share", isCorrect: false, text: "Share the summary, because it sounds specific." },
              { id: "paper", isCorrect: true, text: "Open the paper and see if it actually says that." },
              { id: "longer", isCorrect: false, text: "Ask for a longer summary and trust that one." },
            ],
            "The paper is the source. The summary is a claim about it.",
            "A longer draft is still a draft. Open the source.",
          ),
        ],
      ),
      chapter(
        "checking-what-ai-says",
        4,
        "bias-and-provenance",
        "Bias and provenance",
        "A compliance check asks who the answer leaves out and where the data came from.",
        "⚖️",
        [
          theory(
            "Two questions before you rely on it",
            "An answer can be fluent and still treat one group worse, or rest on examples you are not allowed to use. Before a result affects a person, ask who is missing from it, and where the examples came from. Write both answers down. AI can draft that note. You decide whether the result is fair enough to use.",
          ),
          multipleChoice(
            "The first compliance check",
            "A model ranks job applications. What belongs in the first compliance check?",
            [
              { id: "groups", isCorrect: true, text: "Compare results across the groups the decision affects, and record where the examples came from" },
              { id: "score", isCorrect: false, text: "Ship it if the score looks high" },
              { id: "style", isCorrect: false, text: "Ask the model if the ranking feels fair" },
            ],
            "Yes. Compare the outcomes and record the source of the examples.",
            "A high score or a model's opinion of its own fairness is not the check.",
          ),
        ],
      ),
    ],
  }),
  course(5, {
    accessType: "freemium",
    banner: "/characters/Uni_1.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 22,
    name: "AI for Everyday Work",
    shortDescription:
      "Use a model to draft, summarize, and practice, while keeping private information and final judgment with you.",
    slug: "ai-for-everyday-work",
    chapters: [
      chapter(
        "ai-for-everyday-work",
        1,
        "drafts",
        "Start from a draft",
        "Let the model write the first pass. You decide what is worth keeping.",
        "📝",
        [
          theory(
            "A draft is the job",
            "Models are useful when the hard part is getting words on the page: an outline, a lesson draft, a rewrite in simpler language. Treat the result as raw material. You still choose the claim and the tone.",
          ),
          yesNo(
            "Who is the author?",
            "If you send a model’s draft unchanged, did you still need to decide that it was right?",
            true,
            "Yes. Sending it means you accepted the claims, even if you did not type them.",
            "Using the draft does not move responsibility off you.",
          ),
        ],
      ),
      chapter(
        "ai-for-everyday-work",
        2,
        "summaries",
        "Summaries that keep the point",
        "Tell the model what the summary is for.",
        "✂️",
        [
          theory(
            "Purpose changes the cut",
            "“Summarize this” often drops the part you needed. Say who will read it and what decision it supports. “Summarize the risks for a beginner who will follow these steps” keeps different sentences than a title-only recap.",
          ),
          multipleChoice(
            "Pick the better summary prompt",
            "Which prompt protects the point of a lesson?",
            [
              { id: "short", isCorrect: false, text: "Make this shorter." },
              {
                id: "purpose",
                isCorrect: true,
                text: "Summarize this lesson in 5 bullets a beginner can study from. Keep the definition and the warning.",
              },
              { id: "fun", isCorrect: false, text: "Make this fun and add extra facts." },
            ],
            "The useful prompt names the reader, the length, and what must survive.",
            "Shorter is not the same as complete. Extra facts are a new risk.",
          ),
        ],
      ),
      chapter(
        "ai-for-everyday-work",
        3,
        "private-information",
        "Leave private details out",
        "A prompt is a copy of whatever you paste into it.",
        "🔒",
        [
          theory(
            "Paste less",
            "Do not paste passwords, private keys, health details, financial records, student files, employee records, or someone else’s personal data into a prompt so the draft sounds specific. Those are regulated records, not extra color. Replace them with placeholders like “Customer A” or “the API key.” The model does not need the real secret to practice the shape of the task.",
          ),
          trueFalse(
            "Secrets in prompts",
            "A password pasted into a prompt stays only on your computer.",
            false,
            "Right. The prompt is sent to the service that runs the model.",
            "Pasting a secret sends it with the prompt.",
          ),
        ],
      ),
      chapter(
        "ai-for-everyday-work",
        4,
        "a-practice-loop",
        "A practice loop",
        "Short, repeated use beats one long session.",
        "📆",
        [
          theory(
            "One loop",
            "A useful practice is small: ask for a draft, change one instruction, check the claim against a source, and write down what the second prompt fixed. That is the skill, more than collecting longer replies.",
          ),
          fillIn(
            "Name the habit",
            "After a draft, ____ one instruction and compare the new reply.",
            [
              { id: "change", isCorrect: true, text: "change" },
              { id: "hide", isCorrect: false, text: "hide" },
              { id: "trust", isCorrect: false, text: "trust" },
            ],
            "Changing one instruction shows you what the prompt was doing.",
            "The habit is to change the instruction and look at the difference.",
          ),
        ],
      ),
    ],
  }),
  course(6, {
    accessType: "free",
    banner: "/characters/Milo_1.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 18,
    name: "Systems Thinking & Architecture",
    shortDescription:
      "See how pieces fit together when AI generates parts fast, and draw a boundary before you accept the pieces.",
    slug: "systems-thinking-architecture",
    chapters: [
      chapter(
        "systems-thinking-architecture",
        1,
        "name-the-pieces",
        "Name the pieces",
        "A system is parts plus the way they depend on each other.",
        "🧩",
        [
          theory(
            "Parts are not the system",
            "AI can draft a function, a screen, or a paragraph in seconds. The skill that stays useful is naming the parts and the handoff between them. A login screen, a database, and a receipt email are three parts. The system is the promise that a person who pays can sign in and get the receipt.",
          ),
          multipleChoice(
            "Which one is the system?",
            "A model writes four separate files for a checkout flow. What is the system?",
            [
              { id: "files", isCorrect: false, text: "The four files, counted one by one" },
              { id: "promise", isCorrect: true, text: "The path a payment takes from button to receipt" },
              { id: "model", isCorrect: false, text: "The model that wrote the files" },
            ],
            "Yes. The system is the path and the promise, not the pile of files.",
            "Files are parts. The system is how a payment becomes a receipt.",
          ),
        ],
      ),
      chapter(
        "systems-thinking-architecture",
        2,
        "draw-the-boundary",
        "Draw the boundary",
        "Decide what is inside the product and what is someone else's job.",
        "🖊️",
        [
          theory(
            "A boundary is a decision",
            "Architecture is choosing a boundary. Inside the boundary you own the behavior. Outside it, you call a service and check the result. If a generated design has no boundary, every new feature can reach into every other feature.",
          ),
          trueFalse(
            "Boundaries",
            "A clear boundary means one file is allowed to change every other file.",
            false,
            "Right. A boundary limits what each part is allowed to touch.",
            "A boundary restricts the touch points. It does not invite every file to edit every other file.",
          ),
        ],
      ),
      chapter(
        "systems-thinking-architecture",
        3,
        "check-the-fit",
        "Check the fit",
        "Generated parts still have to fit the promise you named.",
        "🔍",
        [
          theory(
            "Fit before polish",
            "Before you polish a generated part, ask whether it still serves the promise. A beautiful receipt that never sends, or a login that skips the payment check, is a part that does not fit. Write the promise in one sentence and reject parts that break it.",
          ),
          yesNo(
            "Does speed replace the check?",
            "If AI produced the part quickly, can you skip checking how it fits the rest?",
            false,
            "Correct. Speed makes the fit check more important, not less.",
            "Fast parts still have to fit the promise of the system.",
          ),
        ],
      ),
    ],
  }),
  course(7, {
    accessType: "free",
    banner: "/characters/Hedge.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 22,
    name: "Verification, Testing & Security",
    shortDescription:
      "Catch bugs, bias, and security flaws in AI-written work before a user hits them.",
    slug: "verification-testing-security",
    chapters: [
      chapter(
        "verification-testing-security",
        1,
        "what-to-check",
        "What to check",
        "A fluent result still needs a check you chose on purpose.",
        "✅",
        [
          theory(
            "Name the failure you care about",
            "Verification starts with the failure you refuse to ship. For an answer, that might be a made-up source. For code, a crash on empty input. For a decision, a group of people the rule treats unfairly. Write that failure down before you ask a model for the work.",
          ),
          multipleChoice(
            "Pick a real check",
            "Which check matches the failure \"the code crashes when the list is empty\"?",
            [
              { id: "pretty", isCorrect: false, text: "Ask the model if the code looks professional" },
              { id: "empty", isCorrect: true, text: "Run the code with an empty list and read the result" },
              { id: "longer", isCorrect: false, text: "Ask for a longer explanation of the code" },
            ],
            "Yes. Run the case you are afraid of.",
            "Looking fluent is not the same as surviving an empty list.",
          ),
        ],
      ),
      chapter(
        "verification-testing-security",
        2,
        "tests-that-catch-the-miss",
        "Tests that catch the miss",
        "A test is a small story about a case that must keep working.",
        "🧪",
        [
          theory(
            "One case, one expected result",
            "A useful test names an input and the result you expect. \"Empty cart shows a total of zero\" is a test. \"The code should be good\" is not. When AI writes the implementation, keep the test in your own words so the model is not grading its own homework.",
          ),
          fillIn(
            "Finish the test",
            "A test names an input and the ____ you expect.",
            [
              { id: "result", isCorrect: true, text: "result" },
              { id: "author", isCorrect: false, text: "author" },
              { id: "font", isCorrect: false, text: "font" },
            ],
            "The expected result is what makes it a test.",
            "The missing word is the result you expect, not the author or the font.",
          ),
        ],
      ),
      chapter(
        "verification-testing-security",
        3,
        "security-before-users",
        "Security before users",
        "Secrets, permissions, and untrusted input need a check of their own.",
        "🔒",
        [
          theory(
            "Three questions",
            "Before users arrive, ask three questions. Where could a secret leak into a prompt, a log, or a reply? Who is allowed to take this action? What happens if the input is hostile rather than helpful? A generated feature that skips those questions is not finished.",
          ),
          trueFalse(
            "Untrusted input",
            "Input that comes from a user can be treated as safe because the model wrote the handler.",
            false,
            "Right. Who wrote the handler does not make the input safe.",
            "User input stays untrusted. The author of the code does not change that.",
          ),
        ],
      ),
      chapter(
        "verification-testing-security",
        4,
        "show-the-control",
        "Show the control",
        "A safety or compliance rule is real when you can show the check.",
        "📋",
        [
          theory(
            "A control you can open",
            "“We are careful” is not a control. “Every model release includes a bias check on these groups, and the result is stored with the version” is a control. Use AI to draft the checklist and to compare a policy with the test. You still run the check and sign the result. A safety case that the model wrote about itself is not finished.",
          ),
          fillIn(
            "Name what you store",
            "A control names the check and where the ____ is kept.",
            [
              { id: "evidence", isCorrect: true, text: "evidence" },
              { id: "slogan", isCorrect: false, text: "slogan" },
              { id: "logo", isCorrect: false, text: "logo" },
            ],
            "The evidence is what a reviewer can open later.",
            "Store the evidence of the check, not a slogan or a logo.",
          ),
        ],
      ),
    ],
  }),
  course(8, {
    accessType: "freemium",
    banner: "/characters/Kumo_1.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 28,
    name: "AI Agent & Workflow Design",
    shortDescription:
      "Turn repetitive multi-step work into a pipeline with a stop, a check, and a person who owns the result.",
    slug: "ai-agent-workflow-design",
    chapters: [
      chapter(
        "ai-agent-workflow-design",
        1,
        "one-job-per-step",
        "One job per step",
        "A reliable workflow gives each step a single job.",
        "🔁",
        [
          theory(
            "Small steps fail in smaller ways",
            "An agent that \"handles the whole customer\" is hard to trust. A workflow that reads the request, drafts a reply, and waits for approval is easier to repair. Give each step one input, one job, and one output you can look at.",
          ),
          matching(
            "Match the step",
            "Match each step with the job it should own.",
            [
              { id: "read", left: "Read the request", right: "Collect the facts the next step needs" },
              { id: "draft", left: "Draft the reply", right: "Write a proposed answer and nothing else" },
              { id: "approve", left: "Approval", right: "A person accepts or sends it back" },
            ],
            "Each step has one job, so a miss is easy to find.",
            "Keep reading, drafting, and approval as separate jobs.",
          ),
        ],
      ),
      chapter(
        "ai-agent-workflow-design",
        2,
        "handoffs-and-stops",
        "Handoffs and stops",
        "A pipeline needs a place where a person can halt it.",
        "🛑",
        [
          theory(
            "A stop is part of the design",
            "Automation is not the absence of a person. It is a path with a stop where the cost of a mistake is high: sending money, emailing a customer, or changing a shared record. The stop shows the draft and the reason, and it waits.",
          ),
          yesNo(
            "Should every step auto-send?",
            "Should a workflow send a customer email with no stop if the message could be wrong?",
            false,
            "Correct. A customer message needs a stop when a wrong send is costly.",
            "Costly or public actions need a stop, even when the draft looks finished.",
          ),
        ],
      ),
      chapter(
        "ai-agent-workflow-design",
        3,
        "when-the-pipeline-fails",
        "When the pipeline fails",
        "Write down what the workflow does when a step cannot finish.",
        "🛠️",
        [
          theory(
            "Failure is a path too",
            "A step will eventually get bad input, a timeout, or a low-confidence draft. Decide the failure path in advance: retry once, ask a person, or stop and keep the record. A workflow with no failure path looks fine until the first real miss.",
          ),
          multipleChoice(
            "Choose the failure path",
            "The draft step times out. What belongs in the design?",
            [
              { id: "ignore", isCorrect: false, text: "Send the last successful email to the new customer" },
              { id: "stop", isCorrect: true, text: "Stop, keep the record, and ask a person" },
              { id: "invent", isCorrect: false, text: "Invent a reply so the pipeline stays green" },
            ],
            "Yes. A timeout should stop and hand the record to a person.",
            "Do not invent a reply or reuse an old email to hide the timeout.",
          ),
        ],
      ),
      chapter(
        "ai-agent-workflow-design",
        4,
        "measure-the-pipeline",
        "Measure the pipeline",
        "A workflow earns trust when you can see how often it finishes the real job.",
        "📏",
        [
          theory(
            "Count finished jobs",
            "A green dashboard can mean the steps ran, not that the customer got the right result. Pick one outcome you can count, such as drafts a person accepted without a rewrite. Review that count on a schedule and change the step that fails most often.",
          ),
          trueFalse(
            "What the number should mean",
            "A workflow is doing its job when every step reports success, even if people rewrite every draft.",
            false,
            "Right. Success is the outcome people keep, not a row of green steps.",
            "If people rewrite every draft, the pipeline is not finished. Count the drafts they accept.",
          ),
        ],
      ),
      chapter(
        "ai-agent-workflow-design",
        5,
        "several-agents-one-owner",
        "Several agents, one owner",
        "A multi-agent workflow still has one person who owns the outcome.",
        "🧭",
        [
          theory(
            "Split the work, keep the handoff",
            "One agent can gather facts, another can draft, and a third can check the draft against a rule. That only helps if each handoff is something you can read: the input, the output, and the permission used. An agent must not grant another agent a permission you did not give. You get the best of a multi-agent system when the split is narrow and the owner is named.",
          ),
          trueFalse(
            "Confidence is not compliance",
            "If every agent in the workflow sounds confident, the group has passed its compliance check.",
            false,
            "Right. Confidence is not a control. Read the handoff and the permission.",
            "A confident draft can still break a rule. Check the handoff.",
          ),
        ],
      ),
    ],
  }),
  course(9, {
    accessType: "freemium",
    banner: "/characters/Rexi_1.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 22,
    name: "Domain Expertise & Problem Framing",
    shortDescription:
      "Know the right problem to solve in a field, then frame it so an AI tool can help without taking over the judgment.",
    slug: "domain-expertise-problem-framing",
    chapters: [
      chapter(
        "domain-expertise-problem-framing",
        1,
        "the-problem-in-one-sentence",
        "The problem in one sentence",
        "A vague request produces a vague answer, even from a strong model.",
        "🎯",
        [
          theory(
            "Frame before you prompt",
            "Domain skill shows up as a sentence a colleague would recognize. \"Reduce missed medication doses for night-shift nurses\" is a problem. \"Do something with AI in the hospital\" is a theme. The sentence names who is affected, what is going wrong, and what better would look like.",
          ),
          multipleChoice(
            "Which sentence is a frame?",
            "Which request is framed tightly enough to start work?",
            [
              { id: "theme", isCorrect: false, text: "Use AI somewhere in the clinic" },
              { id: "frame", isCorrect: true, text: "Cut missed night-shift medication doses without adding charting time" },
              { id: "tool", isCorrect: false, text: "Pick the newest model and try it" },
            ],
            "Yes. It names the miss and the constraint.",
            "A theme or a new model is not yet a problem someone can solve.",
          ),
        ],
      ),
      chapter(
        "domain-expertise-problem-framing",
        2,
        "what-the-field-knows",
        "What the field already knows",
        "Bring the field's rules with you. Do not ask the model to invent them.",
        "📘",
        [
          theory(
            "Your knowledge is the input",
            "A model does not replace the dosage rule, the building code, or the contract clause. People who know the field supply those constraints and notice when a draft violates them. That is the part worth practicing: state the rule, then ask for help inside it.",
          ),
          trueFalse(
            "Field rules",
            "If a model sounds confident, its answer overrides the field's existing rule.",
            false,
            "Right. Confidence does not replace a rule the field already uses.",
            "The field's rule stays in force. The model can draft inside it, not over it.",
          ),
        ],
      ),
      chapter(
        "domain-expertise-problem-framing",
        3,
        "frame-it-for-a-model",
        "Frame it so a model can help",
        "Hand the model the frame, the constraint, and the artifact you want back.",
        "🗂️",
        [
          theory(
            "Three lines",
            "A useful handoff has three lines. The problem in one sentence. The constraint the field will not break. The artifact you want, such as a checklist, a draft note, or a list of risks. You still judge the artifact. The model did not take the job.",
          ),
          fillIn(
            "Name your job",
            "After the model drafts the artifact, you still ____ it.",
            [
              { id: "judge", isCorrect: true, text: "judge" },
              { id: "skip", isCorrect: false, text: "skip" },
              { id: "hide", isCorrect: false, text: "hide" },
            ],
            "Judgment stays with the person who knows the field.",
            "You judge the draft. Skipping or hiding it gives the judgment away.",
          ),
        ],
      ),
      chapter(
        "domain-expertise-problem-framing",
        4,
        "keep-a-field-example",
        "Keep a field example",
        "A frame stays sharp when you test it on a case your field already decided.",
        "📚",
        [
          theory(
            "Use a known case",
            "Before you trust a frame on a new problem, run it on a case where the field already knows the answer. If the draft misses that answer, the frame is missing a constraint. Add the constraint, then try the new problem.",
          ),
          multipleChoice(
            "Pick the test",
            "You framed a question for a model in your field. What should you compare the draft against first?",
            [
              { id: "known", isCorrect: true, text: "A case your field has already decided" },
              { id: "longer", isCorrect: false, text: "A longer draft of the same answer" },
              { id: "style", isCorrect: false, text: "Whether the sentences sound expert" },
            ],
            "Yes. A known case shows whether the frame kept the field's rule.",
            "Length and tone do not tell you the frame is right.",
          ),
        ],
      ),
    ],
  }),
  course(10, {
    accessType: "freemium",
    banner: "/characters/Uni.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 20,
    name: "Communication, Trust & Leadership",
    shortDescription:
      "Align people, name the trade-off, and own the outcome when AI is part of the work.",
    slug: "communication-trust-leadership",
    chapters: [
      chapter(
        "communication-trust-leadership",
        1,
        "say-the-tradeoff",
        "Say the trade-off",
        "People can align when the trade-off is spoken out loud.",
        "🗣️",
        [
          theory(
            "Name both sides",
            "A leader's useful sentence has two sides. \"We can ship the draft today if a person reviews every customer email\" is a trade-off. \"AI will handle it\" hides who is responsible and what was given up. Say the speed, the risk, and the owner in the same breath.",
          ),
          multipleChoice(
            "Which sentence aligns a team?",
            "Which update makes the trade-off visible?",
            [
              { id: "magic", isCorrect: false, text: "AI will handle customer email from now on" },
              { id: "trade", isCorrect: true, text: "We send drafts today, and Sam reviews each one before it goes out" },
              { id: "later", isCorrect: false, text: "We will figure the risks out after launch" },
            ],
            "Yes. The speed, the review, and the owner are all in the sentence.",
            "Hiding the review or postponing the risk leaves the team unaligned.",
          ),
        ],
      ),
      chapter(
        "communication-trust-leadership",
        2,
        "trust-you-can-inspect",
        "Trust you can inspect",
        "Trust grows when other people can see the check, not just the claim.",
        "👁️",
        [
          theory(
            "Show the check",
            "Saying \"trust me, the model is good\" asks for faith. Showing the test, the source, or the approval step asks for inspection. People adopt a workflow they can examine. They stall on one they are told to believe.",
          ),
          yesNo(
            "Is a claim enough?",
            "Is \"the model is accurate\" enough trust for a decision that affects other people?",
            false,
            "Correct. They need a check they can inspect.",
            "A claim about accuracy is not a check someone else can review.",
          ),
        ],
      ),
      chapter(
        "communication-trust-leadership",
        3,
        "own-the-outcome",
        "Own the outcome",
        "The person who ships the work owns the result, including the parts a model drafted.",
        "🤝",
        [
          theory(
            "Ownership does not move to the tool",
            "If a customer is misled or a system fails, the owner is the person or team who chose to ship. The model can be a reason you look for a bug. It is not the name on the outcome. Write that owner next to the workflow so it is not a surprise later.",
          ),
          trueFalse(
            "Who owns a bad send?",
            "A wrong customer email is the model's outcome if the model wrote the draft.",
            false,
            "Right. The person who approved the send owns the outcome.",
            "Drafting is not ownership. The person who let it go out owns it.",
          ),
        ],
      ),
      chapter(
        "communication-trust-leadership",
        4,
        "name-the-decision",
        "Name the decision",
        "A group moves when someone states the choice, the trade-off, and who decides.",
        "🗣️",
        [
          theory(
            "Close the loop",
            "After people see the options, write the decision in one sentence: what you will do, what you are giving up, and who can change it. An AI draft can list the options. It cannot sit in the meeting and carry the choice.",
          ),
          yesNo(
            "Is a list a decision?",
            "If a model lists three options and the team never picks one, has the group decided?",
            false,
            "Correct. A list of options is not a decision until someone names the choice.",
            "The decision is the choice a person owns, not the list a model produced.",
          ),
        ],
      ),
    ],
  }),
  course(11, {
    accessType: "freemium",
    banner: "/characters/Rexi.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 20,
    name: "Hands-On & Trade Skills",
    shortDescription:
      "Use AI as a helper for real-world work that software cannot see, touch, or finish for you.",
    slug: "hands-on-trade-skills",
    chapters: [
      chapter(
        "hands-on-trade-skills",
        1,
        "work-software-cannot-see",
        "Work software cannot see",
        "A messy site, a body, or a machine still has to be met in person.",
        "🛠️",
        [
          theory(
            "The world is not a prompt",
            "A leak, a loose wire, a patient, or a kitchen line changes while you work. A model can list common causes. It cannot feel the pipe, see the rust, or hear the motor. The skill in demand is the judgment you only get by being there.",
          ),
          multipleChoice(
            "What stays human?",
            "A model lists causes for a leaking sink. What still has to happen on site?",
            [
              { id: "list", isCorrect: false, text: "Trust the first cause on the list and leave" },
              { id: "look", isCorrect: true, text: "Look, test, and repair the cause that is actually there" },
              { id: "photo", isCorrect: false, text: "Ask the model to tighten the fitting remotely" },
            ],
            "Yes. The site has to be inspected and repaired in person.",
            "A list of causes is not the repair, and a model cannot tighten the fitting.",
          ),
        ],
      ),
      chapter(
        "hands-on-trade-skills",
        2,
        "ai-as-a-helper",
        "AI as a helper, not a substitute",
        "Use the model for prep and notes. Keep the hands-on call.",
        "📝",
        [
          theory(
            "Prep, not replacement",
            "Good use is narrow. Ask for a checklist before a job, a plain-language explanation of a code clause, or a tidy note after you already made the call. Bad use is letting the checklist overrule what you see. The helper prepares you. It does not take the tool out of your hand.",
          ),
          trueFalse(
            "Checklists and the site",
            "A checklist from a model outranks what you observe on the job.",
            false,
            "Right. What you observe on the job decides the next action.",
            "The checklist is prep. The site is the evidence.",
          ),
        ],
      ),
      chapter(
        "hands-on-trade-skills",
        3,
        "practice-in-the-real-setting",
        "Practice in the real setting",
        "The skill grows where the work is unpredictable.",
        "🏗️",
        [
          theory(
            "Practice where it varies",
            "Reps in a clean simulation help you start. The demand is for people who have practiced when the materials, the weather, the patient, or the customer did something the manual did not list. After the job, write one surprise and what you did. That note is the lesson.",
          ),
          fillIn(
            "Keep the lesson",
            "After a surprise on the job, write what happened and what you ____.",
            [
              { id: "did", isCorrect: true, text: "did" },
              { id: "hoped", isCorrect: false, text: "hoped" },
              { id: "skipped", isCorrect: false, text: "skipped" },
            ],
            "The lesson is the action you actually took.",
            "Record what you did, not what you hoped or skipped.",
          ),
        ],
      ),
      chapter(
        "hands-on-trade-skills",
        4,
        "safety-stays-with-you",
        "Safety stays with you",
        "A suggestion from a model does not replace the check you make with your hands.",
        "🧤",
        [
          theory(
            "Look before you act",
            "A manual, a photo, or a chat reply can suggest the next step. On a site, in a clinic, or at a machine, you still look at the real thing: the lockout, the measurement, the patient's response. If the suggestion and the scene disagree, the scene wins.",
          ),
          trueFalse(
            "Who checks the scene?",
            "A detailed reply is enough reason to skip the in-person safety check.",
            false,
            "Right. The person on site still does the check.",
            "A reply can suggest a step. It cannot see the scene, so the safety check stays with you.",
          ),
        ],
      ),
    ],
  }),
  course(12, {
    accessType: "freemium",
    banner: "/characters/Nimbus.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 26,
    name: "AI Agent & Workflow Architecture",
    shortDescription:
      "Design multi-agent systems, connect them to software you already run, and keep a safety stop between agents.",
    slug: "ai-agent-workflow-architecture",
    chapters: [
      chapter(
        "ai-agent-workflow-architecture",
        1,
        "draw-the-system",
        "Draw the system",
        "An architect names the agents, the tools, the system of record, and the stop.",
        "🗺️",
        [
          theory(
            "Four boxes before any prompt",
            "A multi-agent design is a drawing, not a longer chat. Name who gathers, who drafts, who checks a rule, which existing system holds the record, and where a person can stop the work. If you cannot point at those boxes, the agents will invent the boundaries for you.",
          ),
          matching(
            "Match the box",
            "Match each part of the design with what it owns.",
            [
              { id: "record", left: "System of record", right: "The software that already stores the truth" },
              { id: "check", left: "Policy agent", right: "Compares a draft with a rule you wrote" },
              { id: "stop", left: "Stop", right: "A person accepts a costly action" },
            ],
            "The record, the rule check, and the stop are separate boxes.",
            "Keep the system of record, the policy check, and the human stop distinct.",
          ),
          theory(
            "Two ways agents are walled off",
            "When several agents share work, ask where the wall is. Meta Muse puts one person on a dedicated machine and uses a separate Sentinel check before actions leave that machine. Grok Bot lets many named bots share one cloud computer for that person. Handoffs are easier, and one bot can see the files and logins the others use. Shared work wants that handoff. A personal account with payments and home details wants the tighter gate.",
          ),
          trueFalse(
            "A computer per bot",
            "On Grok Bot, each of your bots gets its own computer that the others cannot see.",
            false,
            "Right. Your bots share one computer. The wall is between people, not between your bots.",
            "Isolation on Grok Bot is per person. The bots on your account share the machine.",
          ),
        ],
      ),
      chapter(
        "ai-agent-workflow-architecture",
        2,
        "one-job-one-permission",
        "One job, one permission",
        "Each agent gets the smallest access that its job needs.",
        "🔑",
        [
          theory(
            "Connect, do not clone",
            "Call the ticket tool, the ledger, or the catalog through an action you named. Read is not the same permission as update. An agent that drafts a refund does not also need the permission to send it. Write the permission next to the job so a later agent cannot quietly widen it.",
          ),
          multipleChoice(
            "Which permission fits?",
            "An agent drafts a refund note for a person to approve. Which access should it have?",
            [
              { id: "read", isCorrect: true, text: "Read the order and write a draft note" },
              { id: "send", isCorrect: false, text: "Send the refund as soon as the draft looks complete" },
              { id: "all", isCorrect: false, text: "Admin access to every finance system, so it can be thorough" },
            ],
            "Yes. The draft needs a read and a note. Sending the refund stays with the person.",
            "Approval and admin access are wider than the drafting job.",
          ),
        ],
      ),
      chapter(
        "ai-agent-workflow-architecture",
        3,
        "get-more-from-agents",
        "Get more from the agents",
        "Narrow jobs, a shared handoff, and a review beat one agent that tries to do everything.",
        "⚙️",
        [
          theory(
            "How to get a better result",
            "Give each agent one input and one output. Pass that output in a form the next step can check, not a private chain of thought you cannot read. Ask AI to propose the split, then you delete any step that changes money, access, or a customer without a stop. Review the handoff on real examples before you let the workflow run overnight.",
          ),
          yesNo(
            "Is one giant agent better?",
            "Is it better to give one agent the whole process so nothing is lost between steps?",
            false,
            "Correct. A single unbounded agent hides the handoff you needed to review.",
            "Split the work so each handoff can be checked. A giant agent hides the miss.",
          ),
        ],
      ),
      chapter(
        "ai-agent-workflow-architecture",
        4,
        "safety-between-agents",
        "Safety between agents",
        "One agent must not grant another a permission you did not give.",
        "🛟",
        [
          theory(
            "The permission does not travel",
            "In a multi-agent system the risky move is a helpful agent that shares its access. A research agent with a read key must not hand that key to a sending agent. Log every tool call with the agent name and the permission used. If a call uses access you did not draw on the diagram, stop the workflow.",
          ),
          trueFalse(
            "Shared keys",
            "Agents on the same workflow should share one admin key so they can help each other.",
            false,
            "Right. Each agent keeps the permission for its own job.",
            "A shared admin key lets one agent widen another agent's access.",
          ),
        ],
      ),
    ],
  }),
  course(13, {
    accessType: "free",
    banner: "/characters/Byte.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 18,
    name: "AI Governance, Compliance & Safety",
    shortDescription:
      "Test models for bias, trace where data came from, and use AI to prepare an audit you still sign.",
    slug: "ai-governance-compliance-safety",
    chapters: [
      chapter(
        "ai-governance-compliance-safety",
        1,
        "what-an-audit-checks",
        "What an audit checks",
        "Governance asks three things: the harm, the data, and the rule.",
        "⚖️",
        [
          theory(
            "Bias, provenance, and the rule",
            "An audit of an intelligent system looks for unfair outcomes, for data you cannot trace, and for a rule you are required to meet. The rule might be a company policy, a contract, or a regulation in your field. Name which one applies before you ask a model whether the system is fine. The model can help you list the checks. It is not the auditor of record.",
          ),
          multipleChoice(
            "Where does the audit start?",
            "You are asked if a model is compliant. What do you name first?",
            [
              { id: "rule", isCorrect: true, text: "The rule you must meet, and the harm that rule is trying to prevent" },
              { id: "vibes", isCorrect: false, text: "Whether the demo felt safe" },
              { id: "longer", isCorrect: false, text: "A longer model card written by the same model" },
            ],
            "Yes. Start with the rule and the harm. Then design the check.",
            "A demo and a self-written card do not name the rule.",
          ),
        ],
      ),
      chapter(
        "ai-governance-compliance-safety",
        2,
        "trace-the-data",
        "Trace the data",
        "Provenance is the record of where examples came from and whether you may use them.",
        "🔗",
        [
          theory(
            "A source, a permission, a date",
            "For data that trains a model or fills a prompt, record the source, the permission you have to use it, and when it was collected. Health, finance, student, and employee records need that note before they enter a prompt or a training set. If the source is “the model found it,” you do not have provenance yet. AI can draft the inventory. You confirm each row against the real source.",
          ),
          fillIn(
            "Finish the record",
            "Provenance records the source, the permission, and the ____.",
            [
              { id: "date", isCorrect: true, text: "date" },
              { id: "slogan", isCorrect: false, text: "slogan" },
              { id: "font", isCorrect: false, text: "font" },
            ],
            "The date tells you whether the data is still the data you were allowed to use.",
            "Record the date, not a slogan or a font.",
          ),
        ],
      ),
      chapter(
        "ai-governance-compliance-safety",
        3,
        "use-ai-then-sign",
        "Use AI, then sign it",
        "The best audit assist is a draft checklist a person runs and signs.",
        "🖊️",
        [
          theory(
            "Let the model prepare, not pronounce",
            "Ask AI to turn a policy into a checklist, to list groups a decision might affect, or to compare a control with the evidence you uploaded. Then you run the checks it cannot see: the real outcomes, the real dataset, the exception a manager approved. Safety work ends when a named person signs the finding. A model sentence that says “no issues found” is a draft, not a sign-off.",
          ),
          yesNo(
            "Can the model sign?",
            "If a model reports that a system has no bias issues, can that report be the signed audit?",
            false,
            "Correct. A person runs the check and signs the finding.",
            "Use the model to prepare the checklist. The signature stays with a person.",
          ),
        ],
      ),
    ],
  }),
  course(14, {
    accessType: "freemium",
    banner: "/characters/Pip_1.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 22,
    name: "Data Science & Research with AI",
    shortDescription:
      "Own the question, the data, and the metric. Use AI to draft the measurement, not the result.",
    slug: "data-science-research-with-ai",
    chapters: [
      chapter(
        "data-science-research-with-ai",
        1,
        "own-the-question",
        "Own the question",
        "Data and research jobs grow because someone still has to decide what better means.",
        "📊",
        [
          theory(
            "The projection and the practice",
            "The U.S. Bureau of Labor Statistics projects data scientist jobs to grow 35% and research scientist jobs 22% through 2035, because model training and business questions still need people. The practice is the same at any size: write the decision you need, the examples you will use, and the number that counts as better. AI can suggest a metric. You accept it only if it matches the decision.",
          ),
          multipleChoice(
            "Which metric is yours?",
            "A model offers three ways to score a churn project. What makes one of them the right metric?",
            [
              { id: "decision", isCorrect: true, text: "It measures the decision the business actually needs to make" },
              { id: "largest", isCorrect: false, text: "It is the largest number in the notebook" },
              { id: "newest", isCorrect: false, text: "It is the metric the model invented last" },
            ],
            "Yes. The metric has to match the decision.",
            "A large or novel number is not automatically the question you needed answered.",
          ),
        ],
      ),
      chapter(
        "data-science-research-with-ai",
        2,
        "data-you-can-defend",
        "Data you can defend",
        "A result is only as trustworthy as the split and the source.",
        "🧪",
        [
          theory(
            "Leakage and permission",
            "Keep the examples you train on separate from the examples you use to judge the model. If the answer leaks into the training rows, the score flatters you. Record where each set came from and whether you may use it. Ask AI to look for duplicate rows or a column that sneaks the answer in. You decide whether the split is honest.",
          ),
          trueFalse(
            "A high score is enough",
            "A high test score is enough even when the training rows already contained the answer.",
            false,
            "Right. That score is leakage, not learning.",
            "If the answer was in the training rows, the score does not defend the model.",
          ),
        ],
      ),
      chapter(
        "data-science-research-with-ai",
        3,
        "a-lab-partner",
        "AI as a lab partner",
        "Use the model for drafts, summaries, and suggested checks. You run the experiment.",
        "🤝",
        [
          theory(
            "What to hand over",
            "Strong use is concrete. Ask for a first notebook that computes the metric you named, a plain summary of a paper you can open, or a list of checks for leakage. Weak use is asking the model what the study found before you have run it. Compare every cited claim with the paper or the table. The lab partner speeds the prep. It does not replace the run.",
          ),
          yesNo(
            "Who runs it?",
            "Should you publish a finding because the model summarized it from a paper you have not opened?",
            false,
            "Correct. Open the paper or the table, then decide.",
            "A summary is a claim about the source. Open the source before you publish.",
          ),
        ],
      ),
      chapter(
        "data-science-research-with-ai",
        4,
        "do-not-invent-a-measurement",
        "Do not invent a measurement",
        "A missing number is a gap, not a prompt.",
        "🚫",
        [
          theory(
            "Gaps stay gaps",
            "If a row is missing, a sensor failed, or a paper did not report a figure, the honest result says so. Do not ask a model to fill the missing measurement so the chart looks complete. Ask it to mark the gap and to draft how you might collect the real number. A filled-in measurement is a fabricated result, even when the prose around it is careful.",
          ),
          multipleChoice(
            "The sensor failed",
            "One week of measurements is missing. What should you ask AI to do?",
            [
              { id: "mark", isCorrect: true, text: "Mark the gap and draft how to collect the real numbers" },
              { id: "fill", isCorrect: false, text: "Fill the week with plausible numbers so the chart is complete" },
              { id: "hide", isCorrect: false, text: "Drop the week and say the dataset was complete" },
            ],
            "Yes. Mark the gap. Inventing or hiding the week makes the result false.",
            "A complete-looking chart is not a measurement.",
          ),
        ],
      ),
    ],
  }),
  course(15, {
    accessType: "freemium",
    banner: "/characters/Kumo.png",
    difficultyLevel: "Intermediate",
    estimatedMinutes: 22,
    name: "Cybersecurity & Digital Trust",
    shortDescription:
      "Verify every request, spot a deepfake before you act, and secure systems that take actions on their own.",
    slug: "cybersecurity-digital-trust",
    chapters: [
      chapter(
        "cybersecurity-digital-trust",
        1,
        "verify-every-request",
        "Verify every request",
        "Zero trust means location is not proof. Every request still has to be checked.",
        "🛡️",
        [
          theory(
            "Inside is not a credential",
            "The U.S. Bureau of Labor Statistics projects information security analyst roles to grow 21% as this work expands. Zero trust is the design behind a lot of it: do not trust a request because it came from inside the network. Check who is asking, what device they are on, and whether this action is allowed right now. AI can group similar requests so you see the odd one. You still decide the rule.",
          ),
          trueFalse(
            "The office network",
            "A request can skip identity checks when it comes from the office network.",
            false,
            "Right. The network is not a credential. Check the request.",
            "Inside the network is not the same as allowed. Verify the request.",
          ),
        ],
      ),
      chapter(
        "cybersecurity-digital-trust",
        2,
        "deepfakes-and-identity",
        "Deepfakes and identity",
        "A convincing voice or video is a claim about identity, and claims get checked.",
        "🎭",
        [
          theory(
            "Check the channel, not the performance",
            "A face, a voice, or a document can be synthesized. Before you move money, reset access, or change a public record, confirm the request on a channel you already trust: a known number, an in-person check, or a signed request in the system of record. AI detectors can be one hint. They are not the only check, and a detector that says “real” does not approve the payment.",
          ),
          multipleChoice(
            "A voice asks for a wire",
            "A call sounds like your finance lead and asks for an urgent wire. What do you do?",
            [
              { id: "callback", isCorrect: true, text: "Stop and confirm on a number or system you already trust" },
              { id: "voice", isCorrect: false, text: "Send it, because the voice was familiar" },
              { id: "detector", isCorrect: false, text: "Send it if one detector says the audio is real" },
            ],
            "Yes. Confirm on a channel the caller does not control.",
            "A familiar voice or a single detector is not the approval.",
          ),
        ],
      ),
      chapter(
        "cybersecurity-digital-trust",
        3,
        "secure-what-acts-alone",
        "Secure what acts on its own",
        "An autonomous system needs least privilege, a log, and a way to stop it.",
        "🛑",
        [
          theory(
            "Three controls for an agent that acts",
            "If software can change a ticket, a payment, or a server, treat it like a new employee with a narrow role. Give it least privilege, log every action with the time and the tool, and keep a kill switch a person can reach. Use AI to draft detections for odd actions. Do not let the same agent both take the action and be the only system that watches itself.",
          ),
          yesNo(
            "Who watches the agent?",
            "Can the agent that sends payments also be the only log of what it sent?",
            false,
            "Correct. The log and the kill switch live outside the agent that acts.",
            "A system that watches only itself can hide the action. Keep an outside log.",
          ),
        ],
      ),
      chapter(
        "cybersecurity-digital-trust",
        4,
        "ai-on-the-defender-side",
        "AI on the defender's side",
        "Let AI triage and draft. A person confirms before you block someone or change a control.",
        "🚨",
        [
          theory(
            "Triage is not a verdict",
            "Defenders get more from AI when it sorts alerts, drafts a detection from an incident you already confirmed, or explains a log line in plain language. They get less when it auto-blocks a customer or edits a firewall because a score was high. Set the line: the model may rank and draft. A person confirms a block, a lockdown, or a new control.",
          ),
          multipleChoice(
            "A high-risk score",
            "An AI triage tool marks an account as high risk. What is the next step?",
            [
              { id: "review", isCorrect: true, text: "A person reviews the evidence before any block or control change" },
              { id: "block", isCorrect: false, text: "Block the account automatically so the score stays useful" },
              { id: "ignore", isCorrect: false, text: "Ignore it, because models cannot help defenders" },
            ],
            "Yes. The model ranks the alert. A person confirms the action.",
            "Use the score as triage. Do not skip the review, and do not throw the tool away.",
          ),
        ],
      ),
    ],
  }),
  course(16, {
    accessType: "free",
    banner: "/characters/Milo.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 20,
    name: "Choosing an AI Agent",
    shortDescription:
      "A short lesson plan for the popular AI agents: where each is used, what they share, and when Muse, Grok Bot, or another agent is the better fit.",
    slug: "choosing-an-ai-agent",
    chapters: [
      chapter(
        "choosing-an-ai-agent",
        1,
        "where-agents-are-used",
        "Where the popular agents are used",
        "Start with the place the work already lives.",
        "🗺️",
        [
          theory(
            "The lesson plan",
            "This course has four stops. First, where the popular agents are used. Second, what they share. Third, Muse and Grok Bot, the pair people compare for personal errands versus multi-agent work. Fourth, a way to choose. Products and prices change, so treat the fit as the lesson and confirm the current app before you connect an account.",
          ),
          theory(
            "Reach follows the apps people already open",
            "A 2026 study of products that take a goal and carry out the steps, rather than only answer a chat, found the widest reach in a few places. ChatGPT Agent is the broad one: multi-step research, bookings, and file work for people who are not inside one company's apps. Microsoft 365 Copilot is used most where the work already lives in Word, Excel, Outlook, and Teams. Gemini Agent Mode is used most where the work already lives in Gmail, Drive, Chrome, and Android. Coding agents, including GitHub Copilot, Claude Code, and Cursor, are used most inside a repository. Grok Bot is used most for named bots that keep work running on a cloud computer. Meta Muse is used most for one person's errands: calendar, email, shopping, and bookings. Salesforce Agentforce shows up most inside customer and sales systems. The order moves. The useful question is where your work already sits.",
          ),
          multipleChoice(
            "Match the workplace",
            "Your team writes every week in Word and Outlook. Which agent is the first place to try?",
            [
              { id: "copilot", isCorrect: true, text: "Microsoft 365 Copilot" },
              { id: "muse", isCorrect: false, text: "Muse, because it is the easiest personal app" },
              { id: "code", isCorrect: false, text: "A coding agent" },
            ],
            "Yes. Copilot sits inside the Office apps the team already uses.",
            "Start from the apps the work already lives in.",
          ),
        ],
      ),
      chapter(
        "choosing-an-ai-agent",
        2,
        "what-they-share",
        "What the popular agents share",
        "Different homes, the same kind of risk.",
        "🔁",
        [
          theory(
            "Four shared habits",
            "The popular agents take a goal and break it into steps. They can use tools such as a browser, files, or an app you already open. They remember some of what you told them. And they can still send the wrong message, buy the wrong thing, or change the wrong file. A bounded job, and a stop before money, messages, and access changes, belongs on every one of them. Popularity does not make one of them the right tool for every job.",
          ),
          trueFalse(
            "Popular means universal",
            "If an agent has the most users, it is the best choice for every task.",
            false,
            "Right. Reach and fit are different. Match the agent to the job.",
            "A widely used agent can still be the wrong one for this task.",
          ),
        ],
      ),
      chapter(
        "choosing-an-ai-agent",
        3,
        "muse-or-grok-bot",
        "Muse or Grok Bot",
        "Neither is better at every job. The split is personal admin versus multi-agent work.",
        "⚖️",
        [
          theory(
            "Same idea, different shape",
            "Muse and Grok Bot can both act on a computer and follow up later. Both still need you before a costly action. The difference is how many agents you run, and where the wall sits.",
          ),
          theory(
            "When Muse is the better fit",
            "Choose Muse for everyday personal admin: scheduling, calendars, email, shopping, bookings, and personal goals. It is built for a low-friction start in the Muse app, on the web, or in WhatsApp, and a free tier has been offered in the US alongside paid tiers. It helps if you already spend time in Meta apps such as Instagram and want one assistant. Muse runs on a dedicated virtual machine, and a separate gatekeeper, Sentinel, checks actions that leave that machine.",
          ),
          theory(
            "When Grok Bot is the better fit",
            "Choose Grok Bot when the work should belong to named teammates, not a fresh chat. The Field School ladder starts with one bot and one job, then a cloud computer whose logins are shared, so the next bot does not sign into the browser again. You can still reach your own machines. A recorded click path becomes a skill, and a routine runs that skill after the laptop closes. Several specialists can share one thread and correct each other. Early access was described on a paid plan such as Cursor Ultra or SuperGrok Heavy, with a weekly allowance and extra use billed by tokens. Confirm the current plan. The practice course is Grok Bot Field School.",
          ),
          multipleChoice(
            "Which job fits Grok Bot?",
            "You want a researcher bot and a writer bot to hand a weekly brief back and forth while your laptop is closed. Which is the better fit?",
            [
              { id: "grok", isCorrect: true, text: "Grok Bot" },
              { id: "muse", isCorrect: false, text: "Muse, because it is easier to open" },
              { id: "either", isCorrect: false, text: "Either one, because they isolate each bot on its own computer" },
            ],
            "Yes. Named bots that hand work off on a shared cloud computer are the Grok Bot shape.",
            "An easy start is Muse's strength. This job is several bots and a repeating workflow.",
          ),
        ],
      ),
      chapter(
        "choosing-an-ai-agent",
        4,
        "pick-for-the-job",
        "Pick the agent for the job",
        "Use the place, the number of roles, and the stop.",
        "✅",
        [
          theory(
            "A short rule",
            "Match the agent to the place the work already lives, then to the shape of the job. One personal thread of errands fits Muse. Several roles and a repeating workflow fit Grok Bot. A document the team already keeps in Microsoft 365 fits Copilot. Mail and files inside Google fit Gemini. A change across a code repository fits Cursor, Claude Code, or GitHub Copilot. A mixed task that is not tied to one suite fits ChatGPT Agent. If two could do it, pick the one you can watch and stop. Confirm the current plan before you pay or connect an account.",
          ),
          matching(
            "Match the job",
            "Match each job with the agent that fits it best.",
            [
              { id: "errand", left: "A weekly calendar and a grocery order", right: "Muse" },
              { id: "bots", left: "Three named bots on one repeating routine", right: "Grok Bot" },
              { id: "sheet", left: "A spreadsheet the team already keeps in Excel", right: "Microsoft 365 Copilot" },
              { id: "repo", left: "A bug fix across a code repository", right: "A coding agent" },
            ],
            "The place and the shape of the job pick the agent.",
            "Personal errands, shared bot routines, Office files, and repositories are four different fits.",
          ),
        ],
      ),
    ],
  }),
  course(17, {
    accessType: "free",
    banner: "/characters/Uni_1.png",
    difficultyLevel: "Beginner",
    estimatedMinutes: 100,
    name: "Grok Bot Field School",
    shortDescription:
      "An AI lesson from the Field School ladder for Grok Bot: one named teammate, a shared cloud computer, a recorded task, a routine with a success check, then a staff that can ship.",
    slug: "grok-bot-field-school",
    chapters: [
      chapter(
        "grok-bot-field-school",
        1,
        "a-teammate-you-can-text",
        "A teammate you can text",
        "Stop treating it as a bigger chat box.",
        "💬",
        [
          theory(
            "The ladder",
            "This course follows the Field School ladder for Grok Bot, the same path published at field-school.apps.grok.bot and portal.fieldschool.ai/c/grok-bot. Ten stations, from one job to a staff that can keep working while you sleep. Field School compares Grok Bot with OpenClaw and Hermes, where every new agent had to sign into the browser again and copy its config. The primitive here is a named teammate you can text, with a computer, on the desktop and on the phone. Before you hire one, list work you already hand to a colleague over text. Star the repetitive jobs. Write the outcome in one sentence, not the steps.",
          ),
          multipleChoice(
            "What is the primitive?",
            "What should Grok Bot feel like, before you talk about models or plugins?",
            [
              { id: "teammate", isCorrect: true, text: "A named teammate you can text, with a computer" },
              { id: "box", isCorrect: false, text: "A bigger prompt box" },
              { id: "local", isCorrect: false, text: "A local model running only in a terminal" },
            ],
            "Yes. The later stations all start from a teammate with a job.",
            "A prompt box and a local terminal are not the shape of this product.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        2,
        "the-two-computers",
        "The two computers",
        "Shared logins are the product. Your own machines are still reachable.",
        "🖥️",
        [
          theory(
            "One cloud desktop, plus your hardware",
            "OpenClaw and Hermes made Ray Fernando re-authenticate every new agent. Grok Bot keeps one cloud computer in a data center. A fresh desktop can open with the same shared cookies, so Gmail, Slack, Notion, Luma, or Vercel can already be signed in. The bots on your account share those logins. They are not separate security zones. You can still reach your own machines, such as a laptop or a Mac Mini, over Tailscale or SSH. Sensitive actions go through a review. A bot that can run only while your laptop is open is still a demo.",
          ),
          multipleChoice(
            "What do shared cookies save?",
            "A new bot opens a fresh browser on the cloud computer. What is still true?",
            [
              { id: "same", isCorrect: true, text: "It is a different browser with the same shared credentials" },
              { id: "new", isCorrect: false, text: "It is a brand-new account with no logins" },
              { id: "resign", isCorrect: false, text: "You must sign every bot into Chrome by hand" },
            ],
            "Yes. The fresh desktop keeps the shared logins.",
            "The point of the cloud computer is that the next bot does not start logged out.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        3,
        "hire-one-job",
        "Hire one bot, one job",
        "Do not start with a fleet.",
        "➕",
        [
          theory(
            "One outcome, then tools",
            "The plus button asks what this bot is around for, such as content, research, or ops. You correct the shape it proposes. One persona. One outcome. Then you connect tools. A staff of confused generalists is how a chat full of agents goes noisy. If the job sentence needs a second bot to make sense, the job is too big. You can add members to a conversation later. You do not start there.",
          ),
          multipleChoice(
            "The first hire",
            "What is the right first hire?",
            [
              { id: "one", isCorrect: true, text: "One bot, one job, and one first message" },
              { id: "twelve", isCorrect: false, text: "Twelve bots on day one" },
              { id: "none", isCorrect: false, text: "A bot with no job, so it can be creative" },
            ],
            "Yes. Name the job before you add a fleet.",
            "A fleet without a job is the failure this station is trying to prevent.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        4,
        "plugins-and-mcp",
        "Plugins and MCP",
        "Connect the minimum tools that make the job real.",
        "🔌",
        [
          theory(
            "Three connectors, then stop",
            "Plugins are how the teammate touches the business: Gmail, Calendar, Slack, Notion, Vercel, or an MCP you add yourself. Vercel is how a request to make a dashboard leaves the chat and becomes a URL. If a server is not in the catalog, the bot can still look for an MCP and sign in through the browser. Ray's example was a Withings scale that was not listed. Give the first bot three connectors. If the job needs six, go back and shrink the job. A teammate with no connectors is a diary. More plugins are not more power while the job is still vague.",
          ),
          trueFalse(
            "Unlisted tools",
            "If a tool is not in the plugin catalog, the bot cannot reach it.",
            false,
            "Right. It can hunt for an MCP and sign in with the browser.",
            "An unlisted server can still be attached, then authenticated on the cloud computer.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        5,
        "teach-the-task",
        "Teach the task",
        "If a human already knows the clicks, demonstrate them.",
        "🎬",
        [
          theory(
            "Record the path",
            "Teach Task records you clicking a workflow on the cloud computer and saves a skill. It fits the same admin form, the same portal, the same exception. The parking-ticket example is a photo in, the city form filled, and a person entering the card at the end. Codex and Claude can record a path too. The difference here is a named teammate that keeps the skill in a chat. This sits under routines and under a staff conversation. Do not describe a known click path only in prose.",
          ),
          multipleChoice(
            "When to record",
            "When is Teach Task the right move?",
            [
              { id: "repeats", isCorrect: true, text: "The click path already exists and repeats" },
              { id: "strategy", isCorrect: false, text: "You need a brand-new product strategy" },
              { id: "train", isCorrect: false, text: "You want to train a new foundation model" },
            ],
            "Yes. Demonstrate the path you already know.",
            "A new strategy and a new model are not a recording of an existing click path.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        6,
        "routines-that-wake",
        "Routines that wake up",
        "A skill you have to remember is still a chore.",
        "⏰",
        [
          theory(
            "Name, when, and what done means",
            "A routine belongs to a bot. You name it, say what it should do, and say when it runs. You can ask the chat to create it. The health example checks a morning weigh-in, nags if it is missing, and reviews the week on Sunday. Triggers can also be events, such as a Sentry alert, a PagerDuty page, or a new Linear issue. A routine without a success check is a notification you will mute. Write what done looks like, and the exact message if it fails. A weekly review should read the bot's memory, not only the last run.",
          ),
          trueFalse(
            "A routine with no check",
            "A routine that never says what done looks like is still a reliable system.",
            false,
            "Right. Without a success check it becomes a notification you mute.",
            "Write the done condition and the failure message before you trust the schedule.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        7,
        "a-staff-in-one-thread",
        "A staff in one thread",
        "Specialists keep their jobs and may correct each other.",
        "👥",
        [
          theory(
            "Different memory, one conversation",
            "Multi-bot chat pays off when each bot knows something the others do not. In the Field School example, a generalist holds the machines, a researcher names the platform limits, and a health bot that knows the week's numbers can veto a design that ignores them. They share a thread, including on the phone, and you can leave. If every bot has the same prompt, you built a committee. Give one bot an explicit veto in its lane.",
          ),
          multipleChoice(
            "When the thread helps",
            "When does a multi-bot thread earn its keep?",
            [
              { id: "specialists", isCorrect: true, text: "Specialists hold different memory and may veto each other" },
              { id: "same", isCorrect: false, text: "Every bot is given the same prompt" },
              { id: "everyone", isCorrect: false, text: "You mention everyone and then turn the phone off" },
            ],
            "Yes. Different knowledge, and permission to correct each other.",
            "Identical prompts do not make a staff.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        8,
        "ship-from-the-chat",
        "Ship from the chat",
        "Gather the facts, then ship the smallest artifact the data proves you need.",
        "🚀",
        [
          theory(
            "Dashboard first",
            "In the Luma story, the cloud computer was already signed into the event. About 187 people had signed up. The bot found 32 lightning-talk hopefuls in that sheet. A dashboard came first. An app came only when eight slots were not enough and the host wanted QR applications, real demos, and no pitch decks. The stack the bot reached for was Next.js on Vercel, Convex, and Clerk, through a cloud agent. Ray did not write the components. He still pasted credentials after the agent merged. Computer use gathers the facts. Plugins ship the artifact. The human leftover is the keys, not the scaffolding. Write three things you refuse to build in the first version.",
          ),
          multipleChoice(
            "What stayed with the person?",
            "After the event app was merged, what did the person still have to do?",
            [
              { id: "keys", isCorrect: true, text: "Paste the credentials and keys" },
              { id: "components", isCorrect: false, text: "Write every interface component by hand" },
              { id: "chrome", isCorrect: false, text: "Sign each new agent into the browser again" },
            ],
            "Yes. The leftover work was credentials, after the agent had merged.",
            "The scaffolding was the agent's job. The keys stayed with the person.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        9,
        "go-deep-then-parallel",
        "Go deep, then go parallel",
        "Parallel agents need a written handoff and a quality bar.",
        "🥔",
        [
          theory(
            "Potato mode",
            "Field School's potato mode is a quality harness for a night of parallel work, not a request for more lines of code. Go deep on one design first. Then hand the staff a written source of truth, a quality bar, and a verifier. Ray's example was leaving a redesign doc and waking up to a reviewed set of commits, not to a different product. A second model, a checklist, or you in the morning has to be named before you go to sleep. Parallel agents without that bar are a team that ships slop.",
          ),
          multipleChoice(
            "What is potato mode for?",
            "What is the job of running agents in parallel overnight?",
            [
              { id: "bar", isCorrect: true, text: "Run them against a quality bar and a written handoff" },
              { id: "lines", isCorrect: false, text: "Maximize the number of lines changed" },
              { id: "skip", isCorrect: false, text: "Replace review forever" },
            ],
            "Yes. Parallel work still needs a document and a check.",
            "More code without a handoff is how you wake up to a different product.",
          ),
        ],
      ),
      chapter(
        "grok-bot-field-school",
        10,
        "run-it-as-a-business",
        "Run it as a business",
        "Put the cost next to the hours, and keep a person on send, pay, and approve.",
        "📒",
        [
          theory(
            "One use case, a kill switch",
            "The business close is not to buy every subscription. Record the admin work you already do, put the plan's cost next to the hours or the hire it replaces, and keep a human on send, pay, and approve. Field School's frame for early access was on the order of a two-hundred-dollar plan against a week of clicking, and it says to confirm that number because plans change. Pick one use case for the next two weeks. Score the hours, the blast radius if it is wrong, and whether a person must approve. Write the error that means you unplug the routine. An internet-connected agent is not perfectly safe. A sandbox is not the same as safe. That is why a person stays on the costly actions.",
          ),
          multipleChoice(
            "The close",
            "What is the business decision at the end of the ladder?",
            [
              { id: "record", isCorrect: true, text: "Record the admin work, compare the cost with the hours, and keep a person on send, pay, and approve" },
              { id: "all", isCorrect: false, text: "Buy every AI subscription at once" },
              { id: "wait", isCorrect: false, text: "Wait for a future model before doing any of the work" },
            ],
            "Yes. One recorded job, a cost you can compare, and a person on the costly actions.",
            "Buying everything, or waiting forever, skips the job you can already record.",
          ),
        ],
      ),
    ],
  }),
];

export const FUTURE_SKILL_PATH = [
  {
    name: "Systems Thinking & Architecture",
    href: "/courses/systems-thinking-architecture",
    horizon: "5–15 yrs",
    score: 9.5,
    help: "Seeing how pieces fit together when AI generates parts fast",
  },
  {
    name: "Verification, Testing & Security",
    href: "/courses/verification-testing-security",
    horizon: "5–15 yrs",
    score: 9.5,
    help: "Catching bugs, bias, and security flaws before users hit them",
  },
  {
    name: "AI Agent & Workflow Design",
    href: "/courses/ai-agent-workflow-design",
    horizon: "5–10 yrs",
    score: 9,
    help: "Turning repetitive multi-step work into reliable automated pipelines",
  },
  {
    name: "Domain Expertise & Problem Framing",
    href: "/courses/domain-expertise-problem-framing",
    horizon: "5–15 yrs",
    score: 9,
    help: "Knowing the right problem to solve in a specific industry",
  },
  {
    name: "Communication, Trust & Leadership",
    href: "/courses/communication-trust-leadership",
    horizon: "5–15 yrs",
    score: 8.5,
    help: "Aligning people, negotiating trade-offs, and owning outcomes",
  },
  {
    name: "Hands-On & Trade Skills",
    href: "/courses/hands-on-trade-skills",
    horizon: "5–15 yrs",
    score: 8.5,
    help: "Unpredictable real-world work resists pure software automation",
  },
] as const;

export const DIGITAL_TRUST_PATH = [
  {
    name: "AI Agent & Workflow Architects",
    href: "/courses/ai-agent-workflow-architecture",
    growth: null,
    signal: "Design demand",
    growthNote: "Connect agents to software you already run",
    help: "Orchestrate multi-agent systems with one permission per job and a person at the stop",
  },
  {
    name: "AI Governance, Compliance & Safety",
    href: "/courses/ai-governance-compliance-safety",
    growth: null,
    signal: "Tightening rules",
    growthNote: "Bias, provenance, and a signed check",
    help: "Test models for bias, trace data, and use AI to prepare an audit you still sign",
  },
  {
    name: "Data & Research Science",
    href: "/courses/data-science-research-with-ai",
    growth: 35,
    signal: "35%",
    growthNote: "Data scientists. Research scientists: 22%",
    help: "Own the question and the metric. Let AI draft the measurement, not the result",
  },
  {
    name: "Cybersecurity & Digital Trust",
    href: "/courses/cybersecurity-digital-trust",
    growth: 21,
    signal: "21%",
    growthNote: "Information security analysts, through 2035",
    help: "Verify every request, catch a deepfake, and secure systems that act on their own",
  },
] as const;
