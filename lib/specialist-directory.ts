import mutaevaOlgaYurevna from "@/lib/physicians/mutaeva-olga-yurevna.json";
import antashyanGalinaGeorgievna from "@/lib/physicians/antashyan-galina-georgievna.json";
import atakishievaValentinaAlekseevna from "@/lib/physicians/atakishieva-valentina-alekseevna.json";
import balakinaSvetlanaAleksandrovna from "@/lib/physicians/balakina-svetlana-aleksandrovna.json";
import bobrovaAleksandraNikolaevna from "@/lib/physicians/bobrova-aleksandra-nikolaevna.json";
import bobrovskiyOlegGennadevich from "@/lib/physicians/bobrovskiy-oleg-gennadevich.json";
import borisovaElenaAlekseevna from "@/lib/physicians/borisova-elena-alekseevna.json";
import boyunsuzovaZukhraRuslanovna from "@/lib/physicians/boyunsuzova-zukhra-ruslanovna.json";
import { appointment, physician } from "@/lib/boyakhchyan";
import zavgorodnyayaElenaNikolaevna from "@/lib/physicians/zavgorodnyaya-elena-nikolaevna.json";
import zadorozhnikovaDaryaSergeevna from "@/lib/physicians/zadorozhnikova-darya-sergeevna.json";
import zaltanMarinaAlekseevna from "@/lib/physicians/zaltan-marina-alekseevna.json";
import kamolikovaZhannaAnatolevna from "@/lib/physicians/kamolikova-zhanna-anatolevna.json";
import kesaonovAleksandrIgorevich from "@/lib/physicians/kesaonov-aleksandr-igorevich.json";
import kirchanovaYuliyaStanislavovna from "@/lib/physicians/kirchanova-yuliya-stanislavovna.json";
import kronArtyomVladimirovich from "@/lib/physicians/kron-artyom-vladimirovich.json";
import kronElenaIvanovna from "@/lib/physicians/kron-elena-ivanovn.json";
import kumratovaNatalyaAleksandrovna from "@/lib/physicians/kumratova-natalya-aleksandrovna.json";
import lavrentevIlyaDmitrievich from "@/lib/physicians/lavrentev-ilya-dmitrievich.json";
import makhitarovSamvelMikhaylovich from "@/lib/physicians/makhitarov-samvel-mikhaylovich.json";
import mininYuriyVladimirovich from "@/lib/physicians/minin-yuriy-vladimirovich.json";
import mozharukDaryaSergeevna from "@/lib/physicians/mozharuk-darya-sergeevna.json";
import potupchikAndreyMaksimovich from "@/lib/physicians/potupchik-andrey-maksimovich.json";
import proskurkinaAnnaAleksandrovna from "@/lib/physicians/proskurkina-anna-aleksandrovna.json";
import puchkovaAnastasiyaAndreevna from "@/lib/physicians/puchkova-anastasiya-andreevna.json";
import rakhmatulinaElenaNikolaevna from "@/lib/physicians/rahmatulina-elena-nikolaevna.json";
import rimikhanovaLuizaRimikhanovna from "@/lib/physicians/rimikhanova-luiza-rimikhanovna.json";
import sidelnikovaTamaraAsanovna from "@/lib/physicians/sidelnikova-tamara-asanovna.json";
import stepanyanViktoriyaVladimirovna from "@/lib/physicians/stepanyan-viktoriya-vladimirovna.json";
import stepurinaAnnaAndreevna from "@/lib/physicians/stepurina-anna-andreevna.json";
import tyapkinaAnzhelikaShakhsavarovna from "@/lib/physicians/tyapkina-anzhelika-shakhsavarovna.json";
import fomenkoOksanaAnatolevna from "@/lib/physicians/fomenko-oksana-anatolevna.json";
import shemyakinaVeraNikolaevna from "@/lib/physicians/shemyakina-vera-nikolaevna.json";
import erkenovaZhannaAlievna from "@/lib/physicians/erkenova-zhanna-alievna.json";
import yatsenkoSergeyViktorovich from "@/lib/physicians/yatsenko-sergey-viktorovich.json";

export type DirectoryEntry = {
  profile: { name: string; path: string; photo: string; booking: string; specialties: string[]; position?: string };
  intakeNote?: string;
};

export const specialists: DirectoryEntry[] = [
  {
    profile: mutaevaOlgaYurevna,
  },
  {
    profile: antashyanGalinaGeorgievna,
  },
  {
    profile: atakishievaValentinaAlekseevna,
  },
  {
    profile: balakinaSvetlanaAleksandrovna,
  },
  {
    profile: bobrovaAleksandraNikolaevna,
  },
  {
    profile: bobrovskiyOlegGennadevich,
  },
  {
    profile: borisovaElenaAlekseevna,
  },
  {
    profile: boyunsuzovaZukhraRuslanovna,
  },
  {
    profile: { name: physician.name, photo: physician.photo, path: appointment.path, booking: appointment.booking, specialties: [appointment.specialty.toLocaleLowerCase("ru")] },
  },
  {
    profile: zavgorodnyayaElenaNikolaevna,
  },
  {
    profile: zadorozhnikovaDaryaSergeevna,
  },
  {
    profile: zaltanMarinaAlekseevna,
  },
  {
    profile: kamolikovaZhannaAnatolevna,
  },
  {
    profile: kesaonovAleksandrIgorevich,
  },
  {
    profile: kirchanovaYuliyaStanislavovna,
    intakeNote: "терапия с 18 лет, аллергология с 5 лет",
  },
  {
    profile: kronArtyomVladimirovich,
  },
  {
    profile: kronElenaIvanovna,
  },
  {
    profile: kumratovaNatalyaAleksandrovna,
  },
  {
    profile: lavrentevIlyaDmitrievich,
  },
  {
    profile: makhitarovSamvelMikhaylovich,
  },
  {
    profile: mininYuriyVladimirovich,
  },
  {
    profile: mozharukDaryaSergeevna,
  },
  {
    profile: potupchikAndreyMaksimovich,
  },
  {
    profile: proskurkinaAnnaAleksandrovna,
  },
  {
    profile: puchkovaAnastasiyaAndreevna,
  },
  {
    profile: rakhmatulinaElenaNikolaevna,
  },
  {
    profile: rimikhanovaLuizaRimikhanovna,
  },
  {
    profile: sidelnikovaTamaraAsanovna,
  },
  {
    profile: stepanyanViktoriyaVladimirovna,
  },
  {
    profile: stepurinaAnnaAndreevna,
  },
  {
    profile: tyapkinaAnzhelikaShakhsavarovna,
  },
  {
    profile: fomenkoOksanaAnatolevna,
  },
  {
    profile: shemyakinaVeraNikolaevna,
  },
  {
    profile: erkenovaZhannaAlievna,
  },
  {
    profile: yatsenkoSergeyViktorovich,
  },
];
