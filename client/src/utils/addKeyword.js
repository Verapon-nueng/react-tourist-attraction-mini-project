export function addKeyword(currentKeywords, newKeyword) {
    const keywordList = currentKeywords
      .split(" ")
      .filter((word) => word !== "");
  
    if (keywordList.includes(newKeyword)) {
      return currentKeywords;
    }
  
    return [...keywordList, newKeyword].join(" ");
  }