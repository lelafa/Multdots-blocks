import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save({ attributes }) {
const { name, imageURL, testimonial } = attributes;

return (
<div {...useBlockProps.save()}>
{imageURL && <img src={imageURL} className="testimonial-image" alt={name} />}
<RichText.Content tagName="p" className="testimonial-text" value={testimonial} />
<RichText.Content tagName="strong" className="testimonial-name" value={name} />
</div>
);
}