/** 読み込める動画の形式(アプリの FileAccess.videoExtensions のうち、見本で確かめているもの)。名前は言語によらない */
export const SOURCE_FORMATS = ['MP4', 'MOV', 'M4V', 'MKV', 'WebM', 'AVI', 'WMV', 'FLV', '3GP', 'MPG', 'VOB', 'TS', 'MTS', 'M2TS', 'DV', 'OGV'] as const;

/** 最初の画面の円に出す組み合わせ(変換前 → 変換後)。アプリの最初の画面(AnyToAny)と同じ並び */
export const PAIRS: readonly (readonly [string, string])[] = [
	['AVI', 'MP4'], ['MOV', 'GIF'], ['MKV', 'MOV'], ['FLV', 'MP4'], ['MP4', 'WebM'], ['WMV', 'MP4'], ['MTS', 'MOV'], ['MP4', 'MP3'],
];
