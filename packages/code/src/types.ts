export interface CodeToken {
  readonly k: string
  readonly c: string
  readonly s: Readonly<Record<string, string>>
}

export interface CodeLine {
  readonly k: string
  readonly t: readonly CodeToken[]
}
