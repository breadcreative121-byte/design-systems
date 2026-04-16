interface SectionHeadingProps {
  id: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <h2
        id={id}
        className="text-[28px] font-black tracking-[-0.03em] text-text-high scroll-mt-20"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-[15px] font-medium text-text-low leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
