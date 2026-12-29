import { cva, type VariantProps } from 'class-variance-authority';

export const button = cva(
  'inline-flex shrink-0 state-press cursor-pointer items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap focus-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-fg text-fg-inverse hover:bg-fg-hover active:bg-fg-pressed',
        accent: 'bg-accent text-accent-fg hover:bg-accent-hover',
        outline: 'border border-border-strong bg-surface text-fg hover:bg-hover active:bg-pressed',
        ghost: 'text-fg hover:bg-hover active:bg-pressed',
        danger: 'bg-danger text-danger-fg hover:bg-danger-hover',
      },
      size: {
        sm: 'h-control-sm px-2.5 text-xs',
        md: 'h-control-md px-3 text-sm',
        lg: 'h-control-lg px-4 text-base',
        icon: 'size-control-md',
      },
    },
    defaultVariants: { variant: 'accent', size: 'md' },
  },
);

export type ButtonVariants = VariantProps<typeof button>;
