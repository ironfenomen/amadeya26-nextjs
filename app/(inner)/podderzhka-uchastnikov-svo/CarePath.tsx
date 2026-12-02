import doctor from "@/lib/physicians/kirchanova-yuliya-stanislavovna.json";
import PersonalBooking from "@/app/components/physician/PersonalBooking";
import { currency, discounted } from "./program";

export function Initiator() {
  return <section className="initiator" aria-labelledby="initiator-title" id="initiator">
    <a className="portrait-link" href={doctor.path}><img className="initiator-portrait" src={doctor.photo + "-240.webp"}
      srcSet={doctor.photo + "-240.webp 240w, " + doctor.photo + "-480.webp 480w"}
      sizes="(max-width: 720px) 84px, 144px" width="144" height="192" alt={doctor.name}/></a>
    <div className="initiator-identity">
      <p className="program-name">Инициатор социальной программы</p>
      <p className="initiator-name"><a href={doctor.path}>{doctor.name}</a></p>
      <p className="initiator-role">{doctor.specialty} · стаж {doctor.experience}</p>
    </div>
    <div className="initiator-invitation">
      <h2 id="initiator-title">Начните с заботы о своём здоровье</h2>
      <p>Если вы не знаете, к какому специалисту обратиться или с чего начать обследование, Юлия Станиславовна поможет оценить состояние здоровья, определить необходимые исследования и составить индивидуальный план дальнейшей медицинской помощи.</p>
      <p className="initiator-fee"><strong>{doctor.service.label} от 18 лет</strong> · {currency.format(doctor.service.price)} по прайсу · <strong>{currency.format(discounted(doctor.service.price))} по программе</strong></p>
      <div className="actions"><PersonalBooking className="primary" href={doctor.booking}>Записаться к Юлии Станиславовне</PersonalBooking>
        <a href={doctor.path}>Подробнее о враче</a></div>
    </div>
  </section>;
}

export function ProgramActions() {
  return <div className="program-actions">
    <PersonalBooking className="action-fill" href={doctor.booking}>Записаться к Кирчановой</PersonalBooking>
    <a className="action-outline" href="#fees">Выбрать специалиста</a>
  </div>;
}

const stages = [
  ["Первичная консультация терапевта", "Расскажите, что вас беспокоит. Врач уточнит, как менялось самочувствие, соберёт анамнез и проведёт осмотр."],
  ["Индивидуальный план обследования", "Вместе с врачом вы обсудите, какие вопросы нужно уточнить. Анализы и инструментальные исследования назначаются по медицинским показаниям."],
  ["Консультации профильных специалистов", "Если потребуется, терапевт подскажет, к какому специалисту обратиться и какие результаты взять на приём."],
  ["Лечение и наблюдение", "Врач обсудит с вами план лечения, оценит результаты и при необходимости предложит повторный приём."],
];

export function CarePath() {
  return <section className="section" id="care-path" aria-labelledby="care-path-title">
    <h2 id="care-path-title">Ваш маршрут к здоровью</h2>
    <p className="lead">Можно начать с терапевта или сразу записаться к любому участвующему специалисту. Скидка действует и при прямой записи.</p>
    <ol className="care-steps">{stages.map(([title, detail], i) => <li key={title}>
      <span className="care-number" aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{detail}</p>
    </li>)}</ol>
    <ProgramActions/>
  </section>;
}
