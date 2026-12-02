import PhysicianProfile, { profileMetadata } from "@/app/components/physician/PhysicianProfile";
import profile from "@/lib/physicians/kirchanova-yuliya-stanislavovna.json";

import PersonalBooking from "@/app/components/physician/PersonalBooking";
import { currency, discounted, program } from "../../podderzhka-uchastnikov-svo/program";

export const metadata = { ...profileMetadata(profile), referrer: "no-referrer" as const };

export default function Page() {
  return <PhysicianProfile profile={profile}>
    <section className="profile-section" id="social-program">
      <div className="profile-label"><h2>Социальная программа «Амадея. Рядом с вами»</h2></div>
      <div className="profile-content"><p>По инициативе Юлии Станиславовны в клинике действует программа для участников СВО, ветеранов боевых действий и их семей. На первичной консультации терапевт поможет определить, с чего начать обследование и к каким специалистам обратиться.</p>
        <p>Очный приём терапевта с 18 лет на 45-й Параллели, 2 — <strong>{currency.format(discounted(profile.service.price))} по программе</strong>. Обычная цена — {currency.format(profile.service.price)}.</p>
        <div className="location-links"><PersonalBooking className="profile-link" href={profile.booking}>Записаться на приём по программе</PersonalBooking>
          <a className="profile-link" href={program.path} rel="noreferrer">Условия программы и все специалисты</a></div>
      </div>
    </section>
  </PhysicianProfile>;
}
