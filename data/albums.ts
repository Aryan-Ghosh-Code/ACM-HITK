import { meets } from '@/data/meets';
import { Album } from '@/types';

/**
 * Gallery albums that are not chapter events: regional meets, visits and
 * older archives. Event photos live on the events themselves in events.ts.
 */
export const albums: Album[] = [
	...meets.map((m) => ({ title: m.title, date: m.month, photos: m.photos })),
	{
		title: 'TIFR Visit',
		date: '9 February 2024',
		photos: {
			folder: 'ACM-Pics-2023_24/09-Feb-2024',
			files: ['09-02-2024_TIFR_1.webp', '09-02-2024_TIFR_2.webp', '09-02-2024_TIFR_3.webp'],
		},
	},
	{
		title: 'ACM Events 2022-23',
		date: '2022-23',
		session: '2022-23',
		photos: {
			folder: 'ACM-Pics-2022_23',
			files: [
				'10_02_2023.webp',
				'1666162499885.webp',
				'20220916_25154PMByGPSMapCamera.webp',
				'20230310_30414pmByGPSMapCamera.webp',
				'20230310_33558pmByGPSMapCamera.webp',
				'504acc41-ae28-469c-b001-e366cbc1227a.webp',
				'6d872639-0099-4d47-8079-82ddfd0c3097.webp',
				'ed4cf317-214f-42cf-b14f-a47003c5c29e.webp',
			],
		},
	},
];
