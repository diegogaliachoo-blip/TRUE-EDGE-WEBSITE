const SectionBreak = () => {
  return (
    <div className="relative w-full py-16 md:py-24">
      {/* Gradient background transition */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, hsl(215, 45%, 11%) 0%, hsl(215, 38%, 14%) 50%, hsl(215, 45%, 11%) 100%)',
        }}
      />
      {/* Subtle center line */}
      <div className="relative flex items-center justify-center">
        <div className="w-full max-w-md mx-auto flex items-center gap-4 px-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default SectionBreak;
