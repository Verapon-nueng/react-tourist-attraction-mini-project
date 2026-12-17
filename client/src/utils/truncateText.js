export function truncateText(text, maxLength) {
    const singleLineText = text.replace(/\s+/g, " ").trim();
  
    if (singleLineText.length <= maxLength) {
      return singleLineText;
    }
  
    return `${singleLineText.slice(0, maxLength)}...`;
  }