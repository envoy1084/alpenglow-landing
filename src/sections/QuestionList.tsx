import type { SyntheticEvent } from "react"
import { track } from "../analytics/Analytics.ts"
import { questions } from "../site/Questions.ts"

/** What people ask before they download. */
export function QuestionList() {
  const report = (id: string) => (event: SyntheticEvent<HTMLDetailsElement>) => {
    if (event.currentTarget.open) track({ _tag: "question_opened", question: id })
  }
  return (
    <section
      id="questions"
      data-section="questions"
      data-tone="bright"
      aria-labelledby="questions-title"
      className="gutter grid gap-x-16 gap-y-10 bg-linear-to-b from-[#f7dcc7] to-[#eeb08f] pt-[clamp(4rem,8vw,7rem)] pb-[clamp(7rem,15vw,14rem)] text-[#3a1d1a] lg:grid-cols-[1fr_1.7fr]"
    >
      <h2
        id="questions-title"
        data-arrive
        className="max-w-[9ch] text-[clamp(2.25rem,1.3rem+3.2vw,4.5rem)] leading-none font-medium tracking-[-0.02em]"
      >
        Before you go
      </h2>
      <div>
        {questions.map(({ answer, id, question }) => (
          <details
            key={id}
            name="questions"
            onToggle={report(id)}
            className="question group border-t border-current/25"
          >
            <summary className="flex items-center justify-between gap-6 py-5 text-[clamp(1.3rem,1.15rem+0.7vw,1.75rem)] leading-snug font-semibold">
              {question}
              <svg
                viewBox="0 0 20 20"
                aria-hidden
                className="size-5 shrink-0 fill-none stroke-current stroke-2 transition-transform duration-500 ease-water group-open:rotate-45"
              >
                <path d="M10 2v16M2 10h16" strokeLinecap="round" />
              </svg>
            </summary>
            <p className="max-w-[58ch] pb-7 text-lead">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
