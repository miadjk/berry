type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium transition duration-300 hover:-translate-y-0.5 active:translate-y-0";

export const buttonStyles = {
  solid: `${base} bg-berry text-milk shadow-soft hover:bg-berry-dark`,
  outline: `${base} border border-berry/35 bg-milk/60 text-berry hover:border-berry hover:bg-milk`,
};

export function ButtonLink({ href, children, variant = "solid", external }: Props) {
  return (
    <a
      href={href}
      className={buttonStyles[variant]}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
