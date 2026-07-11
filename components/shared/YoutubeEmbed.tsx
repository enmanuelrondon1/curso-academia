//components/shared/YoutubeEmbed.tsx

type Props = {
  youtubeId: string
  title: string
}

export function YoutubeEmbed({ youtubeId, title }: Props) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}?modestbranding=1&rel=0`}
        title={title}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}