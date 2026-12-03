import type { ElementStyle } from '@fringeworks/style-utils';
import type { LooseDictionary } from '@fringeworks/types';

/**
 * スタイルを作る関数
 */
export type CreateScrollStyle<O = LooseDictionary> = (
  options?: O,
) => ScrollStyle;

/**
 * スタイルを作る関数の戻り値
 */
export type ScrollStyle = ElementStyle;

// CSS 変数のオブジェクトの型（戻り値の `style`）。
// 利用者が `@fringeworks/style-utils` を入れずに使えるよう、ここから export する
export type { CSSCustomProperties } from '@fringeworks/style-utils';
