import type { BlogPost } from "@/types/blog";

/**
 * Blog posts kept in the code. They always show on /blog, alongside any
 * posts added through the admin dashboard (the blog_posts table).
 *
 * To add a post: copy one entry, give it a new slug, and put it at the top.
 * Each blank line in `content` starts a new paragraph on the page.
 */
export const SITE_POSTS: BlogPost[] = [
  {
    id: "site-2027-01-02-birthday-ideas",
    slug: "birthday-party-ideas-damview-resort",
    title: "Birthday Party Ideas at Damview Resort Near Harare",
    excerpt:
      "Birthday ideas for kids, teens and adults at Damview Resort in Chitungwiza: trampolines, quad bikes, boat cruises, a braai and a DJ, with activities from $3 each.",
    content: [
      "Looking for a birthday venue near Harare that gives your guests more to do than sit and eat? Damview Resort in Chikwanha, Chitungwiza, about 30 minutes from Harare along Seke Road, has a pool, a dam, activities for every age and a bar and braai to keep the party going. Here are some ideas for planning a birthday here.",
      "For a kids' birthday. Children rarely sit still, so plan the party around things to do. The trampolines are a favourite, and pedal boats let a family paddle out onto the water together. A guided horse ride can be the highlight of the day for a first-timer. Most of our activities cost $3 per person, which makes it easy to budget for a group.",
      "For a teenager's birthday. Older children and teenagers love a bit of adventure. Quad biking on the off-road trails around the grounds and a ride on the zip line are both $3 per person. Round off the afternoon with a game on the soccer field or at the pool tables.",
      "For an adult's birthday. Keep it relaxed with a boat cruise on the dam at $5 per person, followed by food and drinks by the water. Our bars are fully stocked, and the butchery and braai mean you can plan a proper meal for your guests. As the evening goes on, the resident DJ and dance floor turn the day into a party.",
      "For a family celebration. Birthdays for parents and grandparents often bring everyone together. Ask us about using one of the gazebos, with shade and seating for the older guests, let the children swim and play, and take the group photos by the water in the late afternoon light.",
      "Keep the costs simple. Entrance is $2 on weekdays and $3 on weekends and public holidays, and it covers the pool, the gym and the grounds. Activities are paid per person, so guests can choose what they want to do. If the party runs late, rooms start from $25 for a 12-hour stay, so nobody has to drive home tired.",
      "Plan ahead for a big group. Weekends and public holidays are our busiest days. If you are bringing a large group, use the form on our Events page to tell us the date and roughly how many guests, and we will send you a quotation on WhatsApp. You can also call us on 077 444 6001.",
      "Find us in Chikwanha, along Seke Road, next to Zuva Service Station, Chitungwiza. We are open 24 hours, every day.",
    ].join("\n\n"),
    coverImage: "/images/resort/pool-damside.jpg",
    category: "events",
    published: true,
    publishedAt: "2027-01-02T05:00:00.000Z",
    createdAt: "2027-01-02T05:00:00.000Z",
  },
  {
    id: "site-2027-01-01-wedding-venue",
    slug: "dam-side-wedding-venue-near-harare",
    title: "Planning a Wedding at a Dam-Side Venue Near Harare",
    excerpt:
      "Thinking of a dam-side wedding near Harare? Here is how to plan the ceremony, photos, food and guest rooms at Damview Resort in Chitungwiza, and how to get a quote.",
    content: [
      "Planning a wedding near Harare and want something more memorable than a hall? A dam-side venue gives you open water, wide skies and sunset light for your photos. Damview Resort sits on the dam in Chikwanha, along Seke Road in Chitungwiza, about 30 minutes from Harare, and we host weddings and receptions right by the water.",
      "Here is what to think about when you plan a wedding at a venue like ours, and what Damview offers at each step.",
      "Start with your guest count and date. Before anything else, decide roughly how many guests you are inviting and which dates work for you. These two answers shape everything else, from seating to food to how early you should book. Weekends and public holidays fill up first, so the earlier you ask about a date, the better.",
      "Plan the ceremony and the reception spaces. Our grounds have outdoor gazebos with seating, which work well for a ceremony, speeches or a shaded area for older guests. After the ceremony, the reception can move to the dance floor, with a resident DJ to keep it going into the night.",
      "Time your photos with the light. The best wedding photos at a dam-side venue are taken in the last hour before sunset, when the light is soft and warm over the water. Ask your photographer to plan the couple's portraits for that window, and use the scenic spots around the resort for family and bridal party photos.",
      "Think about food and drinks early. We have a fully stocked bar, and our butchery and braai mean you can plan a reception meal your guests will talk about. Tell us what you have in mind when you ask for a quote, and we will work out the details with you.",
      "Look after guests who travel. Many guests will drive in from Harare or further away. Damview has ample parking, and our on-site rooms mean the couple, family members or the bridal party can stay the night instead of driving home late. Rooms start from $25 for a 12-hour stay.",
      "Give guests something to do between moments. There are often long gaps at weddings while photos are taken or the hall is set up. At Damview, guests can enjoy the pool, the views and the bar while they wait, so the day never drags.",
      "How to get a quote. Go to our Events page and fill in the short form with your name, the type of event, your preferred date, roughly how many guests, and anything else we should know. It sends your request to us on WhatsApp, and we reply with a quotation for your day. You can also call us on 077 444 6001.",
      "Come and see the venue before you decide. We are open 24 hours, every day, at Chikwanha, along Seke Road, next to Zuva Service Station, Chitungwiza.",
    ].join("\n\n"),
    coverImage: "/images/resort/damview-sunset.jpg",
    category: "events",
    published: true,
    publishedAt: "2027-01-01T05:00:00.000Z",
    createdAt: "2027-01-01T05:00:00.000Z",
  },
  {
    id: "site-2026-12-31-lodges",
    slug: "lodges-in-chitungwiza-damview-rooms",
    title: "Lodges in Chitungwiza: Rooms at Damview Resort from $25",
    excerpt:
      "Need a lodge in Chitungwiza? Damview has four room blocks from $25 for 12 hours, or $5 an hour. Here is how to pick a room and book it.",
    content: [
      "Whether you need a bed for the night after a wedding, a quiet place to rest on a long trip, or a few hours to freshen up after a day at the pool, Damview Resort in Chikwanha, Chitungwiza has a room for you. We are about 30 minutes from Harare along Seke Road, and we are open 24 hours, every day, so you can check in when it suits you.",
      "Our rooms are in four blocks. Here is what each one costs for a 12-hour stay.",
      "Garden Rooms (A Block): $25 for 12 hours.",
      "Riverside Rooms (R Block): $25 for 12 hours.",
      "Poolside Rooms (B Block): $30 for 12 hours.",
      "Premier Rooms (F Block): $35 for 12 hours.",
      "Only need a few hours? Every block can also be booked by the hour at $5 an hour, with a minimum of 2 hours. Guests who come for an event often use this to change and rest, and so do travellers passing through on Seke Road who want a break before the drive.",
      "How to choose. If price matters most, the Garden and Riverside rooms give you our lowest rate. If you are here for a swim, a Poolside room keeps you next to the pool. For a special night, book one of our Premier rooms.",
      "While you stay, the rest of the resort is right there: the pool, the Dam Food Bar with its braai and bars, the 24-hour Damview Fitness Club, and boat cruises and pedal boats on the dam.",
      "How to book. Use the booking form on our Accommodation page. Enter your name, room type, check-in date and number of guests, and it opens a WhatsApp chat with your enquiry ready to send. Our team then confirms which rooms are free. You can also call us on 077 444 6001. Weekends and public holidays fill up first, so book a few days ahead if you can.",
      "Find us in Chikwanha, along Seke Road, next to Zuva Service Station, Chitungwiza.",
    ].join("\n\n"),
    coverImage: "/images/accommodation/real/room-1.jpg",
    category: "accommodation",
    published: true,
    publishedAt: "2026-12-31T05:00:00.000Z",
    createdAt: "2026-12-31T05:00:00.000Z",
  },
  {
    id: "site-2026-12-30-things-to-do",
    slug: "things-to-do-at-damview-resort",
    title: "Things to Do at Damview Resort: A Full Day Out Near Harare",
    excerpt:
      "Pool, boat cruises, quad bikes, a braai and rooms to stay over. Here is how to spend a full day at Damview Resort in Chitungwiza, 30 minutes from Harare.",
    content: [
      "Looking for somewhere to go this weekend that is not another shopping centre? Damview Resort sits on the water in Chikwanha, along Seke Road in Chitungwiza, about 30 minutes from Harare. You can arrive in the morning and stay well into the night, because we are open 24 hours, every day.",
      "Here is how a full day at Damview can look.",
      "Start at the pool. Entrance is $2 on weekdays and $3 on weekends and public holidays, and it covers the pool, the gym and the grounds. There are no separate tickets for each part, so you pay once and enjoy the whole place.",
      "Get out on the dam. Boat cruises and pedal boats are the reason many of our guests keep coming back. The water is calm, the views are wide, and late afternoon is the best time for photos.",
      "Try something faster. For the adventurous ones in your group there are quad bikes and other outdoor activities. If you would rather keep your feet on the ground, there is a football pitch and pool tables.",
      "Eat at the Dam Food Bar. Lunch can be as simple as quarter chicken and chips or sadza and chicken, or something bigger like our Rib Burger. When the sun goes down the braai gets going and the bars stay busy.",
      "Keep your training going. If you never miss a workout, Damview Fitness Club is open 24 hours, so a day out does not have to break your routine.",
      "Stay the night. If the day runs long, there is no need to drive home tired. Our rooms start from $25 for a 12-hour stay, or $5 an hour, across four blocks: Garden, Poolside, Premier and Riverside rooms.",
      "A few tips before you come. Weekends and public holidays are our busiest days, so arrive early if you want a spot close to the pool. Bring sunscreen and a change of clothes for the water. If you are coming as a big group for a birthday or a family day, call us ahead so we can plan it with you.",
      "Find us in Chikwanha, along Seke Road, next to Zuva Service Station, Chitungwiza. Call 077 444 6001 with any question before your visit.",
    ].join("\n\n"),
    coverImage: "/images/resort/damview-dam-panorama.jpg",
    category: "activities",
    published: true,
    publishedAt: "2026-12-30T18:00:00.000Z",
    createdAt: "2026-12-30T18:00:00.000Z",
  },
  {
    id: "sample-1",
    slug: "welcome-to-damview",
    title: "Welcome to Damview Resort",
    excerpt:
      "Damview Resort is Chitungwiza's dam-side escape, a place to swim, eat, relax and celebrate on the water in Chikwanha.",
    content:
      "Welcome to Damview Resort, Chitungwiza's favourite dam-side destination.\n\nSet along Seke Road in Chikwanha, Damview is built around the water. We have a full swimming pool, a bar and restaurant, 24/7 gym, lodges from $25 and a waterfront with boat cruises and pedal boats.\n\nEntrance starts from $2 on weekdays. That covers the pool, the gym and the grounds. No extra tickets.\n\nWe're open 24 hours, every day. Come find us next to Zuva Service Station on Seke Road.",
    coverImage:
      "https://images.pexels.com/photos/36567120/pexels-photo-36567120.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "news",
    published: true,
    publishedAt: "2026-12-07T00:00:00.000Z",
    createdAt: "2026-12-07T00:00:00.000Z",
  },
];
