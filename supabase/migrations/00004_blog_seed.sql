-- Blog post seeds: 5 posts each with English and Shona versions
-- Run this AFTER 00003_blog.sql

insert into blog_posts (slug, title, excerpt, content, category, published, published_at) values

(
  'welcome-to-damview',
  'Welcome to Damview Resort',
  'Everything you need to know about Chitungwiza''s favourite dam-side destination — pool, food, lodges and more.',
  'Damview Resort is in Chikwanha, along Seke Road, next to Zuva Service Station in Chitungwiza.

We are a full day resort open 24 hours, every day of the week.

What you can do here:
Swim in our pool. Entrance starts from $2 on weekdays and $3 on weekends. That covers the pool, gym and the grounds — no extra tickets.

Eat and drink at our Dam Food Bar. We serve food and drinks from morning to late night.

Stay in one of our lodges. Lodge rates start at $25 for a 12-hour stay. You can also pay $5 per hour.

Work out at our gym. Membership starts at $30 per month. The gym is open 24 hours.

Enjoy the dam. We have boat cruises, pedal boats and activities on the water.

We also host events — birthday parties, functions and corporate gatherings.

Come visit us. We are easy to find on Seke Road in Chikwanha, Chitungwiza.',
  'news',
  true,
  now()
),

(
  'mukudziriro-kudamview',
  'Mauya kuDamview Resort — Nzvimbo Yako yoKuzorora',
  'Zvese zvaunofanira kuziva nezve nzvimbo inonyanya kufarirwa muChitungwiza — dhibho, kudya, zvekugara nezvimwe.',
  'Damview Resort iri muChikwanha, paSeke Road, padivi peZuva Service Station muChitungwiza.

Tiri tichivhura maawa makumi maviri nemana, zuva rese revhiki.

Zvaunogona kuita pano:

Shambira mudhibho redu. Mabhadharo anosvika ku$2 pazuva revhiki uye $3 pamusi wekupera kwevhiki. Izvi zvinosanganisira dhibho, jimu uye nzvimbo yese — hapana tikiti imwe.

Dya uye nwa paDam Food Bar yedu. Tinopa kudya nekunwa kubva mangwanani kusvika usiku.

Gara mumba dzedu dzerororo. Mabhadharo anotanga pa$25 kwemaawa gumi nemaviri. Unogona zvakare kubhadhara $5 paawa rimwe nerimwe.

Shanda mujimu redu. Nhengo inotanga pa$30 pamwedzi. Jimu riri tichivhura maawa makumi maviri nemana.

Farira dhibho. Tine zviperekedzo zvematare, zviperekedzo zvepedaro nebasa pane mvura.

Tinobuditsa zvipato zvakadaro — mazuva ekuberekwa, mafungiro emhuri uye misangano yemabhizimisi.

Uya utishangate. Tiri nyore kuwana paSeke Road muChikwanha, Chitungwiza.',
  'news',
  true,
  now()
),

(
  'what-to-do-at-damview',
  '5 Things to Do at Damview Resort',
  'From the pool to boat cruises — here are the best ways to spend your day at Damview.',
  'Not sure what to do when you arrive at Damview? Here are five things worth trying.

1. Swim in the pool
Our pool is clean, cool and open every day. Entrance is $2 on weekdays and $3 on weekends. Kids love it. Adults do too.

2. Try the boat cruise
Ride on the dam with our boat cruise. It is one of the best views in Chitungwiza. Book when you arrive at the resort.

3. Eat at the Dam Food Bar
Our bar and restaurant serves grills, drinks and local favourites. Sit outside by the water or inside. Food is fresh and affordable.

4. Use the gym
The gym is open 24 hours. If you are a member, come any time — morning, afternoon or late at night. Day passes are also available.

5. Book a lodge for the night
Stay overnight in one of our lodges from $25. Wake up next to the dam. It is a peaceful way to spend the night away from the city.

You can do all five in one day. Most guests do.',
  'activities',
  true,
  now()
),

(
  'zvinhu-zvishanu-padadamview',
  'Zvinhu 5 Zvaunogona Kuita kuDamview Resort',
  'Kubva mudhibho kusvika kumatare epedaro — nzira dzakanakisa dzekupedza zuva rako kuDamview.',
  'Haufaniri kuziva kuti unoita sei kana wasvika kuDamview? Ino mhinduro yezvinhu zvishanu zvakakodzera kuedza.

1. Shambira mudhibho
Dhibho redu rakachena, rinodziya uye rino vhurwa mazuva ose. Mabhadharo ndi$2 pazuva revhiki uye $3 pamusi wekupera kwevhiki. Vana vanoida. Vakuru zvakare.

2. Edza boti kufamba
Famba nedhibho nechikepe chedu. Ndiyo imwe yemaonero akanaka muChitungwiza. Ronga kana wasvika pane resort.

3. Dya paDam Food Bar
Bhawa neresitorendi yedu inopa zvekugochwa, zvekunwa nezvinofarirwa nenyika. Gara kunze padivi pemvura kana mukati. Kudya kwakachena uye kwakachipa.

4. Shandisa jimu
Jimu riri tichivhurwa maawa makumi maviri nemana. Kana uri nhengo, uya chero nguva — mangwanani, masikati kana husiku. Mapasi ezuva rimwe nerimwe anowanikwa zvakare.

5. Ronga imba dzerororo usiku
Gara usiku mumba dzerororo dzedu kubva pa$25. Muka padivi pedhibho. Nzira ino yakarugare yekupedza usiku kubva muguta.

Unogona kuita zvishanu izvi mazuva oga oga. Vashandi vazhinji vanoita.',
  'activities',
  true,
  now()
),

