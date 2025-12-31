const StepItem = ({ number, text, showDivider = true }: { number: number; text: string; showDivider?: boolean }) => (
  <>
    <div className="flex items-center gap-4 md:gap-7">
      <div
        className="flex justify-center items-center min-w-8 h-8 p-2.5 rounded-[26px] border border-[#2a2e55]"
        style={{
          background:
            "linear-gradient(-48.11deg, rgba(222,239,255,0.36) 4.42%, rgba(42,46,85,0.33) 58.61%, rgba(78,85,119,0.34) 94.88%)",
        }}
      >
        <p className="text-2xl font-medium text-center text-[#2a2e55]">
          {number}
        </p>
      </div>
      <p className="text-lg md:text-xl text-black">
        {text}
      </p>
    </div>
    {showDivider && (
      <div className="flex justify-center my-2">
        <div className="w-px h-10 border-l border-dashed border-black ml-6" />
      </div>
    )}
  </>
);

export const HowItWork = () => {
  return (
    <section className="w-full py-8 md:py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Side - Title and Image */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-black">
                How it works
              </h2>
              <p className="text-lg md:text-xl text-black">
                Borem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
            <div className="w-full">
              <img
                src="rectangle-40.jpeg"
                alt="How it works illustration"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Right Side - Steps with Decorative Background */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative max-w-md w-full">
              {/* Decorative Background SVG */}
              <div className="hidden md:block overflow-hidden rounded-3xl">
                <svg
                  className="w-full h-auto"
                  viewBox="0 0 559 444"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <foreignObject x={-180} y={-180} width={919} height={804}>
                    <div
                      style={{
                        backdropFilter: "blur(90px)",
                        clipPath: "url(#bgblur_0_99_6532_clip_path)",
                        height: "100%",
                        width: "100%",
                      }}
                    />
                  </foreignObject>
                  <path
                    d="M25.5996 0.5H533.4C537.889 0.5 541.225 0.500865 543.868 0.716797C546.505 0.932261 548.408 1.35942 550.037 2.18945C552.953 3.67546 555.325 6.04655 556.811 8.96289C557.641 10.5919 558.068 12.4948 558.283 15.1318C558.499 17.7747 558.5 21.1111 558.5 25.5996V418.4C558.5 422.889 558.499 426.225 558.283 428.868C558.068 431.505 557.641 433.408 556.811 435.037C555.325 437.953 552.953 440.325 550.037 441.811C548.408 442.641 546.505 443.068 543.868 443.283C541.225 443.499 537.889 443.5 533.4 443.5H25.5996C21.1111 443.5 17.7747 443.499 15.1318 443.283C12.4948 443.068 10.5919 442.641 8.96289 441.811C6.04656 440.325 3.67546 437.953 2.18945 435.037C1.35942 433.408 0.932262 431.505 0.716797 428.868C0.500866 426.225 0.5 422.889 0.5 418.4V25.5996L0.503906 22.4424C0.514138 19.4865 0.554844 17.1141 0.716797 15.1318C0.932261 12.4948 1.35942 10.5919 2.18945 8.96289C3.67546 6.04656 6.04656 3.67546 8.96289 2.18945C10.5919 1.35942 12.4948 0.932261 15.1318 0.716797C17.7747 0.500866 21.1111 0.5 25.5996 0.5Z"
                    fill="url(#paint0_linear_99_6532)"
                    fillOpacity="0.2"
                    stroke="url(#paint1_linear_99_6532)"
                  />
                  <defs>
                    <clipPath
                      id="bgblur_0_99_6532_clip_path"
                      transform="translate(180 180)"
                    >
                      <path d="M25.5996 0.5H533.4C537.889 0.5 541.225 0.500865 543.868 0.716797C546.505 0.932261 548.408 1.35942 550.037 2.18945C552.953 3.67546 555.325 6.04655 556.811 8.96289C557.641 10.5919 558.068 12.4948 558.283 15.1318C558.499 17.7747 558.5 21.1111 558.5 25.5996V418.4C558.5 422.889 558.499 426.225 558.283 428.868C558.068 431.505 557.641 433.408 556.811 435.037C555.325 437.953 552.953 440.325 550.037 441.811C548.408 442.641 546.505 443.068 543.868 443.283C541.225 443.499 537.889 443.5 533.4 443.5H25.5996C21.1111 443.5 17.7747 443.499 15.1318 443.283C12.4948 443.068 10.5919 442.641 8.96289 441.811C6.04656 440.325 3.67546 437.953 2.18945 435.037C1.35942 433.408 0.932262 431.505 0.716797 428.868C0.500866 426.225 0.5 422.889 0.5 418.4V25.5996L0.503906 22.4424C0.514138 19.4865 0.554844 17.1141 0.716797 15.1318C0.932261 12.4948 1.35942 10.5919 2.18945 8.96289C3.67546 6.04656 6.04656 3.67546 8.96289 2.18945C10.5919 1.35942 12.4948 0.932261 15.1318 0.716797C17.7747 0.500866 21.1111 0.5 25.5996 0.5Z" />
                    </clipPath>
                    <linearGradient
                      id="paint0_linear_99_6532"
                      x1={559}
                      y1="402.449"
                      x2="-32.1546"
                      y2="238.201"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0.35" stopColor="#DEEFFF" stopOpacity="0.6" />
                      <stop offset={1} stopColor="#2A2E55" stopOpacity="0.55" />
                    </linearGradient>
                    <linearGradient
                      id="paint1_linear_99_6532"
                      x1="73.3966"
                      y1="33.2406"
                      x2="605.617"
                      y2="192.632"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#8F8484" />
                      <stop offset={1} stopColor="#535353" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Steps Content */}
              <div className="md:absolute md:inset-0 flex items-center justify-center p-10 pt-20 pb-20">
                <div className="flex flex-col w-full">
                  <StepItem number={1} text="Sign Up" />
                  <StepItem number={2} text="Complete Verification" />
                  <StepItem number={3} text="Start Delivering" />
                  <StepItem number={4} text="Earn and Withdraw" showDivider={false} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
