export interface CodeToken {
  readonly k: string
  readonly c: string
  readonly s: Readonly<Record<string, string | undefined>>
}

export interface CodeLine {
  readonly k: string
  readonly t: readonly CodeToken[]
}
