export default function Home() {
  const cards = [
    {
      title: "Signals",
      desc: "Daily forex and synthetic opportunities",
    },
    {
      title: "Automation",
      desc: "Trading bots and smart execution",
    },
    {
      title: "Analytics",
      desc: "Performance tracking and insights",
    },
  ];

  return (
    <main
      className="min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3')",
      }}
    >
      <div className="min-h-screen bg-black/70">

        {/* NAVBAR */}
        <nav className="flex items-center justify-between px-10 py-8">

          <h1 className="text-5xl font-bold text-cyan-400">
            Silent Pips
          </h1>

          <div className="flex gap-4">

            {[
              "Home",
              "Signals",
              "Products",
              "Pricing",
            ].map((item) => (
              <button
                key={item}
                className="
                px-6
                py-3
                rounded-full
                border
                border-cyan-500/20
                bg-white/5
                hover:bg-cyan-500/20
                transition
                "
              >
                {item}
              </button>
            ))}

          </div>

          <div className="flex gap-3">

            <button
              className="
              px-6
              py-3
              rounded-full
              border
              border-cyan-500
              "
            >
              Sign In
            </button>

            <button
              className="
              px-6
              py-3
              rounded-full
              bg-cyan-500
              text-black
              font-bold
              "
            >
              Sign Up
            </button>

          </div>

        </nav>

        {/* HERO */}

        <section className="text-center pt-24">

          <h1 className="text-8xl font-black leading-none">

            <span
              className="
              bg-gradient-to-r
              from-cyan-400
              to-blue-500
              bg-clip-text
              text-transparent
              "
            >
              Automating
            </span>

            <br />

            Trading Success

          </h1>

          <p
            className="
            mt-8
            text-2xl
            text-gray-300
            "
          >
            Smart Signals • MT5 • Synthetic Indices
          </p>

          <div className="mt-10 flex justify-center gap-5">

            <button
              className="
              bg-cyan-500
              text-black
              px-10
              py-5
              rounded-full
              text-xl
              font-bold
              hover:scale-105
              transition
              "
            >
              Start Trading
            </button>

            <button
              className="
              border
              border-cyan-500
              px-10
              py-5
              rounded-full
              text-xl
              hover:bg-cyan-500/20
              transition
              "
            >
              Explore
            </button>

          </div>

        </section>

        {/* CARDS */}

        <section
          className="
          grid
          md:grid-cols-3
          gap-8
          px-16
          mt-24
          pb-24
          "
        >

          {cards.map((card) => (

            <div
              key={card.title}
              className="
              rounded-3xl
              bg-white/5
              border
              border-cyan-500/10
              p-10
              backdrop-blur-lg
              hover:scale-105
              transition
              "
            >

              <h2
                className="
                text-cyan-400
                text-4xl
                mb-4
                "
              >
                {card.title}
              </h2>

              <p
                className="
                text-gray-300
                text-lg
                "
              >
                {card.desc}
              </p>

            </div>

          ))}

        </section>

      </div>
    </main>
  );
}