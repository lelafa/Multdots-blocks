import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';

export default function Edit({ attributes }) {
	const ALLOWED_BLOCKS = ['core/heading', 'core/paragraph', 'core/button'];
	const PRICING_TEMPLATE = [
		['core/heading', { level: 2, placeholder: __('Plan Name', 'multidots-pricing') }],
		['core/heading', { level: 3, placeholder: __('$99', 'multidots-pricing') }],
		['core/paragraph', { placeholder: __('Plan details go here...', 'multidots-pricing') }],
		['core/button', { url: '#', placeholder: __('Buy Plan!', 'multidots-pricing') }]
		];
	return (
		<div {...useBlockProps({ className: 'pricing-table-block' })}>
			<InnerBlocks allowedBlocks={ALLOWED_BLOCKS} template={PRICING_TEMPLATE} templateLock="all" />
		</div>
	);
}