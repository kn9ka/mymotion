import type { PropsWithChildren } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';

import { getThemeInitScript } from '@/shared/lib/theme';
import { BackgroundPaths } from '@/shared/ui/shadcn/background-paths';

import { getSiteLinks, getSiteMeta } from '@/app/config';
import { AnalyticsProvider } from '@/app/providers/analytics';
import { ThemeProvider } from '@/app/providers/theme';

import './app.css';

export const meta = getSiteMeta;

export const links = getSiteLinks;

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <html
      lang="en"
      className="overflow-x-hidden scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          dangerouslySetInnerHTML={{
            __html: getThemeInitScript(),
          }}
        />
        <Meta />
        <Links />
      </head>
      <body className="overflow-x-hidden">
        {children}

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
};

export default function App() {
  return (
    <>
      <ThemeProvider>
        <div className="relative isolate min-h-dvh">
          <BackgroundPaths />
          <div className="relative z-10">
            <Outlet />
          </div>
        </div>
      </ThemeProvider>
      <AnalyticsProvider />
    </>
  );
}
