import { content } from './content';

const { prefix, suffix, locale } = content.currency;

export const formatPrice = (value: number): string => `${prefix}${value.toLocaleString(locale)}${suffix}`;