(
  'book-a-lodge-chitungwiza',
  'How to Book a Lodge at Damview Resort',
  'Lodges from $25 per 12-hour stay. Here is everything you need to know about staying at Damview.',
  'Damview Resort has lodges you can book for a short stay or overnight.

Rates
A 12-hour stay costs $25. You can also pay $5 per hour if you need less time. Payment is on the day — no deposit needed in advance.

What is included
Each lodge has a bed, bathroom and air conditioning. You have privacy and your own space. The pool, gym and grounds are all included in your stay.

How to book
You can call us or WhatsApp us to check availability before you come. Numbers are on our contact page. Walk-ins are also welcome — just come to the front desk and we will sort you out.

Good to know
Check-in is flexible. We are open 24 hours so you can arrive at any time. The lodge is yours for the full 12 hours from when you check in.

Lodges are popular on weekends. If you want a Friday or Saturday night, it is better to call ahead.

For groups or events that need multiple lodges, contact us and we will make a plan.',
  'accommodation',
  true,
  now()
),

(
  'kuronga-imba-dzerororo-kudamview',
  'Maitiro eKuronga Imba yeRororo kuDamview Resort',
  'Mabhadharo anosvika ku$25 kwemaawa gumi nemaviri. Izvi ndizvo zvaunofanira kuziva nezve kugara kuDamview.',
  'Damview Resort ine mba dzerororo dzaunogona kuronga kwenguva pfupi kana usiku hwose.

Mabhadharo
Kugara kwamaawa gumi nemaviri kunobhadhara $25. Unogona zvakare kubhadhara $5 paawa rimwe nerimwe kana uchida nguva shoma. Kubhadhara kunofanira kuitwa zuva iro — hapana dhipoziti rinodikanwa mberi kwenguva.

Zvinosanganisirwa
Imba ndiyo ndiyo ine mubhedha, imba dzogezera uye ekutonhorera. Une chakavanda uye nzvimbo yako. Dhibho, jimu uye nzvimbo yese zvinosanganisirwa mukugara kwako.

Maitiro ekuronga
Unogona kutishevedza kana kutitumira WhatsApp kuti uone kana nzvimbo iripo usati wasvika. Nhamba dziri pabeji redu rekubata. Vaya vasina kuronga vanogamuchirwa zvakare — uya pagomo guru uye tichakuronga zvese.

Zvakanaka kuziva
Kucheka mukati kune hunhu. Tiri tichivhurwa maawa makumi maviri nemana saka unogona kusvika chero nguva. Imba ndiyo yako kwamaawa gumi nemaviri kubva paunocheka mukati.

Mba dzerororo dzinofarirwa pamupera wevhiki. Kana uchida usiku hweFriday kana Saturday, zviri nane kutishevedza mberi kwenguva.

Mapato kana zvipato zvinoda mba dzakawanda, tibate uye tichaita plan.',
  'accommodation',
  true,
  now()
),

(
  'damview-gym-membership',
  'Join the Damview Gym — Open 24 Hours in Chitungwiza',
  'Monthly membership from $30. The only 24-hour gym in Chitungwiza with pool access included.',
  'The Damview gym is open 24 hours a day, every day of the week.

It is inside the resort so when you work out here, you also get access to the pool and grounds.

Membership options
Monthly membership starts at $30. Day passes are also available if you are not ready to commit to a full month.

Equipment
We have free weights, machines and cardio equipment. The gym is well maintained and clean.

Why people choose Damview gym
Most gyms in Chitungwiza close at night. Ours does not. If you work shifts or prefer training late, Damview is the right fit.

After your workout, you can cool down in the pool or eat at the bar. Everything is on site.

How to join
Come to the resort on Seke Road in Chikwanha. Speak to the front desk and we will get you started. You can also call or WhatsApp us first.',
  'gym',
  true,
  now()
),

(
  'jimu-redamview-nhengo',
  'Pinda muJimu reDamview — Rivhurwa Maawa 24 muChitungwiza',
  'Nhengo yemwedzi inotanga pa$30. Jimu rimwe chete rinovhurwa maawa makumi maviri nemana muChitungwiza rine dhibho risanganisirwa.',
  'Jimu reDamview rinovhurwa maawa makumi maviri nemana, zuva rese revhiki.

Riri mukati meresort saka kana uchishanda pano, unowanazve wanano wedhibho uye nzvimbo yese.

Sarudzo dzenhengo
Nhengo yemwedzi inotanga pa$30. Mapasi ezuva rimwe nerimwe anowanikwa zvakare kana usati wagadzirira kutanga mwedzi wose.

Zvishandiso
Tine mabhoko emahara, michina uye michina yekufamba. Jimu rinochengeterwa uye rakachena.

Nei vanhu vanosarudza jimu reDamview
Majimungu mazhinji muChitungwiza anovharwa usiku. Redu haridi. Kana uchishanda zvikamu kana uchida kudzidzira usiku, Damview ndiyo inokufanira.

Mushure mekushanda kwako, unogona kutonhoresa mudhibho kana kudya pabhawa. Zvese zviri pamunzvimbo imwe cheteyo.

Maitiro ekupinda
Uya pane resort paSeke Road muChikwanha. Taura nemukuru wegomo uye tichakutangisa. Unogona zvakare kutishevedza kana kutitumira WhatsApp mberi kwenguva.',
  'gym',
  true,
  now()
);
