import React, { useEffect, useState } from "react";
import sih1 from "../../public/sih1.jpeg";
import sih2 from "../../public/sih2.jpeg";
import sih3 from "../../public/sih3.jpeg";
import sih4 from "../../public/sih4.jpeg";
import sih5 from "../../public/sih5.jpeg";
import idea1 from "../../public/idea1.jpeg";
import idea2 from "../../public/idea2.jpeg";
import idea3 from "../../public/idea3.jpeg";

/* ========= SLIDESHOW COMPONENT (3 sec delay) ========= */
const Slideshow = ({ images, interval = 3000 }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src={images[index]}
        className="h-full w-full object-cover transition-opacity duration-700"
        alt=""
      />
    </div>
  );
};
/* ==================================================== */

const Achievement = () => {
  const sihImages = [sih1, sih2, sih3, sih4, sih5];
  const ideaImages = [idea1, idea2, idea3];

  return (
    <section
      name="Achievements"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#020617] to-black px-6 py-20"
    >
      <div className="max-w-6xl w-full text-center">
        <h2 className="text-4xl font-bold text-white mb-16">
          🏆 Achievements
        </h2>

        <div className="flex gap-16 flex-wrap justify-center">

          {/* ================= CARD 1 ================= */}
          <div className="group [perspective:1400px]">
            <div className="relative h-[460px] w-[380px] rounded-3xl p-[2px]
              bg-gradient-to-r from-green-400 via-emerald-500 to-green-600
              shadow-[0_35px_90px_rgba(34,197,94,0.35)]
              transition-transform duration-700
              [transform-style:preserve-3d]
              group-hover:[transform:rotateY(180deg)]">

              {/* Front */}
              <div className="absolute inset-[2px] rounded-3xl bg-slate-900 text-white overflow-hidden [backface-visibility:hidden]">
                <div className="h-[75%] w-full">
                  <Slideshow images={sihImages} interval={3000} />
                </div>
                <h3 className="mt-4 text-xl font-semibold">
                  SIH 2025 Winner
                </h3>
              </div>

              {/* Back */}
              <div className="absolute inset-[2px] rounded-3xl
                bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700
                text-white flex items-center justify-center text-center p-8
                [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <div>
                  <h4 className="text-xl font-bold mb-4">
                    🏆 Smart India Hackathon 2025
                  </h4>
                  <p className="text-sm leading-relaxed">
                    Winner of Smart India Hackathon 2025 for building an
                    innovative and scalable real-world solution. Played a key
                    role in ideation, development, and presentation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= CARD 2 ================= */}
          <div className="group [perspective:1400px]">
            <div className="relative h-[460px] w-[380px] rounded-3xl p-[2px]
              bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500
              shadow-[0_35px_90px_rgba(168,85,247,0.35)]
              transition-transform duration-700
              [transform-style:preserve-3d]
              group-hover:[transform:rotateY(180deg)]">

              {/* Front */}
              <div className="absolute inset-[2px] rounded-3xl bg-slate-900 text-white overflow-hidden [backface-visibility:hidden]">
                <div className="h-[75%] w-full object-contain">
                  <Slideshow images={ideaImages} interval={3000} />
                </div>
                <h3 className="mt-4 text-xl font-semibold">
                  Idea Pitching Winner 2024
                </h3>
              </div>

              {/* Back */}
              <div className="absolute inset-[2px] rounded-3xl
                bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-700
                text-white flex items-center justify-center text-center p-8
                [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <div>
                  <h4 className="text-xl font-bold mb-4">
                    🏅 Idea Pitching Competition 2024
                  </h4>
                  <p className="text-sm leading-relaxed">
                    Winner of the Idea Pitching Competition 2024 for presenting
                    a creative and impactful technology-driven idea. Recognized
                    for innovation and problem-solving skills.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievement;
