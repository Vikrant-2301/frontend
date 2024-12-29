import { cn } from "@/lib/utils";
import Marquee from "@/components/ui/marquee";

const reviews = [
  {
    name: "Apurv Manoj",
    username: "@ap_ur_va96",
    body: "It was really good experience, and would love to do such competitions more further.",
    img: "https://avatar.vercel.sh/apurv",
  },
  {
    name: "Nikita Bagoria",
    username: "@bagorianikita",
    body: "The webinar and project was a great learning experience.",
    img: "https://avatar.vercel.sh/nikita",
  },
  {
    name: "Abishek K",
    username: "@_abi_shek_2004",
    body: "It was very nice and the helpers are very friendly whenever I have doubt they cleared.",
    img: "https://avatar.vercel.sh/abishek",
  },
  {
    name: "Harshika Jangir",
    username: "@harshika.jangir",
    body: "It was an amazing experience to work for archiveda competition. We got to learn so much about fire safety and energy efficiency.",
    img: "https://avatar.vercel.sh/harshika",
  },
  {
    name: "Manasi Malpani",
    username: "@manasi.malpani",
    body: "It was fun devoting ourselves to design the project understanding lot of aspects such as teamwork",
    img: "https://avatar.vercel.sh/manasi",
  },
  {
    name: "Dhruv Gupta",
    username: "@the.dhruv.gupta",
    body: "It was highly engaging, providing a platform to showcase ideas, learn from peers, and refine my architectural abilities.",
    img: "https://avatar.vercel.sh/dhruv",
  },
];

const firstRow = reviews.slice(0, Math.ceil(reviews.length / 2));
const secondRow = reviews.slice(Math.ceil(reviews.length / 2));

const ReviewCard = ({ img, name, username, body }) => {
  return (
    <figure
      className={cn(
        "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div>
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

export function Testimonials() {
  return (
    <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background shadow-md">
      <h2 className="text-center max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
        Our Testimonials
      </h2>
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      {/* Gradient overlays for visual effect */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>
    </div>
  );
}
