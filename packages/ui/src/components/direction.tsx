import { Direction } from "radix-ui";
import * as React from "react";

/** Reading direction for the Radix components inside, which otherwise assume left to right. */
function DirectionProvider(props: React.ComponentProps<typeof Direction.Provider>) {
  return <Direction.Provider {...props} />;
}

export { DirectionProvider };
