import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, MediaUpload, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, Button, TextControl } from '@wordpress/components';
export default function Edit({ attributes, setAttributes }) {
	const { name, imageURL, testimonial } = attributes;
	return (
	<div {...useBlockProps()}>
		<InspectorControls>
			<PanelBody title={__('Testimonial Settings', 'multidots-testimonials')}>
				<TextControl
				label="Name"
				value={name}
				onChange={(value) => setAttributes({ name: value })}
				/>
			</PanelBody>
		</InspectorControls>

		{imageURL && <img src={imageURL} alt={name} className="testimonial-image" />}
		<MediaUpload
			onSelect={(media) => setAttributes({ imageURL: media.url })}
			allowedTypes={['image']}
			render={({ open }) => (
			<Button onClick={open} className="button button-primary">
				{imageURL ? __('Change Image', 'multidots-testimonials') : __('Upload Image', 'multidots-testimonials')}
			</Button>
		)}
		/>

		<RichText
		tagName="p"
		placeholder={__('Enter testimonial...', 'multidots-testimonials')}
		value={testimonial}
		onChange={(value) => setAttributes({ testimonial: value })}
		/>

		<RichText
		tagName="strong"
		placeholder={__('Customer Name...', 'multidots-testimonials')}
		value={name}
		onChange={(value) => setAttributes({ name: value })}
		/>
	</div>
	);
}