import { PropsWithChildren, ReactNode } from "react";

export function MainLayout(
  props: PropsWithChildren<{
    link?: ReactNode;
    meta?: ReactNode;
    page?: string;
    headScript?: ReactNode;
    script?: ReactNode;
    lang?: string;
  }>,
) {
  return (
    <html lang={props.lang || "en"}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="icon"
          type="image/png"
          href="/static/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/static/favicon.svg" />
        <link rel="shortcut icon" href="/static/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/static/apple-touch-icon.png"
        />
        <link rel="manifest" href="/static/site.webmanifest" />
        <link rel="stylesheet" href="/static/style.css" />
        {props.link && props.link}
        {props.meta && props.meta}
        {props.headScript && props.headScript}
      </head>
      <body>
        {props.children}
        {props.script && props.script}
      </body>
    </html>
  );
}
