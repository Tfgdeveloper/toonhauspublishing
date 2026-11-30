import "./StickyCTA.css";

export const CONSULTANT_PHONE = "+19498282170";

type StickyCTAProps = {
    label?: string;
    href?: string;
    onClick?: () => void;
};

export default function StickyCTA({
    label = "Speak With a Publishing Consultant",
    href = `tel:${CONSULTANT_PHONE}`,
    onClick,
}: StickyCTAProps) {
    return (
        <>
            <div className="sticky-cta-spacer" aria-hidden="true" />

            <div className="sticky-cta">
                <a
                    className="sticky-cta__btn"
                    href={href}
                    onClick={onClick}
                    aria-label={`${label} - call ${CONSULTANT_PHONE}`}
                >
                    {label}
                </a>
            </div>
        </>
    );
}