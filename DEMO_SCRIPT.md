# 2-Minute Demo Script

Hi, my project is Roadmaply. It is a student career planning app that helps students turn a career goal into a clear study roadmap.

The problem I wanted to solve is that students often know the role they want, but they do not always know the next steps. For example, a student might want to become a Junior Data Analyst, but they may only have some Excel, SQL, Power BI, and Python basics. Roadmaply turns that starting point into a practical plan.

On the homepage, Roadmaply looks like a normal student productivity product. The public UI avoids technical implementation details and focuses on the student experience: skill gaps, 30, 60, and 90 day planning, portfolio proof, interview readiness, and learning resources.

In the planner section, I can enter a student profile or use the example profile. When I click generate, the app calls a Next.js API route and returns a structured roadmap. The result is shown in tabs: Overview, Roadmap, Projects, and Resources.

This is a reasoning agent because it follows a clear process. It understands the student's starting point, compares that with the career goal, retrieves useful learning resources through the knowledge layer, and builds a roadmap with practical next actions.

The Microsoft IQ part is in the architecture. The code includes `lib/foundryIq.ts`, which is ready to connect to a Foundry IQ Knowledge Base or an Azure AI Search-style endpoint. Foundry IQ can help agents use structured and unstructured knowledge sources and return grounded recommendations. If those environment variables are not available, the app still runs locally using a small demo knowledge base.

For next steps, I would connect a real Foundry IQ Knowledge Base with university course guides, career services resources, role descriptions, alumni advice, and training materials. I would also add saved roadmaps and PDF export so students can keep updating their plan over time.
