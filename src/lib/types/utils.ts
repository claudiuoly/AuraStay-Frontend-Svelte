
export type WithoutChild<T> = T extends { child?: never } ? Omit<T, 'child'> : T;
export type WithoutChildren<T> = T extends { children?: never } ? Omit<T, 'children'> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
