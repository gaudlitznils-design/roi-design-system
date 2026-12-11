import type * as React from 'react';
export type KpiType = 'revenue' | 'cost' | 'both';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary'; size?: 'md' | 'lg'; href?: string }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> { href: string }
export declare function TextLink(props: TextLinkProps): React.ReactElement;
export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { selected?: boolean; kpiType?: KpiType; info?: string }
export declare function Chip(props: ChipProps): React.ReactElement;
export interface SelectCardProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { label: string; meta?: string; kpiType?: KpiType; info?: string; selected?: boolean }
export declare function SelectCard(props: SelectCardProps): React.ReactElement;
export interface BadgeProps { tone?: 'neutral' | 'ok' | 'caution' | 'highlight' | 'info'; dot?: boolean; children?: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;
export interface KpiIconsProps { type: KpiType; size?: number }
export declare function KpiIcons(props: KpiIconsProps): React.ReactElement;
export interface InfoTipProps { label: string; text: string; defaultOpen?: boolean }
export declare function InfoTip(props: InfoTipProps): React.ReactElement;
export interface ChainProps { measure?: string; effect?: string; kpi?: string; vertical?: boolean }
export declare function Chain(props: ChainProps): React.ReactElement;
export interface NoticeProps { title: string; role?: 'note' | 'status' }
export declare function Notice(props: NoticeProps): React.ReactElement;
export interface TopicCardProps { title: string; text: string; href?: string; soon?: boolean }
export declare function TopicCard(props: TopicCardProps): React.ReactElement;
export interface BandProps { tone?: 'yellow' | 'blue'; title?: string; text?: string; children?: React.ReactNode }
export declare function Band(props: BandProps): React.ReactElement;
export interface CoverProps { title?: string; tagline?: string; as?: 'h1' | 'h2' | 'div' }
export declare function Cover(props: CoverProps): React.ReactElement;
declare global { interface Window { RoiOfUx: { Button: typeof Button; TextLink: typeof TextLink; Chip: typeof Chip; SelectCard: typeof SelectCard; Badge: typeof Badge; KpiIcons: typeof KpiIcons; InfoTip: typeof InfoTip; Chain: typeof Chain; Notice: typeof Notice; TopicCard: typeof TopicCard; Band: typeof Band; Cover: typeof Cover } } }
