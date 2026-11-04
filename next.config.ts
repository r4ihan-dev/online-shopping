import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
const nextConfig: NextConfig = {
  experimental:{
    serverActions:{
      bodySizeLimit:"12mb"
    }
  }
  /* config options here */
};
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
