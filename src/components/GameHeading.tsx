import { Heading } from "@chakra-ui/react";
import useGenre from "../hooks/useGenre";
import usePlatform from "../hooks/usePlatform";
import useGameQueryStore from "../store/queryStore";

const GameHeading = () => {
  const genre = useGenre(useGameQueryStore(s => s.genreId));
  const platform = usePlatform(useGameQueryStore(s => s.platformId));
  const heading = `${platform?.name || ""} ${
    genre?.name || ""
  } Games`;

  return (
    <Heading as="h1" marginY={5} fontSize="5xl">
      {heading}
    </Heading>
  );
};

export default GameHeading;
