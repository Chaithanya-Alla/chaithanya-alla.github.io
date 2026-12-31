// Articles. In `body`, a line starting with "## " is a heading and "- " is a list item.
export const thoughtsPage = {
  title: "Notes from the work",
  intro: "Short pieces on building software, running teams and putting AI to practical use.",
  tabs: [
    { id: "building", label: "Building", about: "What two side projects taught about engines, players and failure." },
    { id: "teams", label: "Engineering and teams", about: "Modernization, support and the habits that keep systems running." },
    { id: "ai", label: "AI at work", about: "Where AI helps in enterprise software, and how to tell." },
  ],
};
export const articles = [
  {
    slug: "a-stop-button-that-always-works", tab: "building", title: "A Stop button that always works",
    summary: "Children write infinite loops on purpose. Here is how RoboKids Studio stays responsive when they do.",
    body: `In a coding tool for kids, "forever" is one of the first blocks anyone reaches for. An infinite loop is not a mistake there. It is the normal case, and the page still has to scroll, animate and respond when the child presses Stop.
The usual way to run block programs is to turn them into JavaScript and evaluate the result. It is quick to set up, but once that code is running the page has little say over it. A tight loop can freeze the tab.
## Walk the program instead
RoboKids Studio reads the saved blocks and runs them itself, one statement at a time. Each statement passes through a checkpoint before it runs. The checkpoint does three small jobs:
- It checks whether this run has been stopped, and ends it if so.
- It tells the editor which block is running, so that block can glow.
- Every 150 steps it hands control back to the browser for a moment. Loops do the same every 40 turns.
Those three jobs share one place in the code, which is why Stop works everywhere. No block has to remember to support it.
## The general lesson
Long-running work needs a built-in place to pause, report and quit. That is as true of a batch job or a message consumer as it is of a robot drawing squares. If cancellation is added block by block later, one of them will be missed.`,
  },
  {
    slug: "say-what-went-wrong", tab: "building", title: "Say what went wrong",
    summary: "A public video stream can fail in at least five ways. A spinner explains none of them.",
    body: `FreeLiveTvHub plays streams it does not control. Some are offline. Some only broadcast over insecure HTTP, which browsers block on secure pages. Some need headers a browser cannot send, some use a codec the device cannot decode, and some are limited to certain countries.
To a viewer, all of those look the same: a black box and a spinner.
## Try first, then explain
The player begins by trying to fix the problem. It attempts a secure version of an insecure address, retries network errors with a growing delay, and recovers from media errors, including one attempt at swapping the audio codec. If nothing has started after 25 seconds, it stops waiting.
Then it says which problem it hit, in a sentence, and offers two buttons: try again, or go to the next channel.
## The same rule at work
An error message has two readers. The person using the software needs to know what to do next. The person supporting it needs to know which of the possible causes it was. "Something went wrong" helps neither of them, and it usually turns into a support ticket that starts from zero.`,
  },
  {
    slug: "modernize-without-stopping", tab: "teams", title: "Modernize without stopping the business",
    summary: "Old applications survive because people depend on them. That is the first thing a migration plan should respect.",
    body: `Every long-lived company has them: the Access database that prices something, the Web Forms screen nobody wants to touch, the stored procedure that knows the real rules. They are easy to mock and hard to replace, because they work.
## Start with what it does, not what it is
The technology is the visible part. The valuable part is the set of rules inside, and those are rarely written down anywhere else. Before choosing a new platform, find out who uses the application, what they would notice if it vanished on Monday, and which of its odd behaviors are deliberate.
## Move in slices
- Pick one workflow with a clear owner and move that first.
- Keep the old and new versions comparable, so that differences show up as data and not as complaints.
- Rehearse the cutover, including the way back.
- Retire the old piece once it is unused. A migration that leaves both systems running has added work, not removed it.
## Treat data as its own project
Screens can be rebuilt. Lost or silently changed records are much harder to put right. Scripted, repeatable pipelines and reconciliation checks deserve as much attention as the new interface.`,
  },
  {
    slug: "support-is-a-design-review", tab: "teams", title: "Support is a design review",
    summary: "Incident queues show where a system is confusing, fragile or undocumented. They are worth reading that way.",
    body: `Production support is often treated as the cost of having built something. It is also the most honest feedback a system gets.
## Read the queue for patterns
One ticket is a problem to solve. Ten similar tickets are a finding about the design. If the same question reaches L3 every month, either the software is unclear or the knowledge is stuck in one person's head.
## Measure both halves
Time to acknowledge tells you whether the team is listening. Time to resolve tells you whether the system can be understood under pressure. When the second number is poor, more people rarely fix it. Better logs, clearer ownership and fewer hidden dependencies usually do.
## Close the loop
- Write the root cause in words a new team member could follow.
- Turn each repeat fix into an article, and each repeat article into a change in the product.
- Bring the people who wrote the feature into the review, without blame.
Teams that do this well spend less time on incidents over the years because they keep removing the reasons for them.`,
  },
  {
    slug: "rag-text-to-sql-and-a-judge", tab: "ai", title: "RAG, text-to-SQL and a judge",
    summary: "Three ideas from a Snowflake Cortex workshop, and how they fit together in one application.",
    body: `In November I completed Snowflake's workshop on building AI applications with Cortex. It walks through a retail analytics platform built entirely inside Snowflake. Three parts of it are useful well beyond retail.
## Retrieval for documents
Retrieval-augmented generation finds the relevant passages first and asks the model to answer from them. It suits policies, manuals and notes, where the answer already exists in someone's words.
## Text-to-SQL for numbers
Questions such as "which region grew last quarter" should not be answered from passages. They need a query. Text-to-SQL turns the question into one and runs it against structured data, which means the answer can be checked by reading the SQL.
## A judge for quality
The third part is evaluation, using one model to score another's answers against set criteria. It is not a replacement for human review, but it makes quality something you can track from one version to the next.
## Why keep it near the data
When the model comes to the data, existing permissions and governance still apply. In insurance and banking, that is often what separates a demo from something that can go live.`,
  },
];
