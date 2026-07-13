export default function About() {
  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center pt-20">
      <div className="max-w-xl text-center">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-brand/70">About</span>
        <h1 className="mt-4 font-display text-5xl font-bold italic text-white">T-Series</h1>
        <p className="mt-6 text-sm leading-relaxed text-gray-400">
          Founded by the visionary Shri Gulshan Kumar in 1983, T-Series has grown from a small cassette 
          shop in Delhi to India&apos;s largest music label and film production company. 
          Under the leadership of Chairman &amp; Managing Director Mr. Bhushan Kumar, 
          T-Series continues to dominate the Indian entertainment industry with over 
          300 million YouTube subscribers and 35,000+ audio titles.
        </p>
      </div>
    </div>
  );
}
