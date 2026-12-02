import reviews from "./reviews.json";
import { physician, appointment } from "@/lib/boyakhchyan";

const formatDate = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "UTC" });

function ReviewCard({ review }: { review: typeof reviews[number] }) {
  const [first, ...rest] = review.sections;
  return (
    <article className="patient-review" id={`otzyv-${review.date}`}>
      <div className="patient-byline"><strong>{review.author}</strong><time dateTime={review.date}>{formatDate.format(new Date(review.date))}</time></div>
      <p className="review-part">{first.label}</p>
      <blockquote>{first.text}</blockquote>
      {rest.length > 0 && <details className="review-expand">
        <summary><span className="when-closed">Подробнее об отзыве</span><span className="when-open">Свернуть отзыв</span></summary>
        {rest.map(s => <div key={s.label}><p className="review-part">{s.label}</p><blockquote>{s.text}</blockquote></div>)}
      </details>}
      <a className="profile-source" href={physician.reviews + "#otzivi"}>Портал ПроДокторов</a>
    </article>
  );
}

export default function PatientReviews() {
  return (
    <section className="profile-section" id="otzyvy" data-gx="50%" data-gy="30%" data-ms="1.1" data-mo=".06">
      <div className="profile-label"><h2>Отзывы пациентов</h2><p>{appointment.reviewLocation}</p></div>
      <div className="profile-content">
        {reviews.slice(0, 2).map(review => <ReviewCard key={review.date} review={review} />)}
        <details className="more-reviews">
          <summary><span className="when-closed">Показать ещё {reviews.length - 2} отзыва</span><span className="when-open">Скрыть дополнительные отзывы</span></summary>
          {reviews.slice(2).map(review => <ReviewCard key={review.date} review={review} />)}
        </details>
      </div>
    </section>
  );
}
