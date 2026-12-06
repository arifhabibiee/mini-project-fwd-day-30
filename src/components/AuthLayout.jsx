import { useEffect } from "react";

function AuthLayout({ children, register = false }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto grid w-full max-w-330 grid-cols-2 items-center gap-11 px-10 py-12 max-[960px]:gap-6 max-[960px]:px-6 max-[680px]:grid-cols-1 max-[680px]:px-4 max-[680px]:py-6"
    >
      <div
        className={`relative isolate flex flex-col justify-end overflow-hidden bg-ink p-7.5 text-white max-[680px]:min-h-60 max-[680px]:p-5.5 ${
          register ? "min-h-127.5" : "min-h-105"
        }`}
      >
        <img
          src="/images/nexxa-hero.webp"
          alt="Everyday lifestyle essentials"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
        />

        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/20 to-transparent" />

        <h2 className="max-w-[80%] text-4xl leading-tight font-bold max-[680px]:text-[28px]">
          Everyday gear. Beyond the ordinary.
        </h2>
      </div>

      <div className="mx-auto w-full max-w-105">{children}</div>
    </main>
  );
}

export default AuthLayout;
