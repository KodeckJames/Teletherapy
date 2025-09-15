import { cn } from '@/lib/utils'
import { Marquee } from './ui/marquee'
import Image from 'next/image'

const reviews = [
  {
    name: 'JJ',
    username: '@jj',
    body: 'I travel a lot and can’t always see a therapist. Teletherapy became my portable sanctuary wherever I go.',
    img: '/images/teletherapyLogo.png',
  },
  {
    name: 'Derek',
    username: '@derek',
    body: 'This platform doesn’t just talk, it listens. I walked away feeling supported, not judged like someone truly had my back.',
    img: '/images/teletherapyLogo.png',
  },
  {
    name: 'Phelix',
    username: '@phelix',
    body: 'The immersive VR exercises helped me confront anxiety in a way simple chatbots never could. It feels human, but with the power of AI.',
    img: '/images/teletherapyLogo.png',
  },
  {
    name: 'Jane',
    username: '@jane',
    body: 'Teletherapy felt like stepping into a calm, safe world. I could finally open up without fear. It’s like therapy and meditation rolled into one.',
    img: '/images/teletherapyLogo.png',
  },
  {
    name: 'Jenny',
    username: '@jenny',
    body: 'The AI coach actually remembered my struggles and guided me through VR exercises that made me feel lighter every session.',
    img: '/images/teletherapyLogo.png',
  },
  {
    name: 'James',
    username: '@james',
    body: 'I was skeptical, but talking to Teletherapy felt natural. The VR space gave me the focus I could never get in regular online calls',
    img: '/images/teletherapyLogo.png',
  },
]

const firstRow = reviews.slice(0, reviews.length / 2)
const secondRow = reviews.slice(reviews.length / 2)

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string
  name: string
  username: string
  body: string
}) => {
  return (
    <figure
      className={cn(
        'relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4',
        // light styles
        'border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]',
        // dark styles
        'dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]'
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <Image
          className="rounded-full"
          width="32"
          height="32"
          alt=""
          src={img}
        />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}

export function TestimonialsComponent() {
  return (
    <section id="testimonials">
      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden pt-28">
        <h1 className=" text-4xl font-bold mb-4">What our Clients say</h1>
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
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
      </div>
    </section>
  )
}
