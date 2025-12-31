const QuoteIcon = ({ className = "" }: { className?: string }) => (
  <svg
    width={95}
    height={76}
    viewBox="0 0 95 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="xMidYMid meet"
  >
    <path
      d="M21.6417 75.4786C17.2172 75.4786 13.3698 74.3228 10.0995 72.0113C6.82917 69.5071 4.32835 66.1361 2.59701 61.8982C0.865669 57.6604 0 52.8446 0 47.451C0 40.9016 1.05804 34.6412 3.17412 28.6697C5.48257 22.5055 8.94525 16.823 13.5622 11.622C17.257 7.45967 21.8144 3.85253 27.2341 0.800569C29.7328 -0.606472 32.8308 -0.0990936 34.9308 1.85358C38.824 5.47355 37.4107 12.05 32.9169 14.8903C31.8144 15.5872 30.7492 16.3277 29.7213 17.1119C25.8739 20.194 22.6998 23.6613 20.1989 27.5139C18.0245 31.1429 16.4474 34.8573 15.4678 38.6572C15.3618 39.0683 15.5619 39.495 15.9415 39.6851C16.2517 39.8403 16.6207 39.8032 16.9127 39.616C17.594 39.179 18.4009 38.805 19.3333 38.4938C20.4875 38.1085 22.2188 37.9159 24.5273 37.9159C26.8358 37.9159 29.2404 38.5901 31.7412 39.9385C34.242 41.2869 36.2619 43.3095 37.8009 46.0063C39.5322 48.5105 40.3979 51.8815 40.3979 56.1193C40.3979 59.5867 39.5322 62.7651 37.8009 65.6545C36.2619 68.5439 34.0497 70.9518 31.1641 72.8781C28.2785 74.6117 25.1044 75.4786 21.6417 75.4786ZM75.8903 75.4786C71.4658 75.4786 67.6184 74.3228 64.3481 72.0113C61.0778 69.5071 58.577 66.1361 56.8456 61.8982C55.1143 57.6604 54.2486 52.8446 54.2486 47.451C54.2486 40.9016 55.3066 34.6412 57.4227 28.6697C59.7312 22.5055 63.1939 16.823 67.8108 11.622C71.5056 7.45967 76.063 3.85253 81.4828 0.800568C83.9814 -0.606472 87.0794 -0.0990931 89.1794 1.85358C93.0726 5.47355 91.6593 12.05 87.1655 14.8903C86.063 15.5872 84.9978 16.3277 83.9699 17.1119C80.1225 20.194 76.9484 23.6613 74.4476 27.5139C72.2731 31.1429 70.6961 34.8573 69.7164 38.6572C69.6104 39.0683 69.8105 39.495 70.1902 39.6851C70.5003 39.8403 70.8693 39.8032 71.1613 39.616C71.8427 39.179 72.6495 38.805 73.5819 38.4938C74.7361 38.1085 76.4675 37.9159 78.7759 37.9159C81.0844 37.9159 83.489 38.5901 85.9898 39.9385C88.4906 41.2869 90.5105 43.3095 92.0495 46.0063C93.7808 48.5105 94.6465 51.8815 94.6465 56.1193C94.6465 59.5867 93.7808 62.7651 92.0495 65.6545C90.5105 68.5439 88.2983 70.9518 85.4127 72.8781C82.5271 74.6117 79.353 75.4786 75.8903 75.4786Z"
      fill="#2A2E55"
    />
  </svg>
);

const TestimonialCard = ({
  rating,
  review,
  author,
}: {
  rating: string;
  review: string;
  author: string;
}) => (
  <div className="flex flex-col gap-6 p-6 md:p-8 rounded-xl bg-white border border-black/30 shadow-lg min-w-[280px] md:min-w-[400px] lg:min-w-[450px]">
    <div className="flex flex-col gap-3">
      <p className="text-base md:text-lg text-center text-black/50">{rating}</p>
      <p className="text-sm md:text-base italic text-center text-black leading-relaxed">
        {review}
      </p>
    </div>
    <p className="text-lg md:text-xl font-medium text-center text-black">{author}</p>
  </div>
);

const NavButton = ({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-linear-to-b from-white to-gray-200 shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow shrink-0"
    aria-label={direction === "left" ? "Previous testimonial" : "Next testimonial"}
  >
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 md:w-6 md:h-6"
    >
      <path
        d={direction === "left" ? "M15 18L9 12L15 6" : "M9 6L15 12L9 18"}
        stroke="#1E1E1E"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const Testimonials = () => {
  const testimonials = [
    {
      rating: "Horem ipsum dolor sit amet, consectetur adipiscing elit.",
      review:
        "Vorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
      author: "Morem ipsum dolor",
    },
    {
      rating: "Horem ipsum dolor sit amet, consectetur adipiscing elit.",
      review:
        "Vorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
      author: "Morem ipsum dolor",
    },
    {
      rating: "Horem ipsum dolor sit amet, consectetur adipiscing elit.",
      review:
        "Vorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
      author: "Morem ipsum dolor",
    },
    {
      rating: "Horem ipsum dolor sit amet, consectetur adipiscing elit.",
      review:
        "Vorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
      author: "Morem ipsum dolor",
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          <QuoteIcon className="hidden md:block absolute left-0 top-0 w-16 lg:w-20 h-auto opacity-60" />
          <QuoteIcon className="hidden md:block absolute right-0 bottom-0 w-16 lg:w-20 h-auto opacity-60 rotate-180" />

          <div className="flex flex-col items-center gap-8 md:gap-12">
            <div className="flex flex-col items-center gap-4 md:gap-6 text-center max-w-2xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-black">
                What Our Customer Says
              </h2>
              <p className="text-lg md:text-xl text-black/70">
                Qorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            <div className="relative w-full">
              <div className="flex items-center gap-4 md:gap-6">
                <NavButton direction="left" />

                <div className="flex-1 overflow-hidden">
                  <div className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {testimonials.map((testimonial, index) => (
                      <div key={index} className="snap-center">
                        <TestimonialCard {...testimonial} />
                      </div>
                    ))}
                  </div>
                </div>

                <NavButton direction="right" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
