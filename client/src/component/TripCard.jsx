import { ExternalLink } from "./ExternalLink";
import { truncateText } from "../utils/truncateText";
import { TagList } from "./TagList";
import { CopyLinkButton } from "./CopyLinkButton";

const DESCRIPTION_MAX_LENGTH = 100;

export function TripCard({ trip, onTagClick }) {
  const [mainPhoto, ...otherPhotos] = trip.photos;
  const previewPhotos = otherPhotos.slice(0, 3);

  return (
    <article className="flex flex-col gap-6 md:flex-row">
      <img
        src={mainPhoto}
        alt={trip.title}
        className="h-64 w-full rounded-3xl object-cover md:w-72 md:shrink-0"
      />

      <div className="flex flex-col gap-3">
        <ExternalLink
          href={trip.url}
          className="text-2xl font-bold text-gray-900 hover:text-sky-600"
        >
          {trip.title}
        </ExternalLink>

        <p className="text-gray-500">
          {truncateText(trip.description, DESCRIPTION_MAX_LENGTH)}{" "}
          <ExternalLink href={trip.url} className="text-sky-600 underline">
            อ่านต่อ
          </ExternalLink>
        </p>

        <TagList tags={trip.tags} onTagClick={onTagClick} />

        <div className="flex items-end justify-between gap-4">
          <div className="flex gap-4">
            {previewPhotos.map((photo) => (
              <img
                key={photo}
                src={photo}
                alt={`ภาพประกอบ ${trip.title}`}
                className="h-24 w-24 rounded-2xl object-cover"
              />
            ))}
          </div>

          <CopyLinkButton url={trip.url} />
        </div>
      </div>
    </article>
  );
}
