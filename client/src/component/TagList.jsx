function getTagSeparator(index, totalTags) {
  if (index === 0) {
    return "";
  }
  if (index === totalTags - 1) {
    return " และ ";
  }
  return " ";
}

export function TagList({ tags, onTagClick }) {
  return (
    <p className="text-sm text-gray-500">
      หมวด :{" "}
      {tags.map((tag, index) => (
        <span key={tag}>
          {getTagSeparator(index, tags.length)}
          <button
            type="button"
            onClick={() => onTagClick(tag)}
            className="underline hover:text-sky-600"
          >
            {tag}
          </button>
        </span>
      ))}
    </p>
  );
}
