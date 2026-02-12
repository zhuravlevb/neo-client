import { style } from '@vanilla-extract/css';
import { color, toRem } from 'folds';

export const BackgroundDotPattern = style({
  backgroundImage: `none`,
  backgroundSize: `${toRem(40)} ${toRem(40)}`,
});
