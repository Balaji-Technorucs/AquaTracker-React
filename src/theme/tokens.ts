export type ColorTokens = {
	primary: string;
	primaryDark: string;
	background: string;
	text: string;
	subtleText: string;
	border: string;
	card: string;
};

export const colors: ColorTokens = {
	primary: '#1095F6',
	primaryDark: '#0EA5E9',
	background: '#FFFFFF',
	text: '#111827',
	subtleText: '#6B7280',
	border: '#E5E7EB',
	card: '#F7FBFF'
};

export const darkColors: ColorTokens = {
	primary: '#60A5FA',
	primaryDark: '#3B82F6',
	background: '#0B1020',
	text: '#F9FAFB',
	subtleText: '#D1D5DB',
	border: '#1F2937',
	card: '#111827'
};

export type SpacingTokens = {
	xs: number;
	sm: number;
	md: number;
	lg: number;
	xl: number;
	'2xl': number;
};

export const spacing: SpacingTokens = {
	xs: 4,
	sm: 8,
	md: 12,
	lg: 16,
	xl: 24,
	'2xl': 32
};

export type RadiiTokens = {
	sm: number;
	md: number;
	lg: number;
	xl: number;
};

export const radii: RadiiTokens = {
	sm: 6,
	md: 10,
	lg: 14,
	xl: 20
};

export type TypographyTokens = {
	fontFamily: string;
	sizes: {
		sm: number;
		md: number;
		lg: number;
		xl: number;
		'2xl': number;
	};
	weights: {
		regular: '400' | '500' | '600' | '700' | string;
		medium: '400' | '500' | '600' | '700' | string;
		semibold: '400' | '500' | '600' | '700' | string;
		bold: '400' | '500' | '600' | '700' | string;
	};
};

export const typography: TypographyTokens = {
	fontFamily: 'System',
	sizes: {
		sm: 12,
		md: 14,
		lg: 16,
		xl: 20,
		'2xl': 24
	},
	weights: {
		regular: '400',
		medium: '500',
		semibold: '600',
		bold: '700'
	}
};
