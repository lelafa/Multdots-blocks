import { __ } from '@wordpress/i18n';
import {
    useBlockProps,
    InnerBlocks,
    BlockControls,
    InspectorControls
} from '@wordpress/block-editor';
import { 
    ToolbarGroup, 
    ToolbarButton, 
    PanelBody } from "@wordpress/components";

export default function Edit() {
    const ALLOWED_BLOCKS = ['core/heading', 'core/paragraph', 'core/image', 'core/buttons'];
    const CTA_TEMPLATE = [
        ['core/columns', {}, [
        ['core/column', {},
        [
        ['core/heading', { level: 2, placeholder: __('Heading...', 'multidots-cta') }],
        ['core/paragraph', { placeholder: __('Paragraph...Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vestibulum arcu non lectus tristique dictum. Aenean ultrices justo leo, eu accumsan est malesuada vitae. Nunc vitae ligula metus. Integer sed ex nibh.', 'multidots-cta') }],
        ['core/button', { url: '#', placeholder: __('CTA Button', 'multidots-cta') }],
        ]
        ],
        ['core/column', {}, [
        ['core/image', {}],
        ]
        ],]
        ]
    ];
    return (
    <>
    <InspectorControls>
        <PanelBody
        title={__("Custom Settings", "multidots-cta")}
        icon="admin-appearance"
        initialOpen
        >
        <p>{__("Placeholder text", "multidots-cta")}</p>
        </PanelBody>
    </InspectorControls>
    <BlockControls>
        <ToolbarGroup>
            <ToolbarButton
            title={__("Settings", "multidots-cta")}
            icon="admin-settings"
            onClick={() => console.log("Settings button clicked")}
            />
            <ToolbarButton
            title={__("Tools", "multidots-cta")}
            icon="admin-tools"
            onClick={() => console.log("Tools button clicked")}
            />
        </ToolbarGroup>
        <ToolbarGroup>
            <ToolbarButton
            title={__("Links", "multidots-cta")}
            icon="admin-links"
            onClick={() => console.log("Links button clicked")}
            />
        </ToolbarGroup>
    </BlockControls>
    <div { ...useBlockProps() }>
        <InnerBlocks allowedBlocks={ALLOWED_BLOCKS} template={CTA_TEMPLATE} templateLock="all"/>
    </div>
    </>
    );
}
