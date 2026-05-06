import Home from '../page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Indie Global Publications US | Author Services USA',
  description: 'Premier author services for independent writers in the United States. Global distribution and professional editorial expertise.',
  alternates: {
    canonical: 'https://www.indieglobalpublications.com/us',
    languages: {
      'en-US': 'https://www.indieglobalpublications.com/us',
      'en-GB': 'https://www.indieglobalpublications.com/uk',
      'x-default': 'https://www.indieglobalpublications.com',
    },
  },
};

export default function USPage() {
  // Reusing the Home component but with US-specific metadata
  return <Home />;
}
