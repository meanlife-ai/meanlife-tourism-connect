// Public demonstration with invented data. It keeps two simple rules; the private app's scoring is not included.
const read = async (name) => {
  const reply = await fetch(`../demo-data/${name}.json`);
  if (!reply.ok) throw new Error(name);
  return reply.json();
};

const make = (tag, text) => {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
};

const nightsOf = (tour, stop) => tour.departures.flatMap((start) =>
  Array.from({ length: stop.nights }, (_, i) => {
    const day = new Date(`${start}T00:00:00Z`);
    day.setUTCDate(day.getUTCDate() + stop.offset + i);
    return day.toISOString().slice(0, 10);
  }));

function openingsIn(town, tours, agency) {
  const found = [];
  const hotels = new Map();
  for (const tour of tours) {
    for (const stop of tour.stops.filter((s) => s.town === town)) {
      if (!stop.hotels.length) {
        found.push({ title: 'No hotel named', text: `${agency(tour)} sleeps here on “${tour.title}”, up to ${tour.group_max} people, without naming a hotel.`, nights: nightsOf(tour, stop) });
      }
      for (const hotel of stop.hotels) {
        if (!hotels.has(hotel)) hotels.set(hotel, new Map());
        for (const night of nightsOf(tour, stop)) {
          const users = hotels.get(hotel);
          users.set(night, new Set([...(users.get(night) || []), tour.slug]));
        }
      }
    }
  }
  for (const [hotel, users] of hotels) {
    const shared = [...users].filter(([, slugs]) => slugs.size > 1);
    if (!shared.length) continue;
    const slugs = new Set(shared.flatMap(([, s]) => [...s]));
    found.unshift({ title: 'Same hotel, same night', text: `${slugs.size} tours name ${hotel} on the same nights. One of them may need another house.`, nights: shared.map(([night]) => night) });
  }
  return found;
}

async function start() {
  const [houses, agencies, tours] = await Promise.all(['establishments', 'agencies', 'tours'].map(read));
  const names = Object.fromEntries(agencies.map((a) => [a.slug, a.name]));
  const select = document.getElementById('house');
  houses.forEach((h) => { const o = make('option', `${h.name}, ${h.town}`); o.value = h.slug; select.append(o); });
  const show = () => {
    const house = houses.find((h) => h.slug === select.value);
    const passing = tours.filter((t) => t.stops.some((s) => s.town === house.town)).length;
    const found = openingsIn(house.town, tours, (t) => names[t.agency_slug]);
    document.getElementById('summary').textContent = `${passing} tours stop in ${house.town}. Possible openings: ${found.length}.`;
    document.getElementById('openings').replaceChildren(...found.map((o) => {
      const card = make('article', '');
      const more = make('details', '');
      const nights = [...o.nights].sort();
      more.append(make('summary', `See ${nights.length} nights`), make('p', nights.join(', ')));
      card.append(make('h2', o.title), make('p', o.text), more);
      return card;
    }));
  };
  select.addEventListener('change', show);
  show();
}

start().catch(() => { document.getElementById('summary').textContent = 'The demo data could not be loaded. Start a local server, as explained in the README.'; });
