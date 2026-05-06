import Home from '../page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Indie Global Publications UK | Author Services United Kingdom',
  description: 'Premier author services for independent writers in the UK. Global distribution and professional editorial expertise.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/uk',
    languages: {
      'en-US': 'https://www.indieglobalpublications.com/us',
      'en-GB': 'https://www.indieglobalpublications.com/uk',
      'x-default': 'https://www.indieglobalpublications.com',
    },
  },
};

export default function UKPage() {
  // Reusing the Home component but with UK-specific metadata
  return <Home />;
}
