import { clinicOpeningHours } from "@/lib/profile-hours";
import type { Metadata } from "next";
import { physician, appointment as visit } from "@/lib/boyakhchyan";
import PatientReviews from "./PatientReviews";
import ProfileAnalytics from "./ProfileAnalytics";
import "./profile.css";

const site = "https://amadeya26.ru";
const url = site + visit.path;
const { title, description } = visit;
const image = site + physician.photo + "-1086.webp";
const price = new Intl.NumberFormat("ru-RU", {
  style: "currency", currency: visit.currency, maximumFractionDigits: 0,
}).format(visit.price);

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { type: "profile", locale: "ru_RU", siteName: "Амадея", title, description, url,
    images: [{ url: image, width: 1086, height: 1448, alt: physician.name }] },
};

const clinic = { "@id": site + "/#organization" };
const person = { "@id": url + "#doctor" };
const service = { "@id": url + "#service" };
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "MedicalClinic", ...clinic, name: visit.clinic.name, url: site + "/",
      telephone: visit.phone, openingHours: clinicOpeningHours, address: { "@type": "PostalAddress", addressLocality: visit.clinic.city, streetAddress: visit.clinic.street, addressCountry: "RU" } },
    { "@type": "Person", ...person, name: physician.name, jobTitle: visit.specialty, worksFor: clinic, workLocation: clinic,
      url, image, sameAs: [physician.reviews], alumniOf: { "@type": "CollegeOrUniversity", name: physician.university } },
    { "@type": "WebPage", "@id": url, url, name: title, description, inLanguage: "ru-RU", mainEntity: person,
      isPartOf: { "@id": site + "/#website" }, publisher: clinic, breadcrumb: { "@id": url + "#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
      itemListElement: [["Главная", site + "/"], ["Специалисты", site + "/speczialisty/"], [physician.name, url]].map(([name, item], i) => ({
        "@type": "ListItem", position: i + 1, name, item,
      })) },
    { "@type": "Service", ...service, name: visit.service, serviceType: visit.service,
      provider: person, areaServed: visit.clinic.city,
      availableChannel: { "@type": "ServiceChannel", serviceLocation: clinic, serviceUrl: visit.booking,
        servicePhone: { "@type": "ContactPoint", telephone: visit.phone } }, description: `${visit.format}. ${visit.audience}, ${visit.age}+. ${visit.minutes} минут.`,
      offers: { "@type": "Offer", price: visit.price, priceCurrency: visit.currency, url, seller: clinic, itemOffered: service } },
  ],
};

function BookingActions() {
  return (
    <div className="profile-booking">
      <div className="profile-actions">
        <a className="v36-btn v36-btn-g" href={visit.booking}>Записаться онлайн</a>
        <a className="v36-btn v36-btn-p" href={visit.phoneHref}>Позвонить в клинику</a>
      </div>
    </div>
  );
}

export default function DoctorPage() {
  return (
    <article className="container doctor-profile">
      <ProfileAnalytics />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <nav className="profile-trail" aria-label="Хлебные крошки">
        <a href="/">Главная</a><span aria-hidden="true">/</span><a href="/speczialisty/">Специалисты</a>
        <span aria-hidden="true">/</span><span aria-current="page">{physician.shortName}</span>
      </nav>
      <div className="v36-doc profile-hero" data-gx="70%" data-gy="26%" data-ms="1" data-mo=".055">
        <div className="profile-name">
          <p className="profile-role">{visit.specialty} <span>·</span> {visit.audience} {visit.age}+</p>
          <h1>{physician.name}</h1>
          <p className="profile-experience">Стаж — {physician.experience.years} лет <a className="profile-source" href={physician.experience.source} title={`Сведения на ${new Intl.DateTimeFormat("ru-RU", { timeZone: "UTC" }).format(new Date(physician.experience.verifiedOn))}`}>ПроДокторов</a></p>
        </div>
        <div className="profile-portrait">
          <img src={physician.photo + "-480.webp"} srcSet={[240, 312, 480, 768, 1086].map(w => `${physician.photo}-${w}.webp ${w}w`).join(", ")}
            sizes="(max-width: 1140px) min(370px, calc(34vw - 10.2px)), 370px"
            width="1086" height="1448" fetchPriority="high" loading="eager" alt={physician.name} />
        </div>
        <div className="profile-intro">
          <p className="profile-lead">{visit.introduction}</p>
          <div className="profile-terms">
            <p>{visit.service} <span>—</span> <strong>{price}</strong></p>
            <p>{visit.format} <span>·</span> {visit.minutes} минут</p>
          </div>
          <p className="profile-address">{visit.clinic.city}, {visit.clinic.street}</p>
          <BookingActions />
        </div>
      </div>
      <div className="profile-details">
        <section className="profile-section" data-gx="70%" data-gy="26%" data-ms="1" data-mo=".055">
          <div className="profile-label"><h2>С чем можно обратиться</h2></div>
          <div className="profile-content"><ul className="profile-reasons">
              {visit.reasons.map(reason => <li key={reason}>{reason}</li>)}
            </ul>
            <a className="profile-link" href={visit.direction.url}>{visit.direction.title}</a>
          </div>
        </section>
        <section className="profile-section" id="obrazovanie" data-gx="50%" data-gy="50%" data-ms="2.1" data-mo=".04">
          <div className="profile-label"><h2>Образование</h2></div>
          <div className="profile-content">
            <h3>{physician.university}</h3>
            <ol className="training-list">{physician.education.map(e => <li key={e.year}><span>{e.year}</span><div>{e.subject}<small>{e.level}</small></div></li>)}</ol>
            <h3 className="training-heading">Повышение квалификации</h3>
            <ol className="training-list">{physician.courses.map(course => <li key={course.subject}><span>{course.year}</span><div>{course.subject}</div></li>)}</ol>
            <a className="profile-source" href={physician.reviews}>Источник сведений — ПроДокторов</a>
          </div>
        </section>
        <section className="profile-section" id="konsultatsiya" data-gx="18%" data-gy="68%" data-ms="1.5" data-mo=".045">
          <div className="profile-label"><h2>Условия приёма</h2></div>
          <div className="profile-content">
            <p>{visit.service} длится {visit.minutes} минут и стоит <strong>{price}</strong>.</p>
            <p>Чтобы выбрать время, воспользуйтесь онлайн-записью или позвоните в регистратуру по номеру <a href={visit.phoneHref}>{visit.phone}</a>.</p>
          </div>
        </section>
        <PatientReviews />
      </div>
      <section className="profile-place" id="mesto-priema" data-gx="50%" data-gy="78%" data-ms=".95" data-mo=".06">
        <div><h2>Место приёма</h2><p>{visit.clinic.name}<br/>{visit.clinic.city}, {visit.clinic.street}</p>
          <div className="location-links"><a className="profile-link" href={visit.clinic.map}>Клиника на карте</a><a className="profile-link" href={visit.clinic.route}>Построить маршрут</a></div></div>
        <BookingActions />
      </section>
    </article>
  );
}
