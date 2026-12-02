import therapist from "@/lib/physicians/bobrova-aleksandra-nikolaevna.json";
import psychiatrist from "@/lib/physicians/kamolikova-zhanna-anatolevna.json";
import sonographer from "@/lib/physicians/rahmatulina-elena-nikolaevna.json";

export default function ClinicServices() {
  return <section className="section" id="clinic-services"><h2>Дополнительные медицинские услуги</h2>
    <p className="lead">В медицинском центре «Амадея» также доступны дополнительные консультации, диагностические исследования и медицинские процедуры. Стоимость услуг, не включённых в социальную программу, определяется действующим прейскурантом.</p>
    <dl className="clinic-options">
      <div><dt><a href="/psihoterapiya/">Психотерапия</a></dt><dd>На очной встрече можно обсудить переживания и способы справляться с ними. <a href={therapist.path + "#service-5783"}>Приём Александры Николаевны Бобровой</a> — 4 000 ₽.</dd></div>
      <div><dt><a href="/konsultacziya-vracha-narkologa-v-stavr/">Наркологическая помощь</a></dt><dd>Со специалистом можно обсудить употребление алкоголя или других веществ и варианты помощи. <a href={psychiatrist.path + "#service-5695"}>Приём Жанны Анатольевны Камоликовой</a> — 4 000 ₽, с 18 лет.</dd></div>
      <div><dt>УЗИ сосудов шеи</dt><dd><a href={sonographer.path + "#service-2515"}>Дуплексное сканирование брахиоцефальных артерий (БЦА)</a> выполняет Елена Николаевна Рахматулина. Стоимость — 1 700 ₽.</dd></div>
      <div><dt>Процедуры по назначению врача</dt><dd>В процедурном кабинете выполняют внутримышечные инъекции и внутривенные вливания. Время процедуры, стоимость введения и препаратов уточните у <a href="/kontakty/">администратора клиники</a>.</dd></div>
      <div><dt>Анализы через лабораторию «Литех»</dt><dd>В клинике можно сдать кровь, исследование выполняет лаборатория-партнёр. Взятие крови оплачивается отдельно. <a href="/mediczinskie-analizy-v-gorode-stavropole/">Подробнее о сдаче анализов</a>.</dd></div>
    </dl>
  </section>;
}
