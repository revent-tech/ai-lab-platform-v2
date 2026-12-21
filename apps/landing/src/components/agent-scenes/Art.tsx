export function Art({ id }: { id: number }) {
  return <img className="size-[8cqw] object-contain" src={`/media/${id}-160.webp`} alt="" />;
}
