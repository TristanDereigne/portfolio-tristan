type TagProps = {
    children: string;
    inverse?: boolean;
};

export const Tag = ({children, inverse = false}: TagProps) => {
    return (
        <span className={`px-2 py-0.5 border rounded-sm text-sm ${inverse ? "border-primary/30 text-primary" : "border-secondary/30 text-secondary"}`}>
            {children}
        </span>
    )
}
