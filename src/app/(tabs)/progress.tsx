import { useTranslation } from 'react-i18next';

import { PlaceholderScreen } from '@/components/shared/PlaceholderScreen';

export default function ProgressRoute() {
  const { t } = useTranslation('navigation');
  return <PlaceholderScreen title={t('progress')} />;
}
