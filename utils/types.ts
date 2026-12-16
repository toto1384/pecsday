
import { ReactNode } from "react";


export type ExpandedDialogProps = {
	title?: string;
	buttons?: { name: string, onClick: (e: any, onClose: () => void) => void, error?: string }[]
}

export type DialogProps = {
	children: React.ReactNode | ((onClose: (b: boolean) => void) => ReactNode);
	open: boolean;
	onClose: () => void;
	bigWidth?: boolean;
	mediumWidth?: boolean;
	disablePadding?: string;
	closeIcon?: boolean;
	zIndex?: string;
	className?: string
}

