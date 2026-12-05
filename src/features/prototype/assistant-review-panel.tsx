import { Button } from "@/components/ui/button";
import type { marekAssistantReview } from "./assistant-review";

type Review = typeof marekAssistantReview;

function AssistantAnswer({ item }: { item: { question: string; answer: string } }) {
  return (
    <div className="assistant-answer">
      <h4>{item.question}</h4>
      <p>{item.answer}</p>
    </div>
  );
}

export function AssistantDecision({
  review,
  onAddQuestion,
  note,
}: {
  review: Review;
  onAddQuestion?: (question: string) => void;
  note: string;
}) {
  return (
    <div className="assistant-review assistant-decision">
      <section aria-labelledby="assistant-cv-heading">
        <h2 id="assistant-cv-heading">CV w skrócie</h2>
        <p>{review.cvSummary}</p>
      </section>
      <section className="assistant-recommendation" aria-labelledby="assistant-next-heading">
        <p className="assistant-review-disclaimer">
          Przykład demonstracyjny — przygotowany scenariusz, nie wynik działającego AI ani ocena
          kandydata. Decyzja należy do Ciebie.
        </p>
        <span className="assistant-review-label">Rekomendacja asystenta</span>
        <h2 id="assistant-next-heading">{review.recommendation}</h2>
        <ul className="assistant-strengths">
          {review.strengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>
        <details className="assistant-disclosure">
          <summary>Pełne uzasadnienie</summary>
          <p>{review.rationale}</p>
          <p className="assistant-review-source">
            Na podstawie odpowiedzi 1–8 i opisu roli AI Product Manager. Decyzja należy do Ciebie.
          </p>
        </details>
      </section>
      <section aria-labelledby="assistant-questions-heading">
        <h3 id="assistant-questions-heading">O co warto dopytać?</h3>
        <p>Wybierz pytania, które pomogą Ci podjąć dalszą decyzję.</p>
        <ol className="assistant-follow-ups">
          {review.followUps.map((item) => (
            <li key={item.question}>
              <h4>{item.question}</h4>
              <details className="assistant-disclosure">
                <summary>Dlaczego warto o to dopytać?</summary>
                <p>{item.reason}</p>
                <p className="assistant-review-source">{item.source}</p>
              </details>
              {onAddQuestion && (
                <Button
                  type="button"
                  variant="outline"
                  disabled={note.includes(item.question)}
                  onClick={() => onAddQuestion(item.question)}
                  aria-label={`${note.includes(item.question) ? "Pytanie w notatce" : "Dodaj do notatki"}: ${item.question}`}
                >
                  {note.includes(item.question) ? "Dodano do notatki" : "Dodaj do notatki"}
                </Button>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function AssistantProject({ review }: { review: Review }) {
  return (
    <div className="assistant-review">
      <header>
        <h2>Projekt Marka</h2>
      </header>
      <section aria-labelledby="assistant-context-heading">
        <h3 id="assistant-context-heading">W jakim kontekście pracował?</h3>
        <p>{review.project}</p>
        <p>{review.context}</p>
        <details className="assistant-disclosure">
          <summary>Pokaż odpowiedzi Marka</summary>
          {review.conversation
            .filter((item) => item.topic === "context")
            .map((item) => (
              <AssistantAnswer key={item.question} item={item} />
            ))}
          <p className="assistant-review-source">Na podstawie odpowiedzi 1–2 i 5.</p>
        </details>
      </section>
      <section aria-labelledby="assistant-contribution-heading">
        <h3 id="assistant-contribution-heading">Co zrobił kandydat?</h3>
        <p>{review.contribution}</p>
        <details className="assistant-disclosure">
          <summary>Pokaż odpowiedzi Marka</summary>
          {review.conversation
            .filter((item) => item.topic === "contribution")
            .map((item) => (
              <AssistantAnswer key={item.question} item={item} />
            ))}
          <p className="assistant-review-source">Na podstawie odpowiedzi 3–4.</p>
        </details>
      </section>
      <section aria-labelledby="assistant-result-heading">
        <h3 id="assistant-result-heading">Jaki był rezultat?</h3>
        <p>{review.result}</p>
        <details className="assistant-disclosure">
          <summary>Pokaż odpowiedzi Marka</summary>
          {review.conversation
            .filter((item) => item.topic === "result")
            .map((item) => (
              <AssistantAnswer key={item.question} item={item} />
            ))}
          <p className="assistant-review-source">Na podstawie odpowiedzi 6–7.</p>
        </details>
      </section>
    </div>
  );
}

export function AssistantConversation({ review }: { review: Review }) {
  return (
    <section className="assistant-review" aria-labelledby="assistant-conversation-heading">
      <header>
        <h2 id="assistant-conversation-heading">Pytania i odpowiedzi Marka</h2>
        <p className="assistant-review-disclaimer">
          Rozmowa demonstracyjna przygotowana do tego przykładu. Oryginalne zgłoszenie znajdziesz w
          zakładce „Aplikacja”.
        </p>
      </header>
      {review.conversation.map((item, index) => (
        <section key={item.question}>
          <p className="assistant-review-source">Odpowiedź {index + 1}</p>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </section>
      ))}
    </section>
  );
}
