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
    id: "site-2026-12-31-things-to-do",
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
    publishedAt: "2026-12-31T06:00:00.000Z",
    createdAt: "2026-12-31T06:00:00.000Z",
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
