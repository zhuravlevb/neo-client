import React from 'react';
import { Box, Text } from 'folds';
import { useTranslation } from 'react-i18next';
import * as css from './styles.css';

export function AuthFooter() {
  const { t } = useTranslation();
  return (
    <Box className={css.AuthFooter} justifyContent="Center" gap="400" wrap="Wrap">
      <Text
        as="a"
        size="T300"
        href="https://github.com/zhuravlevb/neo-client"
        target="_blank"
        rel="noreferrer"
      >
        {t('pages:auth.about')}
      </Text>
      <Text size="T300">{'v1.0.0'}</Text>
    </Box>
  );
}
