"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

const testimonials = [
  {
    name: "Olivia Brown",
    role: "Brand Manager at Aura Studios",
    text: "Samprada designed our entire website from scratch and brought our brand’s identity to life. Her creativity, precision, and eye for modern design elevated our online presence instantly.",
    image: "/rev1.jpg",
  },
  {
    name: "Michael Torres",
    role: "Founder at Nova Creative Co.",
    text: "Working with Samprada was one of the best design experiences we’ve had. She understood our vision immediately and turned it into a stunning, user-friendly website that our clients love.",
    image: "/rev2.jpg",
  },
  {
    name: "Sophia Li",
    role: "Marketing Director at NextPhase",
    text: "Samprada’s work exceeded all expectations. Every detail — from color harmony to interaction design — reflected her deep understanding of user psychology and visual storytelling.",
    image: "/rev3.jpg",
  },
  {
    name: "Ethan Walker",
    role: "Product Manager at CloudSync",
    text: "Her professionalism and creativity stood out. Samprada delivered a sleek UI that not only looks beautiful but also improves the user journey across our platform. Highly recommended!",
    image: "/r4.jpg",
  },
  {
    name: "Grace Kim",
    role: "CEO at PixelBloom",
    text: "We were amazed by Samprada’s design strategy and communication throughout the project. She combined aesthetics with functionality perfectly — a true UI/UX specialist!",
    image: "/r5.jpg",
  },
];

export default function ClientReviews() {
  return (
    <section className="py-16 bg-[#080e1a] text-white">
      <div className="text-center mb-8">
        <span className="text-sm tracking-wider text-blue-400 uppercase">
          Client Testimonials
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-3">
          What My Clients Say
        </h2>
        <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
          Real feedback from brands and professionals I’ve designed for.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={3}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-[#0b1220] rounded-2xl p-6 h-80 flex flex-col justify-between border border-gray-800">
                <div>
                  <div className="flex mb-3 text-yellow-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span key={idx}>★</span>
                    ))}
                  </div>

                  <p
                    className="text-base italic text-gray-200 mb-4 leading-relaxed"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 6,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    "{t.text}"
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={48}
                    height={48}
                    className="rounded-full border border-gray-700 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{t.name}</h4>
                    <p className="text-gray-400 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
