"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

// next-themes sets the theme with an inline script before the first paint.
// React warns when it renders an executable script in the browser, where the
// script would never run anyway, so it is only executable in the server HTML.
const scriptProps = {
  type: typeof window === "undefined" ? "text/javascript" : "text/plain",
};

const ThemeProvider = (props: ComponentProps<typeof NextThemesProvider>) => {
  return (
    <NextThemesProvider
      attribute="class"
      disableTransitionOnChange
      scriptProps={scriptProps}
      {...props}
    />
  );
};

export default ThemeProvider;
