import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

function App() {
  const container = useRef(null);

  useGSAP(() => {
    const heading = new SplitText(".heading", { type: "chars", mask: "chars" });
    const paragraph = SplitText.create(".paragraph", { type: "chars" });

    gsap.from(".box", {
      rotate: 200,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".box",
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    });
    gsap.from(heading.chars, {
      x: 100,
      opacity: 0,
      stagger: 0.05,
      duration: 0.2,
      scrollTrigger: {
        trigger: ".heading",
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    });
    gsap.from(paragraph.chars, {
      opacity: 0.2,
      stagger: 0.05,
      duration: 0.2,
      scrollTrigger: {
        trigger: ".section",
        start: "top center",
        end: "bottom bottom-=10%",
        scrub: true,
      },
    });
    gsap.from(".overlay", {
      margin: 0,
      delay: 1,
      borderRadius: 0,
    });
  });

  return (
    <div
      ref={container}
      className="p-10 relative h-screen flex justify-center items-center"
    >
      <div className="absolute m-10 rounded-3xl overlay bg-black inset-0"></div>
      <div className="rounded-3xl section flex flex-col justify-center gap-4 bg-black items-center w-full h-full">
        <div className="box size-10 rounded bg-amber-300"></div>
        <div className="box size-10 rounded bg-amber-300"></div>
        <div className="box size-10 rounded bg-amber-300"></div>
        <h1 className="heading text-5xl leading-normal font-bold text-white">
          Programming Tadulako
        </h1>
        <p className="paragraph text-white font-bold text-2xl mt-20 mx-10">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Atque iusto
          consequatur optio ex officia saepe velit nesciunt pariatur, cum facere
          aspernatur itaque esse sed amet possimus? Repellendus ea cum,
          temporibus quia modi quod fugit recusandae sit nisi? Perspiciatis vel
          nihil hic dolorum laudantium, aliquam, quidem dolorem consequuntur
          magni doloribus eveniet?
        </p>
      </div>
    </div>
  );
}

export default App;
