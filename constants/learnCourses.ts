export type LearnChapter = {
  /** URL segment and MDX filename (without .mdx) */
  slug: string;
  /** Display title shown in sidebar and chapter nav */
  title: string;
  /** Short summary shown on the course landing page */
  description: string;
};

export type LearnCourse = {
  /** URL segment — /learn/[slug] */
  slug: string;
  title: string;
  description: string;
  tags: string[];
  /** When true, show the KodeKloud course-notes disclaimer */
  notesFromKodeKloud?: boolean;
  chapters: LearnChapter[];
};

export const fundamentalsOfDevopsCourse: LearnCourse = {
  slug: "fundamentals-of-devops",
  title: "Fundamentals of DevOps",
  description:
    "A structured journey through DevOps culture, people, processes, and tooling — from the origin story through CI/CD, LEAN thinking, and modern delivery metrics.",
  tags: ["DevOps", "Fundamentals"],
  notesFromKodeKloud: true,
  chapters: [
    {
      slug: "introduction",
      title: "Introduction and What is DevOps",
      description:
        "Origins of DevOps, why IT delivery struggles at scale, and the core definition, principles, antipatterns, and adjacent frameworks.",
    },
    {
      slug: "people",
      title: "People",
      description:
        "DevOps culture, shared values, cross-functional team design, and people-centered scenarios from leadership, development, and operations.",
    },
    {
      slug: "process",
      title: "Process",
      description:
        "Automation patterns, maturity models, LEAN principles, and collaboration and security practices in DevOps teams.",
    },
    {
      slug: "product-and-technology",
      title: "Product and Technology",
      description:
        "CI/CD pipelines, infrastructure as code, observability, and the tooling landscape that underpins modern DevOps delivery.",
    },
    {
      slug: "summary",
      title: "Summary and Closing",
      description:
        "Key takeaways from the full course, recommended next steps, and resources for going deeper.",
    },
  ],
};

export const linuxForBeginnersCourse: LearnCourse = {
  slug: "linux-for-beginners",
  title: "Linux for Beginners",
  description:
    "A ground-up Linux course covering the shell, core OS concepts, package management, networking, security, storage, and service management — all through the lens of DevOps practice.",
  tags: ["Linux", "DevOps"],
  notesFromKodeKloud: true,
  chapters: [
    {
      slug: "introduction",
      title: "Introduction",
      description:
        "Why Linux matters for DevOps, common beginner challenges, and a map of everything the course covers.",
    },
    {
      slug: "working-with-shell-1",
      title: "Working with the Shell — Part 1",
      description:
        "Shell basics, home directory, command types, shell flavours, Bash features, environment variables, and prompt customisation.",
    },
    {
      slug: "core-concepts",
      title: "Linux Core Concepts",
      description:
        "The Linux kernel, boot process, runlevels, file types, filesystem hierarchy, and the overall OS architecture.",
    },
    {
      slug: "package-management",
      title: "Linux Package Management",
      description:
        "Linux distributions, RPM, YUM, DPKG, APT, and how to install, update, and remove software reliably.",
    },
    {
      slug: "working-with-shell-2",
      title: "Working with the Shell — Part 2",
      description:
        "File compression and archival, searching with find and locate, I/O redirection, pipes, and VI editor fundamentals.",
    },
    {
      slug: "networking",
      title: "Networking",
      description:
        "Network interfaces, IP addressing, routing, DNS resolution, and practical troubleshooting tools.",
    },
    {
      slug: "security-and-permissions",
      title: "Security and File Permissions",
      description:
        "Linux file permissions, ownership, access control lists, SSH hardening, and sudo configuration.",
    },
    {
      slug: "systemd",
      title: "Service Management with SYSTEMD",
      description:
        "SYSTEMD architecture, unit files, service lifecycle commands, journalctl, and creating custom services.",
    },
    {
      slug: "storage",
      title: "Storage in Linux",
      description:
        "Block devices, disk partitioning, filesystems, mounting, NFS, and logical volume management (LVM).",
    },
  ],
};

export const advancedGolangCourse: LearnCourse = {
  slug: "advanced-golang",
  title: "Advanced Golang",
  description:
    "Deep dives into Go beyond the basics — starting with concurrency: goroutines, the runtime scheduler, channels, select, and patterns for safe parallel code.",
  tags: ["Golang"],
  chapters: [
    {
      slug: "concurrency",
      title: "Concurrency",
      description:
        "Sequential vs parallel execution, goroutines and the runtime scheduler, WaitGroups and channels, select, and practical patterns for avoiding leaks and deadlocks.",
    },
    {
      slug: "modules-packages-imports",
      title: "Modules, packages and imports",
      description:
        "Modules, packages and imports, and how to use them to organize and structure code.",
    },
    {
      slug: "core-packages",
      title: "Core Packages",
      description:
        "Core packages in Go, explaining their organization, functionality, and the difference between built-in and third-party packages.",
    },
    {
      slug: "api-development",
      title: "API Development",
      description:
        "Before diving into building our own API server in Go, it's important to grasp the fundamental roles of a web browser and APIs.",
    },
  ],
};

