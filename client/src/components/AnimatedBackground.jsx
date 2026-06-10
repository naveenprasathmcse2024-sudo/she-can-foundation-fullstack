export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Purple Blob */}
      <div className="absolute top-[15%] left-[5%] w-72 h-72 md:w-[450px] md:h-[450px] rounded-full bg-brand-purple/15 dark:bg-brand-purple/10 blur-[80px] md:blur-[130px] animate-blob" />
      
      {/* Pink Blob */}
      <div className="absolute top-[45%] right-[5%] w-80 h-80 md:w-[500px] md:h-[500px] rounded-full bg-brand-pink/15 dark:bg-brand-pink/10 blur-[90px] md:blur-[140px] animate-blob-reverse" />
      
      {/* Blue Blob */}
      <div className="absolute bottom-[10%] left-[20%] w-72 h-72 md:w-[400px] md:h-[400px] rounded-full bg-brand-blue/15 dark:bg-brand-blue/10 blur-[80px] md:blur-[120px] animate-blob" />
    </div>
  );
}
