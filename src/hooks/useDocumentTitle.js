import { useEffect } from "react";
import { useMatches } from "react-router-dom";

const DEFAULT_TITLE = "Nextalya";

const useDocumentTitle = () => {
  const matches = useMatches();

  useEffect(() => {
    const lastMatchWithTitle = [...matches].reverse().find(match => match.handle?.title);

    document.title = lastMatchWithTitle
      ? `Nextalya | ${lastMatchWithTitle.handle.title}`
      : DEFAULT_TITLE;
  }, [matches]);
};

export default useDocumentTitle;
