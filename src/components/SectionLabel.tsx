type SectionLabelProps = {
    children: string;
    inverse?: boolean;
};

export const SectionLabel = ({children, inverse = false}: SectionLabelProps) => {
    return (
        <h2 className={`text-sm font-bold uppercase tracking-widest ${inverse ? "text-accent-inverse" : "text-accent"}`}>
            {children}
        </h2>
    )
}
