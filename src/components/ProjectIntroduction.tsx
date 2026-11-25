/** Render plain introduction paragraphs and local instructional image references. */
export default function ProjectIntroduction({ content }: { content: string }) {
  return <div className="text-[14px] text-neutral-600 leading-7 break-words space-y-5">
    {content.split(/\n\n+/).map((block, index) => {
      const image = block.match(/^!\[([^\]]*)\]\((images\/[^)]+)\)$/);
      if (image) return <figure key={index} className="my-6"><img src={`${import.meta.env.BASE_URL}${image[2]}`} alt={image[1]} className="w-full h-auto rounded-xl border border-neutral-100" loading="lazy" /><figcaption className="text-center text-xs text-neutral-400 mt-2">{image[1]}</figcaption></figure>;
      return <p key={index} className="whitespace-pre-wrap">{block}</p>;
    })}
  </div>;
}
