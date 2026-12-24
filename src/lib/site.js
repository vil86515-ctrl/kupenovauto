// Site-wide constants and SEO helpers. Edit business details here once;
// every page, the sitemap and the structured data read them from this file.
import cars from '../data/cars.json';

export const SITE = 'https://www.kupenovauto.com';
export const PHONE = '+359889017810';
export const EMAIL = 'lachezar.kupenov@gmail.com';
export const IG = 'https://www.instagram.com/kupenov.v';
export const OG = SITE + '/images/og.jpg';

export const KEYWORDS = 'автоключар, мобилен автоключар, автоключар София, автоключар 24/7, денонощен автоключар, авариен автоключар, мобилен ключар, ключар София, ключар София област, аварийно отключване на автомобили, отключване на коли, заключени ключове в автомобил, автомобилни ключове, изработка на автомобилни ключове, програмиране на автоключове, дубликат на автомобилен ключ, изгубени автомобилни ключове, всички ключове загубени, ключове за коли, ключове за мотори, ключове за бусове, смарт ключове, безключов достъп, ремонт на автоключове, автомобилни дистанционни, имобилайзер, гаражни дистанционни, контрол на достъпа, ключалки, автомобилна търговия, продажба на автомобили, внос на автомобили, автокъща София, Купенов Ауто, Kupenov Auto';

export const BUSINESS = {
  '@type': ['AutoDealer', 'Locksmith'],
  '@id': SITE + '/#business',
  name: 'Kupenov Auto',
  legalName: 'Купенов Ауто ЕООД',
  alternateName: ['Купенов Ауто', 'Kupenov Auto LTD'],
  url: SITE + '/',
  logo: SITE + '/images/logo.png',
  image: OG,
  description: 'Автокъща и денонощен автоключар в София. Автомобили от внос, изработка и програмиране на автомобилни ключове за коли, мотори и бусове, отключване, ключалки и битови ключове. Работим 24/7 в София град и София област.',
  telephone: PHONE,
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'София', addressRegion: 'София', addressCountry: 'BG' },
  areaServed: [
    { '@type': 'City', name: 'София' },
    { '@type': 'AdministrativeArea', name: 'Софийска област' }
  ],
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00', closes: '23:59'
  }],
  knowsAbout: ['мобилен автоключар 24/7', 'аварийно отключване на автомобили', 'изработка на автомобилни ключове', 'програмиране на автоключове', 'дубликат на автомобилен ключ', 'изгубени автомобилни ключове', 'ключове за коли', 'ключове за мотори', 'ключове за бусове', 'смарт ключове', 'безключов достъп', 'ремонт на автоключове', 'автомобилни дистанционни', 'имобилайзер', 'гаражни дистанционни', 'контрол на достъпа', 'ключалки', 'автомобилна търговия', 'продажба на автомобили', 'внос на автомобили'],
  sameAs: [IG]
};

// ── Cars ──
export const CLASS_LABEL = { everyday: 'Ежедневен', sport: 'Спортен', luxury: 'Луксозен' };
export const allCars = cars;
export const carPages = cars.filter(c => c.slug);
export const fullName = c => c.brand + ' ' + c.model;
export const yearCode = c => { const [m, y] = c.date.split('.'); return y + m; };

const MONTHS = { 'Януари': '01', 'Февруари': '02', 'Март': '03', 'Април': '04', 'Май': '05', 'Юни': '06', 'Юли': '07', 'Август': '08', 'Септември': '09', 'Октомври': '10', 'Ноември': '11', 'Декември': '12' };

// Title, description and schema.org Car data for a car page, built from its spec table.
export function carSeo(c) {
  const row = k => (c.specs.find(r => r[0] === k) || [])[1] || '';
  const name = fullName(c);
  const url = SITE + '/' + c.slug + '.html';
  const reg = row('Дата на първа регистрация'), km = row('Пробег'), fuel = row('Гориво'), hp = row('Мощност'),
        gear = row('Скоростна кутия'), drive = row('Задвижване'), color = row('Цвят по каталог') || row('Цвят'), cc = row('Работен обем');
  const ym = reg.match(/(\S+)\s+(\d{4})/); const year = ym ? ym[2] : '';
  const date = ym && MONTHS[ym[1]] ? ym[2] + '-' + MONTHS[ym[1]] : year;
  const bits = [year && year + ' г.', km, fuel, hp, gear].filter(Boolean).join(', ');
  const desc = `${name} за продажба в София — ${bits}. Налична в Kupenov Auto, огледи денонощно. ☎ 088 901 7810`;
  const image = `${SITE}/images/${c.dir}/1.jpg`;
  const ld = { '@context': 'https://schema.org', '@type': 'Car', name, brand: { '@type': 'Brand', name: c.brand }, model: c.model, url, image, description: desc };
  if (date) { ld.vehicleModelDate = year; ld.dateVehicleFirstRegistered = date; }
  const kmN = parseInt(km.replace(/\D/g, ''), 10); if (kmN) ld.mileageFromOdometer = { '@type': 'QuantitativeValue', value: kmN, unitCode: 'KMT' };
  if (fuel) ld.fuelType = fuel;
  if (gear) ld.vehicleTransmission = gear;
  if (drive) ld.driveWheelConfiguration = drive;
  if (color) ld.color = color;
  const hpN = parseInt(hp, 10); if (hpN) ld.vehicleEngine = { '@type': 'EngineSpecification', enginePower: { '@type': 'QuantitativeValue', value: hpN, unitCode: 'BHP' } };
  const ccN = parseInt(cc.replace(/\D/g, ''), 10); if (ccN && ld.vehicleEngine) ld.vehicleEngine.engineDisplacement = { '@type': 'QuantitativeValue', value: ccN, unitCode: 'CMQ' };
  ld.offeredBy = { '@type': 'AutoDealer', name: 'Kupenov Auto', url: SITE + '/', telephone: PHONE };
  return { title: `${name}${year ? ' (' + year + ')' : ''} — продава се в София | Kupenov Auto`, desc, url, image, imageAlt: name, ld };
}
