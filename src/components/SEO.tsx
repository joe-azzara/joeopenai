import { NextSeo } from "next-seo";

type Props = { title: string; description: string };

export default function SEO({ title, description }: Props) {
  return (
    <NextSeo
      title={title}
      description={description}
      openGraph={{
        type: "website",
        locale: "en_US",
        url: "https://yourdomain.com/",
        siteName: "My Portfolio",
      }}
    />
  );
}