export const forwardDeployedEngineerCourse: LearnCourse = {
  slug: "forward-deployed-engineer-bootcamp",
  title: "Forward Deployed Engineer",
  description:
    "Learning to take an AI pilot from discovery call to live handover: scoping, Python agents, evals, approvals and AWS.",
  tags: ["AI", "Client Delivery"],
  chapters: [
    {
      slug: "start-the-client-engagement",
      title: "Start the Client Engagement",
      description:
        "Run mock client systems with Docker Compose and see the finished assistant answer customers.",
    },
    {
      slug: "scope-the-pilot",
      title: "Scope the Pilot",
      description:
        "Run discovery, rank use cases by volume, value, and risk, and write the problem statement with Claude Code.",
    },
    {
      slug: "call-both-model-providers",
      title: "Call Both Model Providers",
      description:
        "Call OpenAI and Claude through one module and turn customer messages into typed Pydantic models.",
    },
    {
      slug: "pick-the-model-for-the-pilot",
      title: "Pick the Model for the Pilot",
      description:
        "Score both providers on labeled messages, write example-driven prompts, and move hard business rules out of the prompt.",
    },
    {
      slug: "build-the-agent-loop",
      title: "Build the Agent Loop",
      description:
        "Add function calling and pass the customer ID from the server so no customer sees another customer's data.",
    },
    {
      slug: "open-the-chat-page",
      title: "Open the Chat Page",
      description:
        "Stream agent answers into a FastAPI chat page and log every conversation and its outcome.",
    },
    {
      slug: "read-the-legacy-erp",
      title: "Read the Legacy ERP",
      description:
        "Explore the schema with Claude Code and replace test data with read-only queries.",
    },
    {
      slug: "call-the-help-desk-safely",
      title: "Call the Help Desk Safely",
      description:
        "Call the help desk with retries and hide personal details before any text reaches the model.",
    },
    {
      slug: "import-the-carrier-feed-and-share-tools",
      title: "Import the Carrier Feed and Share Tools",
      description:
        "Validate the nightly carrier CSV and expose client systems to other AI tools through an MCP server.",
    },
    {
      slug: "sign-customers-in",
      title: "Sign Customers In",
      description:
        "Add email-code sign-in, protect it from code guessing, and hand hard conversations to a person.",
    },
    {
      slug: "approve-refunds",
      title: "Approve Refunds",
      description:
        "Require the customer to confirm each refund draft, then staff approval in a queue.",
    },
    {
      slug: "run-evals-on-every-change",
      title: "Run Evals on Every Change",
      description:
        "Run pytest evals on every change and test whole conversations with simulated customers.",
    },
    {
      slug: "trace-model-calls-and-cut-costs",
      title: "Trace Model Calls and Cut Costs",
      description:
        "Trace every model call in Langfuse and reduce cost and wait time per conversation.",
    },
    {
      slug: "answer-from-client-policies",
      title: "Answer From Client Policies",
      description:
        "Index policy documents in pgvector and answer with cited sources.",
    },
    {
      slug: "defend-against-attacks",
      title: "Defend Against Attacks",
      description:
        "Test the assistant against prompt injection and close the gaps you find.",
    },
    {
      slug: "block-broken-changes-in-ci",
      title: "Block Broken Changes in CI",
      description:
        "Package the pilot in a Docker image and block pull requests that fail the eval check in GitHub Actions.",
    },
    {
      slug: "prepare-the-aws-account",
      title: "Prepare the AWS Account",
      description:
        "Set up the AWS CLI, a cost alert, and a role, then create the RDS database and load client data.",
    },
    {
      slug: "deploy-the-pilot-to-aws",
      title: "Deploy the Pilot to AWS",
      description:
        "Push the image to Amazon ECR and run it on AWS Lambda with a public web address.",
    },
    {
      slug: "hand-over-the-pilot",
      title: "Hand Over the Pilot",
      description:
        "Build a dashboard with customer success metrics, prepare a demo, and hand over a tested runbook.",
    },
  ],
};

export const learnCourses: LearnCourse[] = [
  fundamentalsOfDevopsCourse,
  linuxForBeginnersCourse,
  advancedGolangCourse,
  forwardDeployedEngineerCourse,
];

export function getCourseBySlug(slug: string): LearnCourse | null {
  return learnCourses.find((c) => c.slug === slug) ?? null;
}

export function getChapterBySlug(
  course: LearnCourse,
  chapterSlug: string,
): LearnChapter | null {
  return course.chapters.find((ch) => ch.slug === chapterSlug) ?? null;
}
