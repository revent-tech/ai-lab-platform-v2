import { createContext, useContext } from "react";

/**
 * The path of the page being shown, such as "/ar/pricing". The browser supplies it from
 * `location`, and the build's pre-rendering supplies it for each page, so the same markup comes
 * out of both and the page can be hydrated without a mismatch.
 */
const PathContext = createContext("/");

export const PathProvider = PathContext.Provider;

export const usePath = () => useContext(PathContext);
